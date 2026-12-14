import { MAX_RESCHEDULES, fmtDate, fmtTime } from '../lib/rules.js';

export default function InterviewList({ interviews, getInterviewer, onStart, onComplete, onCancel, onDelay }) {
  const sorted = [...interviews].sort((a, b) => new Date(a.start) - new Date(b.start));
  return (
    <div className="card">
      <h2>Interviews ({interviews.length})</h2>
      <div className="scroll">
        <table>
          <thead>
            <tr><th>Ref</th><th>Candidate</th><th>Role</th><th>Interviewer</th><th>Date</th><th>Time</th><th>Reschedules</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {sorted.map((iv) => {
              const live = ['scheduled', 'allowed'].includes(iv.status);
              const maxed = iv.rescheduleCount >= MAX_RESCHEDULES;
              return (
                <tr key={iv.id} title={iv.history.map((h) => `${fmtTime(h.at)} ${h.text}`).join('\n')}>
                  <td>{iv.code}</td>
                  <td>{iv.candidate}<small>{iv.candidateEmail}</small></td>
                  <td>{iv.role}</td>
                  <td>{getInterviewer(iv.interviewerId).name}</td>
                  <td>{fmtDate(iv.start)}</td>
                  <td>{fmtTime(iv.start)}{iv.rescheduleCount > 0 && <small>was {fmtTime(iv.originalStart)}</small>}</td>
                  <td>{iv.rescheduleCount}/{MAX_RESCHEDULES}</td>
                  <td><span className={`badge ${iv.status}`}>{iv.status}</span></td>
                  <td className="actions">
                    {iv.status === 'allowed' && <button onClick={() => onStart(iv)}>Start</button>}
                    {iv.status === 'in-progress' && <button onClick={() => onComplete(iv)}>Complete</button>}
                    {live && <button disabled={maxed} title={maxed ? 'Max reschedules used' : ''} onClick={() => onDelay(iv)}>Interviewer delayed (+15m)</button>}
                    {live && <button className="danger" onClick={() => onCancel(iv)}>Cancel</button>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="hint">Hover a row to see its history.</p>
    </div>
  );
}
