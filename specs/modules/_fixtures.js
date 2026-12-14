// Shared test fixtures. Fixed clock: 14 Dec 2026, 09:50 local.
export const NOW = new Date(2026, 11, 14, 9, 50);
export const at = (h, m = 0, day = 14) => new Date(2026, 11, day, h, m).toISOString();

export const INTERVIEWER = { id: 'i1', name: 'Rahul Mehta', email: 'rahul.mehta@company.com', room: 'Room 3A' };

export const make = (over = {}) => ({
  id: 'a1',
  code: 'INT-1001',
  candidate: 'Aarav Sharma',
  candidateEmail: 'aarav.sharma@gmail.com',
  role: 'Frontend Developer',
  interviewerId: 'i1',
  start: at(10),
  originalStart: at(10),
  duration: 45,
  rescheduleCount: 0,
  status: 'scheduled',
  history: [],
  ...over,
});

export const FORM = { code: 'INT-1001', name: 'Aarav Sharma', email: 'aarav.sharma@gmail.com' };
