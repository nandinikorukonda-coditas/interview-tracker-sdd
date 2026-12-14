# Plan: 02 Check-in

- `verifyCandidate` in `src/lib/rules.js` covers C1 to C6 (add C6, the late check, which does not exist yet).
- New `decideCheckIn(interviews, form, now)` in `src/lib/checkin.js` wraps it and adds the busy-interviewer logic (C7 to C9). It is pure and returns the outcome; it changes nothing.
- `App.checkIn` calls `decideCheckIn`, then acts on the outcome: set status to `allowed`, or call module 03's reschedule, or show the escalation message.
- Tests: `checkin.test.js` (C1 to C9).
