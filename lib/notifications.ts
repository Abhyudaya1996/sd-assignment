export type Push = {
  day: number;
  time: string;
  /** match or news context the alert fires against */
  context: string;
  title: string;
  body: string;
  /** why this one is allowed to interrupt */
  rule: string;
  /** set when quiet hours moved it */
  held?: string;
  tier: "onboarding" | "live" | "milestone" | "result" | "quiet-day" | "winback";
};

export type Cohort = {
  id: string;
  name: string;
  who: string;
  setup: string;
  /** the single sentence that governs this cohort */
  principle: string;
  volume: string;
  pushes: Push[];
};

export const TIER_LABEL: Record<Push["tier"], string> = {
  onboarding: "Onboarding",
  live: "Live incident",
  milestone: "Milestone",
  result: "Result",
  "quiet-day": "No match today",
  winback: "Win back",
};

export const COHORTS: Cohort[] = [
  {
    id: "tournament",
    name: "Installed during a tournament",
    who: "Came in on a big match, follows nobody, has no reason to return once the tournament ends.",
    setup: "Follows: nothing. Opted in to notifications at install.",
    principle:
      "Someone who follows nothing has not told us what they care about, so almost everything we send is a guess. Send only peak moments, ask twice for a follow, and stop.",
    volume: "8 notifications in 30 days, 22 silent days",
    pushes: [
      {
        day: 1,
        time: "19:10",
        context: "T20, India v Australia, 20 minutes to toss",
        title: "India v Australia starts in 20 minutes",
        body: "Follow India and we will only send you the moments that matter.",
        rule: "One follow prompt, timed to a live match. That is the only moment a brand new user has any reason to care who they follow.",
        tier: "onboarding",
      },
      {
        day: 1,
        time: "21:35",
        context: "T20, 18th over, 24 needed off 12",
        title: "India need 24 off 12",
        body: "Two wickets left. Tap to watch the finish ball by ball.",
        rule: "For a user who follows nothing, send the peak of the match and nothing else. One per match, maximum. Not the toss, not every wicket.",
        tier: "live",
      },
      {
        day: 2,
        time: "20:15",
        context: "Group stage, two matches live",
        title: "Nothing sent",
        body: "Two matches were live. This user got neither.",
        rule: "No follow means no entitlement to interrupt. Sending a generic score alert here is how you lose the notification permission on day two and never get it back.",
        tier: "quiet-day",
      },
      {
        day: 4,
        time: "19:00",
        context: "Semi-final, one hour to toss",
        title: "Semi-final tonight",
        body: "Pick a team before the toss and we will keep you posted.",
        rule: "Second and final unprompted follow prompt. If two asks against live matches do not land, more asks will not either, they will just annoy.",
        tier: "onboarding",
      },
      {
        day: 7,
        time: "15:00",
        context: "Final, four hours out",
        title: "The final starts at 7pm",
        body: "Set a team now, or just tap in at the toss.",
        rule: "A final is the one fixture that justifies reaching a user who has given us nothing. It is also the last easy chance to convert them before the tournament ends.",
        tier: "live",
      },
      {
        day: 9,
        time: "09:00",
        context: "Two days after the tournament ended",
        title: "Tournament wrapped",
        body: "Every century, every collapse, in a two minute read.",
        rule: "This is the day this cohort goes quiet, so this is the day to send. It is the win-back push tested in the diagnosis case, and it is the single most important notification on this timeline.",
        tier: "winback",
      },
      {
        day: 16,
        time: "08:30",
        context: "No international cricket, domestic season underway",
        title: "Ranji Trophy quarter-finals start today",
        body: "Four matches, one screen.",
        rule: "Proves the app is not only for tournaments. If this lands, the user learns there is a reason to open on an ordinary day, which is the whole D30 problem in one notification.",
        tier: "quiet-day",
      },
      {
        day: 30,
        time: "10:00",
        context: "No match, user has opened the app twice in 30 days",
        title: "We have not sent you much",
        body: "Pick one team and we will only tell you what matters. Or turn us off completely.",
        rule: "Honest re-permission, and it offers the off switch. A user who explicitly opts out is more valuable than one who silently mutes us, because the first is measurable and the second poisons every future open rate.",
        tier: "winback",
      },
    ],
  },
  {
    id: "cricket-follower",
    name: "Followed a cricket team at first run",
    who: "Set up India as a favourite during onboarding. The cohort the activation nudge is trying to create.",
    setup: "Follows: India. Quiet hours: 22:00 to 08:00, default.",
    principle:
      "A follow is a standing instruction about what to send, not a licence to send more. Density scales to the format: a T20 gets moments, a Test gets the shape of the day.",
    volume: "9 notifications in 30 days, clustered around matches",
    pushes: [
      {
        day: 1,
        time: "18:05",
        context: "Just after onboarding",
        title: "You are following India",
        body: "Wickets, milestones and results. Nothing else, unless you ask.",
        rule: "Tell the user exactly what they have signed up for. Setting the expectation is what makes the later notifications feel wanted rather than intrusive.",
        tier: "onboarding",
      },
      {
        day: 2,
        time: "19:48",
        context: "T20, Australia batting, 6.2 overs",
        title: "WICKET. Australia 45/3",
        body: "Bumrah gets Head for 18. Two in two overs.",
        rule: "T20 is a three to four hour window with high urgency, but an innings can hold fourteen boundaries. Wickets and milestones only, never every boundary, or the user mutes us inside one match.",
        tier: "live",
      },
      {
        day: 2,
        time: "23:40",
        context: "T20 finished late, inside quiet hours",
        title: "India won by 5 wickets last night",
        body: "Bumrah 4/22. Full scorecard inside.",
        rule: "Quiet hours do not delete a notification, they reschedule it and rewrite it. The copy changes from won to won last night, because a result that arrives at breakfast reading like it just happened is worse than not sending it.",
        held: "Fired 23:40, held and delivered 08:00",
        tier: "result",
      },
      {
        day: 5,
        time: "17:30",
        context: "Test match, day 1, stumps",
        title: "Stumps, Day 1",
        body: "India 287/4. Gill 112*, Jaiswal 74.",
        rule: "A Test is five days long and almost nothing that happens in a single over is urgent. One notification per session break, plus the day-close summary. Users want the shape of the day, not every delivery.",
        tier: "milestone",
      },
      {
        day: 6,
        time: "14:20",
        context: "Test match, day 2, afternoon session",
        title: "Gill reaches 150",
        body: "His highest score in Tests. India 402/5.",
        rule: "Milestones only inside a Test. A century, a five-wicket haul, a follow-on or a declaration. Not wickets one at a time, because across five days that is forty notifications.",
        tier: "milestone",
      },
      {
        day: 9,
        time: "20:00",
        context: "No India fixture, two other matches live",
        title: "Nothing sent",
        body: "Other matches were live. This user follows India, so this user gets silence.",
        rule: "The follow is a filter, not a starting point. Sending other teams because there is nothing else to send is exactly how a relevance setting stops being believed.",
        tier: "quiet-day",
      },
      {
        day: 14,
        time: "09:15",
        context: "No cricket at all for eleven days",
        title: "India squad announced for the Australia tour",
        body: "Two uncapped players in. Full squad and first fixture inside.",
        rule: "This is the notification that answers the quiet day question. The reason to reach out comes from the team they follow, not from a match being on. Without a follow, this notification cannot exist.",
        tier: "quiet-day",
      },
      {
        day: 21,
        time: "11:00",
        context: "No fixtures, low priority content",
        title: "On this day, 2011",
        body: "India won the World Cup at home. Watch the last over.",
        rule: "Lowest tier, sent at most once a fortnight, and the first thing cut if open rates dip. Nostalgia is a real reason to open the app, but it is not urgent and should never compete with a live alert.",
        tier: "quiet-day",
      },
      {
        day: 28,
        time: "10:00",
        context: "Next series announced",
        title: "India v South Africa starts Friday",
        body: "First of three T20s. We will ping you at the toss.",
        rule: "Sets up the next engagement cycle before this one closes. Telling the user what is coming is what turns a thirty day retention problem into a sixty day one.",
        tier: "quiet-day",
      },
    ],
  },
  {
    id: "football-follower",
    name: "Follows a football club",
    who: "Premier League club follower. Weeknight kick-offs and a long season, so the pacing problem is completely different.",
    setup: "Follows: Arsenal. Quiet hours: 23:00 to 07:30.",
    principle:
      "A league match is one of thirty-eight and gets the user's own club only. A knockout final is a cultural event and earns wider reach, but only from people who agreed to that separately.",
    volume: "8 notifications in 30 days",
    pushes: [
      {
        day: 1,
        time: "12:00",
        context: "Just after onboarding",
        title: "You are following Arsenal",
        body: "Goals, red cards and full time. Nothing else, unless you ask.",
        rule: "Same contract as the cricket cohort. Football fans get a narrower default because a league season is long and the fixture list is relentless.",
        tier: "onboarding",
      },
      {
        day: 3,
        time: "21:14",
        context: "League match, 67th minute",
        title: "GOAL. Arsenal 1-0 Brighton",
        body: "Saka, 67'.",
        rule: "League matches are lower stakes and there are many of them, so only the user's own club, and only goals, red cards and the result. Not shots, not corners, not half time.",
        tier: "live",
      },
      {
        day: 3,
        time: "22:05",
        context: "League match, full time",
        title: "Full time. Arsenal 2-0 Brighton",
        body: "Saka and Odegaard. Arsenal move to second.",
        rule: "The result carries the table movement, because that is the thing a league follower actually wants to know and it saves a second notification.",
        tier: "result",
      },
      {
        day: 8,
        time: "23:50",
        context: "Midweek away fixture, finished inside quiet hours",
        title: "Arsenal drew 1-1 last night",
        body: "Late equaliser conceded in the 88th. Player ratings inside.",
        rule: "This is precisely what quiet hours exist for. Weeknight European and midweek league fixtures routinely finish after 23:00, and a phone lighting up at midnight is the single most common reason a sports app gets muted.",
        held: "Fired 23:50, held and delivered 07:30",
        tier: "result",
      },
      {
        day: 15,
        time: "09:00",
        context: "Transfer window, no fixture",
        title: "Deadline day",
        body: "Arsenal linked with three midfielders. Live updates all day.",
        rule: "Football rarely goes fully dark, which is the structural difference from cricket. Transfer windows, other leagues and midweek fixtures mean there is nearly always a legitimate reason to reach a football follower.",
        tier: "quiet-day",
      },
      {
        day: 19,
        time: "16:30",
        context: "No fixture, club news",
        title: "Saka out for three weeks",
        body: "Hamstring. Misses the north London derby.",
        rule: "Injury news to a club follower is high relevance and needs no match to justify it. This is the kind of notification that keeps a follower engaged through an international break.",
        tier: "quiet-day",
      },
      {
        day: 26,
        time: "18:00",
        context: "Champions League final, user follows neither club",
        title: "Champions League final tonight",
        body: "You do not follow either club. Want the goals as they go in?",
        rule: "This is the separate major event category, and note that it asks rather than assumes. It does not override quiet hours or the per-club setting. A product that quietly ignores a user's notification settings for one big night wins that night and loses the permission permanently.",
        tier: "live",
      },
      {
        day: 26,
        time: "22:40",
        context: "Final, extra time",
        title: "Full time. 2-1 after extra time",
        body: "Winner in the 112th minute. Highlights inside.",
        rule: "Only sent to users who said yes at 18:00. One follow-up, not a running commentary, because this user has no side in the match.",
        tier: "result",
      },
    ],
  },
];
