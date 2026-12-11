<div align="center">
  <img src="src/assets/images/ecengine-icon.png" alt="ECEngine Companion Logo" width="110" />
  <h1>⚡ ECEngine Companion</h1>
  <p><strong>Offline-first Android study companion for the Philippine Electronics Engineering (ECE) &amp; ECT Licensure Exams.</strong></p>

  <p>
    <img src="https://img.shields.io/badge/version-0.1.0-00FF41.svg?style=flat-square" alt="version" />
    <img src="https://img.shields.io/badge/Capacitor-8.5-119EFF.svg?style=flat-square&logo=capacitor" alt="Capacitor" />
    <img src="https://img.shields.io/badge/React-19-61DAFB.svg?style=flat-square&logo=react" alt="React" />
    <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6.svg?style=flat-square&logo=typescript" alt="TypeScript" />
    <img src="https://img.shields.io/badge/SQLite-Read--Only-003B57.svg?style=flat-square&logo=sqlite" alt="SQLite" />
    <img src="https://img.shields.io/badge/Android-API%2024--36-3DDC84.svg?style=flat-square&logo=android" alt="Android" />
  </p>

  <p>
    <a href="#features">Features</a> •
    <a href="#design-philosophy">Design Philosophy</a> •
    <a href="#getting-started">Getting Started</a> •
    <a href="#architecture">Architecture</a> •
    <a href="#releases--packaging">Releases</a>
  </p>
</div>

---

