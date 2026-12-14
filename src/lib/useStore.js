import { useEffect, useState } from 'react';
import { SEED_INTERVIEWS } from './mockData.js';

function usePersisted(key, initial) {
  const [v, setV] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => localStorage.setItem(key, JSON.stringify(v)), [key, v]);
  return [v, setV];
}

export function useStore() {
  const [interviews, setInterviews] = usePersisted('it.interviews', SEED_INTERVIEWS);
  const [outbox, setOutbox] = usePersisted('it.outbox', []);
  const reset = () => {
    setInterviews(SEED_INTERVIEWS);
    setOutbox([]);
  };
  return { interviews, setInterviews, outbox, setOutbox, reset };
}
