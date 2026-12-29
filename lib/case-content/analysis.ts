import type { CaseSectionKey } from "@/lib/case-study-sections";

/**
 * Case pages for the analysis and strategy work. Every line comes from
 * Shally's own decks and teardown notes; practice and conceptual work says so.
 */
export type AnalysisId = "freebuff" | "swiggy" | "duolingo" | "ugly" | "languagetest";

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
  languagetest: {
    overview:
      "LanguageTest is a proposed AI-powered language assessment and learning platform that helps people understand their language proficiency, identify areas for improvement and practise with personalised feedback.\n\nThe initial product focuses on all four IELTS skills: Listening, Reading, Writing and Speaking. Its central idea is to go beyond scores and corrections by helping learners understand recurring mistakes, work on them and track whether they improve.\n\nThe long-term vision is multilingual. IELTS provides the initial use case through which the core assessment and coaching experience can be explored and validated.\n\n- Role: Product Manager (independent project)\n- Stage: Concept exploration. Nothing is built.\n- Evidence: The data and app reviews are real. The interviews were simulated with AI.\n\n### Product Vision\n\nTo make language assessment and improvement accessible to everyone, regardless of the language they speak or want to learn.",
    problem:
      "Many learners practise without knowing why they make mistakes, which skill needs work, or what to do next.\n\nMy starting hypotheses:\n\n- It is difficult to identify your own weaknesses across different language skills.\n- Personalised feedback can be slow, costly or difficult to understand.\n- A score alone does not explain what needs to change.\n- Learners struggle to understand whether they are improving between practice sessions.\n\nThese hypotheses have not been confirmed with real learners.",
    research:
      "- My first idea was not unique: At least five small tools already say they track repeated mistakes. None of the AI-first tools I compared publishes proof that its scores are accurate.\n- Accuracy is a real complaint: Of 128 app reviews describing a problem, 17 said a score, answer or practice question seemed wrong. Five of those people described losing confidence.\n- Writing is a sensible starting point: In official 2024–25 data, it is the lowest average score for Indian candidates in both IELTS tests.\n- The Indian market is shrinking: I estimate about 240,000 IELTS tests in the year to June 2026, down from about 1.07 million three years earlier.\n\nThe reviews were sorted with AI assistance. I also used AI to simulate five interviews, which helped me test my questions. They are not evidence.",
    audience:
      "Primary target audience: Adults and working professionals in India who want to pursue higher education at colleges or universities, particularly overseas, and need to demonstrate their English proficiency through IELTS.",
    strategy:
      "### Trust before price\n\nWrong scores and misleading feedback can harm learner confidence. Cheap tools already exist, so I chose to explore differentiation through feedback that can be independently validated.\n\n### An AI coach, not a replacement for teachers\n\nTeachers offer trusted human guidance but can be slower and more expensive for frequent individual feedback.\n\nAt ₹799 for three months, a learner submitting 10 essays leaves about ₹80 per essay. This is a pricing and cost assumption, not validated unit economics.\n\nThe product explores AI-assisted feedback for repeated practice, with a self-check alternative if reliable AI feedback cannot be established.\n\n### Scores, with safeguards\n\nLearners expect scores, but inaccurate estimates can mislead them.\n\nWriting and Speaking estimates will be clearly marked as unofficial and remain disabled until they have been evaluated against trained examiners.\n\nReading and Listening can provide answer-level results and explanations, with their own validation requirements.",
    mvp:
      "The MVP covers all four IELTS skills while keeping the experience focused on identifying weaknesses and guiding improvement.",
    testing:
      "- Accuracy: Compare AI-generated feedback with appropriate answer keys and trained examiners before making accuracy claims.\n- Bias: Check whether assessment quality differs across first languages, accents and styles of English.\n- Privacy: Ask before storing written and recorded responses, and allow learners to delete their data.\n- Official results: Estimated scores are never presented as official IELTS results.\n- Skill-specific evaluation: Writing, Speaking, Reading and Listening require different evaluation methods. Success in one skill does not establish accuracy in another.",
    metrics:
      "These are proposed measures. There are no targets yet because there is no baseline.\n\n- Main measure: Learners who demonstrate improvement in a previously identified weakness in a subsequent assessment.\n\n### Supporting measures\n\n- Learners who successfully apply feedback in their next practice attempt.\n- Learners who return for another assessment.\n- Improvement in skill-specific performance across repeated attempts.\n- How useful learners say the feedback is.\n- Progress in resolving recurring weaknesses across the four skills.\n\n- Safety measure: Feedback or assessment results independently confirmed to be incorrect.\n\nI would not rely on the AI's own scores to prove improvement, because the product would be marking its own work. Independent evaluation is necessary.\n\nLong-term retention is also a weak measure for an exam-preparation product, since learners may stop using it once they pass their examination.",
    future:
      "The long-term vision is to evolve LanguageTest from an IELTS-focused assessment and coaching product into a multilingual language learning platform.\n\n### More language-learning goals\n\nSupport other English proficiency examinations and people learning English for education, work or everyday communication.\n\n### Additional languages\n\nExpand beyond English to languages such as Japanese, German, French and others.\n\n### A connected learner profile\n\nBuild towards a unified learner experience that tracks language proficiency, recurring weaknesses, recommendations and progress across multiple languages and skills.\n\nEach new language is a new product risk, not just a translation. It needs its own marking guide, appropriate evaluation methods and accuracy testing. Good results in English would not prove that the platform works in Japanese.\n\n### Current Status",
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
  languagetest: {
    research: ["What I Learned", "What I Learned"],
    audience: ["Target Users", "Users"],
    strategy: ["Key Decisions", "Decisions"],
    mvp: ["First Version", "First Version"],
    testing: ["Risks & Safeguards", "Risks"],
    metrics: ["Success Metrics (Proposed)", "Metrics"],
    future: ["Long-term Direction", "Direction"],
  },
};

export const ANALYSIS_IDS = Object.keys(ANALYSIS_COPY) as AnalysisId[];
