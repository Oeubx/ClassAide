# ClassAide - AI Developer Rules

Welcome to the ClassAide project. These instructions are loaded automatically by AI coding assistants. Please adhere to the following rules when working on this codebase.

---

## 1. Core Development Rules

*   **No Authentication / Login**: ClassAide is designed to be a local-first application. Users do not create accounts or sign in. Do not introduce Auth.js, Clerk, OAuth endpoints, or user login screens.
*   **Local-First Storage**: Store user transcripts, notes, and session configurations locally inside the client container. Use standard local API wrappers (IndexedDB, LocalStorage, or SQLite via Tauri/Capacitor plugins). Do not create cloud databases for student logs.
*   **Frontend Technologies**: Always use **Next.js** and **Tailwind CSS** for the frontend application interface. Ensure the output is configured for static export (`output: 'export'`) so the HTML/JS/CSS assets can run offline inside browser extensions, Tauri, and Capacitor.
*   **Relative File References**: Always use relative paths (e.g., `../docs/architecture.md`) for file referencing and documentation links. Do not use absolute filepaths (`file:///...` or system-specific absolute paths).

---

## 2. Directory Layout & Monorepo Configuration

*   **Do not create duplicate code**. Shared features must be put in the `/packages` folder:
    *   `/packages/ui` for shared React Tailwind components.
    *   `/packages/api` for IndexedDB helpers and network sockets.
    *   `/packages/utils` for Speech Synthesis and custom helpers.
*   **Platform shells** under `/apps` are meant only to compile the shared Next.js export for their respective native shells:
    *   `/apps/web` (Website landing/download page)
    *   `/apps/extension` (Chrome/Brave inject script)
    *   `/apps/desktop` (Tauri v2 shell)
    *   `/apps/mobile` (Capacitor shell)

---

## 3. Reference Documentation

Always consult the documentation files in the `docs` folder before proposing architecture changes:
*   [Architecture Specification](../docs/architecture.md): Monorepo code sharing patterns and data flow.
*   [Tech Stack Specification](../docs/techstack.md): Core frameworks, native platforms, and API dependencies.
*   [Website & Downloads Design](../docs/website.md): Layout and page design specifications.
*   [Functionality Folder](../docs/functionality/):
    *   [Users Features Folder](../docs/functionality/users/): Directory containing user role features.
    *   [Student/Attendee Features](../docs/functionality/users/attendees.md)
    *   [Instructor/Speaker Dashboard](../docs/functionality/users/speakers.md)
    *   [TTS Audio Routing](../docs/functionality/tts_audio.md)
    *   [AFK Detection Rules](../docs/functionality/afk_detection.md)
