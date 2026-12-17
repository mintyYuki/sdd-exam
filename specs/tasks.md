# Tasks

- [x] **T1: Seed dataset and domain types** (Refs: R1, R2, R3, R5, R6, R10–R15; Lifecycle, Decisions)
  - Done when: Domain types for animals, species, age groups, animal statuses, adoption requests, and request statuses exist along with a 12–15 item JSON dataset of cats, dogs, and other animals.
- [x] **T2: State store and lifecycle transitions** (Refs: R6, R7, R8, R9, R10, R11, R12, R13, R15; Lifecycle, Decisions, N2)
  - Done when: State logic supports creating validated adoption requests, approving/rejecting/revoking requests, marking animals adopted, enforcing allowed status transitions, and persisting state across reloads.
- [x] **T3: Catalog screen and species/age filtering** (Refs: R1, R2, R3, R4; N1, N4)
  - Done when: `/` renders animal cards (name, species, age, sex, photo, description, status) and filters by species (`cat`, `dog`, `other`) and age group (`under_1_year`, `1_to_5_years`, `over_5_years`), including combined filters.
- [x] **T4: Animal details screen and adoption request form** (Refs: R5, R6, R7, R8, R9)
  - Done when: `/animals/:id` displays animal details and status, blocks new requests when `reserved` or `adopted`, validates required fields and >=30-char reason, and saves valid requests.
- [x] **T5: Visitor requests screen and header staff mode toggle** (Refs: R14, R15)
  - Done when: Header toggles between visitor view and staff mode without a password, and `/my` displays submitted adoption requests with their statuses.
- [x] **T6: Staff mode controls for requests and animal statuses** (Refs: R10, R11, R12, R13, R14; Lifecycle, Decisions)
  - Done when: Staff mode (`/admin` or staff view) lets staff approve, reject, revoke approval, and mark `reserved` animals as `adopted` following exact transition rules.
