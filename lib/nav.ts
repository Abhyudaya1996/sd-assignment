export type NavItem = {
  href: string;
  label: string;
  part: string;
  blurb: string;
  brief: string;
};

export const NAV: NavItem[] = [
  {
    href: "/",
    label: "Overview",
    part: "",
    blurb: "Who I am and what this is.",
    brief: "",
  },
  {
    href: "/prioritisation",
    label: "Prioritisation",
    part: "Part A",
    blurb:
      "Scoring the backlog, stress-testing the scores, and the three items I'd actually ship.",
    brief:
      "Pick your top 3 items for the next quarter. Sequence them. For each, state the primary metric it should move and one risk. Then state one item you would explicitly NOT do this quarter, and why.",
  },
  {
    href: "/live-feed-prd",
    label: "Live Feed PRD",
    part: "Part B",
    blurb:
      "A condensed PRD for Live Feed — problem, metrics, flows, edge cases, rollout.",
    brief:
      "Choose ONE: Live Feed, or Notification quiet hours + relevance controls. Write a condensed PRD covering problem and evidence, goal and guardrail metrics, non-goals, primary user flow, 5+ states or edge cases, India vs Brazil implications, 5 analytics events, 3 acceptance criteria, and a rollout plan with a rollback trigger.",
  },
  {
    href: "/retention-diagnosis",
    label: "Retention Diagnosis",
    part: "Part C",
    blurb:
      "Installs up, match-day DAU/MAU down, tournament cohorts retaining worse. Why.",
    brief:
      "During a major cricket tournament, installs and app opens both increased versus the prior tournament. But match-day DAU as a share of MAU declined, and D7 retention for users acquired during the tournament looks weaker by day 10 post-tournament. Walk through your top 3 hypotheses, the data you'd pull, two experiments, and your decision rule.",
  },
  {
    href: "/competitor-teardown",
    label: "Competitor Teardown",
    part: "Part D",
    blurb:
      "Cricbuzz's home-screen widget — why it works, and what it would cost us.",
    brief:
      "Pick ONE competitor. Identify one specific mechanic they use for engagement or retention — not just “good UI.” Explain the behavioural reason it works. Propose an adapted version for SD Live, and name one real tradeoff.",
  },
  {
    href: "/domain-judgement",
    label: "Domain Judgement",
    part: "Part E",
    blurb:
      "Notification strategy by format and stakes, and what earns a return visit on a quiet day.",
    brief:
      "How would your notification strategy differ for a T20 match vs a Test match, and for a football league match vs a knockout final? A cricket fan and a football fan both open the app on a day with no live match for their sport. What, specifically, keeps each of them coming back?",
  },
];

export const PARTS = NAV.filter((n) => n.part !== "");
