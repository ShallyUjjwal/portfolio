# ElderCare — Product Requirements Document (PRD)

| Field | Value |
| --- | --- |
| Product | ElderCare · Gentle Years |
| Document type | Product requirements, MVP |
| Version | 1.0 |
| Date | 11 December 2026 |
| Status | MVP built and locally verified; not deployed |
| Source of truth | This repository (application code, schema, tests, recorded verification runs) |
| Scope owner | Project author |

This document describes only behaviour that exists in this repository, plus clearly labelled future
scope. It does not describe medical services: ElderCare is a coordination aid, not a clinical system,
and it makes no diagnostic or treatment claims. All demonstration data is synthetic.

---

## 1. Product overview

ElderCare is a web application for one household that looks after an older relative. It gives three
roles one shared, permission-scoped record of care:

- **Family** coordinates medicines, appointments, caregivers, care tasks and family access, then
  reviews what happened.
- **Senior** uses a deliberately simple, large-type workspace for today's medicine, appointments,
  daily check-in, messages and help.
- **Caregiver** works from a visit-focused workspace: schedule, assigned seniors, task checklist,
  observations, evidence and visit reports.

The product ships as two independent packages — a React single-page application and an Express API
with PostgreSQL — plus a browser-local demo adapter for offline UI review. It holds no admin role.
It integrates no email provider, no SMS or push provider and no cloud object storage. Those limits
are product decisions, not open bugs, and the interface states them where they matter.

## 2. Product vision

**A calm, single record of everyday care that keeps a family, its senior and its caregiver on the
same page — without turning family care into a clinical system.**

Every dose, visit, appointment, note and message is captured once, scoped to the right people, and
visible to whoever needs it next.

## 3. Problem statement

Care for an older relative is coordinated across phone calls, paper notes, messaging apps and memory.
This creates four recurring problems:

1. **Fragmented records.** Medicines, appointments and visit notes live in different places, so
   nobody has a current, shared picture.
2. **Unclear ownership.** Families cannot easily see who is covering a visit, what was agreed, or
   whether a task was really completed.
3. **Missed routine care.** Doses and visits pass without a shared, visible status, and a missed
   item is discovered late.
4. **Coordination overhead.** Every change — a rescheduled appointment, a new caregiver, a task —
   needs repeated explanation to each person.

Existing tools tend to be either clinical record systems or generic chat groups. Neither is designed
for the everyday coordination of one household.

## 4. Product objectives

| ID | Objective | How it is met in the MVP |
| --- | --- | --- |
| OBJ-001 | Give the family one view of current care | Dashboard, care hub, medicines, appointments, visits, tasks, wellbeing, notifications |
| OBJ-002 | Keep the senior's experience simple and legible | Large-type senior workspace with 2× and 2.5× text scaling, few choices per screen |
| OBJ-003 | Make care work visible and verifiable | Task lifecycle history, evidence submission, family verification, visit reports |
| OBJ-004 | Prevent cross-household data exposure | Server-side role and row scoping on every read and write |
| OBJ-005 | Record changes in realtime | One authenticated WebSocket for messages, presence and typing |
| OBJ-006 | Be honest about safety limits | SOS is explicitly in-app only; no emergency-service connection is claimed |

## 5. Target users and personas

### 5.1 Family member — "Maya", 41, daughter and primary coordinator

- Manages care around a full-time job; often the person others call first.
- Needs: a trustworthy overview, medicine and appointment administration, caregiver cover, and proof
  that tasks happened.
- Works mostly on desktop, sometimes on a phone.
- Success looks like: "I can see what happened today in under a minute, and I can fix what is
  missing."

### 5.2 Senior — "Robert", 80, lives independently with support

- Uses a tablet or phone; may have reduced vision or dexterity.
- Needs: today's medicine, the next appointment, a daily check-in, a way to ask for help, and large,
  uncluttered controls.
- Success looks like: "I can see what to take and when, and I can ask for help without hunting."

### 5.3 Caregiver — "Nina", 34, professional home caregiver

- Visits several households; is paid for visits, not for administration.
- Needs: today's schedule, the assigned senior's notes, a task checklist, evidence capture and a
  quick report.
- Success looks like: "I open the visit, work the checklist, submit evidence and report, and I am
  done."

## 6. User needs and pain points

| Need | Pain point in current tools | ElderCare response |
| --- | --- | --- |
| One shared plan | Plans live in chat threads and paper | Snapshot-driven workspace shared by the care circle |
| Know what was done | Verbal confirmation only | Task history, evidence and verification states |
| Avoid missed doses | No shared dose status | Materialised dose log with taken / postponed / unable |
| Manage appointments | Details scattered | Appointment record, outcome and prescriptions, change requests |
| Reliable cover | Unclear who accepted which visits | Assignment accept/decline and generated visits |
| Simple senior UI | Dense, small text | Senior-first layout and text scaling |
| Feel safe | Panic about emergencies | In-app SOS with a plain statement of what it does and does not do |

