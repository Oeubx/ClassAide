# ClassAide - Text-to-Speech (TTS) Audio Routing

This document details the implementation of the Text-to-Speech (TTS) feature for quiet recitation under **Option A** (Browser-Native TTS).

## Core Concept
Attendees who are unable or hesitant to speak aloud can type their input and have the system speak on their behalf. ClassAide utilizes the browser-native Web Speech API (`window.speechSynthesis`) to synthesize text into spoken audio.

---

## User Scenarios

### Scenario 1: Microphone/Physical Circumstances
- **Description**: The attendee is in a noisy environment (e.g., public transport, coffee shop), has no working microphone, or has background noise restrictions.
- **Workflow**: 
  1. The attendee types their recitation message into the ClassAide input field.
  2. The attendee triggers "TTS Speak".
  3. The browser synthesizes the text into audio and outputs it to the call.

### Scenario 2: Social/Speaking Anxiety
- **Description**: The attendee knows the answer and wants to participate/recite, but experiences extreme anxiety or hesitancy to speak up.
- **Workflow**:
  1. The attendee drafts their response at their own pace.
  2. The attendee clicks the recite button.
  3. The assistant speaks the response using a natural, clear synthesized voice, ensuring participation without stress.

---

## Technical Implementation Details

### 1. Synthesis Engine (`SpeechSynthesis`)
- Uses the native browser speech engine:
  ```javascript
  const utterance = new SpeechSynthesisUtterance("Hello, I am reciting.");
  utterance.voice = window.speechSynthesis.getVoices().find(voice => voice.lang === 'en-US');
  utterance.pitch = 1.0;
  utterance.rate = 1.0;
  window.speechSynthesis.speak(utterance);
  ```
- **Customization Settings**: Users can configure voice language/accent, gender, pitch, and speed.

### 2. Audio Routing to Meeting Platforms
Since browser-native `speechSynthesis` outputs to the local system audio output by default, routing it to the remote participants requires one of the following methods depending on the environment:

- **Chrome Extension (WebRTC Injection)**:
  - Capture the generated audio stream from the browser node using Web Audio API (`createMediaStreamDestination()`).
  - Merge the synthesized audio node into the virtual microphone stream sent to Google Meet / Zoom.
- **System-level Audio Routing (Mobile/APK)**:
  - Route the synthesized audio stream into the application's WebRTC outgoing audio track.
