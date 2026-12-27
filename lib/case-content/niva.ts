import type { CaseSectionKey } from "@/lib/case-study-sections";

/**
 * NIVA (Plant Market) — case-study copy. FILL IN ONLY WHAT IS TRUE.
 *
 * - Leave a section as "" to keep it hidden. Once any section has text, the
 *   page shows only the sections you've written (see lib/case-study-sections.ts).
 * - Separate paragraphs with a blank line.
 * - Don't pad: a sharp 3-section case study beats 19 thin ones.
 *
 * The prompt above each field is what a reader of a product case study
 * expects to learn there — answer it in your own words, with real numbers only.
 */
export const NIVA_COPY: Record<CaseSectionKey, string> = {
  // What is NIVA, for whom, and what was your role? One paragraph.
  overview:
    "NIVA is a two-sided, hyperlocal plant and garden marketplace. Customers pick their society or city, browse live nursery stock (plants, seeds, pots), order for delivery or pickup, and book garden services. Nurseries get a storefront, inventory, an order inbox and a commission ledger. NIVA admins approve vendors, oversee orders and payments, and record payouts.",
  // What was broken or missing for plant buyers/sellers? What evidence showed it?
  problem:
    "The problems below are hypotheses, not research findings, with how the product responds today:\n\n- Shoppers cannot tell what is in stock nearby: per-vendor inventory with location-scoped listings.\n- They are unsure a nursery delivers to their society: delivery is checked against society and city, with a waitlist.\n- Unknown sellers are hard to trust: a vendor approval gate, reviews and storefronts.\n- There is no aftercare: bookable garden services (partially built).\n- Vendors lack online reach and stock tools: a storefront, inventory, order inbox and ledger.",
  // Market, constraints, team, timeline — anything that shaped the decisions.
  context: "",
  // What did you do to learn (interviews, competitor review, data)? What did you find?
  research: "",
  // Who exactly is the user? Segments, needs, behaviours.
  audience:
    "Three personas, written as design proposals rather than research outputs:\n\n- The urban plant parent: an apartment resident who wants healthy plants fast and help keeping them alive.\n- The neighbourhood nursery owner: wants more customers, simple stock tools, clear commission and fast payouts.\n- The marketplace operations lead: needs an approval queue, order oversight, payout controls and an audit trail.",
  // Why this approach? What did you choose NOT to do?
  strategy: "",
  // Must-haves that came out of research, and how you prioritised them.
  requirements: "",
  // What was in scope and out of scope for the first release?
  scope:
    "An audit of 35 MVP features found 9 completed and working, 9 partially implemented and 2 implemented but not working, including AI garden generation. Online payment is future scope.\n\nMarket, user and metric targets are hypotheses: there is no research, analytics or traction data yet.",
  // The smallest version that tested the core bet.
  mvp: "",
  // How the product is organised: catalogue, listings, search, accounts…
  ia: "",
  // The key journey(s), e.g. discover → evaluate → buy / list → sell.
  flow:
    "- Customer: pick a location, browse, add to cart, sign in, check out with cash on delivery, then track or cancel.\n- Vendor: register, get admin approval, list stock and services, accept orders, fulfil them and view earnings.\n- Admin: approve vendors, oversee orders, moderate the catalogue, handle refunds and payouts.",
  // Notable interface decisions and the reasoning behind them.
  ux: "",
  // Data model, tooling, any AI/recommendation pieces — only what was built.
  architecture:
    "NIVA includes an AI assistant that uses retrieval-augmented generation (RAG) and tool calling.",
  // How it was built: sequencing, trade-offs, what changed along the way.
  execution: "",
  // How you validated it and what the testing changed.
  testing: "",
  // How it shipped and to whom.
  launch: "",
  // Real outcomes only. If there are no numbers yet, say what you observed.
  metrics: "",
  // What you would do differently.
  learnings: "",
  // What comes next.
  future: "",
};
