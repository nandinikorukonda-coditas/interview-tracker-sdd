export const MAX_RESCHEDULES = 2;
export const EXTENSION_MIN = 15;
export const EARLY_ARRIVAL_MIN = 30;

const ms = (min) => min * 60000;
export const end = (i) => new Date(new Date(i.start).getTime() + ms(i.duration));

export const ACTIVE = ['scheduled', 'allowed', 'in-progress'];

export function hasConflict(interviews, interviewerId, startISO, duration, ignoreId) {
  const s = new Date(startISO).getTime();
  const e = s + ms(duration);
  return interviews.find(
    (x) =>
      x.id !== ignoreId &&
      x.interviewerId === interviewerId &&
      ACTIVE.includes(x.status) &&
      new Date(x.start).getTime() < e &&
      end(x).getTime() > s
  );
}

/** Verify an arriving candidate. Returns { ok, interview?, reason? } */
export function verifyCandidate(interviews, { code, name, email }, now = new Date()) {
  const c = code.trim().toUpperCase();
  const n = name.trim().toLowerCase();
  const m = email.trim().toLowerCase();
  const iv = interviews.find((x) => x.code === c);
  if (!iv) return { ok: false, reason: 'No interview found for this reference code.' };
  if (iv.candidate.toLowerCase() !== n) return { ok: false, reason: 'Name does not match the interview record.' };
  if (iv.candidateEmail.toLowerCase() !== m) return { ok: false, reason: 'Email does not match the interview record.' };
  if (iv.status === 'cancelled') return { ok: false, reason: 'This interview was cancelled.' };
  if (iv.status === 'completed') return { ok: false, reason: 'This interview is already completed.' };
  if (iv.status === 'allowed' || iv.status === 'in-progress')
    return { ok: false, reason: 'Candidate is already checked in.' };
  const start = new Date(iv.start);
  if (start.toDateString() !== now.toDateString())
    return { ok: false, reason: `Interview is scheduled for ${start.toLocaleDateString()}, not today.` };
  const minsEarly = (start - now) / 60000;
  if (minsEarly > EARLY_ARRIVAL_MIN)
    return { ok: false, reason: `Too early. Check-in opens ${EARLY_ARRIVAL_MIN} min before ${start.toLocaleTimeString([], { timeStyle: 'short' })}.` };
  if (now > end(iv)) return { ok: false, reason: 'The interview slot has already ended.' };
  return { ok: true, interview: iv };
}

export const fmtTime = (iso) => new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
export const fmtDate = (iso) => new Date(iso).toLocaleDateString([], { day: '2-digit', month: 'short', year: 'numeric' });