**ECEngine Companion** is the portable Android counterpart to desktop [**ECEngine**](https://github.com/vtajaros/ECEngine). It mirrors your exported SQLite question bank and diagram bundles in a **read-only** mobile interface built for fast, offline review—drilling MCQs, flipping flashcards and formulas, running Gauntlet sprints, and reading continuous test papers anywhere.

| Pillar | What It Does |
|---|---|
| **LooksFam & Test Mode** | Partitioned MCQ drills with auto-requeueing, timed exam simulations, and continuous Test Paper View. |
| **Flashcards & Formulas** | 3D flip cards with KaTeX auto-fit scaling, pinch-to-zoom, landscape mode, and pipelined TTS narration. |
| **Gauntlet Arcade** | High-stakes Survival and Time Trial runs with adaptive battle music, skip credits, and post-run review. |
| **ToS Topics & Browser** | Virtualized browsing across 160+ decks or official PRC Table of Specifications (TOS) syllabus codes. |
| **Offline Sync & Privacy** | Atomic `.sqlite` + image zip imports, local attempt overlay, and optional on-device Groq AI explanations. |

---

## Features

### 📚 LooksFam / Learn Mode

- **Partitioned MCQ Drills**: Instant answer validation, choice scrambling to prevent positional bias, and an active partition queue that requeues missed questions until 100% session mastery.
- **Full Solution Breakdowns**: KaTeX-rendered mathematical derivations, step-by-step explanations, callout boxes, and pinch/pan interactive diagram lightboxes.
- **Pipelined Audio Read-Aloud**: Sub-200ms sentence-streaming narration with engineering symbol normalization (`Ω` → "ohms", `μ` → "micro", `√` → "square root of") and instant silence on answer selection, navigation, or screen lock.
- **Pre-Launch Setup & Audio Polish**: Configure question count, random sampling, choice shuffling, and bookmark filtering, backed by tactile sound effects and smooth Framer Motion transitions.

### 🎴 Flashcards & Formula Study

- **Interactive 3D Study Card**: Smooth flip animations with dynamic content-aware height, KaTeX math rendering, and tap-to-zoom diagrams.
- **Formula Mode & AutoFitText**: First-class formula decks supporting LaTeX equations (`$$...$$`), variable definitions (`$key$: value`), front diagrams, and real-time DOM width scaling so wide equations never clip on mobile screens.
- **Mobile-Native Ergonomics**: Two-finger pinch-to-zoom (`0.75×`–`3.0×`) with double-tap and auto-flip reset, plus a wide landscape layout (`landscape:max-w-4xl`) for comfortable studying.
- **Zero-Latency TTS Pipeline**: Singleton streaming engine (`QUEUE_FLUSH` on sentence 1, `QUEUE_ADD` for subsequent sentences) that suppresses raw LaTeX while preserving engineering decimals (`12.5 V`, `0.7 mA`) and abbreviations (`fig.`, `approx.`, `e.g.`).
- **AI Context & Explanations**: One-tap `Get Context` prompt copy to native Android clipboard for external LLMs (ChatGPT, Claude, Gemini), alongside in-app Groq AI breakdowns with desktop-parity terminal styling.

### ⚔️ Gauntlet Arcade (Survival & Time Trial)

- **Survival Mode**: Configurable lives (`3`, `5`, or `Unlimited`) and per-question timers (`30s`, `1m`, `2m`, or `Unlimited`), with a dynamic difficulty ramp and life recovery milestones (`+1 Life` every 10-streak, `+1 Life` every 20 total correct, `+2 Lives` on dual hit).
- **Time Trial Sprint**: Global countdown presets (`5m`, `10m`, `25m`, `1 hr`) with real-time progress bar, urgency shake cues, and pace feedback.
- **Skip Credits & 3-2-1-GO! Launch**: Start with 1 skip credit and earn `+1` every 20-streak—skipping passes without penalty and preserves your streak. Includes an animated pre-round countdown with synthesized Web Audio tones.
- **Adaptive Battle Soundtrack**: Dynamic background music transitioning across gameplay states (`stealth` → `enemiesNearby` / `battle1` → `combatOver`), complete with low-health warning loops and automatic pause/resume on screen lock.
- **Post-Run Tactical Review**: Filter answers by **All**, **Wrong**, **Skip/Time**, or **Correct** with subject/TOS chips, comparative picks (`D → C`), pace markers (`TOO FAST`, `SLOW`, `+STREAK`), expandable full solutions, and one-tap **Learn Missed**, **Learn All**, or **Run It Back** transitions.

### 📝 Test Mode & Test Paper View

- **Timed Exam Simulation**: Full exam runner with real-time countdown timer, slide-out question navigation rail, choice scrambling, flagging, and post-test score/time/accuracy breakdown.
- **Test Paper View**: Continuous, printable-style reading layout matching desktop typography (**Rajdhani** + **JetBrains Mono** formula blocks) across **Table**, **Glossary/List**, and **Q&A** modes in **Light**, **Sepia**, and **Dark** themes.

### 🗂️ Topic Browser & PRC ToS Topics

- **Fast Virtualized Browsing**: Progressive batch rendering (24 cards per slice via `IntersectionObserver`), in-memory SQLite metadata caching, and DOM/scroll preservation for instant (`<50ms`) returns from study sessions.
- **Custom Decks | ToS Topics Toggle**: Switch seamlessly between your desktop deck hierarchy and the **ToS Topics** sidebar (`TosTopicDrawer`), organized by subject → parent topic (`x.0`) → decimal subtopic (`x.x`) with live card counts and mastery stats.

<details>
<summary><b>📋 Supported PRC ECE Board Exam Subjects (4 Subjects, 33 Parent Topics)</b></summary>

- **MATH (Mathematics — 7 Topics)**: `1.0` Differential Calculus • `2.0` Integral Calculus • `3.0` Differential Equation • `4.0` Advanced Engineering Mathematics for ECE • `5.0` Engineering Data Analysis • `6.0` Electromagnetics • `7.0` Signals, Spectra & Signal Processing
- **ELECS (Electronics Engineering — 9 Topics)**: `1.0` DC Electrical Circuits • `2.0` AC Electrical Circuits • `3.0` Electromagnetics • `4.0` Electronic Devices and Circuits • `5.0` Electronic Circuit Analysis and Design • `6.0` Electronic Systems and Design • `7.0` Logic Circuits and Switching Theory • `8.0` Microprocessor and Microcontroller Systems • `9.0` Feedback and Control Systems
- **GEAS (General Engineering & Applied Sciences — 11 Topics)**: `1.0` Chemistry for Engineers • `2.0` Physics for Engineers • `3.0` Engineering Economics • `4.0` Engineering Management • `5.0` Technopreneurship 101 • `6.0` Physics 2 • `7.0` Materials Science and Engineering • `8.0` Computer Programming • `9.0` Environment Science and Engineering • `10.0` ECE Laws, Contracts, Ethics, Standards and Safety • `11.0` CAD
- **EST (Electronics Systems & Technologies — 6 Topics)**: `1.0` Signals, Spectra, Signal Processing • `2.0` Principles of Communications • `3.0` Digital Communications • `4.0` Transmission and Antenna Systems • `5.0` Electronics 3: Electronic Systems and Design • `6.0` Data Communications

</details>

### 📦 Offline Database, Diagrams & AI Explain

- **Read-Only SQLite + Local Progress Overlay**: Atomically validates and imports desktop `.db`/`.sqlite` snapshots via `@capacitor-community/sqlite`. Mobile study attempts are stored in a separate local progress overlay (`progress.service.ts`) that survives DB re-imports and feeds weighted question sampling without mutating the snapshot.
- **Unpacked Image Bundles**: Extracts `ece-images.zip` from desktop ECEngine to native filesystem storage via `@capacitor/filesystem` for offline diagram rendering.
- **Optional Groq AI Explain**: Stores your own Groq API key locally (`openai/gpt-oss-120b` via `@capacitor/preferences`, with `android:allowBackup="false"` so keys never leave the device in cloud backups).

---

## Design Philosophy

ECEngine Companion is intentionally a **focused review subset** of desktop ECEngine. Authoring and database management stay on desktop; fast, frictionless review lives on your phone.

| Omitted Feature | Why It Stays on Desktop |
|---|---|
| **Dashboard Landing Page** | On mobile you already know what to drill—landing directly in the Topic Browser removes an extra screen to swipe past. |
| **Add / Edit Decks** | Authoring requires bulk tools and asset management; editing on mobile would create divergent copies with no sync/merge path. |
| **Database Writes** | Imported SQLite snapshots are strictly read-only to prevent snapshot corruption and content drift from desktop. |
| **SM-2 Scheduling** | Long-term spaced-repetition state belongs to desktop's writable DB; mobile keeps only a lightweight local attempt overlay for weighted sampling. |
| **PDF Export / Print / Share** | Test Paper View is built for on-screen reading; printing and PDF distribution are desktop-native workflows. |
| **Standalone Bookmarks Screen** | Bookmarks are used as in-session filters (*Bookmarked Only* in Learn, Test, and Flashcards) rather than a separate navigation tab. |
| **MCQ-as-Flashcard Toggle** | Reverted intentionally—converting MCQs into flashcards requires a dedicated transformation layer rather than a simple filter toggle. |

---

## Getting Started

### Prerequisites

- **Node.js** `v22.x` LTS (with `npm`)
- **Android Studio / Android SDK** (API Level 24–36, target SDK 36)
- **Java Development Kit** (JDK 21)

### Installation & Web Preview

```bash
# 1. Clone and install dependencies (automatically runs patch-package postinstall)
git clone https://github.com/vtajaros/ECEngine-companion-app.git
cd ecengine_companion
npm install

# 2. Launch the local web dev server
npm run dev
```

### Verification & Android Build Sequence

```bash
# 1. Type-check, lint, and build the production web bundle
npx tsc --noEmit
npm run lint
npm run build

# 2. Sync web assets & native plugins into the Android project
npx cap sync android

# 3. Build a debug APK
cd android && ./gradlew assembleDebug

# 4. Or deploy directly to a connected Android device / emulator
npx cap run android
```

> **Note:** `npx cap run android` packages whatever is already in `android/app/src/main/assets/public`—it does **not** rebuild the web bundle. Always run `npm run build && npx cap sync android` before deploying.

### Developer Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start Vite web development server with HMR |
| `npm run build` | Run `tsc -b` type-check and build production bundle |
| `npm run lint` | Run ESLint across the codebase |
| `npx cap sync android` | Copy `dist/` and sync Capacitor plugins to `android/` |
| `npx cap run android` | Deploy synced Android build to a device or emulator |
| `cd android && ./gradlew assembleDebug` | Compile debug APK (`android/app/build/outputs/apk/debug/app-debug.apk`) |

### Installing on a Physical Android Device

- **Via USB / ADB**:
  ```bash
  adb install -r android/app/build/outputs/apk/debug/app-debug.apk
  ```
- **Via Direct Transfer**: Copy `app-debug.apk` to your phone (USB, Drive, or messaging), open it in a file manager, and allow *"Install unknown apps"* when prompted.

---

## Architecture

ECEngine Companion runs a React 19 + Vite web layer inside Capacitor 8, delegating SQLite queries, file imports, filesystem diagrams, clipboard access, and pipelined TTS to native Android plugins.

```mermaid
flowchart LR
    subgraph UI [React 19 + Vite]
        Pages[Pages & Study Runners] --> Services[src/services/*]
    end
    subgraph Bridge [Capacitor 8]
        Plugins[Native Plugin Bridge]
    end
    subgraph Android [Android Runtime]
        SQLite[(Read-Only ecengine.sqlite)]
        Prefs[(Preferences & Progress Overlay)]
        FS[(Unpacked Diagram Images)]
        TTS[Patched Native TTS]
    end
    Services --> Plugins
    Plugins --> SQLite
    Plugins --> Prefs
    Plugins --> FS
    Plugins --> TTS
```

### Project Structure

```text
ecengine_companion/
├── android/          # Capacitor Android Gradle project (minSdk 24, targetSdk 36)
├── assets/           # Source icons for @capacitor/assets generation
├── patches/          # Reproducible patch-package fixes (TTS locale cache & stop lifecycle)
├── reference/        # Read-only desktop reference files used for parity checks
└── src/
    ├── assets/       # App icon, self-hosted fonts (Orbitron, Rajdhani, JetBrains Mono) & SFX
    ├── components/   # Study UI (StudyCard, AutoFitText, TosTopicDrawer, gauntlet/, modals)
    ├── hooks/        # Adaptive Gauntlet music, SFX prewarming & TTS hooks
    ├── lib/          # Pure helpers (Gauntlet logic, LaTeX renderer, subject colors, sampling)
    ├── pages/        # Views (TopicBrowser, LearnSession, FlashcardSession, GauntletSession, TestMode, TestPaperView, Settings)
    ├── services/     # SQLite reader, atomic importer, local progress overlay, image resolver, TTS & Groq AI
    └── types/        # Shared TypeScript models (Card, MCQData, FlashcardData, FormulaData)
```

<details>
<summary><b>🛠️ Tech Stack &amp; Native Plugins</b></summary>

| Layer | Technologies |
|---|---|
| **Framework & UI** | React 19, TypeScript 5.9, Tailwind CSS 3.4, Vite 6 |
| **Typography** | Self-hosted offline **Orbitron**, **Rajdhani**, and **JetBrains Mono** |
| **Animation & Icons** | Framer Motion 11, Lucide React |
| **Math Rendering** | KaTeX 0.16 (with inline delimiter guards, prose fallback & `AutoFitText`) |
| **Mobile Runtime** | Capacitor 8.5 (Android API 24–36, Gradle 8.13) |
| **Native Plugins** | `@capacitor-community/sqlite`, `@capacitor/filesystem`, `@capacitor/clipboard`, `@capacitor-community/text-to-speech` (patched via `patch-package`), `@capacitor/preferences`, `@capawesome/capacitor-file-picker`, `@capacitor/app` |

</details>

### Data & Privacy

All study data—the imported SQLite snapshot, unpacked diagrams, local attempt overlay, bookmarks, and settings—stays strictly on your device. Nothing is sent over the network unless you explicitly trigger **AI Explain**, which sends only the active card to Groq using your own locally stored API key.

---

## Releases & Packaging

- **Automated APK Builds**: Pushing a version tag (e.g. `git tag v0.1.0 && git push origin v0.1.0`) or manually triggering `.github/workflows/release.yml` runs lint/build/Capacitor sync, compiles the release APK on `ubuntu-latest`, generates `SHA256SUMS.txt`, and publishes it to GitHub Releases.
- **Signing**: If `ANDROID_KEYSTORE_BASE64` (plus keystore alias/passwords) secrets are configured, the workflow outputs a signed `ECEngine-Companion-v<version>.apk`; otherwise it produces an unsigned release APK.
- **First Launch Setup**: In desktop **ECEngine → Settings**, export your `ecengine.sqlite` database and `ece-images.zip` diagram bundle, transfer them to your phone, and import them in **Companion → Settings**.

---

<div align="center">
  <i>Engineered for future Electronics Engineers &amp; Electronics Technicians.</i>
</div>
