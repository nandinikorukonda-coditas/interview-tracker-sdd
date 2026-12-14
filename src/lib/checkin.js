import { MAX_RESCHEDULES, verifyCandidate } from './rules.js';

/**
 * Spec 02 (C1-C9). Pure: decides the outcome, changes nothing.
 * Outcomes: ALLOWED | REJECTED(reason) | RESCHEDULE(busyWith) | ESCALATE(busyWith)
 */
export function decideCheckIn(interviews, form, now = new Date()) {
  const res = verifyCandidate(interviews, form, now);
  if (!res.ok) return { outcome: 'REJECTED', reason: res.reason };

  const iv = res.interview;
  const busyWith = interviews.find(
    (x) => x.id !== iv.id && x.interviewerId === iv.interviewerId && x.status === 'in-progress'
  );
  if (busyWith) {
    return { outcome: iv.rescheduleCount < MAX_RESCHEDULES ? 'RESCHEDULE' : 'ESCALATE', interview: iv, busyWith };
  }
  return { outcome: 'ALLOWED', interview: iv };
}
