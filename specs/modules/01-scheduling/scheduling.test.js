import { describe, it, expect } from 'vitest';
import { createInterview } from '../../../src/lib/scheduling.js';
import { NOW, at, make } from '../_fixtures.js';

const input = (over = {}) => ({
  candidate: 'Diya Patel', candidateEmail: 'diya.patel@gmail.com', role: 'UI/UX Designer',
  interviewerId: 'i1', start: at(11), duration: 45, ...over,
});

describe('01 scheduling', () => {
  it('S1: every required field is mandatory', () => {
    for (const k of ['candidate', 'candidateEmail', 'role', 'interviewerId', 'start', 'duration']) {
      const r = createInterview([], input({ [k]: '' }), NOW);
      expect(r.ok, k).toBe(false);
      expect(r.error, k).toBe('MISSING_FIELD');
    }
  });

  it('S2: rejects an invalid email', () => {
    expect(createInterview([], input({ candidateEmail: 'nope' }), NOW).error).toBe('INVALID_EMAIL');
  });

  it('S3: duration must be at least 15 minutes', () => {
    expect(createInterview([], input({ duration: 10 }), NOW).error).toBe('INVALID_DURATION');
    expect(createInterview([], input({ duration: 15 }), NOW).ok).toBe(true);
  });

  it('S4: start cannot be in the past', () => {
    expect(createInterview([], input({ start: at(9, 0) }), NOW).error).toBe('PAST_TIME');
  });

  it('S5: rejects overlap with the same interviewer, allows other interviewers and back-to-back', () => {
    const existing = [make({ start: at(11), duration: 45 })]; // 11:00-11:45
    const clash = createInterview(existing, input({ start: at(11, 30) }), NOW);
    expect(clash.error).toBe('CONFLICT');
    expect(clash.conflictWith.candidate).toBe('Aarav Sharma');
    expect(createInterview(existing, input({ start: at(11, 30), interviewerId: 'i2' }), NOW).ok).toBe(true);
    expect(createInterview(existing, input({ start: at(11, 45) }), NOW).ok).toBe(true);
  });

  it('S5: cancelled interviews do not block a slot', () => {
    const existing = [make({ start: at(11), status: 'cancelled' })];
    expect(createInterview(existing, input(), NOW).ok).toBe(true);
  });

  it('S6: reference codes look like INT-#### and are unique', () => {
    const a = createInterview([], input(), NOW).interview;
    const b = createInterview([a], input({ start: at(13) }), NOW).interview;
    expect(a.code).toMatch(/^INT-\d{4,}$/);
    expect(b.code).not.toBe(a.code);
  });

  it('S7: a new interview starts scheduled with a clean reschedule record', () => {
    const iv = createInterview([], input(), NOW).interview;
    expect(iv.status).toBe('scheduled');
    expect(iv.rescheduleCount).toBe(0);
    expect(iv.originalStart).toBe(iv.start);
    expect(iv.history).toHaveLength(1);
  });
});
