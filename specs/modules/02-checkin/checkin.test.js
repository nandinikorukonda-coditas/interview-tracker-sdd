import { describe, it, expect } from 'vitest';
import { decideCheckIn } from '../../../src/lib/checkin.js';
import { NOW, at, make, FORM } from '../_fixtures.js';

const list = [make()]; // Aarav, 10:00-10:45, NOW is 09:50

describe('02 check-in', () => {
  it('C1: matches case-insensitively and ignores surrounding spaces', () => {
    const r = decideCheckIn(list, { code: ' int-1001 ', name: ' AARAV sharma', email: 'AARAV.Sharma@gmail.com ' }, NOW);
    expect(r.outcome).toBe('ALLOWED');
  });

  it('C2: unknown code, wrong name and wrong email give distinct reasons', () => {
    const a = decideCheckIn(list, { ...FORM, code: 'INT-9999' }, NOW);
    const b = decideCheckIn(list, { ...FORM, name: 'Someone Else' }, NOW);
    const c = decideCheckIn(list, { ...FORM, email: 'x@y.com' }, NOW);
    for (const r of [a, b, c]) expect(r.outcome).toBe('REJECTED');
    expect(new Set([a.reason, b.reason, c.reason]).size).toBe(3);
  });

  it('C3: cancelled, completed and already checked-in are rejected', () => {
    for (const status of ['cancelled', 'completed', 'allowed', 'in-progress']) {
      expect(decideCheckIn([make({ status })], FORM, NOW).outcome, status).toBe('REJECTED');
    }
  });

  it('C4: a different day is rejected', () => {
    expect(decideCheckIn([make({ start: at(10, 0, 15) })], FORM, NOW).outcome).toBe('REJECTED');
  });

  it('C5: more than 30 min early is rejected, exactly 30 is accepted', () => {
    expect(decideCheckIn(list, FORM, new Date(2026, 11, 14, 9, 29)).outcome).toBe('REJECTED');
    expect(decideCheckIn(list, FORM, new Date(2026, 11, 14, 9, 30)).outcome).toBe('ALLOWED');
  });

  it('C6: after the slot has ended is rejected', () => {
    expect(decideCheckIn(list, FORM, new Date(2026, 11, 14, 10, 46)).outcome).toBe('REJECTED');
    expect(decideCheckIn(list, FORM, new Date(2026, 11, 14, 10, 30)).outcome).toBe('ALLOWED');
  });

  it('C7: interviewer busy with an in-progress interview triggers RESCHEDULE', () => {
    const busy = make({ id: 'b1', code: 'INT-1002', candidate: 'Other', status: 'in-progress', start: at(9, 30) });
    const r = decideCheckIn([make(), busy], FORM, NOW);
    expect(r.outcome).toBe('RESCHEDULE');
    expect(r.interview.id).toBe('a1');
    expect(r.busyWith.candidate).toBe('Other');
  });

  it('C8: busy with 2 reschedules already used triggers ESCALATE', () => {
    const busy = make({ id: 'b1', code: 'INT-1002', status: 'in-progress' });
    expect(decideCheckIn([make({ rescheduleCount: 2 }), busy], FORM, NOW).outcome).toBe('ESCALATE');
  });

  it('C7: a different interviewer being busy does not matter', () => {
    const busyElsewhere = make({ id: 'b1', code: 'INT-1002', interviewerId: 'i2', status: 'in-progress' });
    expect(decideCheckIn([make(), busyElsewhere], FORM, NOW).outcome).toBe('ALLOWED');
  });

  it('C9: free interviewer gives ALLOWED with the matching interview', () => {
    const r = decideCheckIn(list, FORM, NOW);
    expect(r.outcome).toBe('ALLOWED');
    expect(r.interview.code).toBe('INT-1001');
  });
});
