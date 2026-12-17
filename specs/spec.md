# Purpose

Provide a clear, verifiable specification for an animal shelter web application where visitors browse available cats and dogs, filter them by species and age group, and submit adoption requests, while shelter staff review requests and manage animal availability statuses.

# User Stories

- As a visitor, I want to browse animals with their key details and filter them by species and age group so I can find a pet that fits my situation.
- As a visitor, I want to submit an adoption request on an available animal's details page and track the status of my submitted requests.
- As a staff member, I want to switch into staff mode and approve, reject, revoke approval, or mark animals as adopted so adoption requests and animal statuses stay consistent.

# Glossary

- **Animal**: A shelter resident (such as a cat, dog, or other species) available for adoption or tracked through the adoption workflow.
- **Species**: The biological category of an animal (`cat`, `dog`, or `other`).
- **Age Group**: A coarse age bracket (`under_1_year`, `1_to_5_years`, or `over_5_years`).
- **Animal Status**: The current workflow state of an animal (`available`, `reserved`, or `adopted`).
- **Adoption Request**: A visitor's application to adopt a specific animal, containing applicant details, motivation text, prior experience flag, and request status (`pending`, `approved`, or `rejected`).
- **Staff Mode**: An operational view mode toggled in the header without authentication credentials for reviewing requests and updating animal statuses.

# Requirements

- **R1** (Ubiquitous): The system shall display each animal in the catalog with its name, species, age, sex, photo, and description.
- **R2** (Event-driven): When a visitor selects a species filter (`cat`, `dog`, or `other`), the system shall display only animals matching that species.
- **R3** (Event-driven): When a visitor selects an age group filter (`under_1_year`, `1_to_5_years`, or `over_5_years`), the system shall display only animals whose age falls within the selected bracket.
- **R4** (Ubiquitous): The system shall support combining species and age group filters so only animals matching all active filter criteria are shown.
- **R5** (Event-driven): When a visitor opens an animal's details view, the system shall display the animal's photo, description, current animal status, and adoption request form when eligible.
- **R6** (State-driven): While an animal has the `reserved` or `adopted` status, the system shall prevent visitors from submitting new adoption requests for that animal.
- **R7** (Event-driven): When a visitor submits an adoption request, the system shall require full name, phone number, reason for adopting with at least 30 characters, and prior animal experience (`yes` or `no`).
- **R8** (Unwanted): If a visitor submits an adoption request with a reason shorter than 30 characters or missing required fields, the system shall reject the submission and display validation feedback.
- **R9** (Ubiquitous): The system shall allow multiple adoption requests to be submitted for the same animal while it is `available`.
- **R10** (Event-driven): When a staff member approves a `pending` adoption request for an animal, the system shall set that request's status to `approved`, set all other `pending` requests for that same animal to `rejected`, and change the animal's status to `reserved`.
- **R11** (Event-driven): When a staff member rejects a `pending` adoption request, the system shall set that request's status to `rejected` without changing other requests or marking the animal as `reserved`.
- **R12** (Event-driven): When a staff member revokes an `approved` request for a `reserved` animal, the system shall set that request's status to `rejected` and return the animal's status to `available`.
- **R13** (Event-driven): When a staff member marks a `reserved` animal as adopted, the system shall change the animal's status to `adopted`.
- **R14** (Ubiquitous): The system shall provide a header toggle to switch between visitor view and staff mode without requiring a password.
- **R15** (Ubiquitous): The system shall display the visitor's submitted adoption requests along with their current statuses.

# Scenarios

- Scenario 1: Filter by species and age group.
  - Given the catalog contains animals of various species and ages,
  - When the visitor selects `dog` and `1_to_5_years`,
  - Then only dogs aged 1 to 5 years are displayed.
- Scenario 2: Reject short adoption reason.
  - Given the visitor is on an `available` animal's details view,
  - When the visitor submits a request with a 20-character reason,
  - Then the request is not created and a validation message is shown.
- Scenario 3: Approve one request among multiple.
  - Given an `available` animal has two `pending` requests (Req A and Req B),
  - When staff approves Req A,
  - Then Req A becomes `approved`, Req B becomes `rejected`, and the animal becomes `reserved`.
- Scenario 4: Revoke approval restores availability.
  - Given an animal is `reserved` with Req A `approved`,
  - When staff revokes approval on Req A,
  - Then Req A becomes `rejected` and the animal becomes `available`.
- Scenario 5: Mark reserved animal as adopted.
  - Given an animal is `reserved`,
  - When staff marks the animal as adopted,
  - Then the animal status becomes `adopted` and new requests are blocked.

# Lifecycle

Animal status transitions:
- `available` -> `reserved` (on staff approving a pending request; condition: request is pending and animal is available)
- `reserved` -> `available` (on staff revoking approval; condition: request is currently approved for this animal)
- `reserved` -> `adopted` (on staff marking as adopted; condition: animal is currently reserved)

Adoption request status transitions:
- `pending` -> `approved` (on staff approve)
- `pending` -> `rejected` (on staff reject, or automatically when another request for the same animal is approved)
- `approved` -> `rejected` (on staff revoke approval)

# Non-Functional Requirements

- **N1** (Usability): Filter controls and status labels shall be clearly legible on mobile and desktop viewports (`>= 320px` width), verified by manual viewport inspection.
- **N2** (Reliability): State changes to animals and adoption requests shall remain consistent across page reloads within the same browser session, verified by reloading after mutations.
- **N3** (Maintainability): Domain statuses and filter values shall use consistent terminology across specification, tasks, and source code, verified by code and spec cross-check.
- **N4** (Performance): Catalog filtering and status updates on a dataset of 12–15 animals shall respond instantaneously without noticeable UI lag, verified by interactive testing.

# Out of Scope

- User accounts, login flows, and passwords.
- Financial donations or payment processing.
- Direct messaging or chat between visitors and shelter staff.
- Backend servers, external databases, or multi-user real-time synchronization.

# Decisions

- **Age bracket boundaries (`under_1_year`, `1_to_5_years`, `over_5_years`)**: The specification does not define exact boundary inclusion for `1` and `5` years. Decided: `under_1_year` means `< 1` year; `1_to_5_years` means `>= 1` and `<= 5` years; `over_5_years` means `> 5` years, so every non-negative age maps cleanly to one bracket without gaps or overlaps.
- **Effect of revoking approval on previously auto-rejected requests**: The specification does not state whether requests auto-rejected when approving another request return to `pending`. Decided: auto-rejected requests remain `rejected` and only the revoked request becomes `rejected` while the animal returns to `available`, avoiding unintended re-activation of previously declined applications.
- **Visitor identity in request history**: The specification shows `/my` requests without specifying how visitor requests are grouped when there is no login. Decided: requests submitted in the current browser session are associated with the visitor's submitted contact details so the visitor can view their requests in the visitor history view.
- **Behavior when marking an animal as `adopted`**: The specification states staff marks reserved animals as adopted, without clarifying if an unreserved animal can jump straight to `adopted`. Decided: only a `reserved` animal can transition to `adopted` via the lifecycle transition table.

# Open Questions

- Should staff also be able to add new animal cards to the catalog during the session, or only manage requests and statuses for existing animals?
- Should rejected requests remain visible in staff history or be hidden once rejected?

# Changelog

- Initial specification created for Variant 4 (Animal Shelter), Level 1 baseline.
