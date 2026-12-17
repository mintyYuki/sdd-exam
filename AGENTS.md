# AGENTS.md

## Stack & Commands

- Stack: React, TypeScript, Vite, managed with `pnpm`.
- Install dependencies: `pnpm install`
- Start dev server: `pnpm dev`
- Type-check / build: `pnpm build`
- Lint: `pnpm lint`

## Project Structure

- `README.md` — variant declaration in the first line.
- `specs/spec.md` — project specification, lifecycle, scenarios, decisions.
- `specs/tasks.md` — incremental implementation tasks linked to requirements.
- `JOURNAL.md` — log of agent work, mistakes, fixes, and spec/rule updates.
- `src/` — application source code and sample JSON dataset.

## Rules for Agent

1. Read `specs/spec.md` and `specs/tasks.md` before editing code; follow domain terms (`cat`, `dog`, `other`; `under_1_year`, `1_to_5_years`, `over_5_years`; `available`, `reserved`, `adopted`; `pending`, `approved`, `rejected`) consistently.
2. Implement only the single task requested in the current turn; do not add unrequested features outside `specs/spec.md` and `Decisions`.
3. Enforce lifecycle transitions strictly: only `pending` requests can be approved or rejected; approving one request sets other `pending` requests for that animal to `rejected` and moves the animal from `available` to `reserved`; revoking approval moves `reserved` back to `available` and keeps previously rejected requests `rejected`; only `reserved` moves to `adopted`.
4. Validate adoption requests: require full name, phone number, prior experience (`yes` or `no`), and reason of at least 30 characters; block new requests when animal status is `reserved` or `adopted`.
5. Persist animals and requests in `localStorage` so mutations survive page reloads, and keep layouts usable down to `320px` width.

## Done Means

- The requested task builds cleanly with `pnpm build` and `pnpm lint` without errors.
- Behavior matches `specs/spec.md` requirements and lifecycle rules with no extra scope.
