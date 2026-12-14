# Interview Tracker

React + Vite app for scheduling interviews, verifying candidates at check-in, and rescheduling (+15 min, max 2) with an email to the interviewer. This project uses **spec-driven development (SDD)**.

## Read first
1. `specs/SPEC.md`: what and why, decisions D1 to D7, non-functional requirements
2. `specs/plan.md`: how, architecture rule, development loop
3. `specs/tasks.md`: status and the rule → test → code table
4. `specs/modules/NN-name/spec.md`: numbered rules for the module you are touching

## SDD rules
- **Spec before code.** Any behaviour change starts as a rule (with an ID) in the module's `spec.md`. If the spec is unclear or contradicts the request, ask before coding.
- **Failing test first.** Add or update the test whose name starts with the rule ID (for example `R2: ...`), run `npm test`, and confirm it fails for the right reason. Then write the code.
- **Every rule needs a test or a marked manual check.** Keep the traceability table in `specs/tasks.md` accurate.
- **Update `specs/tasks.md`** when a task is done or a new one appears.
- **Do not change a decision (D1 to D7) silently.** Propose the change in `SPEC.md` and wait for the user's confirmation.

## Architecture rule
Business logic is pure functions in `src/lib/` (no React, no localStorage, no `new Date()` inside: pass `now` in). `src/App.jsx` and `src/components/` only wire UI to logic. No business rule goes in a component.

## Commands
- `npm run dev`: start the app
- `npm test`: run all spec tests (must pass before you finish)
- `npm run build`: production build (must succeed before you finish)

## Definition of done
`npm test` passes, `npm run build` succeeds, specs and `tasks.md` match the code, and no real personal data was added anywhere (see Non-functional requirements in `SPEC.md`).

## Conventions
- Business constants live in `src/lib/rules.js` (`EXTENSION_MIN`, `MAX_RESCHEDULES`, `EARLY_ARRIVAL_MIN`). Never hard-code them elsewhere.
- Test fixtures and the fixed test clock are in `specs/modules/_fixtures.js`.
- Use the project's own tools for edits (no ad-hoc scripts in other languages); the project is JavaScript only.
