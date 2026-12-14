# 01 Scheduling (G1, G2)

HR enters interview details and the system stores them.

## Rules
- **S1** candidate name, email, role, interviewer, start and duration are all required.
- **S2** candidate email must be a valid address.
- **S3** duration must be at least 15 minutes.
- **S4** start must not be in the past.
- **S5** the interviewer must not already have an active interview (`scheduled`, `allowed`, `in-progress`) overlapping the new slot.
- **S6** each interview gets a unique reference code `INT-####`.
- **S7** a new interview starts as `scheduled`, `rescheduleCount = 0`, `originalStart = start`, with one history entry.
- **S8** (manual) interviews survive a page refresh (localStorage).

## Acceptance scenarios
- Given a valid form, when HR submits, then the interview appears in the list with a reference code.
- Given Rahul has 10:00-10:45, when HR books Rahul at 10:30, then an overlap error is shown and nothing is saved.
- Given the form is submitted, when the page is refreshed, then the interview is still listed.

## Error codes
`MISSING_FIELD`, `INVALID_EMAIL`, `INVALID_DURATION`, `PAST_TIME`, `CONFLICT`
