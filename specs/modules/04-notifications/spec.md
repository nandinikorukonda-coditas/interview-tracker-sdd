# 04 Notifications (G5)

The interviewer and the candidate are emailed whenever an interview is rescheduled (decision D6).

## Rules
- **N1** the interviewer mail is addressed to the interviewer's email.
- **N2** the interviewer mail subject contains the candidate name and role.
- **N3** the interviewer mail body contains the old time, the new time and "Reschedule X of 2".
- **N4** the final allowed reschedule (attempt 2) is flagged in the interviewer mail body.
- **N5** every successful reschedule produces exactly two mails in the outbox (one per recipient). A rejected reschedule produces none.
- **N6** a failed send is recorded with status `failed`; the reschedule itself is not undone.
- **N7** the candidate mail is addressed to the candidate's email, its subject contains the role, and its body contains the candidate's name, the old time and the new time. It must not contain the internal reason or the reschedule count.
- **N8** each mail has its own status: a failed send to one recipient does not stop or fail the other.

## Acceptance scenarios
- Given a reschedule happens, then the Outbox tab shows two new mails: one to the interviewer and one to the candidate.
- Given the second reschedule, then the interviewer mail says it is the final one and the candidate mail does not mention counts.
- Given the candidate email bounces, then the interviewer mail is still sent and the reschedule stays in place.
