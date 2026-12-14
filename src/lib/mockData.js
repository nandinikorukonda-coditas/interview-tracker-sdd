export const INTERVIEWERS = [
  { id: 'i1', name: 'Rahul Mehta', email: 'rahul.mehta@company.com', dept: 'Engineering', room: 'Room 3A' },
  { id: 'i2', name: 'Priya Nair', email: 'priya.nair@company.com', dept: 'Design', room: 'Room 2B' },
  { id: 'i3', name: 'Anil Kapoor', email: 'anil.kapoor@company.com', dept: 'Data', room: 'Room 4C' },
  { id: 'i4', name: 'Sneha Joshi', email: 'sneha.joshi@company.com', dept: 'HR', room: 'Room 1A' },
];

export const ROLES = ['Frontend Developer', 'Backend Developer', 'UI/UX Designer', 'Data Analyst', 'QA Engineer', 'HR Executive'];

const today = new Date();
const at = (h, m = 0) => {
  const d = new Date(today);
  d.setHours(h, m, 0, 0);
  return d.toISOString();
};
const mk = (n, name, email, role, interviewerId, h, m = 0) => ({
  id: 'seed' + n,
  code: 'INT-100' + n,
  candidate: name,
  candidateEmail: email,
  role,
  interviewerId,
  originalStart: at(h, m),
  start: at(h, m),
  duration: 45,
  rescheduleCount: 0,
  status: 'scheduled',
  history: [{ at: new Date().toISOString(), text: 'Interview scheduled' }],
});

export const SEED_INTERVIEWS = [
  mk(1, 'Aarav Sharma', 'aarav.sharma@gmail.com', 'Frontend Developer', 'i1', 10),
  mk(2, 'Diya Patel', 'diya.patel@gmail.com', 'UI/UX Designer', 'i2', 11),
  mk(3, 'Karan Singh', 'karan.singh@gmail.com', 'Data Analyst', 'i3', 14),
  mk(4, 'Meera Iyer', 'meera.iyer@gmail.com', 'Backend Developer', 'i1', 11, 30),
  mk(5, 'Rohan Das', 'rohan.das@gmail.com', 'HR Executive', 'i4', 15),
];