## 7. Product value proposition

- **One record, three tailored views.** The same data appears as a coordination dashboard, a simple
  senior screen and a visit checklist.
- **Trust through traceability.** Every task status change, visit report and verification is stored
  with who did it and when.
- **Permission by design.** Families see only their linked seniors; caregivers see only accepted
  assignments; seniors see themselves.
- **Lower cognitive load.** One purposeful screen per role, consistent typography and realtime
  updates without reloads.
- **Honest boundaries.** The product never implies clinical advice or emergency dispatch.

## 8. MVP scope

### In scope

- Family and caregiver self-registration; senior invitation acceptance.
- Sign-in, sign-out, sign-out everywhere, refresh rotation, password change while signed in.
- Multiple seniors per family, with a workspace switcher.
- Senior profile and family membership with permission flags.
- Medicines, schedules, dose status and histories.
- Appointments, outcomes with prescriptions, and senior-initiated change requests.
- Caregiver directory, assignments, visit generation, visit lifecycle and reports.
- Care tasks with lifecycle, evidence, family verification and audit history.
- Daily wellbeing check-in and family wellbeing view.
- Care-team and direct messaging with attachments, receipts, reactions, presence and typing.
- In-app notifications with per-type preferences and quiet hours.
- Emergency contacts and an in-app SOS event with family acknowledgement and resolution.
- Image uploads with validation and signed access.
- Responsive layouts for mobile, tablet and desktop.

### Out of scope for the MVP (see §25)

Email delivery, SMS, push, cloud file storage, payments, clinical records, administration console,
native mobile apps, multi-organisation tenancy, external emergency dispatch, analytics.

## 9. Features and functional requirements

Status legend: **[V]** implemented and verified by the recorded test runs · **[P]** implemented,
partially exercised or verified at API level only · **[N]** not implemented.

### 9.1 Identity and access

| ID | Requirement | Status |
| --- | --- | --- |
| FR-001 | A visitor can register as family or caregiver with name, email and password. Passwords are 10–200 characters and hashed with bcrypt (cost 12). | [V] |
| FR-002 | A visitor can sign in with email and password. The response never reveals whether an email exists. | [V] |
| FR-003 | The session consists of a short-lived access token held only in browser memory and a rotating refresh token in an httpOnly cookie. | [V] |
| FR-004 | Refresh tokens are single use. Reuse of a rotated token is refused. | [V] |
| FR-005 | A user can sign out; sign-out-everywhere revokes all sessions. | [V] |
| FR-006 | A signed-in user can change their password. All sessions are revoked after the change. | [V] |
| FR-007 | A senior joins only through a single-use invitation link that expires after 7 days; accepting it creates or links the senior account. | [V] |
| FR-008 | A signed-out user cannot reset a password because no email channel exists; the screen states this and directs the user to their family. | [N by decision] |
| FR-009 | Role routing sends each role to its own workspace and blocks other workspaces. | [V] |

### 9.2 Seniors, family and care team

| ID | Requirement | Status |
| --- | --- | --- |
| FR-010 | A family user can create a senior workspace with name, preferred name, date of birth, address and relationship. | [V] |
| FR-011 | A family account can look after several seniors and switch between them; the choice survives a reload. | [V] |
| FR-012 | Family users can view and edit the senior profile, including allergies, mobility, doctor and care notes. | [V] |
| FR-013 | A family user can invite an existing account as a family member and set medicine and caregiver permissions. | [P] |
| FR-014 | A family user can remove a family member. | [P] |
| FR-015 | A care team view lists active and pending caregivers with coverage and confirmation state. | [V] |

### 9.3 Medicines

| ID | Requirement | Status |
| --- | --- | --- |
| FR-016 | A family user can add and edit a medicine with name, strength, form, dosage, instructions, dates and one or more daily times. | [V] |
| FR-017 | A family user can stop and restart a medicine; stopped medicines stop reminding. | [V] |
| FR-018 | The system materialises a dose log for each scheduled time as it arrives. Duplicate slots are prevented. | [V] |
| FR-019 | A user with access can record a dose as taken, postponed (with a new time) or unable, with an optional note. | [V] |
| FR-020 | Family and senior can view today's doses and a 7-, 14- or 30-day history, including missed doses. | [V] |
| FR-021 | The system creates in-app reminders for due doses for the senior, linked family and accepted caregivers, respecting notification preferences. | [P] |
| FR-022 | Reminder rows are deduplicated so a retry or restart cannot notify twice. | [V] |

### 9.4 Appointments

