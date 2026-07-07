# ClassAide - Speaker / Instructor Functionality

This document outlines the detailed features designed for speakers, professors, and instructors to manage meeting flow, monitor participant engagement, and track classroom dynamics.

## Core Features

### 1. Participant Activity Tracking
Provides a granular history of participant engagement and interactions. Tracks the following actions per attendee:
- **Chatbox Activity**: Logs when an attendee sends a text message in the chatbox, including the message content and timestamp.
- **Hand Raising Queue**: Logs hand-raise events in sequential order, maintaining a queue so the speaker knows who raised their hand first, second, etc.
- **Microphone Activity**: Tracks microphone toggle frequency and duration (e.g., who frequently opened their mic or contributed verbally).
- **Attendance Log (Arrival & Departure)**: Records the exact timestamps of when an attendee joins and leaves the session.
- **AFK (Away From Keyboard) Detection**: Flags attendees who seem inactive based on lack of user input, minimized/inactive tabs, or mute status over a specified duration.

### 2. User Connection Latency Window
Monitors technical connection health to help the speaker differentiate between disengagement and connection issues:
- **Real-Time Latency Tracking**: Displays individual participant connection latency (RTT) and packet loss.
- **Lag Indicators**: Flags users experiencing unstable connections, high latency, or packet loss so the speaker knows why they might not be responding.

### 3. Classroom Analytics Dashboard
Aggregates all of the tracked interaction metrics into a clean visual dashboard:
- **Engagement Logs**: Visual timeline showing hand raises, chats, and mic activations.
- **Connection Health Grid**: Real-time grid of all participants showing latency status (Good, Fair, Lagging, Disconnected).
- **Session Reports**: Exportable reports listing arrival/departure times, mic/chat activity counts, and AFK flag durations.
