import { MAX_RESCHEDULES, EXTENSION_MIN } from './rules.js';

/** Spec 03 (R1-R7). Pure: never mutates the input. */
export function rescheduleInterview(iv, reason, now = new Date()) {
  if (!['scheduled', 'allowed'].includes(iv.status)) return { ok: false, error: 'INVALID_STATUS' };
  if (iv.rescheduleCount >= MAX_RESCHEDULES) return { ok: false, error: 'LIMIT_REACHED' };

  const attempt = iv.rescheduleCount + 1;
  const newStart = new Date(new Date(iv.start).getTime() + EXTENSION_MIN * 60000).toISOString();
  const interview = {
    ...iv,
    start: newStart,
    rescheduleCount: attempt,
    history: [
      ...iv.history,
      { at: now.toISOString(), text: `Rescheduled +${EXTENSION_MIN} min (${attempt}/${MAX_RESCHEDULES}): ${reason}` },
    ],
  };
  return { ok: true, interview, oldStart: iv.start, newStart, attempt };
}
