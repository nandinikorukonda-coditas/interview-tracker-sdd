import { describe, it, expect } from 'vitest';
import { rescheduleInterview } from '../../../src/lib/reschedule.js';
import { NOW, at, make } from '../_fixtures.js';

describe('03 reschedule', () => {
  it('R1: moves start forward by exactly 15 minutes', () => {
    const r = rescheduleInterview(make(), 'busy', NOW);
    expect(r.ok).toBe(true);
    expect(r.oldStart).toBe(at(10));
    expect(r.newStart).toBe(at(10, 15));
    expect(r.interview.start).toBe(at(10, 15));
  });

  it('R2: allows exactly 2 reschedules', () => {
    const first = rescheduleInterview(make(), 'busy', NOW);
    const second = rescheduleInterview(first.interview, 'busy', NOW);
    expect(second.ok).toBe(true);
    expect(second.interview.start).toBe(at(10, 30));
    expect(second.attempt).toBe(2);
  });

  it('R3: a third attempt is rejected and nothing changes', () => {
    const iv = make({ rescheduleCount: 2, start: at(10, 30) });
    const r = rescheduleInterview(iv, 'busy', NOW);
    expect(r).toMatchObject({ ok: false, error: 'LIMIT_REACHED' });
    expect(iv.start).toBe(at(10, 30));
    expect(iv.rescheduleCount).toBe(2);
  });

  it('R4: only scheduled or allowed interviews can be rescheduled', () => {
    for (const status of ['in-progress', 'completed', 'cancelled']) {
      expect(rescheduleInterview(make({ status }), 'x', NOW).error, status).toBe('INVALID_STATUS');
    }
    expect(rescheduleInterview(make({ status: 'allowed' }), 'x', NOW).ok).toBe(true);
  });

  it('R5: originalStart is preserved and history records reason and attempt', () => {
    const r = rescheduleInterview(make(), 'Rahul busy', NOW);
    expect(r.interview.originalStart).toBe(at(10));
    const last = r.interview.history.at(-1).text;
    expect(last).toContain('Rahul busy');
    expect(last).toContain('1/2');
  });

  it('R6: count goes up by one and status is unchanged', () => {
    const r = rescheduleInterview(make({ status: 'allowed' }), 'x', NOW);
    expect(r.interview.rescheduleCount).toBe(1);
    expect(r.interview.status).toBe('allowed');
  });

  it('R7: one counter regardless of the reason (auto or manual)', () => {
    const a = rescheduleInterview(make(), 'busy at check-in', NOW);
    const b = rescheduleInterview(a.interview, 'manual delay', NOW);
    expect(b.interview.rescheduleCount).toBe(2);
    expect(rescheduleInterview(b.interview, 'manual delay', NOW).ok).toBe(false);
  });

  it('does not mutate the input interview', () => {
    const iv = make();
    rescheduleInterview(iv, 'x', NOW);
    expect(iv.rescheduleCount).toBe(0);
    expect(iv.history).toHaveLength(0);
  });
});
