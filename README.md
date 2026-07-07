# ClassAide

## Project Overview
ClassAide is an AI-powered online classroom assistant designed to enhance synchronous online learning for both attendees and speakers.

The system acts as an intelligent companion during live online classes (e.g., Zoom, Google Meet, Microsoft Teams) by listening to discussions, understanding classroom context, recording important events, and providing real-time assistance.

Unlike a traditional note-taking application, ClassAide continuously observes classroom interactions and provides contextual support throughout the meeting.

---

## Target Users
We target two main user groups:
- **Students / Attendees**: [Detailed Functionality](docs/functionality/users/attendees.md)
- **Speakers / Instructors**: [Detailed Functionality](docs/functionality/users/speakers.md)

---

## Web Presence & Downloads
Details regarding the project's website sections (Home, About) and distribution channels for various platforms (Web Extension, Windows/macOS Desktop, and Android/iOS Mobile) can be found in the [Website & Downloads Specification](docs/website.md).

---

## Primary Goals

### For Students:
- Reduce the chance of missing important lecture content.
- Provide intelligent lecture notes.
- Notify students when their attention is required.
- Help students keep track of discussions while multitasking with real-life responsibilities.

### For Speakers:
- Improve visibility into attendee engagement and activity.
- Provide real-time participant tracking and classroom analytics.
- Monitor connection latency and technical issues.

---

## AI Responsibilities
The AI should be capable of:
- Speech-to-text transcription
- Lecture summarization
- Contextual understanding
- Question detection
- Answer generation
- Reminder extraction
- Deadline extraction
- Event detection
- Notification generation

---

## Future Features
Potential future additions include:
- **LMS Integrations**: Google Classroom, Canvas, Moodle
- **Meeting Platforms**: Microsoft Teams, Zoom, Google Meet
- **AI Study Aids**: AI-generated quizzes, flashcard generation, study guides, assignment summaries, personalized revision plans
- **Accessibility**: Multilingual transcription, multilingual translation, voice cloning for accessibility

---

## Design Principles
The system should be:
- Modular
- Scalable
- AI-first
- Privacy-conscious
- Cloud-native
- Responsive
- Accessible

---

## System Architecture & Tech Stack
ClassAide is organized as a local-first **Monorepo** using `pnpm` workspaces and Turborepo. It features high UI component reuse across multiple clients (Web Extension, Windows/macOS Desktop, and Android/iOS Mobile) by wrapping a static Next.js + Tailwind CSS export inside platform-specific native shells.

*   **System Architecture**: [Architecture Specification](docs/architecture.md)
*   **Technology Stack**: [Technology Stack Details](docs/techstack.md)
*   **Web Presence & Landing Pages**: [Website & Downloads Design](docs/website.md)

---

## Important Philosophy
ClassAide is **not intended to replace students during class**.

Its purpose is to act as an intelligent classroom assistant that helps students stay informed and assists speakers with classroom awareness while promoting responsible use of AI in education.

The AI should assist learning, not encourage academic dishonesty.

---

## Current Development Stage
Concept and architecture planning.

The system should be designed with extensibility in mind so future AI capabilities can be added without major architectural changes.
