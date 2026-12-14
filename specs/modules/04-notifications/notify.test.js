import { describe, it, expect } from 'vitest';
import { rescheduleAndNotify } from '../../../src/lib/rescheduleAndNotify.js';
import { NOW, make, INTERVIEWER } from '../_fixtures.js';

const run = (iv, send) => rescheduleAndNotify(iv, 'Rahul busy', { interviewer: INTERVIEWER, send, now: NOW });
const okSend = async (m) => ({ ...m, status: 'sent' });

describe('04 notify (reschedule + mails)', () => {
  it('N5: a successful reschedule produces exactly two mails, one per recipient', async () => {
    const r = await run(make(), okSend);
    expect(r.ok).toBe(true);
    expect(r.mails).toHaveLength(2);
    expect(r.mails.map((m) => m.audience).sort()).toEqual(['candidate', 'interviewer']);
    expect(r.mails.map((m) => m.to).sort()).toEqual(['aarav.sharma@gmail.com', 'rahul.mehta@company.com']);
    expect(r.interview.rescheduleCount).toBe(1);
  });

  it('N5: a rejected reschedule (limit reached) sends no mail and changes nothing', async () => {
    let calls = 0;
    const r = await run(make({ rescheduleCount: 2 }), async (m) => { calls++; return okSend(m); });
    expect(r).toMatchObject({ ok: false, error: 'LIMIT_REACHED' });
    expect(calls).toBe(0);
    expect(r.mails ?? []).toHaveLength(0);
  });

  it('N8: a failed candidate mail does not stop the interviewer mail or undo the reschedule', async () => {
    const send = async (m) => (m.audience === 'candidate' ? { ...m, status: 'failed' } : okSend(m));
    const r = await run(make(), send);
    expect(r.ok).toBe(true);
    expect(r.mails.find((m) => m.audience === 'interviewer').status).toBe('sent');
    expect(r.mails.find((m) => m.audience === 'candidate').status).toBe('failed');
    expect(r.interview.rescheduleCount).toBe(1);
  });

  it('N6 and N8: a send that throws is recorded as failed and the other mail still goes out', async () => {
    const send = async (m) => {
      if (m.audience === 'interviewer') throw new Error('smtp down');
      return okSend(m);
    };
    const r = await run(make(), send);
    expect(r.ok).toBe(true);
    expect(r.mails.find((m) => m.audience === 'interviewer').status).toBe('failed');
    expect(r.mails.find((m) => m.audience === 'candidate').status).toBe('sent');
  });
});
