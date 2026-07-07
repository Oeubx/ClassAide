# ClassAide - Attendee / Student Functionality

This document outlines the detailed features designed for students and meeting attendees using ClassAide.

## Core Features

### 1. Live Transcription & Interactive Notes Overlay
- **Real-Time Transcription**: Transcribes the ongoing meeting/lecture in real time.
- **Overlay Notes Widget**: A semi-transparent overlay that displays real-time transcriptions and summaries.
- **Active Interactions**:
  - **Viewing**: Real-time structured display of notes.
  - **Searching**: Full-text search of current and past transcripts/summaries during the meeting.
  - **Editing**: Users can manually correct, annotate, or expand on the AI-generated notes in real time.

### 2. Smart QA Engine (Question & Recitation Assistance)
- **Remark & Question Capture**: Instantly records specific questions, prompts, or remarks from the lecture.
- **Note Querying (RAG)**: Query the meeting's previously captured notes to locate the answer.
- **Web Search**: If the answer is not in the notes, trigger a real-time internet search to retrieve an answer immediately.

### 3. Smart Attention Alerts (User Choice)
- Alerts the user when the speaker calls their name, attendance is checked, or key events occur.
- **Customizable Alerts**: The user can choose and configure how they are notified:
  - Sound alerts (custom tones/volume)
  - Desktop / push notifications
  - Visual prompts / screen flashing
  - Device vibration (for supported devices)

### 4. Text-to-Speech (TTS) Recitation
Designed for attendees who cannot speak directly. When triggered, the assistant reads out the user's typed input:
- **Scenario A: Microphone Limitations**: The user is in a noisy environment or has hardware issues and cannot open their mic.
- **Scenario B: Anxiety & Hesitation**: The user wants to participate and recite but feels anxious or afraid of speaking up.
- **Features**: Customizable voice settings, volume, and text pre-typing options.
