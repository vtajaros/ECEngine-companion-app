import { Preferences } from '@capacitor/preferences'
import type { Card } from '../types'

const STORAGE_KEY = 'ecengine_companion_local_progress_v1'

export interface LocalCardProgress {
  correctDelta: number
  totalDelta: number
  lastResult: 'correct' | 'wrong'
  lastReviewed: number
}

export type LocalProgressMap = Record<string, LocalCardProgress>

let cachedMap: LocalProgressMap | null = null
let writeChain: Promise<void> = Promise.resolve()

async function loadMap(): Promise<LocalProgressMap> {
  if (cachedMap !== null) return cachedMap
  try {
    const { value } = await Preferences.get({ key: STORAGE_KEY })
    if (!value) {
      cachedMap = {}
      return cachedMap
    }
    const parsed = JSON.parse(value)
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      cachedMap = parsed as LocalProgressMap
    } else {
      cachedMap = {}
    }
  } catch (err) {
    console.warn('[progress] Failed to load local progress overlay:', err)
    cachedMap = {}
  }
  return cachedMap
}

async function persistMap(map: LocalProgressMap): Promise<void> {
  await Preferences.set({
    key: STORAGE_KEY,
    value: JSON.stringify(map),
  })
}

/**
 * Pure helper to merge local mobile progress overlay onto cards fetched from the
 * read-only imported SQLite database. Exported for unit testing.
 */
export function applyLocalProgressToCards(cards: Card[], localMap: LocalProgressMap): Card[] {
  if (cards.length === 0) return cards
  const keys = Object.keys(localMap)
  if (keys.length === 0) return cards

  return cards.map((card) => {
    if (card.isGenerated) return card
    const local = localMap[card.id]
    if (!local || local.totalDelta <= 0) return card
    return {
      ...card,
      correct_count: (card.correct_count ?? 0) + local.correctDelta,
      total_count: (card.total_count ?? 0) + local.totalDelta,
      last_result: local.lastResult,
    }
  })
}

/**
 * Separate local companion progress overlay.
 * Keeps the imported `ecengine.sqlite` strictly read-only while persisting mobile
 * study attempts across sessions and database re-imports.
 */
export const progressService = {
  /**
   * Record a single card study outcome (correct or wrong).
   * Serialized through an internal queue to avoid read-modify-write races.
   */
  recordCardResult: (cardId: string, correct: boolean): Promise<void> => {
    return progressService.recordCardResultsBatch([{ cardId, correct }])
  },

  /**
   * Record a batch of card study outcomes atomically (mirrors desktop's recordCardResultsBatch).
   */
  recordCardResultsBatch: (
    results: Array<{ cardId: string; correct: boolean; isGenerated?: boolean }>
  ): Promise<void> => {
    const valid = results.filter((r) => r.cardId && !r.isGenerated)
    if (valid.length === 0) return Promise.resolve()

    writeChain = writeChain
      .then(async () => {
        const map = { ...(await loadMap()) }
        const now = Date.now()
        for (const item of valid) {
          const existing = map[item.cardId]
          map[item.cardId] = {
            correctDelta: (existing?.correctDelta ?? 0) + (item.correct ? 1 : 0),
            totalDelta: (existing?.totalDelta ?? 0) + 1,
            lastResult: item.correct ? 'correct' : 'wrong',
            lastReviewed: now,
          }
        }
        cachedMap = map
        await persistMap(map)
      })
      .catch((err) => {
        console.warn('[progress] Failed to persist local progress batch:', err)
      })

    return writeChain
  },

  /**
   * Merge stored local progress overlay onto cards fetched from SQLite.
   */
  mergeCardsWithLocalProgress: async (cards: Card[]): Promise<Card[]> => {
    const map = await loadMap()
    return applyLocalProgressToCards(cards, map)
  },

  /**
   * Summary stats for Settings UI.
   */
  getLocalProgressStats: async (): Promise<{ trackedCards: number; totalAttempts: number }> => {
    const map = await loadMap()
    const entries = Object.values(map)
    return {
      trackedCards: entries.length,
      totalAttempts: entries.reduce((sum, e) => sum + e.totalDelta, 0),
    }
  },

  /**
   * Clear all local mobile progress (leaves imported SQLite untouched).
   */
  clearLocalProgress: async (): Promise<void> => {
    writeChain = writeChain
      .then(async () => {
        cachedMap = {}
        await Preferences.remove({ key: STORAGE_KEY })
      })
      .catch((err) => {
        console.warn('[progress] Failed to clear local progress:', err)
      })
    return writeChain
  },

  /** Reset in-memory cache (for tests). */
  _resetCacheForTest: (): void => {
    cachedMap = null
    writeChain = Promise.resolve()
  },
}
