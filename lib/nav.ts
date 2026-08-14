export type NavItem = {
  href: string;
  label: string;
  blurb: string;
  brief: string;
};

export const NAV: NavItem[] = [
  {
    href: "/",
    label: "Overview",
    blurb: "The problem this submission works on.",
    brief: "",
  },
  {
    href: "/prioritisation",
    label: "Prioritisation",
    blurb:
      "Eight items, one quarter. Which three ship, which one does not, and why the scores did not decide it.",
    brief:
      "Pick your top 3 items for the next quarter. Sequence them. For each, state the primary metric it should move and one risk. Then state one item you would explicitly NOT do this quarter, and why. A stated non-goal is as important as a stated goal.",
  },
  {
    href: "/live-feed-prd",
    label: "Live Feed PRD",
    blurb:
      "A condensed PRD for a cross-match live feed: scope, flows, acceptance criteria, analytics and rollout.",
    brief:
      "Choose ONE: Live Feed, or Notification quiet hours and relevance controls. Write a condensed PRD covering problem and evidence, goal metric and one guardrail metric, non-goals, primary user flow, at least 5 states or edge cases, India vs Brazil implications, 5 analytics events with key properties, 3 testable acceptance criteria, and a rollout plan including a rollback trigger.",
  },
  {
    href: "/retention-diagnosis",
    label: "Retention Diagnosis",
    blurb:
      "Installs up, match-day DAU as a share of MAU down, tournament cohorts retaining worse. One likely cause.",
    brief:
      "During a major cricket tournament, installs and app opens both increased versus the prior tournament. But match-day DAU as a share of MAU declined, and D7 retention for users acquired during the tournament looks weaker by day 10 post-tournament than for users acquired outside tournament windows. Walk through your top 3 hypotheses ranked, the specific data, cohorts and events you would pull to test each, two experiments you would run, and the decision rule you would use to act on the results.",
  },
  {
    href: "/competitor-teardown",
    label: "Competitor Teardown",
    blurb:
      "Cricbuzz's home screen widget: why it works, how to adapt it, and what it would cost us to run.",
    brief:
      "Pick ONE competitor. Identify one specific mechanic they use for engagement or retention, not just good UI. Explain the behavioural reason it works. Propose an adapted version for SD Live, and name one real tradeoff such as cost, latency, data dependency or notification fatigue. Max 1 page.",
  },
  {
    href: "/notification-strategy",
    label: "Notification Strategy",
    blurb:
      "Who gets told what, on which day, and in what words. Built as a working model rather than prose.",
    brief:
      "How would your notification strategy differ for a T20 match vs a Test match, and for a football league match vs a knockout final? A cricket fan and a football fan both open the app on a day with no live match for their sport. What, specifically, keeps each of them coming back?",
  },
  {
    href: "/auction-league",
    label: "Auction League",
    blurb:
      "Beyond the brief. The one idea I found that fixes the quiet day at the root, with a working auction to try.",
    brief:
      "Not asked for in the brief. The roadmap given was a sample, so this is my answer to whether there is anything more engaging and more retention-worthy than the eight items on it.",
  },
];

export const PARTS = NAV.filter((n) => n.href !== "/");
