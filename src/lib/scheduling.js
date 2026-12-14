import { hasConflict } from './rules.js';

export const ERROR_MESSAGES = {
  MISSING_FIELD: 'Please fill in all fields.',
  INVALID_EMAIL: 'Enter a valid candidate email.',
  INVALID_DURATION: 'Duration must be at least 15 minutes.',
  PAST_TIME: 'The interview time cannot be in the past.',
  CONFLICT: 'The interviewer already has an interview at that time.',
};

const REQUIRED = ['candidate', 'candidateEmail', 'role', 'interviewerId', 'start', 'duration'];

/** Spec 01 (S1-S7). Pure: returns { ok, interview } or { ok:false, error, conflictWith? }. */
export function createInterview(existing, input, now = new Date()) {
  for (const k of REQUIRED) {
    if (input[k] === undefined || input[k] === null || String(input[k]).trim() === '') {
      return { ok: false, error: 'MISSING_FIELD' };
    }
  }
  if (!/^\S+@\S+\.\S+$/.test(input.candidateEmail.trim())) return { ok: false, error: 'INVALID_EMAIL' };
  const duration = Number(input.duration);
  if (!(duration >= 15)) return { ok: false, error: 'INVALID_DURATION' };
  const start = new Date(input.start);
  if (isNaN(start)) return { ok: false, error: 'MISSING_FIELD' };
  if (start < now) return { ok: false, error: 'PAST_TIME' };

  const clash = hasConflict(existing, input.interviewerId, input.start, duration);
  if (clash) return { ok: false, error: 'CONFLICT', conflictWith: clash };

  const maxNum = existing.reduce((m, x) => Math.max(m, parseInt(x.code.replace(/\D/g, ''), 10) || 0), 1000);
  const interview = {
    id: crypto.randomUUID(),
    code: `INT-${maxNum + 1}`,
    candidate: input.candidate.trim(),
    candidateEmail: input.candidateEmail.trim(),
    role: input.role,
    interviewerId: input.interviewerId,
    start: start.toISOString(),
    originalStart: start.toISOString(),
    duration,
    rescheduleCount: 0,
    status: 'scheduled',
    history: [{ at: now.toISOString(), text: 'Interview scheduled' }],
  };
  return { ok: true, interview };
}
