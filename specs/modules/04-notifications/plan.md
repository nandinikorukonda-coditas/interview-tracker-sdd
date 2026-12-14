# Plan: 04 Notifications

- `buildRescheduleMail` in `src/lib/mailer.js` builds the interviewer mail (N1 to N4). It sets `audience: 'interviewer'`.
- New `buildCandidateRescheduleMail` in the same file builds the candidate mail (N7). It sets `audience: 'candidate'`.
- `sendMail` is the integration seam: simulated now, real backend later. It returns `status: 'sent' | 'failed'` and never throws (N6).
- New `rescheduleAndNotify(interview, reason, { interviewer, send, now })` in `src/lib/rescheduleAndNotify.js`:
  1. calls `rescheduleInterview` (module 03); if rejected, returns that result with no mails (N5)
  2. builds both mails and sends each independently; a send that fails or throws becomes `status: 'failed'` for that mail only (N6, N8)
  3. returns `{ ok, interview, oldStart, newStart, attempt, mails }`
  `send` is injectable so tests can simulate failures.
- `App.reschedule` calls `rescheduleAndNotify`, saves the interview, and adds all returned mails to the outbox.
- Tests: `notifications.test.js` (N1 to N4, N6 to N7) and `notify.test.js` (N5, N6, N8).
