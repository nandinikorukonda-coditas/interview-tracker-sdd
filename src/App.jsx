import { useState } from 'react';
import { useStore } from './lib/useStore.js';
import { INTERVIEWERS } from './lib/mockData.js';
import { MAX_RESCHEDULES, EXTENSION_MIN } from './lib/rules.js';
import { createInterview, ERROR_MESSAGES } from './lib/scheduling.js';
import { rescheduleAndNotify } from './lib/rescheduleAndNotify.js';
import { decideCheckIn } from './lib/checkin.js';
import ScheduleForm from './components/ScheduleForm.jsx';
import InterviewList from './components/InterviewList.jsx';
import CheckIn from './components/CheckIn.jsx';
import Outbox from './components/Outbox.jsx';

const TABS = ['Schedule', 'Interviews', 'Check-in', 'Outbox'];

export default function App() {
  const { interviews, setInterviews, outbox, setOutbox, reset } = useStore();
  const [tab, setTab] = useState('Interviews');
  const [toast, setToast] = useState(null);

  const notify = (text, kind = 'info') => {
    setToast({ text, kind });
    setTimeout(() => setToast(null), 4500);
  };
  const getInterviewer = (id) => INTERVIEWERS.find((i) => i.id === id);
  const log = (iv, text) => ({ ...iv, history: [...iv.history, { at: new Date().toISOString(), text }] });
  const patch = (id, fn) => setInterviews((list) => list.map((x) => (x.id === id ? fn(x) : x)));

  const addInterview = (data) => {
    const r = createInterview(interviews, data);
    if (!r.ok) {
      return r.error === 'CONFLICT'
        ? `${getInterviewer(data.interviewerId).name} already has ${r.conflictWith.candidate} at that time.`
        : ERROR_MESSAGES[r.error];
    }
    setInterviews((l) => [...l, r.interview]);
    notify(`Scheduled ${r.interview.candidate}. Reference code: ${r.interview.code}`, 'ok');
    setTab('Interviews');
    return null;
  };

  /** Push the interview back 15 min (max 2 times) and email the interviewer and the candidate. */
  const reschedule = async (iv, reason) => {
    const r = await rescheduleAndNotify(iv, reason, { interviewer: getInterviewer(iv.interviewerId) });
    if (!r.ok) {
      notify(r.error === 'LIMIT_REACHED'
        ? `${iv.candidate} was already rescheduled ${MAX_RESCHEDULES} times. No more extensions allowed.`
        : 'This interview can no longer be rescheduled.', 'err');
      return false;
    }
    patch(iv.id, () => r.interview);
    setOutbox((o) => [...r.mails, ...o]);
    const failed = r.mails.filter((m) => m.status !== 'sent');
    notify(failed.length === 0
      ? `Rescheduled (${r.attempt}/${MAX_RESCHEDULES}). Emails sent to the interviewer and the candidate.`
      : `Rescheduled (${r.attempt}/${MAX_RESCHEDULES}) but ${failed.length} email(s) FAILED: ${failed.map((m) => m.audience).join(', ')}.`,
    failed.length === 0 ? 'ok' : 'err');
    return true;
  };

  const setStatus = (id, status, text) => patch(id, (x) => log({ ...x, status }, text));

  /** Front-desk check-in: the decision comes from decideCheckIn; this only acts on it. */
  const checkIn = async (form) => {
    const d = decideCheckIn(interviews, form);
    if (d.outcome === 'REJECTED') return { ok: false, message: d.reason };
    const iv = d.interview;
    const interviewer = getInterviewer(iv.interviewerId);
    if (d.outcome === 'RESCHEDULE') {
      await reschedule(iv, `${interviewer.name} busy with ${d.busyWith.candidate}`);
      return {
        ok: false, warn: true,
        message: `Identity verified, but ${interviewer.name} is busy. Interview moved by ${EXTENSION_MIN} min (reschedule ${iv.rescheduleCount + 1}/${MAX_RESCHEDULES}) and both the interviewer and the candidate were emailed. Please wait.`,
      };
    }
    if (d.outcome === 'ESCALATE') {
      return {
        ok: false, warn: true,
        message: `Identity verified, but ${interviewer.name} is still busy and the maximum ${MAX_RESCHEDULES} reschedules are used. Escalate to HR; the candidate cannot be extended further.`,
      };
    }
    setStatus(iv.id, 'allowed', `Verified and allowed in to ${interviewer.room}`);
    return { ok: true, message: `Verified. ${iv.candidate} is allowed inside, go to ${interviewer.room} for ${interviewer.name}.` };
  };

  const props = { interviews, getInterviewer };
  return (
    <div className="app">
      <header>
        <h1>Interview Tracker</h1>
        <nav>
          {TABS.map((t) => (
            <button key={t} className={t === tab ? 'active' : ''} onClick={() => setTab(t)}>
              {t}{t === 'Outbox' && outbox.length ? ` (${outbox.length})` : ''}
            </button>
          ))}
        </nav>
        <button className="ghost" onClick={() => confirm('Reset all data to the demo data?') && reset()}>Reset demo data</button>
      </header>
      {toast && <div className={`toast ${toast.kind}`}>{toast.text}</div>}
      <main>
        {tab === 'Schedule' && <ScheduleForm onSubmit={addInterview} />}
        {tab === 'Interviews' && (
          <InterviewList {...props}
            onStart={(iv) => setStatus(iv.id, 'in-progress', 'Interview started')}
            onComplete={(iv) => setStatus(iv.id, 'completed', 'Interview completed')}
            onCancel={(iv) => setStatus(iv.id, 'cancelled', 'Interview cancelled')}
            onDelay={(iv) => reschedule(iv, `${getInterviewer(iv.interviewerId).name} unavailable at scheduled time`)}
          />
        )}
        {tab === 'Check-in' && <CheckIn onCheckIn={checkIn} />}
        {tab === 'Outbox' && <Outbox outbox={outbox} />}
      </main>
    </div>
  );
}