| ID | Requirement | Status |
| --- | --- | --- |
| FR-023 | A family user can create and edit an appointment with title, provider, specialty, location, start time, duration and reminder lead. | [V] |
| FR-024 | A family user can mark an appointment completed or cancelled, and the history is preserved. | [P] |
| FR-025 | A family user can record an outcome (summary, doctor notes, follow-up date and instructions, recommendations) with an ordered prescription list in one transaction. | [V] |
| FR-026 | A senior can request a reschedule or cancellation; the appointment does not change until the family decides. | [V] |
| FR-027 | A family user can approve or reject a change request with a note. An approval can move the appointment time. | [V] |
| FR-028 | The system creates an in-app appointment reminder inside the configured lead window. | [V] |
| FR-029 | A senior sees their own appointments in read-only form, with call and map links. | [P] |

### 9.5 Caregivers, assignments and visits

| ID | Requirement | Status |
| --- | --- | --- |
| FR-030 | A family user can browse a caregiver directory and filter by name and skills. | [V] |
| FR-031 | A family user can assign a caregiver by days, time, duration and focus. The assignment starts as pending. | [P] |
| FR-032 | Only the assigned caregiver can accept or decline. Accepting adds the caregiver to the care team and creates visits for the next 14 days; declining creates no visits. | [V] |
| FR-033 | A family user can end an assignment. | [V] |
| FR-034 | A caregiver can start and complete a visit; start and completion times are stored. | [V] |
| FR-035 | A caregiver can record observations and submit a visit report with summary, mood note and a follow-up flag. | [V] |
| FR-036 | A family user can resolve a missed visit as covered, rescheduled or recorded, with a note, once. | [P] |
| FR-037 | A caregiver can edit their profile, skills and availability, and pause new assignments. | [V] |

### 9.6 Care tasks, evidence and verification

| ID | Requirement | Status |
| --- | --- | --- |
| FR-038 | A family user can create, assign and delete a care task with title, category, priority, due date, verification methods and caregiver. | [V] |
| FR-039 | Task status follows one transition table: pending → assigned → accepted → in progress → done, with blocked and rejected paths. Illegal moves are refused. | [V] |
| FR-040 | A caregiver can accept, start, block and complete their assigned task and add a progress note. | [V] |
| FR-041 | A senior can raise a help request; it appears in the family task list. | [V] |
| FR-042 | Every status change appends an immutable history row with actor, from status, to status, message and time. | [V] |
| FR-043 | A caregiver can submit activity evidence (notes, methods and an optional photo) for a task. | [P] |
| FR-044 | A family user can verify evidence, request clarification or flag it, with a note. | [V] |
| FR-045 | Notifications are created for the care circle on task changes, skipping the actor. | [V] |

### 9.7 Wellbeing, messaging, notifications and SOS

| ID | Requirement | Status |
| --- | --- | --- |
| FR-046 | A senior can complete one wellbeing check-in per day covering mood, sleep, appetite, mobility and notes. | [V] |
| FR-047 | Family users can read the latest check-in and a short history. | [V] |
| FR-048 | Care-circle and direct conversations are available to participants only. Direct conversations are unique per pair and senior. | [V] |
| FR-049 | Users can send text messages with image attachments, reply, add and remove reactions, and read receipts. | [V] |
| FR-050 | New messages reach open sessions over a WebSocket without a reload, and the client reconnects after a dropped connection. | [V] |
| FR-051 | Presence and typing state are available to conversation participants. | [V] |
| FR-052 | Users receive an in-app notification feed with unread counts and mark-read actions. | [V] |
| FR-053 | Users can switch notification types on or off and enable quiet hours (21:00–07:00) for non-urgent items. | [V] |
| FR-054 | A family user can maintain emergency contacts with priority and an SOS-notify flag. | [V] |
| FR-055 | A senior can raise an SOS event after a confirmation step; the event is saved in the app with status active. | [V] |
| FR-056 | A family user can acknowledge and resolve an SOS event, with who and when recorded. | [V] |
| FR-057 | The SOS screen states in plain words that no phone call, SMS, email or push is sent and offers 112. | [V] |
| FR-058 | A second SOS submission while one is saving is refused. | [P] |

### 9.8 Files

| ID | Requirement | Status |
| --- | --- | --- |
| FR-059 | Authenticated users can upload JPEG, PNG or WebP images up to 2 MB; the type is checked from content, not only the name. | [V] |
| FR-060 | Files are stored under a server-controlled directory with random names and are served only through expiring signed URLs, issued only to callers with read access. | [V] |
| FR-061 | Traversal paths and unsigned or tampered links are refused. | [V] |

## 10. Role-based permissions

The API derives the role from the authenticated user row; client-supplied roles and identifiers are
ignored.

