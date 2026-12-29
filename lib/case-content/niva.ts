import type { CaseSectionKey } from "@/lib/case-study-sections";

/**
 * NIVA — case-study copy, in Shally's words.
 *
 * Blank lines separate blocks. A block of "- " lines is a list, "1. " lines are
 * numbered steps, and a line starting "### " is a subheading. An empty string
 * keeps a section off the page.
 */
export const NIVA_COPY: Record<CaseSectionKey, string> = {
  overview: `NIVA is a hyperlocal, two-sided marketplace designed to make plant shopping and garden care more accessible to urban communities.

Customers can select their apartment society or city, discover plants and gardening products from nearby nurseries, check availability, and place orders for delivery or pickup.

For nursery owners, NIVA provides a digital storefront to manage inventory, receive orders, fulfil purchases and track earnings.

The platform also includes an administrative layer for vendor verification, marketplace operations and order management.`,

  problem: `Buying plants locally often involves fragmented discovery, limited inventory visibility and uncertainty about seller reliability.

NIVA addresses these challenges through:

- Fragmented discovery: Bringing nearby nurseries and their products into one location-based marketplace.
- Inventory uncertainty: Displaying vendor-specific product availability.
- Delivery confusion: Connecting delivery eligibility with apartment societies and serviceable locations.
- Trust and reliability: Introducing vendor verification, storefronts and customer reviews.
- Limited digital reach: Giving neighbourhood nurseries tools to showcase products and manage orders.
- Lack of aftercare: Extending the experience beyond purchasing through garden services.

These are product problem hypotheses and design assumptions, not findings from formal user research.`,

  // The persona cards sit above this note (components/apps/personas.tsx).
  audience: `These are illustrative representations of target user archetypes, not interviewed individuals. Goals and pain points are design assumptions.`,

  // The three journey cards sit above this note (components/apps/personas.tsx).
  flow: `One marketplace, with a separate journey for each role.`,

  // The four illustrated cards sit above this note (components/apps/personas.tsx).
  features: `Implementation varies across features. Some experiences are partially implemented or remain planned. Online payments are part of the future roadmap.`,

  // Intro only: the three cards follow it (components/apps/personas.tsx).
  assistant: `NIVA includes an AI assistant that combines Retrieval-Augmented Generation (RAG) with tool calling to answer plant-related questions and retrieve live marketplace information.

Rather than relying entirely on an LLM's internal knowledge, the assistant uses two distinct sources of information.`,

  architecture: `NIVA combines a modern web application architecture with a retrieval-based AI assistant.

- Frontend: React
- Backend: Node.js and Express
- Database: Neon PostgreSQL
- Vector Search: pgvector
- AI Models: Groq-hosted language models with fallback support
- Embeddings: BGE-small
- AI Architecture: RAG, tool calling and a bounded agent workflow

The assistant follows a controlled process:

1. A user submits a question through the chat interface.
2. The backend determines whether the question requires knowledge retrieval or live application data.
3. Relevant knowledge is retrieved or an approved tool is invoked.
4. The language model generates a response using the available evidence.
5. The response is checked before being returned to the user.`,

  // Intro only: the three cards follow it (components/apps/personas.tsx).
  metrics: `NIVA does not yet have instrumented production usage analytics. The following metrics are proposed to evaluate marketplace adoption and performance.`,

  testing: `The current validation focuses on implementation audits and structured AI evaluation rather than real-world user validation.

Key findings include:

- The assistant can retrieve plant-care information and access live marketplace data through controlled tools.
- Evaluation identified cases where technically successful retrieval still produced unsupported advice.
- Language variations such as Hinglish can affect retrieval relevance.
- Similarity thresholds can prevent relevant information from being retrieved.
- Some marketplace experiences require further implementation and verification.

Formal customer research, usability testing and production analytics remain important next steps.`,

  future: `### 1. Strengthen the Core Marketplace

Improve inventory reliability, verify customer and vendor journeys, align product policies with actual functionality, and strengthen notifications and account management.

### 2. Expand Marketplace Capabilities

Introduce online payments, community-based plant borrowing and lending, and additional garden services.

### 3. Advance AI Experiences

Improve multilingual retrieval, strengthen response evaluation, expand the knowledge base and develop AI-powered garden design and image-generation experiences.`,

  learnings: `### 1. The right AI architecture starts with understanding the problem.

Plant-care guidance needs contextual knowledge retrieval, while stock, pricing and orders need live application data.

### 2. Trust must be designed into the experience.

AI responses need reliable evidence, backend-enforced permissions and the ability to admit when information is unavailable.

### 3. AI evaluation goes beyond model accuracy.

Retrieval relevance, tool selection, response grounding and security must each be evaluated separately.

### 4. Building a feature is different from solving a user problem.

A reliable experience depends on the complete journey, including data persistence, feedback and error handling.

### 5. Marketplace trust is a product decision.

Vendor verification, accurate inventory, transparent delivery and reliable fulfilment are essential.

### 6. An MVP needs operational thinking, not just feature completeness.

Analytics, notifications, support and payment reliability matter alongside core functionality.

### 7. Product decisions should connect to measurable outcomes.

Success should be measured through completed orders, vendor activation, repeat purchases and AI quality—not simply features shipped.`,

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
