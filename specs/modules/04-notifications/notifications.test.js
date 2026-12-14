import { describe, it, expect } from 'vitest';
import { buildRescheduleMail, buildCandidateRescheduleMail, sendMail } from '../../../src/lib/mailer.js';
import { at, make, INTERVIEWER } from '../_fixtures.js';

const args = (over = {}) => ({
  interview: make(), interviewer: INTERVIEWER, oldStart: at(10), newStart: at(10, 15), attempt: 1, max: 2, ...over,
});

describe('04 notifications', () => {
  it('N1: addressed to the interviewer', () => {
    expect(buildRescheduleMail(args()).to).toBe('rahul.mehta@company.com');
  });

  it('N2: subject has candidate name and role', () => {
    const { subject } = buildRescheduleMail(args());
    expect(subject).toContain('Aarav Sharma');
    expect(subject).toContain('Frontend Developer');
  });

  it('N3: body has both times and "Reschedule X of 2"', () => {
    const { body } = buildRescheduleMail(args());
    const f = (iso) => new Date(iso).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
    expect(body).toContain(f(at(10)));
    expect(body).toContain(f(at(10, 15)));
    expect(body).toContain('Reschedule 1 of 2');
  });

  it('N4: only the final reschedule is flagged as final', () => {
    expect(buildRescheduleMail(args({ attempt: 1 })).body).not.toMatch(/final/i);
    expect(buildRescheduleMail(args({ attempt: 2 })).body).toMatch(/final/i);
  });

  it('N7: candidate mail goes to the candidate with role, name, old and new time', () => {
    const m = buildCandidateRescheduleMail(args());
    const f = (iso) => new Date(iso).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
    expect(m.to).toBe('aarav.sharma@gmail.com');
    expect(m.audience).toBe('candidate');
    expect(m.subject).toContain('Frontend Developer');
    expect(m.body).toContain('Aarav Sharma');
    expect(m.body).toContain(f(at(10)));
    expect(m.body).toContain(f(at(10, 15)));
  });

  it('N7: candidate mail never shows the reschedule count or the internal reason', () => {
    const m = buildCandidateRescheduleMail(args({ attempt: 2, reason: 'Rahul busy with Other' }));
    expect(m.body).not.toMatch(/of 2|final|attempt/i);
    expect(m.body).not.toContain('Rahul busy');
    expect(m.body).not.toContain('rahul.mehta@company.com');
  });

  it('N1: interviewer mail is tagged with its audience', () => {
    expect(buildRescheduleMail(args()).audience).toBe('interviewer');
  });

  it('N6: a successful send is marked sent', async () => {
    const r = await sendMail(buildRescheduleMail(args()));
    expect(r.status).toBe('sent');
  });

  it('N6: a send that cannot be delivered is marked failed, not thrown', async () => {
    const mail = { ...buildRescheduleMail(args()), to: '' };
    const r = await sendMail(mail);
    expect(r.status).toBe('failed');
  });
});