| Capability | Family | Senior | Caregiver |
| --- | --- | --- | --- |
| See linked seniors | Yes, via family relationship | Own profile only | Accepted assignments only |
| Create or edit senior profile | Yes | No | No |
| Manage medicines | Yes (permission flag) | Read and record own doses | Read assigned senior only |
| Create appointments | Yes | No | No |
| Request appointment change | No | Yes | No |
| Decide change request / record outcome | Yes | No | No |
| Assign caregivers, end assignment | Yes | No | No |
| Accept or decline assignment | No | No | Own assignment only |
| Create tasks | Yes | Own help requests | No |
| Move task status | Yes (full lifecycle) | Own help request | Own assigned tasks, caregiver steps only |
| Submit evidence | No | No | Own assigned task |
| Verify evidence | Yes | No | No |
| Start/complete visit, write report | No | No | Own visits |
| Resolve missed visit | Yes | No | No |
| Send messages | Care-circle participants | Care-circle participants | Care-circle participants |
| Raise SOS | No | Yes | No |
| Acknowledge/resolve SOS | Yes | No | No |
| Change own password | Yes | Yes | Yes |
| Admin console | Not available to any role — no admin role exists | | |

## 11. Detailed user journeys

### 11.1 Family starts a care workspace

1. Register at `/register`.
2. Complete onboarding with the senior's details.
3. The app creates the senior profile and a primary family relationship in one transaction.
4. The new senior appears in the sidebar switcher.
5. The family adds medicines, appointments, emergency contacts and a caregiver.

### 11.2 Senior accepts an invitation

1. Family opens *Invite senior* and copies the single-use link.
2. The senior opens `/senior/invitation/:token` and sees who invited them.
3. They create an account (or sign in) and accept.
4. They land on `/senior`; the same link is refused afterwards.

### 11.3 Caregiver works a visit

1. Family assigns the caregiver; the caregiver accepts.
2. Visits are created for the next 14 days.
3. On the day, the caregiver opens the visit, starts it and works the task checklist.
4. They submit evidence and a visit report.
5. The family sees the report and verifies evidence.

### 11.4 Senior asks for a change and the family answers

1. The senior opens an appointment and requests a reschedule with a preferred date and reason.
2. The request is pending; the appointment is unchanged.
3. The family approves with a new time or rejects with a note.
4. The senior sees the answer; an approval moves the appointment.

### 11.5 Senior raises an SOS

1. The senior opens SOS and confirms in a dialog that names 112.
2. The event is saved as active.
3. The family sees the alert, acknowledges it, then resolves it with a note.
4. The screen and the event record state that no external party was contacted.

## 12. Core workflows

### 12.1 Registration and onboarding

- Family and caregiver register with email and password; roles are family or caregiver only.
- Senior accounts are created through invitation, never by self-registration.
- A new family lands on onboarding and must create a senior before using the workspace.
- Failure to create the senior leaves no partial workspace: profile and relationship are one
  transaction.

### 12.2 Medication tracking

- Each medicine has one or more wall-clock schedule times, interpreted in the configured app
  timezone (`Asia/Kolkata` by default).
- A 60-second sweep inside the API materialises due dose rows and dispatches in-app reminders.
- Dose statuses: pending, taken, postponed, unable, missed.
- Postponement moves the reminder time; stopping a medicine ends reminders.
- Unique keys prevent duplicate dose rows and duplicate reminders.

### 12.3 Appointment management

- Appointments are stored as absolute instants, so the same moment is shown correctly in each
  viewer's local time.
- Outcomes and their prescriptions are saved as one transaction; a failed prescription insert rolls
  the whole outcome back.
- Reminders fire inside the lead window and are deduplicated by appointment time, so a reschedule
  reminds again and an unchanged appointment does not repeat.
- Change requests are senior-initiated, family-decided and single-decision only.

### 12.4 Care task creation and verification

- Family creates a task and selects verification methods: photo evidence, written observation,
  checklist, timestamp, senior confirmation, family confirmation.
- Caregiver moves the task along allowed transitions and submits evidence.
- Family verifies, requests clarification or flags the evidence.
- The history is append-only and readable by family, senior and caregiver.
- Caregiver attempts to change task details (for example the title) are refused.

### 12.5 Caregiver assignment and visits

- The family proposes days, time, duration and focus; the assignment is pending.
- Only the assigned caregiver may accept. Acceptance is one transaction: assignment status,
  care-team conversation membership and 14 days of visits.
- Visit identifiers are derived from assignment and slot, so retries create nothing new.
- Declining leaves no visits. Ending an assignment stops new visits.
- Missed visits can be resolved once: covered, rescheduled or recorded, with an optional note.

### 12.6 Visit reports

- A report belongs to one visit and one caregiver, with summary, observations, mood note and an
  optional follow-up flag and note.
- Reports appear in the caregiver history and in the family's visit record.

### 12.7 Messaging

