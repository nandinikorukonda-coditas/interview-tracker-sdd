import { fmtDate, fmtTime } from '../lib/rules.js';

export default function Outbox({ outbox }) {
  return (
    <div className="card">
      <h2>Sent emails ({outbox.length})</h2>
      {outbox.length === 0 && <p className="hint">No emails yet. Reschedule an interview to trigger one.</p>}
      {outbox.map((m) => (
        <div className="mail" key={m.id}>
          <div><strong>To:</strong> {m.to} ({m.audience}) <span className="badge completed">{m.status}</span></div>
          <div><strong>Subject:</strong> {m.subject}</div>
          <small>{fmtDate(m.sentAt)} {fmtTime(m.sentAt)}</small>
          <pre>{m.body}</pre>
        </div>
      ))}
    </div>
  );
}
