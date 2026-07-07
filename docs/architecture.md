# ClassAide - System Architecture

This document describes the high-level system architecture of ClassAide, which supports website landing pages, a browser extension, a desktop application, and a mobile application from a single unified codebase.

---

## 1. Monorepo Strategy (Shared Codebase)

ClassAide uses a **Monorepo** pattern managed by **pnpm Workspaces** and orchestrated by **Turborepo**. This structure allows us to separate reusable logic and visual components from platform-specific build configurations.

### Directory Layout
```
classaide-monorepo/
├── pnpm-workspace.yaml        # Workspace configuration
├── turbo.json                 # Build/run cache controller
├── packages/                  # Reusable libraries
│   ├── ui/                    # Tailwind CSS shared visual components
│   ├── api/                   # Local storage adapters & WebSocket handlers
│   └── utils/                 # Audio buffers, TTS Speech synthesis engines
└── apps/                      # Platforms (entry points)
    ├── web/                   # Static landing website & download page (Next.js)
    ├── extension/             # Manifest V3 extension script (Chrome/Brave Meet & Zoom)
    ├── desktop/               # Tauri v2 wrapper (macOS & Windows)
    └── mobile/                # Capacitor wrapper (iOS & Android)
```

---

## 2. Code Reusability Model

To avoid duplicate work across 4 distinct platforms, we split our files into shared core logic and shell builders:

```
┌────────────────────────────────────────────────────────┐
│                      Next.js Frontend                  │
│  (UI Components + Text-to-Speech + Local Storage Logic) │
└───────────▲──────────────────▲──────────────────▲──────┘
            │                  │                  │
      (Embedded)          (Injected)          (Packaged)
            │                  │                  │
    ┌───────┴───────┐  ┌───────┴───────┐  ┌───────┴───────┐
    │  Desktop App  │  │ Web Extension │  │  Mobile App   │
    │  (Tauri Shell)│  │ (Manifest V3) │  │(Capacitor Shell)
    └───────────────┘  └───────────────┘  └───────────────┘
```

*   **Shared UI Core (`packages/ui`)**: Written using React, TypeScript, and Tailwind CSS. Built as a Single Page Application (SPA). It renders the overlay notes widget, transcript search fields, and TTS configuration panels.
*   **Shared Storage & API Core (`packages/api`)**: Manages real-time WebSocket communication and state tracking without central login credentials.
*   **Platform Shells (`apps/*`)**: Extremely thin wrappers containing configurations specific to each client target.
    *   `apps/web` generates a static site.
    *   `apps/extension` injects the SPA as a content script overlay.
    *   `apps/desktop` opens the SPA in a secure local window via Tauri.
    *   `apps/mobile` renders the SPA using a Capacitor native Webview.

---

## 3. Local-First Data Flow & State Management

Because ClassAide operates local-first and does not require account authentication or central servers:

### A. Local Storage Strategy
*   **Browser/Extension**: Transcripts, meeting event logs, and settings are saved directly in the browser's native **IndexedDB** or **LocalStorage** APIs.
*   **Desktop & Mobile**: Shared SPA local storage calls map automatically to the system's local SQLite database or filesystem file storage via Capacitor and Tauri native storage plugins.
*   **Privacy Guard**: Data is never sent to a cloud database. Logs are transient and can be purged by the user at any point.

### B. Speech-to-Text (STT) and AI Transcription Flow
*   Raw audio is captured by the platform-specific bridge (Extension WebRTC loop vs. Desktop Rust loop).
*   Audio buffers are fed into a local Speech-to-Text processor or streamed directly to the user's preferred local API gateway.
*   The resulting text is rendered immediately into the shared notes interface and cached in IndexedDB.