- The care-team conversation includes family, the senior and accepted caregivers.
- Direct conversations exist only inside one senior's care team.
- Messages support attachments, replies, reactions and read receipts.
- The WebSocket carries new messages, receipts, reactions, presence and typing; the client refreshes
  its token and resubscribes after a reconnect.
- Failed sends are shown and retried after resync.

### 12.8 SOS

- The senior confirms intent, then the app writes one active event.
- No external channel exists. The screen names 112 and the primary contact's number.
- The family acknowledges and resolves; both actions record actor and timestamp.
- The senior sees the state change until the event is resolved.

## 13. Non-functional requirements

| ID | Requirement | Target / evidence |
| --- | --- | --- |
| NFR-001 | First contentful paint on a local network | Measured informally during browser runs; no formal budget recorded |
| NFR-002 | Snapshot hydration for the seeded household | Completes within the browser suite timeouts (default 30 s per action) |
| NFR-003 | Realtime message delivery to an open session | Observed without reload in the acceptance suite |
| NFR-004 | API availability signal | `GET /api/health` checks the database and returns 503 when it is down |
| NFR-005 | Time consistency | App timezone pinned; appointments stored as instants; medicines as wall-clock times |
| NFR-006 | Responsive support | Verified at 390, 834 and 1440 px widths |
| NFR-007 | Browser support | Chromium verified; Firefox and WebKit not verified |
| NFR-008 | Recoverable errors | One error envelope, user-facing retry states, app-level error boundary |
| NFR-009 | Data integrity | Transactions for multi-row writes; unique constraints for dedupe and duplicates |
| NFR-010 | Operability | Single process; environment validated at start-up; health check for hosts |

## 14. Security and privacy requirements

| ID | Requirement | Implementation |
| --- | --- | --- |
| SEC-001 | Passwords are never stored or logged in clear text | bcrypt cost 12; hash never returned by the API |
| SEC-002 | Access tokens are short-lived and not persisted in the browser | 15-minute JWT held in memory |
| SEC-003 | Refresh tokens are single-use and stored hashed | SHA-256 hash, atomic rotation, replay refused |
| SEC-004 | Session cookies are httpOnly and site-restricted | `sameSite=lax`, `secure` in production |
| SEC-005 | Authorization is server-side and row-scoped | `accessService` on every read and write |
| SEC-006 | Multi-row writes are atomic | Prisma transactions with row locks where needed |
| SEC-007 | Request bodies are validated | Zod schemas per endpoint |
| SEC-008 | Abuse is rate-limited | 20/min per IP on credential routes; 900/min per account ceiling; lower per-account limits on sync, messages and uploads |
| SEC-009 | Uploads cannot be guessed or hot-linked | Random names, content checks, HMAC-signed expiring URLs |
| SEC-010 | Security headers are set | `nosniff`, frame denial, no-referrer, HSTS in production |
| SEC-011 | Secrets are not shipped to the browser | Only `VITE_*` variables are bundled; secrets live in the API environment |
| SEC-012 | Weak or template secrets fail fast | Start-up validation with minimum length and placeholder checks |
| SEC-013 | Personal data is minimised | No health record exports, no third-party analytics, no advertising |
| SEC-014 | Errors do not leak internals | One public error shape; stack traces stay server-side |

Privacy notes: the product stores names, contact details, care notes, medicine names and visit
observations. That is personal data. No data leaves the deployment except through the API the
operator runs. Demonstration data is synthetic. No privacy impact assessment or legal review has
been recorded.

## 15. Accessibility requirements

| ID | Requirement | Status |
| --- | --- | --- |
| A11Y-001 | The senior interface uses larger type by default, with 18 px and 20 px root scales selectable by the user. | Implemented; verified in browser |
| A11Y-002 | All interactive controls are keyboard reachable with a visible focus ring. | Verified in browser |
| A11Y-003 | A skip link is the first focus stop and jumps to main content. | Verified in browser |
| A11Y-004 | Modals trap focus and return it to the trigger. | Verified in browser |
| A11Y-005 | Layouts have no horizontal overflow at 390, 834 and 1440 px. | Verified in browser |
| A11Y-006 | Status is never conveyed by colour alone; text labels accompany colour. | Implemented by review; no automated audit |
| A11Y-007 | Confirmations and destructive actions are labelled in plain language. | Implemented by review |
| A11Y-008 | Screens support zoom without loss of function. | Partial; no formal audit |

No formal WCAG conformance audit (for example axe or a screen-reader test protocol) has been run.
The project therefore claims accessible design intent and the verified checks above, not WCAG 2.1 AA
conformance.

## 16. Technical architecture and integrations

```
Browser ──HTTPS──► React SPA (Vite build: static files)
                      │ fetch + WebSocket (access token in memory)
                      ▼
                Express API (Node 20, one process)
                      │ Prisma Client
                      ▼
                PostgreSQL 16
                      │
                      └── local disk for uploads (UPLOAD_DIR)
```

