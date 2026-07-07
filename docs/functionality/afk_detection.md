# ClassAide - Basic AFK (Away From Keyboard) Detection

This document describes the design and metrics for basic, non-invasive AFK detection.

## Core Design Principles
The goal is to provide speakers with high-level awareness of student presence and connectivity, **not** to implement invasive surveillance. All tracking is local to the active meeting environment.

---

## Detection Metrics & Event Triggers

### 1. Tab Focus & Page Visibility
- **Mechanism**: Monitors whether the meeting tab is active or minimized using the browser's Page Visibility API.
- **Implementation**:
  ```javascript
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      // Start inactive timer
    } else {
      // User returned, reset timer
    }
  });
  ```

### 2. Basic Idle State Detection
- **Mechanism**: Listens for user interactions within the meeting application window.
- **Triggers**:
  - `mousemove` (mouse movements)
  - `keydown` (keypresses inside the chat or interactive elements)
  - `scroll` (scrolling page/chat)
- **Idle Threshold**: If no activity is detected for a configurable duration (default: **5 minutes**), the attendee is flagged as Idle.
- **Reset**: Any interaction resets the idle timer.

### 3. Application Mute and Camera State
- **Mechanism**: Integrates with the platform's state to check if the attendee's microphone and camera are turned off during periods of zero movement.

---

## Privacy Guidelines & Restrictions
To maintain user privacy and trust:
- **No Keystroke Logging**: The system only tracks *that* a key was pressed to reset the idle state, never *which* key was pressed.
- **No Screen Recording**: Screen contents are never captured for AFK detection.
- **No Video Processing**: No facial detection or webcam eye-tracking is utilized.
- **Data Retention**: AFK events are summarized at the end of the session and are not stored indefinitely.
