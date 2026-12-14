# 03 Reschedule (G4)

When the interviewer cannot take the interview on time, it moves by 15 minutes, at most 2 times.

## Rules
- **R1** a reschedule moves `start` forward by exactly 15 minutes.
- **R2** at most 2 reschedules per interview.
- **R3** a third attempt is rejected (`LIMIT_REACHED`) and the interview is left unchanged.
- **R4** only `scheduled` or `allowed` interviews can be rescheduled (`INVALID_STATUS` otherwise).
- **R5** `originalStart` never changes; a history entry records the reason and attempt number.
- **R6** `rescheduleCount` increases by 1 and `status` is unchanged.
- **R7** automatic (busy at check-in) and manual (staff button) reschedules share the same counter.

## Acceptance scenarios
- Given 10:00 and 0 reschedules, when the interviewer is delayed, then the interview is at 10:15 (1/2).
- Given 2 reschedules used, when staff clicks the button again, then it is disabled / rejected.

## Result
`{ ok: true, interview, oldStart, newStart, attempt }` or `{ ok: false, error }`