| Layer | Technology | Notes |
| --- | --- | --- |
| Frontend | React 18, TypeScript 5.6, Vite 5, Tailwind CSS 3, React Router 6, Vitest | Static SPA; one data adapter interface |
| Backend | Node 20+, Express 4, TypeScript, Zod, `ws` | Route table, thin controllers, service layer |
| ORM / migrations | Prisma 5 with Prisma Migrate | 4 migrations applied in order |
| Database | PostgreSQL 16 (Docker locally, managed PostgreSQL in production) | 31 tables, 21 enums |
| Realtime | `ws` WebSocket at `/api/ws` | Authenticated by access token; single process |
| Scheduling | In-process 60-second reminder sweep | In-app notifications only |
| Files | Local disk with HMAC-signed URLs | No object storage |
| Email | None | By product decision |

Integrations: none external. There is no email provider, no SMS or push gateway, no object store, no
payment provider and no analytics SDK. The only outbound network calls are none by design; the mail
adapter deliberately avoids network calls and is covered by a unit test.

## 17. Data model overview

Domain groups and their main tables:

| Group | Tables |
| --- | --- |
| Identity | `users`, `refresh_tokens`, `user_preferences` |
| People and access | `senior_profiles`, `family_relationships`, `caregiver_profiles`, `care_team_members` |
| Medicines | `medications`, `medication_schedules`, `medication_logs` |
| Appointments | `appointments`, `appointment_outcomes`, `appointment_prescriptions`, `appointment_change_requests` |
| Caregivers and visits | `caregiver_assignments`, `visits`, `visit_reports` |
| Tasks and evidence | `care_tasks`, `care_task_activities`, `care_activity_evidence`, `care_activity_verifications` |
| Wellbeing and safety | `wellbeing_checkins`, `emergency_contacts`, `emergency_events` |
| Messaging | `conversations`, `conversation_participants`, `messages`, `message_attachments`, `message_reads`, `message_reactions` |
| Notifications | `notifications` |
| Invitations | `senior_invitations`, `caregiver_invitations` |

Key modelling decisions:

- A senior is owned by family relationships, not by a user row; the senior's account link is
  optional until invitation acceptance.
- One family account can relate to several seniors (multi-senior support).
- Visit identifiers are deterministic per assignment and slot, which makes visit generation
  idempotent.
- `notifications.dedupe_key` is unique, so reminder fan-out cannot duplicate.
- `care_task_activities` is append-only and stores the actor and both statuses.
- Appointment outcomes and prescriptions are one-to-many with a stable sort order.

## 18. Error handling and edge cases

| Case | Behaviour |
| --- | --- |
| Wrong credentials | 401 with a generic message; email existence is not revealed |
| Expired access token | Client refreshes once, then retries; failed refresh returns to sign-in |
| Rotated refresh token replayed | 401; the session is not extended |
| Cross-household read or write | 403; no partial write |
| Invalid or missing body fields | 400 with a field-level message |
| Duplicate pending change request | 409 |
| Answering an already answered change request | 409 |
| Re-resolving an already resolved visit | 409 |
| Duplicate dose slot or reminder | Prevented by unique keys |
| Failed prescription insert | Whole outcome transaction rolls back |
| Upload too large | 413; rejected before storage |
| Spoofed image content | 400; magic-byte check fails |
| Tampered signed URL | 403 |
| Database unavailable | `/api/health` returns 503; API start-up fails fast on bad config |
| Slow or dropped WebSocket | Client reconnects with backoff and a fresh token; queued sends show a resync state |
| Duplicate SOS submission | The second submission is refused while one is saving |
| Senior invitation reused or expired | Refused with a clear message |
| Same senior created twice | Duplicate detection is not race-safe; two users could create near-identical profiles |

## 19. Acceptance criteria

Each criterion is testable. IDs map to automated checks where noted.

