# Interview Tracker: Overall Spec

## 1. Problem statement
The company hires for several roles and runs many interviews. HR needs one place to record who is being interviewed, by whom and when. At the door, the front desk must verify that an arriving person is expected before letting them in. If the interviewer is busy or late, the interview is pushed back by 15 minutes (at most 2 times) and the interviewer is emailed about it.

## 2. Goals
| ID | Goal | Module |
|----|------|--------|
| G1 | Interface to enter interview data | 01-scheduling |
| G2 | Data is stored correctly | 01-scheduling (+ store) |
| G3 | Arriving candidate is verified and allowed in | 02-checkin |
| G4 | If interviewer can't take it on time, reschedule +15 min, max 2 times | 03-reschedule |
| G5 | Interviewer is emailed on every reschedule | 04-notifications |

## 3. Actors
- **HR / coordinator:** schedules interviews, marks interviewer delays.
- **Front desk:** verifies candidates at check-in.
- **Interviewer:** conducts the interview, receives reschedule emails.
- **Candidate:** arrives with reference code, name and email.

## 4. Scope
In: React UI, mock data, localStorage persistence, simulated email outbox.
Out (v1): real email delivery, login/roles, real database, calendar sync, cascading reschedules of the interviewer's later interviews.

## 5. Data model
Interview: `id, code (INT-####), candidate, candidateEmail, role, interviewerId, start, originalStart, duration (min), rescheduleCount, status, history[]`
Interviewer: `id, name, email, dept, room`
Mail: `id, sentAt, to, subject, body, status ('sent'|'failed')`

### Status flow
```
scheduled -> allowed -> in-progress -> completed
scheduled -> cancelled
allowed   -> cancelled
```
A reschedule changes `start` and `rescheduleCount`, never `status`.

## 6. Global constants
`EXTENSION_MIN = 15`, `MAX_RESCHEDULES = 2`, `EARLY_ARRIVAL_MIN = 30` (all in `src/lib/rules.js`).

## 7. Decisions (assumptions to confirm)
| ID | Decision |
|----|----------|
| D1 | A reschedule is triggered automatically when the candidate checks in while the interviewer has another interview in progress, or manually by staff ("Interviewer delayed"). Both share one counter. |
| D2 | After 2 reschedules no further extension is possible. The interview is NOT cancelled; the desk is told to escalate to HR. |
| D3 | Only interviews in status `scheduled` or `allowed` can be rescheduled. |
| D4 | The rescheduled slot is not checked for clashes with the interviewer's later interviews (no cascading in v1). |
| D5 | Check-in is open from 30 min before `start` until the slot ends (`start + duration`). |
| D6 | Every reschedule sends two emails: one to the interviewer and one to the candidate (using the candidate email stored on the interview). Confirmed by the owner. The candidate email shows only the old and new time, never the internal reason or the reschedule count. |
| D7 | Verification = reference code + full name + email, case-insensitive, trimmed. |

## 8. Non-functional requirements
Each has an ID. "Check" says how it is verified.

| ID | Requirement | Check |
|----|-------------|-------|
| NF1 | **Personal data.** Candidate names and emails are personal data. v1 uses fake mock data only. No real candidate data may be entered, committed, or used in tests or screenshots until there is a backend with access control. | Review (see CLAUDE.md "Definition of done") |
| NF2 | **Storage.** Data lives in the browser's localStorage on one machine. It is not shared, not encrypted and not backed up. The UI states this. "Reset demo data" clears it. | Manual |
| NF3 | **Email.** v1 never sends real email. The Outbox is a simulation. No SMTP credentials or API keys may be added to the frontend code. Real sending needs a backend (see `plan.md` section 7). | Review |
| NF4 | **Browsers.** Latest two versions of Chrome, Edge, Firefox and Safari, on desktop. Mobile is not a goal in v1. | Manual |
| NF5 | **Accessibility.** Every form field has a visible label, the app is fully usable by keyboard, and outcomes (allowed, rejected, busy) are shown as text, not by colour alone. | Manual |
| NF6 | **Time.** All times are stored as ISO strings and shown in the user's local time zone. Check-in rules use the local calendar day (C4). | Unit tests use a fixed clock |
| NF7 | **Performance.** Lists up to 500 interviews render without noticeable delay. | Manual |
| NF8 | **Auditability.** Every status change and reschedule adds a history entry with a timestamp. | Tests R5, S7 |

## 9. Workflow and traceability
Read order: this file (what), `plan.md` (how), `tasks.md` (status and rule-to-test-to-code map).
1. Each module has `spec.md` (numbered rules), `plan.md` (how to build), and a test file.
2. Every test name starts with its rule ID, for example `R2: ...`.
3. Tests are written before the code. A module is done when all its tests pass and the UI behaviour matches its acceptance scenarios.
4. Behaviour changes start in the spec, then tests, then code.
