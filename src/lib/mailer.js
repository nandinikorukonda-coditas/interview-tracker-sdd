// Mock mail service. Replace the body of sendMail with a call to your backend
// (e.g. POST /api/mail -> SMTP / SendGrid / SES) to send real emails.
export function buildRescheduleMail({ interview, interviewer, oldStart, newStart, attempt, max }) {
  const f = (iso) => new Date(iso).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
  return {
    id: crypto.randomUUID(),
    sentAt: new Date().toISOString(),
    to: interviewer.email,
    subject: `Interview rescheduled: ${interview.candidate} (${interview.role})`,
    body:
      `Hi ${interviewer.name},\n\n` +
      `The interview with ${interview.candidate} (${interview.role}) has been moved by 15 minutes ` +
      `because you were not available at the scheduled time.\n\n` +
      `Previous time: ${f(oldStart)}\nNew time: ${f(newStart)}\n` +
      `Reschedule ${attempt} of ${max}.` +
      (attempt >= max ? '\nThis was the final allowed reschedule.' : '') +
      `\n\nRef: ${interview.code}\n— Interview Tracker`,
    audience: 'interviewer',
    status: 'sent',
  };
}

/** Candidate mail (N7): old and new time only, no internal reason, count or interviewer details. */
export function buildCandidateRescheduleMail({ interview, oldStart, newStart }) {
  const f = (iso) => new Date(iso).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
  return {
    id: crypto.randomUUID(),
    sentAt: new Date().toISOString(),
    to: interview.candidateEmail,
    subject: `Your ${interview.role} interview time has changed`,
    body:
      `Hi ${interview.candidate},\n\n` +
      `Your interview for the ${interview.role} role has been moved by 15 minutes. ` +
      `We are sorry for the inconvenience.\n\n` +
      `Previous time: ${f(oldStart)}\nNew time: ${f(newStart)}\n\n` +
      `Please bring your reference code to the front desk.\nRef: ${interview.code}\n— Interview Tracker`,
    audience: 'candidate',
    status: 'sent',
  };
}

/** Never throws: returns the mail with status 'sent' or 'failed' (N6). */
export async function sendMail(mail) {
  if (!mail.to || !/^\S+@\S+\.\S+$/.test(mail.to)) return { ...mail, status: 'failed' };
  return { ...mail, status: 'sent' }; // simulated delivery
}