| ID | Criterion | Evidence |
| --- | --- | --- |
| AC-001 | A family user can register, create a senior and reload into the same workspace. | Browser acceptance |
| AC-002 | A caregiver can register and land on the caregiver dashboard. | Browser acceptance |
| AC-003 | A senior invitation link creates a senior account and is refused on reuse. | Browser acceptance |
| AC-004 | Each role is blocked from the other roles' workspaces. | Browser acceptance, API authorization suite |
| AC-005 | A family user cannot read or change another household's records. | API authorization suite |
| AC-006 | A caregiver cannot edit medicines or task details. | API and browser checks |
| AC-007 | A dose can be recorded as taken, postponed or unable and survives a reload. | Browser acceptance |
| AC-008 | An appointment can be created and appears after reload with the typed local time. | Browser acceptance |
| AC-009 | An outcome with two prescriptions saves in order, and a failing save rolls back. | API verification |
| AC-010 | A senior reschedule request does not change the appointment until approved. | Browser workflow, API verification |
| AC-011 | Accepting an assignment creates visits; declining creates none. | Browser workflow |
| AC-012 | A caregiver can start a visit, submit evidence and a report; the family sees them. | Browser workflow |
| AC-013 | A task moves only through allowed transitions and keeps a complete history. | Unit and API tests |
| AC-014 | A family user can verify submitted evidence and the decision is stored. | Browser workflow, API verification |
| AC-015 | A message reaches an open second session without reload. | Browser acceptance |
| AC-016 | An SOS event can be created, acknowledged and resolved, and states that nobody was contacted. | Browser acceptance |
| AC-017 | Signed-out password reset is unavailable and explained on screen. | Product review |
| AC-018 | Uploads reject non-images, oversized files and tampered URLs, and accept real images. | Browser and API checks |
| AC-019 | Health endpoint reports database state. | Local live check |
| AC-020 | Layouts at 390, 834 and 1440 px have no horizontal overflow. | Browser acceptance |

## 20. Testing and validation

Recorded verification run (10–11 December 2026, Windows, local PostgreSQL). These are results of
that run, not permanent guarantees.

| Check | Result |
| --- | --- |
| Typecheck (frontend and backend) | Pass, exit 0 |
| Frontend unit tests | 191 / 191 in 19 files |
| Backend unit tests without a database | 46 passed, 66 skipped by design (14 files) |
| Backend suites with a database | 112 / 112 in 14 files |
| Browser acceptance (Chromium) | 70 / 70 checks |
| Browser workflows | 12 / 12 checks |
| Script safety tests (`node:test`) | 27 / 27 |
| Live API verification script | 63 API checks passed locally |
| Task lifecycle verification | All checks passed locally |
| Collaboration verification | All checks passed locally |
| Production build | Backend `tsc` and frontend `vite build` pass; large-chunk warning only |
| Isolated E2E database lifecycle | Two full runs passed; each disposable database removed; development database counts unchanged |
| GitHub Actions | Workflow defined; **never executed** (no remote) |
| Docker image | **Not built or verified** |

Test approach:

- Pure domain logic is unit tested (lifecycle rules, selectors, submission guards, validators).
- Database suites use dedicated schemas, so they never write to application data.
- Browser suites click through real screens and re-read every write from the API.
- Verification scripts exercise the HTTP API and clean up, or run against a disposable database.

## 21. Known limitations

1. **No email delivery.** Invitations and reset links are never emailed. A signed-out user cannot
   reset a password; a signed-in user changes it in Settings.
2. **No SMS or push.** SOS is in-app only. Nothing reaches a phone or an external contact.
3. **Local disk uploads.** Files live under `UPLOAD_DIR` on one host. Ephemeral hosting loses them on
   deploy; two instances do not share them.
4. **Single-process design.** Realtime sockets, the reminder scheduler, rate-limit counters and
   uploads are per-process. Multiple instances would need shared pub/sub, a shared store and shared
   storage.
5. **CI not run.** The workflow exists and was validated locally, but no remote exists, so no job
   has executed on GitHub.
6. **Docker image not verified.** A Dockerfile exists; the build was never run.
7. **No deployment.** Render blueprint written, never applied; no domain, TLS or managed database.
8. **Browser coverage.** Chromium only; Firefox and WebKit untested. No real-device testing.
9. **No lint.** ESLint is not configured.
10. **Dependency advisories.** Two high-severity advisories need breaking major upgrades (Zod 4 and
    React Router 7), deferred.
11. **No formal accessibility audit.** Verified checks only; no WCAG conformance claim.
12. **Operational gaps.** No log aggregation, alerting, metrics or backup automation beyond the
    scripts supplied.
13. **Partial verification on some UI paths.** The family assign form, family-member add success
    path and missed-visit UI are API-verified but not browser-driven.
14. **In-app reminders were not observed arriving on a screen**; the write path is verified at API
    level.
15. **Duplicate senior creation is not race-safe.**

## 22. Deployment requirements

| Item | Requirement |
| --- | --- |
| Runtime | Node.js 20 or newer for the API; static hosting for the frontend build |
| Database | PostgreSQL 16, managed service recommended; TLS required |
| Migrations | `prisma migrate deploy` per release; schema kept in `backend/prisma` |
| Frontend configuration | `VITE_API_URL` set at build time to the public API base URL |
| API configuration | `DATABASE_URL`, `JWT_SECRET` (24+ characters, not a template value), `CORS_ORIGIN`, `APP_ORIGIN`, `PORT`, `UPLOAD_DIR`, upload limit, rate limits, `APP_TIMEZONE` |
| Secrets | Platform secret store only; never in the repository |
| Persistent storage | A durable volume for `UPLOAD_DIR`; a free tier without disk cannot keep uploads |
| Health check | HTTP `GET /api/health`, 200 only when the database answers |
| Realtime | The host and proxy must allow WebSocket upgrades on `/api/ws` |
| CORS | Exact production frontend origin(s) |
| Single instance | Required for realtime, scheduler, rate limits and local uploads |
| Backups | `database/scripts/backup.sh` and a guarded restore; restore has not been run end to end |
| Email | Not required: links are shown in the app |

