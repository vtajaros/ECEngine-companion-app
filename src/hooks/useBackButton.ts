import { useEffect, useRef } from 'react'
import { App as CapacitorApp } from '@capacitor/app'

interface BackEntry {
  id: number
  priority: number
  handler: () => void
}

let nextId = 1
const stack: BackEntry[] = []
let listenerRegistered = false

function ensureGlobalListener(): void {
  if (listenerRegistered) return
  listenerRegistered = true

  CapacitorApp.addListener('backButton', () => {
    if (stack.length === 0) return
    // Dispatch to the highest-priority (and most recently registered) active handler only.
    let best = stack[stack.length - 1]
    for (let i = stack.length - 2; i >= 0; i--) {
      if (stack[i].priority > best.priority) {
        best = stack[i]
      }
    }
    best.handler()
  }).catch(() => {
    listenerRegistered = false
  })
}

/**
 * Registers an Android hardware/gesture back-button handler on a centralized LIFO stack.
 * Only the top-most (highest priority, most recently mounted) enabled handler runs per press,
 * preventing hidden/background views from colliding with active sessions or modals.
 *
 * Suggested priorities:
 * - 0: Root / TopicBrowser / GauntletArcadeHome
 * - 10: Active study sessions (LearnSession, FlashcardSession, TestMode, TestPaperView, GauntletSession)
 * - 20: Settings overlay
 * - 30: Modals (GauntletSummaryModal, ImageLightbox)
 */
export function useBackButton(handler: () => void, enabled = true, priority = 10): void {
  const handlerRef = useRef(handler)
  useEffect(() => {
    handlerRef.current = handler
  }, [handler])

  useEffect(() => {
    if (!enabled) return
    ensureGlobalListener()
    const id = nextId++
    const entry: BackEntry = {
      id,
      priority,
      handler: () => handlerRef.current(),
    }
    stack.push(entry)
    return () => {
      const idx = stack.findIndex((e) => e.id === id)
      if (idx !== -1) stack.splice(idx, 1)
    }
  }, [enabled, priority])
}
