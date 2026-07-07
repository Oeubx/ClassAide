# ClassAide - Technology Stack

This document details the software libraries, frameworks, runtime engines, and platform bridges utilized to build the ClassAide suite.

---

## 1. Core Frontend (Shared App UI & Logic)

The primary user interface, speech routing, and annotation workflows are built using:

*   **Framework**: **Next.js 14+ (React, TypeScript)**.
    *   *Build Output*: Configured to use static exports via `output: 'export'` in `next.config.js`. This compiles the entire frontend into static assets (`out/` folder containing index.html, JS, and CSS) that can be loaded locally by client containers.
*   **Styling**: **Tailwind CSS**. Provides rapid, utility-first styling configured with responsive parameters for mobile, extensions, and desktop.
*   **State Management**: **Zustand**. A lightweight, hook-based, local-first state manager. It handles meeting status, active transcripts, and TTS configs.
*   **Database (Local)**: **IndexedDB** wrapped in **localForage**. This ensures persistent storage of session notes and transcripts directly on the user's hard drive or browser sandbox.
*   **Text-to-Speech (TTS)**: **Web Speech API (`window.speechSynthesis`)**. Synthesizes typed recitations locally without external API dependencies.

---

## 2. Desktop Shell (Tauri v2)

For Windows and macOS standalone companions, the static React build is loaded inside Tauri:

*   **Language**: **Rust** (Backend) + **TypeScript** (Frontend bridge).
*   **Render Engine**: OS native webviews:
    *   *Windows*: WebView2 (Chromium).
    *   *macOS*: WebKit (Safari).
*   **Key Dependencies (Rust Crates)**:
    *   `tauri` (v2 core system binder).
    *   `cpal` (Cross-Platform Audio Library) for recording system and microphone audio streams.
    *   `tauri-plugin-notification` (triggers OS notifications when attention is flagged).
    *   `tauri-plugin-shell` (opens browser links securely).

---

## 3. Mobile Shell (Capacitor)

For Android and iOS, Capacitor wraps the static React build, exposing native system layers via simple JavaScript bindings:

*   **Runtime Shell**: **Capacitor CLI & Core Runtime**.
*   **Native Packages**:
    *   *Android*: Gradle build targeting Android SDK 34 (Java/Kotlin).
    *   *iOS*: Xcode build targeting iOS 15.0+ (Swift).
*   **Plugins**:
    *   `@capacitor/local-notifications`: Emits native pushes without remote servers.
    *   `@capacitor/haptic`: Vibrates Android and iPhone devices when the user's name is flagged.
    *   `@capacitor/device`: Queries device metadata and battery status.

---

## 4. Browser Extension (Manifest V3)

The browser extension injects ClassAide into web-based meetings:

*   **Standard**: **Manifest V3** (Chrome, Brave, Edge).
*   **APIs**:
    *   `chrome.runtime`: Passes messages between injected scripts, side panels, and the service worker.
    *   `chrome.storage.local`: Caches session state.
    *   `chrome.tabs`: Identifies and manages Google Meet and Zoom tabs.
    *   `chrome.sidePanel`: Opens the notes panel alongside the main active browser window.
*   **Audio Routing**: **Web Audio API** (`AudioContext`, `MediaStreamAudioSourceNode`) to intercept and combine speech synthesizers with active meeting elements.
