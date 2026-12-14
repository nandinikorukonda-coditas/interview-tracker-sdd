# Tasks

Legend: [x] done, [ ] to do. Each task points to the rule IDs it covers.

## Phase 0: Foundation
- [x] T01 Vite + React project, mock data, localStorage store
- [x] T02 Vitest set up, `npm test` script, shared fixtures with a fixed clock
- [x] T03 Write `SPEC.md`, `plan.md`, and four module specs and plans

- [x] T04 Add `CLAUDE.md` (SDD rules for every session) and non-functional requirements NF1 to NF8 in `SPEC.md`

- [x] T05 Add `README.md` as the repo front page (summary, how to run, link to specs)

## Phase 1: Modules (tests first, then code)
- [x] T10 Scheduling: `createInterview` (S1 to S7)
- [x] T11 Reschedule: `rescheduleInterview` (R1 to R7)
- [x] T12 Notifications: `buildRescheduleMail`, `sendMail` returns sent/failed (N1 to N4, N6)
- [x] T13 Check-in: `decideCheckIn` and the late-arrival rule (C1 to C9)

## Phase 2: Wiring
- [x] T20 `App.jsx` uses `createInterview`, `rescheduleInterview`, `decideCheckIn`
- [x] T21 UI shows a failed-email message when `sendMail` returns `failed`
- [x] T22 Extract "reschedule, then send mails" from `App.jsx` into `src/lib/rescheduleAndNotify.js` (N5)
- [x] T23 Tests for T22: two mails per reschedule, none when rejected, failed or throwing send does not block the other mail or undo the reschedule (N5, N6, N8)
- [x] T24 Decision D6 changed to "email the interviewer and the candidate": candidate mail builder, N7 and N8 rules, tests first, Outbox shows the audience

## Phase 3: Decisions and verification
- [ ] T30 Owner confirms or changes decisions D1 to D5 and D7 in `SPEC.md` (D6 is confirmed); spec first, then tests, then code
- [ ] T31 Manual check S8: add an interview, refresh the page, it is still listed
- [ ] T32 Manual check in the browser: full flow of check-in, busy interviewer, reschedule twice, third attempt blocked, two mails in Outbox
- [ ] T34 Show a short notice in the UI that data is stored only in this browser and emails are simulated (NF2, NF3)
- [ ] T35 Check NF5 in the browser: keyboard-only use of all four screens, no meaning carried by colour alone (status badges already show text)
- [ ] T33 Automate the acceptance scenarios as end-to-end tests (for example Playwright), starting with T32

## Traceability: rule to test to code
| Rules | Test file | Code |
|---|---|---|
| S1 to S7 | `modules/01-scheduling/scheduling.test.js` | `src/lib/scheduling.js` |
| S8 | manual (T31) | `src/lib/useStore.js` |
| C1 to C9 | `modules/02-checkin/checkin.test.js` | `src/lib/checkin.js`, `src/lib/rules.js` |
| R1 to R7 | `modules/03-reschedule/reschedule.test.js` | `src/lib/reschedule.js` |
| N1 to N4, N6, N7 | `modules/04-notifications/notifications.test.js` | `src/lib/mailer.js` |
| N5, N6, N8 | `modules/04-notifications/notify.test.js` | `src/lib/rescheduleAndNotify.js` |
