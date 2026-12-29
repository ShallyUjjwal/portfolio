import type { CaseSectionKey } from "@/lib/case-study-sections";

/**
 * Case pages for the analysis and strategy work. Every line comes from
 * Shally's own decks and teardown notes; practice and conceptual work says so.
 */
export type AnalysisId = "freebuff" | "swiggy" | "duolingo" | "ugly";

export const ANALYSIS_COPY: Record<AnalysisId, Partial<Record<CaseSectionKey, string>>> = {
  freebuff: {
    overview:
      "Freebuff is an AI-powered workspace where agents can perform tasks on a user's behalf. After using it regularly for approximately three months, I examined a critical part of the experience: what happens after an AI agent makes changes?\n\nThe teardown focused on whether users could discover those changes, inspect the results and recover when something went wrong—all without losing control of their work.",
    problem:
      "Giving an AI agent permission to perform an action does not necessarily mean the user agrees with the result.\n\nI found gaps in the post-execution experience: it was difficult to locate and inspect changes, and I could not find a clear way to undo an unwanted result.\n\nThis created a gap between authorising an action and accepting its outcome.",
    research:
      "Based on approximately three months of personal, hands-on use. These are individual observations, not validated user research.",
    strategy:
      "I prioritised opportunities using my own impact-versus-effort assessment. This was a preliminary judgement, not an engineering estimate.",
    metrics:
      "These are proposed measures. No product baselines, experiments or outcomes are claimed.",
    learnings:
      "### Permission is not acceptance.\n\nUsers may authorise an AI action without agreeing with its output. These should be separate decisions.\n\n### Visibility creates control.\n\nUsers need to understand what changed before they can confidently accept or reject it.\n\n### Recovery is part of the experience.\n\nFor AI agents that modify user work, a reliable undo or recovery path is essential to trust.\n\n### Prioritisation needs evidence.\n\nMy impact-versus-effort ranking is an initial hypothesis; user feedback and engineering input are needed before committing to a roadmap.",
    future:
      "This teardown is based on one person's experience over approximately three months. It does not establish how frequently other users encounter these problems, how severe they are across different workflows, or how technically feasible each proposed solution would be.\n\nThe next step would be to validate the observations through user interviews and usability testing, assess recovery feasibility with engineering, and test whether the proposed review flow improves user confidence without slowing down task completion.",
  },
  swiggy: {
    overview:
      "A practice root-cause analysis examining an illustrative 18% decline in monthly repeat orders in Bengaluru over two months. The dataset is hypothetical and is not Swiggy's internal data.\n\nThe goal was to move beyond the headline metric, identify where the customer experience might be breaking down, and develop a testable recovery strategy.",
    problem:
      "I first defined the metric: a repeat order means a customer places another order after a previous purchase, not simply taps the reorder button.\n\nI then broke down the decline by customer segment to understand whether the problem was concentrated among new or existing customers.",
    research:
      "The illustrative case data pointed to four signals:",
    strategy:
      "Working hypothesis: Fewer active delivery partners, longer pickup distances and reduced earnings may be contributing to more assignment rejections. Repeated assignment attempts could then increase delivery time and weaken the experience for regular customers.\n\nThis is a plausible explanation based on the illustrative data, not a confirmed root cause.\n\nI prioritised three interventions:",
    testing:
      "Rather than introducing changes citywide, I proposed a six-week pilot in selected Bengaluru zones.\n\nCompare pilot zones against similar zones without the interventions. Track operational improvements alongside customer outcomes to understand whether better assignment performance translates into more repeat orders.",
    metrics:
      "The following are proposed targets for the illustrative pilot, not actual Swiggy results or validated benchmarks.",
    learnings:
      "- Segment before theorising: An overall metric can hide which customer group is experiencing the problem.\n- Break down the funnel: Looking at delivery stages helped identify assignment as a potential bottleneck.\n- Separate signals from causes: Correlation can guide a hypothesis, but it does not prove causation.\n- Connect operational metrics to customer outcomes: Faster assignments matter only if they improve the experience and encourage customers to return.\n\nWith another iteration, I would investigate delivery fees alongside delays, speak directly with delivery partners, and validate the relationship between delivery experience and repeat purchasing.",
  },
  duolingo: {
    overview:
      "A practice root-cause analysis examining an illustrative decline in onboarding completion from 46% to 33% over four weeks. The figures are hypothetical and are not Duolingo's internal data.\n\nThe objective was to investigate where new users were dropping out, distinguish product-related causes from external factors, and identify an intervention that could improve completion without compromising learning quality.",
    problem:
      "I first defined onboarding completion as completing the first lesson and creating a profile.\n\nCompletion fell from 46% to 33% — a 13-percentage-point decline, equivalent to approximately 28% fewer users completing the journey relative to the earlier rate.",
    research:
      "I investigated external factors and product changes before forming a root-cause hypothesis.",
    strategy:
      "Working hypothesis: The redesigned first lesson may have introduced additional friction, particularly around the microphone permission request and speaking exercises, causing more new users to abandon onboarding.\n\nI proposed addressing the friction incrementally:",
    testing:
      "Test one change at a time using separate experiment groups.\n\n- First, test optional microphone access against the existing experience.\n- Next, test a shorter first lesson independently.\n- Compare completion rates and learning-quality guardrails before combining successful changes.\n\nThis helps isolate the effect of each intervention rather than attributing improvement to multiple simultaneous changes.",
    metrics:
      "These are proposed evaluation measures; no experiment results from the proposed fixes are available.",
    learnings:
      "- Rule out before attributing: Check releases, outages, markets and platforms before assuming a product change caused a decline.\n- Use funnel evidence to locate friction: Overall completion tells you something is wrong; step-level analysis helps identify where.\n- Treat experiment results carefully: A difference between groups is a useful signal, but the underlying cause still needs investigation.\n- Change one thing at a time: Isolated experiments make it easier to understand which intervention works.\n- Protect the core product value: Improving onboarding completion should not come at the cost of actual learning and long-term engagement.\n\nWith another iteration, I would inspect step-level abandonment, compare microphone permission behaviour across user segments, and validate whether the redesigned lesson itself introduced unnecessary friction.",
  },
  ugly: {
    overview:
      "UGLY explores a different approach to mid-priced beauty: products that are worth using and objects worth keeping.\n\nThe concept combines distinctive, Indian-inspired design with refillable packaging. Instead of replacing the entire product, customers keep the case and replenish the formula.\n\nThis is a conceptual strategy project. The brand has not been launched, and the product concept has not been validated with customers.",
    problem:
      "The starting hypothesis: many accessible, mid-priced beauty products compete on formula, price and appearance, while their packaging is often treated as disposable.\n\nCould a distinctive, reusable case give customers a reason to choose a product, keep it and return for refills?",
    audience:
      "Initial segment to test: Women aged 22–35 in metro and tier-1 Indian cities who are interested in distinctive design and premium-feeling products at accessible prices.\n\nThis is a target-customer hypothesis, not a segment established through user research.",
    strategy:
      "A focused launch range designed to test the core proposition before expanding.",
    testing:
      "Seven proposed experiments to reduce uncertainty before significant investment.\n\nThe experiments explore willingness to pay, interest in refills, preferred shade range, packaging appeal and which product message makes customers want to keep the case.",
    metrics:
      "Proposed measures of success:",
    future:
      "The next step is to validate willingness to pay and test whether the refillable case can be manufactured at a viable cost.\n\nPackaging economics are a critical risk: early estimates suggest the compact's gross margin could range from approximately 59% to 8%, depending on case cost.\n\nBefore launch, the concept needs customer validation, supplier quotations, cost modelling and a small-batch feasibility test.",
  },
};

/** Pages that use their own headings, as [heading, side-menu label]. */
export const ANALYSIS_HEADINGS: Partial<Record<AnalysisId, Partial<Record<CaseSectionKey, [label: string, navLabel: string]>>>> = {
  freebuff: {
    research: ["Product Discovery & Observations", "Discovery"],
    metrics: ["Metrics & Measurement", "Metrics"],
    learnings: ["Key Learnings", "Learnings"],
    future: ["Limitations & Next Steps", "Next Steps"],
  },
  swiggy: {
    research: ["Research & Analysis", "Research"],
    metrics: ["Metrics & Pilot Targets", "Metrics"],
  },
  duolingo: {
    research: ["Research & Analysis", "Research"],
    metrics: ["Metrics & Outcomes", "Metrics"],
  },
  ugly: {
    testing: ["Testing & Experiments", "Testing"],
  },
};

export const ANALYSIS_IDS = Object.keys(ANALYSIS_COPY) as AnalysisId[];
