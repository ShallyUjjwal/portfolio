import type { CaseSectionKey } from "@/lib/case-study-sections";

/**
 * Souly AI — case-study copy, in Shally's words. The illustrated cards for
 * users, experience, features, analysis and metrics are in
 * components/apps/souly-cards.tsx.
 *
 * Blank lines separate blocks; "- " lines are a list, "1. " lines are numbered
 * steps, "### " is a subheading. An empty string keeps a section off the page.
 */
export const SOULY_COPY: Record<CaseSectionKey, string> = {
  overview: `Souly is an AI-powered business analytics workspace designed to make data analysis more accessible and trustworthy.

Users can upload CSV, Excel or JSON files, explore data quality, and ask business questions in natural language. Souly translates these questions into SQL, validates the queries and executes them in a read-only environment.

The results are presented through charts, tables and plain-language insights, with the underlying SQL and supporting evidence available for inspection.

Users can also save their analyses, build dashboards and create reports that can be exported as PDF or PowerPoint presentations.`,

  problem: `Business users often have access to data but struggle to turn it into reliable answers.

Souly addresses these challenges through:

- SQL dependency: Making data exploration accessible to users who understand business questions but may not know SQL.
- Unreliable AI answers: Ensuring numerical answers come from executed database queries rather than model-generated guesses.
- Limited transparency: Allowing users to inspect the SQL, results and evidence behind an answer.
- Disconnected analysis workflows: Bringing data upload, analysis, visualisation and reporting into one workspace.
- Repeated reporting work: Helping users reuse saved analyses to create dashboards and structured reports.
- Data privacy concerns: Keeping datasets isolated between workspaces and controlling access through user permissions.

These are product problem hypotheses and design assumptions, not findings from formal user research.`,

  audience: `These are illustrative representations of target user archetypes, not interviewed individuals. Goals and pain points are design assumptions.`,

  flow: `One analytics workspace, with different workflows for analysis, reporting and review.`,

  features: `Implementation varies across features. Some capabilities are partially implemented or require additional live-environment verification. Email delivery, certain sharing and scheduling workflows, and production deployment readiness have remaining limitations.`,

  assistant: `Souly uses an AI-assisted natural-language-to-SQL workflow to convert business questions into verifiable database analysis.

Rather than allowing an LLM to directly access or modify the database, the system treats AI output as an untrusted proposal.`,

  architecture: `Souly combines a modern analytics application with a controlled AI analysis pipeline.

- Frontend: Next.js, React and TypeScript
- Backend: Python and FastAPI
- Database: PostgreSQL
- Data Processing: Pandas and SQLAlchemy
- SQL Validation: SQLGlot
- AI Providers: Groq-compatible API and Gemini support
- Observability: Langfuse Cloud
- Visualisation: Recharts
- Deployment: Docker and Render configuration

The AI workflow follows a controlled architecture:

1. A hybrid planner interprets the business question.
2. The AI provider receives dataset metadata and bounded, redacted samples.
3. The model proposes structured output and SQL.
4. SQLGlot validates the query against security and dataset rules.
5. PostgreSQL executes the query in a read-only transaction.
6. Deterministic processing generates summaries and chart recommendations.
7. Evidence checks verify numerical claims against query results.

The model does not receive database credentials or execute SQL directly.`,

  metrics: `Souly does not yet have instrumented production usage analytics. The following metrics are proposed to evaluate product adoption and performance.`,

  testing: `The current validation focuses on automated testing, structured AI evaluation, security checks and implementation audits rather than real-world user validation.

Key findings include:

- SQL validation and read-only execution help prevent unsafe database operations.
- Numerical claims can be checked against executed query results.
- A query can be technically valid and safe while still answering the wrong business question.
- Evaluation identified cases where summaries introduced unsupported context or omitted requested dimensions.
- Human reviews provide an independent way to assess completed analyses.
- Automated and human evaluation have limitations and should not be treated as proof of production accuracy.

Formal customer research, usability testing, production analytics and broader live-model evaluation remain important next steps.`,

  future: `### 1. Strengthen Analysis Reliability

Improve answer completeness, reduce unsupported summaries, strengthen clarification behaviour and expand live-model evaluation.

### 2. Improve Product Adoption

Instrument the activation funnel, improve onboarding, complete browser verification of key journeys and measure repeat usage.

### 3. Expand Analytics Capabilities

Introduce controlled data correction workflows, token streaming, additional data connectors and more advanced analysis capabilities.

### 4. Improve Enterprise Readiness

Strengthen operational monitoring, privacy and retention controls, deployment verification and multi-instance support.`,

  learnings: `### 1. AI should assist analysis, not invent the answer.

The database should supply the numbers, while AI helps users understand and explore them.

### 2. A valid query does not guarantee a correct answer.

The system must also check whether the analysis actually addresses the user's question.

### 3. Transparency builds trust.

Showing SQL, results and supporting evidence makes AI-generated analysis easier to inspect.

### 4. AI evaluation needs multiple layers.

SQL validity, factual correctness, relevance and groundedness measure different aspects of quality.

### 5. Security must be part of the architecture.

Read-only execution, workspace isolation and backend validation cannot depend on prompt instructions alone.

### 6. A useful analytics product goes beyond answering questions.

Saving analyses, building dashboards and creating reports help users turn insights into reusable work.

### 7. Product success is measured through user outcomes.

The goal is not simply to generate more AI responses, but to help users complete meaningful analyses and make better-informed decisions.`,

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
