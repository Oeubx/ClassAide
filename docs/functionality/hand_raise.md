# ClassAide - Hand Raising (Future Implementation Idea)

This document notes the future direction and concepts for hand-raise queue integration.

## Concept Overview
To help speakers coordinate class participation, ClassAide will track attendee hand-raising events and display them chronologically on the speaker's dashboard.

---

## Future Goals & Features
- **Chronological FIFO Queue**: Maintain a sorted list of who raised their hand first, second, etc., so speakers know who to call on.
- **Auto-Clearing Queue**: Automatically remove an attendee from the hand-raise queue when they open their mic or when the speaker dismisses them.
- **Cross-Platform Event Hooking**:
  - Google Meet: Scrape and monitor DOM changes for the hand-raise button and hand-raised icons.
  - Zoom: Listen to hand-raise webhook events or SDK events.
