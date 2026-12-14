import { useState } from 'react';

export default function CheckIn({ onCheckIn }) {
  const [f, setF] = useState({ code: '', name: '', email: '' });
  const [res, setRes] = useState(null);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const r = await onCheckIn(f);
    setRes(r);
    if (r.ok) setF({ code: '', name: '', email: '' });
  };

  return (
    <form className="card form" onSubmit={submit}>
      <h2>Candidate check-in</h2>
      <p className="hint">Enter the details the candidate presents at the front desk. Demo record: INT-1001, Aarav Sharma, aarav.sharma@gmail.com. Check-in opens 30 min before the slot.</p>
      <label>Reference code<input required value={f.code} onChange={set('code')} placeholder="INT-1001" /></label>
      <label>Full name<input required value={f.name} onChange={set('name')} /></label>
      <label>Email<input required type="email" value={f.email} onChange={set('email')} /></label>
      <button className="primary">Verify and allow</button>
      {res && <p className={`msg ${res.ok ? 'ok' : res.warn ? 'warn' : 'err'}`}>{res.message}</p>}
    </form>
  );
}
