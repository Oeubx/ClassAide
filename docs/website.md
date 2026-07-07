# ClassAide - Website & Downloads Specification

This document details the requirements, design direction, and platform options for the ClassAide web presence. The website serves as the primary gateway for introducing the project, sharing its philosophy, and distributing the ClassAide clients across various web, desktop, and mobile platforms.

---

## 1. Design & Aesthetic Direction

To align with modern web design standards and appeal to both students and instructors, the ClassAide website should follow these design principles:
- **Visual Style**: Sleek dark mode by default, utilizing a premium and harmonious color palette (e.g., deep space grays, indigo highlights, and soft teal accents).
- **Interactive Elements**: Micro-animations for button hovers, dynamic card reveals, and a visual demo simulating real-time transcript overlays.
- **Responsive Layout**: Mobile-first responsive design using modern layout systems (CSS Grid and Flexbox) to look stunning on phones, tablets, and wide desktop displays.
- **Typography**: Clean, premium sans-serif typography (e.g., *Inter* or *Outfit* via Google Fonts).

---

## 2. Page Structure & Details

The website is divided into three primary sections: **Introduction (Home)**, **About**, and **Downloads**.

### A. Introduction / Home Page
The landing page introduces ClassAide's value proposition and core features.

*   **Hero Section**:
    *   **Tagline**: *"Your Intelligent AI Classroom Companion"*
    *   **Sub-tagline**: *ClassAide helps students stay engaged and instructors monitor classroom dynamics in real-time without invasive tracking.*
    *   **Call-to-Action (CTA)**: Prominent buttons to "Get Extension / App" (links to Download page) and "Try Online Web App" (for browser-only access).
    *   **Hero Graphic**: An interactive mock-up of an online lecture (e.g., Zoom/Google Meet) displaying the semi-transparent ClassAide overlay showing real-time notes and transcription.
*   **Dual Audience Showcase**:
    *   **For Students**: Highlight student tools like the *Interactive Notes Overlay*, *Smart QA Engine (RAG)*, *Smart Attention Alerts*, and *Text-to-Speech (TTS) Recitation*.
    *   **For Instructors**: Highlight speaker tools like the *Classroom Analytics Dashboard*, *Participant Activity Queue*, and *Connection Latency Monitor*.
*   **Live Preview / Interactive Demo**:
    *   A miniature mock chat/transcript panel where users can type a sentence and see how ClassAide instantly generates structured notes or answers questions using simulated RAG.

### B. About Page
The About page provides context on why ClassAide exists, its philosophy, and its future direction.

*   **Our Mission**: To bridge the gap in online learning by reducing distractions for students and providing teachers with healthy engagement insights.
*   **Core Philosophy (Academic Integrity & Privacy)**:
    *   ClassAide is *not* an auto-pilot to replace student attendance. It is designed to assist learning, not encourage academic dishonesty.
    *   **Privacy-First Commitment**: Clear disclosure that ClassAide does *not* log keystrokes, record screens, or use webcam video processing. All basic AFK tracking is local, transient, and summarized only for session analytics.
*   **Future Roadmap**:
    *   Integration with Learning Management Systems (LMS) like Canvas, Google Classroom, and Moodle.
    *   Support for automated study aid generation (AI flashcards, study guides, and custom quizzes).
    *   Accessibility features (multilingual transcription/translation and voice cloning options).

### C. Download Page
The Download page detects the visitor's operating system and web browser to highlight the recommended version, while showing all download options clearly categorized by platform.

---

## 3. Platform Download Options & Technical Details

ClassAide supports a wide range of platforms to ensure seamless integration regardless of the user's device.

```mermaid
graph TD
    A[ClassAide Website] --> B(Web Extension)
    A --> C(Desktop Installation)
    A --> D(Mobile Installation)

    B --> B1[Chrome / Brave Extension]
    
    C --> C1[Windows Installer .msi / .exe]
    C --> C2[macOS Bundle .dmg]
    
    D --> D1[Android App .apk / Play Store]
    D --> D2[iOS App App Store]
```

### 1. Web Extension (Chrome & Brave)
The browser extension is the recommended client for desktop users joining meetings via web applications (Google Meet or Zoom Web Client).

*   **Supported Browsers**: Google Chrome, Brave, Edge, and other Chromium-based browsers.
*   **Download Format**: Link to the *Chrome Web Store* or direct download of the packaged extension folder (`.zip`) for manual developer-mode installation.
*   **Technical Highlights**:
    *   Injects content scripts into `meet.google.com/*` and `*.zoom.us/*` to overlay notes on top of the web UI.
    *   Captures remote audio elements for live transcription.
    *   Communicates with the background service worker via Chrome Extension messaging APIs.
*   **Installation Instructions**: Simple 3-step setup guide with screenshots showing how to pin the extension and grant page permissions.

### 2. Desktop Application (Windows & macOS)
For users who prefer a dedicated workspace, or join meetings via native desktop applications (like the Zoom desktop client or MS Teams app), the Desktop Application runs as a system-level companion.

*   **Windows Version**:
    *   **Download Format**: `.msi` (installer) or standalone `.exe`.
    *   **Architecture**: Built using Electron or Tauri, wrapping the Next.js frontend with local service hooks.
    *   **Native Windows Integration**: Utilizes Windows Notification Center for alerts, supports system tray minimized state, and implements global hotkeys (e.g., `Win + Shift + C` to toggle notes overlay).
*   **macOS Version**:
    *   **Download Format**: `.dmg` (disk image) or `.pkg` package.
    *   **Architecture**: Universal binary supporting both Apple Silicon (M1/M2/M3/M4) and Intel chips.
    *   **Native macOS Integration**: Supports macOS System Notifications, resides in the Menu Bar, and requests native Accessibility Permissions to handle overlay rendering over Zoom/Teams desktop apps.
*   **Advanced Audio Routing**:
    *   Includes a virtual audio driver or routes system loopback audio to feed the speaker's voice directly into ClassAide's transcription engine.

### 3. Mobile Application (Android & iOS / iPhone)
For students on the go or using tablets/phones to attend lectures, native mobile applications provide optimized UI layouts and native hardware feedback.

*   **Android Version**:
    *   **Download Format**: Link to the *Google Play Store* and direct `.apk` installation package for sideloading.
    *   **Native Features**:
        *   Requests "Display over other apps" permission to render a floating transcription bubble.
        *   Supports native haptic feedback (vibrates when the user's name is mentioned in call).
*   **iOS / iPhone Version**:
    *   **Download Format**: Link to the *Apple App Store*.
    *   **Native Features**:
        *   Utilizes Apple Push Notification service (APNs) for real-time attention alerts.
        *   Uses iOS Picture-in-Picture (PiP) or native widgets to keep notes visible while switching between apps.
*   **Shared Mobile Engine**:
    *   Loads meetings via an In-App WebView or integrates official meeting SDKs (Zoom Meeting SDK / Google Meet API) to run the classroom directly inside ClassAide.
