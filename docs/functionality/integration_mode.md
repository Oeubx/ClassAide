# ClassAide - Integration Mode (Chrome Extension & Mobile App)

This document describes how ClassAide integrates with target meeting platforms like Google Meet and Zoom on desktop and mobile environments.

## Desktop: Chrome Extension
For desktop users, ClassAide runs as a Google Chrome Extension that injects scripts directly into active Zoom or Google Meet web pages.

### 1. Architecture
- **Content Scripts**: Injected into domains matching `meet.google.com/*` or `*.zoom.us/*`. They interact with the page's Document Object Model (DOM) to capture chat history, read user statuses, and track events.
- **Background Script (Service Worker)**: Coordinates WebSockets communication between the injection environment and the ClassAide local database or server.
- **Side Panel / Overlay Popup**: Renders the floating interactive notes, transcription viewing window, and Text-to-Speech settings directly alongside the active meeting tab.

### 2. Integration Features
- **Meeting State Scraping**: Detects who is speaking, who raises hands, and when chat messages are sent by observing DOM nodes.
- **Audio Interception**: Taps into the page’s Audio Elements to support transcription and audio overlays.

---

## Mobile: Native Application (APK / IPA)
For mobile platforms (Android and iOS), ClassAide runs as a standalone built-in application.

### 1. Integration Strategies
- **In-App Webview**: Loads the web-based meeting platform inside a secure mobile container, allowing ClassAide overlay controls to sit on top of the webview.
- **SDK Integration**: Utilizes the official Zoom Meeting SDK or Google Meet API inside the app to render native meeting UI with ClassAide elements integrated directly into the layout.

### 2. Mobile Features
- **Vibration Alerts**: Triggers native hardware vibration when the student's name is called.
- **Overlay Widgets**: Uses system alert window permissions (on Android) to draw the transcription/notes overlay on top of other running apps.
