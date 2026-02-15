# Specification

## Summary
**Goal:** Build a workout activity tracker that lets each user log activities, sleep, and in-app alarms, backed by per-user persistence and a cohesive (non-blue/purple) visual theme.

**Planned changes:**
- Create backend Motoko data models and per-user (Principal-scoped) storage for activity logs, sleep logs, and alarm entries.
- Expose typed canister CRUD methods for activities, sleep logs, and alarms, scoped to the authenticated caller.
- Add frontend navigation with a persistent shell linking to Dashboard, Activities, Sleep, and Alarms.
- Implement Activities UI: list with basic filtering by type, plus add/edit form (type, date, optional start time, duration, amount/notes), including edit/delete.
- Implement Sleep UI: list and add/edit form (start/end date+time), computed sleep duration per entry, validation (end after start), and a simple recent-average summary.
- Implement Alarms UI: list and add/edit form (label, time-of-day, enabled toggle), with in-app triggering (while open) that plays a sound and shows a stop/dismiss dialog, and clear messaging that alarms may not trigger if the app is closed.
- Connect all frontend CRUD flows to the canister via React Query with loading states, error states, and post-mutation refresh/optimistic behavior.
- Apply a consistent, distinctive visual theme across the app shell and core components using a primary palette that is not blue/purple.

**User-visible outcome:** Users can navigate a dashboard and record/edit/delete their activities and sleep logs (with computed durations and a simple summary), manage alarms (enable/disable), and receive an audible alert plus a modal to stop/dismiss when an alarm triggers while the app is open.
