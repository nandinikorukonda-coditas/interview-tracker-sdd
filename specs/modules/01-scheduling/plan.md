# Plan: 01 Scheduling

- New pure function `createInterview(existing, input, now)` in `src/lib/scheduling.js`.
  - Returns `{ ok: true, interview }` or `{ ok: false, error, conflictWith? }`.
  - Reuses `hasConflict` from `rules.js`.
  - Exports `ERROR_MESSAGES` so the UI can show text per error code.
- `ScheduleForm` stays a thin form; `App.addInterview` calls `createInterview` and shows the message.
- Persistence stays in `useStore` (localStorage), covered by manual check S8.
- Tests: `scheduling.test.js` (S1 to S7).