## 23. Product risks and dependencies

| ID | Risk | Impact | Mitigation / status |
| --- | --- | --- | --- |
| R-001 | SOS could be mistaken for an emergency service | Safety and trust | Plain in-app wording, 112 prompt, documented boundary; open residual risk |
| R-002 | Ephemeral hosting loses uploaded evidence | Loss of care records | Requires a paid persistent volume; documented |
| R-003 | Single process cannot scale horizontally | Availability during growth | Documented; pub/sub and shared storage required |
| R-004 | No email means invitation and reset friction | Onboarding effort | Copyable links; password change while signed in |
| R-005 | Dependency advisories | Security exposure | Upgrades planned; breaking changes deferred |
| R-006 | No CI execution before first push | Regressions unnoticed | Workflow exists; must run on first push |
| R-007 | Local disk upload without backup | Permanent loss | Backup plan needed with deployment |
| R-008 | Informal performance evidence | Unknown behaviour at scale | Measure before production use |
| R-009 | Caregiver supply and trust | Product adoption | Out of MVP scope; no directory vetting beyond profile data |
| R-010 | Regulatory and medical-claim risk | Legal | No diagnosis, advice or dosage recommendation is offered; synthetic demo data only |

Dependencies: Node.js 20+, PostgreSQL, npm registry access, Chromium for browser tests, and a hosting
platform with persistent storage for uploads.

## 24. Future roadmap

Phases are proposals, not commitments. Nothing below is implemented.

| Horizon | Item | Why |
| --- | --- | --- |
| Near term | Commit and push; run GitHub Actions | Turn written CI into executed evidence |
| Near term | Build and verify the Docker image | Prove the container path |
| Near term | Run a formal accessibility audit and add lint | Quality gate |
| Near term | Upgrade Zod 4 and React Router 7 | Close advisories |
| Next | Email provider for invitations and reset | Remove invitation friction and restore signed-out reset |
| Next | Object storage with signed links | Durable evidence across deploys |
| Next | Shared pub/sub and shared cache | Multi-instance realtime and rate limits |
| Next | Metrics, structured logging and alerting | Operability |
| Later | SMS or push escalation for SOS, with explicit consent | Reach contacts outside the app |
| Later | Native or installable mobile experience | Senior convenience |
| Later | Organisation accounts and multi-household agencies | Professional care providers |
| Later | Exportable care summaries | Sharing with clinicians, with consent |
| Later | Localisation and additional time zones | Wider use |

## 25. Out-of-scope features

- Medical diagnosis, treatment advice, dosage recommendations, interaction checking.
- Emergency dispatch, monitored alarms or a connection to emergency services.
- Email, SMS or push delivery.
- Cloud object storage.
- Payments, invoicing, payroll or caregiver marketplace.
- Admin console or platform operations role.
- Clinical records, e-prescriptions or interoperability standards (FHIR, HL7).
- Native iOS or Android applications.
- Multi-tenant organisations, SSO or enterprise administration.
- Analytics, advertising or data monetisation.
- Video calls, voice calls or remote monitoring devices.
- Insurance, billing or claims processing.

---

## Appendix A — Requirement status summary

| Status | Count | Examples |
| --- | ---: | --- |
| Implemented and verified | 51 | Sign-in, scoping, medicines, appointments, tasks, visits, messaging, SOS |
| Implemented, partially verified | 9 | Family assign form, missed-visit UI, photo evidence, in-app reminder display, duplicate SOS |
| Not implemented (by product decision) | 1 | Signed-out password reset |
| Not implemented (out of scope) | See §25 | Email, SMS, cloud storage, admin, clinical features |

## Appendix B — Source documents

- `README.md` — setup, roles, stack, limits.
- `docs/ARCHITECTURE.md` — components, auth, realtime, storage, scheduler.
- `docs/API.md` — endpoints, payloads, error envelope.
- `docs/TESTING.md` — commands and recorded results.
- `docs/PROJECT_STATUS.md` — feature classification and readiness.
- `docs/ELDERCARE_FEATURE_INVENTORY.md` — feature-by-feature evidence.
- `docs/ELDERCARE_USER_JOURNEYS.md` — journey detail and gaps.
- `docs/DEPLOYMENT.md`, `docs/ENVIRONMENT.md` — deployment and configuration.
