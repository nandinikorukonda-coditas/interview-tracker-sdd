import { useState } from 'react';
import { INTERVIEWERS, ROLES } from '../lib/mockData.js';

const todayStr = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
const empty = () => ({ candidate: '', candidateEmail: '', role: ROLES[0], interviewerId: INTERVIEWERS[0].id, date: todayStr(), time: '10:00', duration: 45 });

export default function ScheduleForm({ onSubmit }) {
  const [f, setF] = useState(empty);
  const [err, setErr] = useState('');
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const start = new Date(`${f.date}T${f.time}`);
    if (isNaN(start)) return setErr('Enter a valid date and time.');
    const problem = onSubmit({
      candidate: f.candidate.trim(), candidateEmail: f.candidateEmail.trim(), role: f.role,
      interviewerId: f.interviewerId, start: start.toISOString(), duration: Number(f.duration),
    });
    if (problem) setErr(problem); else { setErr(''); setF(empty()); }
  };

  return (
    <form className="card form" onSubmit={submit}>
      <h2>Schedule an interview</h2>
      <label>Candidate name<input required value={f.candidate} onChange={set('candidate')} /></label>
      <label>Candidate email<input required type="email" value={f.candidateEmail} onChange={set('candidateEmail')} /></label>
      <label>Role
        <select value={f.role} onChange={set('role')}>{ROLES.map((r) => <option key={r}>{r}</option>)}</select>
      </label>
      <label>Interviewer
        <select value={f.interviewerId} onChange={set('interviewerId')}>
          {INTERVIEWERS.map((i) => <option key={i.id} value={i.id}>{i.name} ({i.dept})</option>)}
        </select>
      </label>
      <div className="row">
        <label>Date<input required type="date" value={f.date} onChange={set('date')} /></label>
        <label>Time<input required type="time" value={f.time} onChange={set('time')} /></label>
        <label>Duration (min)<input required type="number" min="15" step="15" value={f.duration} onChange={set('duration')} /></label>
      </div>
      {err && <p className="msg err">{err}</p>}
      <button className="primary">Schedule interview</button>
    </form>
  );
}
