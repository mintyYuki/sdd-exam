# Journal

## Entry 1 — Step 1 setup and spec authoring
- Task/Phase: Initial setup (`README.md`, `specs/spec.md`, `AGENTS.md`, `specs/tasks.md`).
- What happened: Created specification and task breakdown before any application code; clarified boundary conditions for age brackets and request status transitions in `Decisions`.
- Rule/Spec takeaway: Keep `specs/spec.md` free of implementation technologies and enforce commit ordering (`spec` before `code`).

## Entry 2 — State store and lifecycle transitions (T2)
- Task/Phase: T2 (`src/store/shelterStore.ts`, `specs/tasks.md`).
- What happened: Implemented pure transition functions for submitting validated requests, approving one request while auto-rejecting competing pending requests and moving the animal to `reserved`, rejecting pending requests, revoking approval back to `available` while keeping previously rejected requests `rejected`, and moving `reserved` animals to `adopted`.
- Rule/Spec takeaway: Guard every transition against invalid prior states so forbidden lifecycle jumps cannot happen.

## Entry 3 — Catalog filtering and adoption request form (T3, T4)
- Task/Phase: T3, T4 (`src/components/CatalogView.tsx`, `src/components/AnimalDetailsView.tsx`, `src/App.tsx`, `specs/tasks.md`).
- What happened: Built the catalog screen with combined species and age-group filters and the animal details screen with validation for required fields, >=30-character reason, and blocking requests when animal status is `reserved` or `adopted`.
- Rule/Spec takeaway: Keep form validation aligned with spec error cases (`R6`, `R7`, `R8`) and persist updates immediately.
