# ClassAide Shared Packages

This directory contains the shared libraries and reusable packages utilized across the ClassAide clients (Website, Browser Extension, Desktop App, and Mobile App).

Using these shared packages prevents code duplication and ensures that design changes and local storage schemas remain uniform.

---

## Workspace Modules

### 1. `packages/ui`
*   **Purpose**: Design system, visual styles, and UI layout components.
*   **Technologies**: React, TypeScript, Tailwind CSS.
*   **Key Contents**: Buttons, form inputs, modal dialogs, and the floating meeting overlay interface.

### 2. `packages/api`
*   **Purpose**: Client storage adapters and WebSocket communication logic.
*   **Key Contents**:
    *   localForage wrappers configuring IndexedDB for local notes caching.
    *   WebSocket helper methods to stream microphone audio for local transcriptions.

### 3. `packages/utils`
*   **Purpose**: Standalone utilities and hardware bridge controllers.
*   **Key Contents**:
    *   Text-to-Speech (TTS) configuration bindings calling `window.speechSynthesis`.
    *   General helper utilities (time formatters, word highlight triggers).

---

## Importing Shared Packages

Inside any application (e.g. `apps/web/package.json`), import these modules as workspace dependencies:

```json
"dependencies": {
  "@classaide/ui": "workspace:*",
  "@classaide/api": "workspace:*",
  "@classaide/utils": "workspace:*"
}
```
