# Interview Tracker

A web app for tracking interviews. HR schedules interviews, the front desk verifies candidates when they arrive, and if the interviewer isn't available on time the interview is pushed back by 15 minutes (at most 2 times) and both the interviewer and the candidate are emailed.

## Features
- **Schedule:** enter candidate, role, interviewer, date, time and duration. Overlapping slots for the same interviewer are rejected.
- **Check-in:** the front desk verifies reference code, name and email, then allows the candidate in or rejects them with a reason.
- **Reschedule:** +15 minutes, max 2 times, triggered automatically when the interviewer is busy at check-in or manually by staff.
- **Emails:** each reschedule sends one mail to the interviewer and one to the candidate (shown in the Outbox tab).

## Run it
Requires Node.js 18 or newer.

```bash
npm install
npm run dev      # start the app
npm test         # run the spec tests
npm run build    # production build
```

## Demo data
The app starts with 5 mock interviews and 4 mock interviewers. Data is saved in your browser's localStorage only. Use "Reset demo data" in the header to restore the originals.

Try check-in with reference code `INT-1001`, name `Aarav Sharma`, email `aarav.sharma@gmail.com`. Check-in opens 30 minutes before the interview time, so schedule a new interview a few minutes ahead if the demo slot has passed.

> **Mock data and simulated email only.** Do not enter real candidate data. No real emails are sent. See the non-functional requirements in the spec.

## How it is built
This project follows spec-driven development: the specs come first, tests are written from them, and the code follows.

| Read | For |
|---|---|
| [specs/SPEC.md](specs/SPEC.md) | what and why: goals, decisions, non-functional requirements |
| [specs/plan.md](specs/plan.md) | how: stack, architecture, development loop |
| [specs/tasks.md](specs/tasks.md) | status, and which rule is tested where |
| `specs/modules/` | four modules (scheduling, check-in, reschedule, notifications), each with a spec, a plan and tests |
| [CLAUDE.md](CLAUDE.md) | working rules for AI-assisted changes |

```
specs/            specs, plans, tasks and tests
src/lib/          business logic (pure functions)
src/components/   UI components
src/App.jsx       connects the UI to the logic
```

Tech: React 18, Vite, Vitest.
