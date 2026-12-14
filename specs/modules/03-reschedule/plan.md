# Plan: 03 Reschedule

- New pure function `rescheduleInterview(interview, reason, now)` in `src/lib/reschedule.js`. It returns a new interview object and does not mutate the input.
- `App.reschedule` calls it, saves the returned interview, then hands `oldStart`, `newStart` and `attempt` to module 04 for the email.
- The "Interviewer delayed" button and the check-in auto-reschedule both go through this one function (R7).
- Tests: `reschedule.test.js` (R1 to R7).
