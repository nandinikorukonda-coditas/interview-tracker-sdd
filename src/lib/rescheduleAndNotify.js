import { MAX_RESCHEDULES } from './rules.js';
import { rescheduleInterview } from './reschedule.js';
import { buildRescheduleMail, buildCandidateRescheduleMail, sendMail } from './mailer.js';

/**
 * Spec 04 (N5, N6, N8). Reschedule once, then send one mail to the interviewer and one to the candidate.
 * A rejected reschedule sends nothing. A failed or throwing send only marks that one mail 'failed'.
 */
export async function rescheduleAndNotify(iv, reason, { interviewer, send = sendMail, now = new Date() }) {
  const r = rescheduleInterview(iv, reason, now);
  if (!r.ok) return { ...r, mails: [] };

  const common = { interview: iv, oldStart: r.oldStart, newStart: r.newStart };
  const drafts = [
    buildRescheduleMail({ ...common, interviewer, attempt: r.attempt, max: MAX_RESCHEDULES }),
    buildCandidateRescheduleMail(common),
  ];
  const mails = await Promise.all(
    drafts.map(async (m) => {
      try {
        return await send(m);
      } catch {
        return { ...m, status: 'failed' };
      }
    })
  );
  return { ...r, mails };
}
