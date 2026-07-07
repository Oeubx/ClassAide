# ClassAide Applications

This directory contains the entry points, client configurations, and platform builds for all ClassAide distributions.

Each folder under `apps/` represents a target client build. They pull layouts and logic from `/packages` and compile them into native formats.

---

## Application Profiles

### 1. `apps/web`
*   **Target**: Static website and downloads landing page.
*   **Technologies**: Next.js (Static HTML export).
*   **Role**: Introduces the project and hosts manual installer downloads.

### 2. `apps/extension`
*   **Target**: Chrome & Brave Browser Extension (Manifest V3).
*   **Technologies**: TypeScript, Chrome Extension APIs.
*   **Role**: Injects overlays directly into active Google Meet or Zoom web calls.

### 3. `apps/desktop`
*   **Target**: Windows & macOS standalone application.
*   **Technologies**: Tauri v2 (Rust shell) + Vite React frontend.
*   **Role**: Serves as a desktop companion that handles native audio capture.

### 4. `apps/mobile`
*   **Target**: Android & iOS native application.
*   **Technologies**: Capacitor wrapper (Java/Swift builds) + Vite React frontend.
*   **Role**: Provides mobile alerts, name mentions, and offline note-taking.

---

## Running and Building

We use **Turborepo** to build or dev all applications from the root directory.

### Build All Applications
```bash
pnpm build
```

### Dev a Specific App (e.g. Desktop)
```bash
pnpm --filter desktop dev
```
