# 02 Check-in (G3)

The front desk verifies an arriving candidate and allows them in.

## Rules
- **C1** the candidate is identified by reference code, full name and email (case-insensitive, trimmed).
- **C2** unknown code, name mismatch and email mismatch are each rejected with a distinct reason.
- **C3** cancelled, completed or already checked-in interviews are rejected.
- **C4** an interview on a different day is rejected.
- **C5** check-in earlier than 30 minutes before `start` is rejected.
- **C6** check-in after the slot ends (`start + duration`) is rejected.
- **C7** if the interviewer has another interview `in-progress` and the candidate has fewer than 2 reschedules, the outcome is `RESCHEDULE`.
- **C8** same situation but 2 reschedules already used: outcome is `ESCALATE`.
- **C9** otherwise the outcome is `ALLOWED` and the candidate is told the interviewer's room.

## Acceptance scenarios
- Given valid details 10 min before the slot and a free interviewer, then the desk sees "allowed" and the room.
- Given valid details but the interviewer is busy, then the candidate is asked to wait and a reschedule happens (see module 03).

## Outcomes
`ALLOWED`, `REJECTED` (with `reason`), `RESCHEDULE`, `ESCALATE`
