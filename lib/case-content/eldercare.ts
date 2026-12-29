import type { CaseSectionKey } from "@/lib/case-study-sections";

/**
 * ElderCare — case-study copy, written from content/prd/eldercare.md and the
 * eldercare repository. The illustrated cards are in
 * components/apps/eldercare-cards.tsx.
 *
 * Blank lines separate blocks; "- " lines are a list, "1. " lines are numbered
 * steps, "### " is a subheading. An empty string keeps a section off the page.
 */
export const ELDERCARE_COPY: Record<CaseSectionKey, string> = {
  overview: `ElderCare is a care-coordination web application that helps a household look after an older relative from one shared record.

Families can manage medicines, appointments, caregivers and care tasks, then review what actually happened.

The senior gets a deliberately simple, large-type workspace for today's medicine, appointments, check-in, messages and help.

Caregivers work from a visit-focused view with their schedule, a task checklist, evidence capture and visit reports.`,

  problem: `Care for an older relative is often coordinated across phone calls, paper notes, messaging apps and memory.

ElderCare addresses these challenges through:

- Fragmented records: Keeping medicines, appointments and visit notes in one shared record.
- Unclear ownership: Showing who is covering a visit, what was agreed and whether a task was done.
- Missed routine care: Giving doses and visits a shared, visible status.
- Coordination overhead: Updating the care circle once instead of explaining each change to every person.
- Hard-to-use screens: Giving the senior fewer choices and larger text.
- Privacy concerns: Limiting each person to the records their role allows.

These are product problem hypotheses and design assumptions, not findings from formal user research.`,

  audience: `These are illustrative representations of target user archetypes, not interviewed individuals. Goals and pain points are design assumptions.`,

  flow: `One shared record, with a different journey for the family, the caregiver and the senior.`,

  features: `It is a coordination aid, not a clinical system, and makes no medical claims. Invitation links are copied by hand, because there is no email, SMS or push delivery.`,

  assistant: `Care information is personal, so ElderCare decides on the server who can see and change each record.

It is also clear about its limits: SOS is saved inside the app and does not contact emergency services.`,

  architecture: `ElderCare is a single-page web application backed by an API and a relational database.

- Frontend: React, TypeScript, Vite and Tailwind CSS
- Backend: Node.js and Express
- Database: PostgreSQL
- ORM: Prisma
- Realtime: WebSocket
- Authentication: Short-lived access tokens and rotating refresh tokens
- Storage: Local files behind signed, expiring links

A change follows a controlled process:

1. A user acts in their family, senior or caregiver workspace.
2. The API identifies the user from their session and validates the request.
3. Role and record permissions are checked on the server.
4. The change is written to PostgreSQL, in a transaction when several rows are involved.
5. Messages, presence and typing are delivered in real time over one authenticated connection.`,

  metrics: `ElderCare is not deployed and has no usage analytics. The following metrics are proposed to evaluate adoption and usefulness.`,

  testing: `The current validation focuses on automated tests and browser checks on a local setup rather than real-world user validation.

Key findings include:

- Backend database suites passed 112/112 and frontend unit tests 191/191.
- Browser acceptance checks passed 70/70.
- Browser testing found five defects, including every senior invitation being rejected. All were fixed.
- Real devices, browsers other than Chromium and a formal accessibility audit are not yet covered.
- The Docker image has not been built and the product has not been deployed.

Formal user research, usability testing with seniors and caregivers, and a privacy review remain important next steps.`,

  future: `### 1. Make the Product Deployable

Verify the container, deploy with persistent file storage, and add monitoring and backups.

### 2. Improve Trust and Accessibility

Run a formal accessibility audit, close dependency advisories and review privacy obligations.

### 3. Reduce Coordination Friction

Add email for invitations and password reset, and consider SMS or push escalation for SOS with consent.

### 4. Extend the Care Circle

Explore a mobile experience, care summaries shared with consent, and accounts for care agencies.`,

  learnings: `### 1. Design each role's screen separately.

Family, senior and caregiver share one record but need very different views of it.

### 2. Permissions belong on the server.

Role and record checks cannot depend on what the screen chooses to show.

### 3. A finished screen is not a finished journey.

Testing real flows across roles found defects that looked fine screen by screen.

### 4. Be honest about safety limits.

An SOS button that contacts no one outside the app has to say so plainly.

### 5. Simplicity is a product feature.

Fewer choices and larger text matter more to a senior than more functions.

### 6. Proof builds trust in care.

Task history, evidence and verification show what happened, not only what was planned.

### 7. Local success is not launch readiness.

Deployment, storage, monitoring and support still decide whether a household could rely on it.`,

  context: "",
  research: "",
  strategy: "",
  requirements: "",
  scope: "",
  mvp: "",
  ia: "",
  ux: "",
  execution: "",
  launch: "",
};
