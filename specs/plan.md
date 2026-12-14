# Overall Plan: Interview Tracker

How we build what `SPEC.md` describes. Module-level detail is in `modules/*/plan.md`.

## 1. Stack
| Concern | Choice | Why |
|---|---|---|
| UI | React 18 + Vite | requested; fast dev loop |
| Logic | Plain JS modules in `src/lib/` | pure functions, easy to test |
| Tests | Vitest | works with Vite, runs in about 2 s |
| Storage | localStorage via `useStore` | mock data only, no backend in v1 |
| Email | Simulated (`sendMail` in `mailer.js`) | swap for a real API later |

## 2. Architecture rule
**Logic is pure and lives in `src/lib/`. `App.jsx` only wires UI to logic.**
- `lib` functions take data in and return a result. They never touch React, localStorage or the clock directly (the clock is passed in as `now`).
- `App.jsx` calls them, saves the result, shows messages and sends mail.
- This is why every rule in the specs can be tested without a browser.

## 3. Folder map
```
specs/
  SPEC.md                  overall spec (what and why)
  plan.md                  this file (how)
  tasks.md                 ordered checklist + traceability
  modules/NN-name/         spec.md, plan.md, <name>.test.js
  modules/_fixtures.js     shared test data and fixed clock
src/
  lib/                     scheduling.js, checkin.js, reschedule.js, mailer.js, rules.js, useStore.js, mockData.js
  components/              ScheduleForm, InterviewList, CheckIn, Outbox
  App.jsx                  wiring
```

## 4. Module dependencies
```
01 scheduling ─┐
               ├─> rules.js (constants, hasConflict, verifyCandidate)
02 check-in ───┤
               └─ RESCHEDULE outcome ─> 03 reschedule ─> 04 notifications
manual "Interviewer delayed" button ───> 03 reschedule ─> 04 notifications
```
Build order: 01, then 03, then 04, then 02, because check-in depends on reschedule and notifications.

## 5. Flow: check-in with a busy interviewer
1. Front desk submits code, name and email.
2. `decideCheckIn` returns `REJECTED`, `ALLOWED`, `RESCHEDULE` or `ESCALATE`.
3. On `RESCHEDULE`, `App.reschedule` calls `rescheduleInterview`, saves the new interview, builds and sends the mail, and adds it to the outbox.
4. The desk is shown a message for the outcome.

## 6. Development loop (every change)
1. Change the spec rule (or add one) with an ID.
2. Add or update the test that starts with that ID. Run `npm test` and confirm it fails.
3. Change the code until `npm test` passes.
4. Run `npm run build`.
5. Tick the task in `tasks.md`.

## 7. Extension points
- Real email: replace the body of `sendMail`, keep the `{ status: 'sent' | 'failed' }` contract (N6).
- Real database: replace `useStore`; `lib` functions stay unchanged.
- Cascading reschedules (decision D4): new rule in module 03, new tests first.

## 8. Quality gates
- `npm test` passes, every rule ID has at least one test or a marked manual check.
- `npm run build` succeeds.
- No business rule lives in a component.
