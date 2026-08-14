export type Push = {
  day: number;
  time: string;
  /** the match or news situation this fires against */
  context: string;
  title: string;
  body: string;
  cta?: string;
  /** why this one is allowed to interrupt, or why nothing was sent */
  rule: string;
  /** set when quiet hours moved it */
  held?: string;
  tier:
    | "onboarding"
    | "live"
    | "milestone"
    | "result"
    | "quiet-day"
    | "winback"
    | "silent";
};

export type Cohort = {
  id: string;
  name: string;
  /** the voice this cohort is written in, and the strategy in three words */
  tone: string;
  who: string;
  setup: string;
  /** hard ceiling on sends in a 30 day window */
  cap: number;
  /** the single sentence that governs this cohort */
  principle: string;
  pushes: Push[];
};

export const TIER_LABEL: Record<Push["tier"], string> = {
  onboarding: "Onboarding",
  live: "Live incident",
  milestone: "Milestone",
  result: "Result",
  "quiet-day": "No match today",
  winback: "Win back",
  silent: "Silent",
};

export const COHORTS: Cohort[] = [
  /* ---------------------------------------------------------------- */
  {
    id: "tournament",
    name: "Tournament installer",
    tone: "Peak moments only",
    who: "Installed during a big match, follows nobody, has no reason to return once the tournament ends. This is the H1 event-tourist population from the retention diagnosis, walked forward thirty days.",
    setup: "Follows nothing. Notifications allowed at install.",
    cap: 8,
    principle:
      "Someone who follows nothing has never told us what they care about, so almost everything we send is a guess. Send only the peak of a match, ask twice for a follow, then stop asking. Days 1 and 12 below are not illustrative copy, they are the two experiments the diagnosis case proposes, written as the actual notification.",
    pushes: [
      {
        day: 1,
        time: "19:10",
        context: "T20, India v Australia, 20 minutes to toss",
        title: "India v Australia starts in 20 minutes",
        body: "Follow India and we will only send you the moments that matter.",
        cta: "Follow India",
        rule: "This is the retention diagnosis's activation-nudge experiment, written as the actual push rather than described in the abstract. One follow prompt, timed to a live match. That is the only moment a brand new user has any reason to care who they follow.",
        tier: "onboarding",
      },
      {
        day: 1,
        time: "21:35",
        context: "T20, 18th over, 24 needed off 12",
        title: "India need 24 off 12",
        body: "Two wickets left. Watch the finish ball by ball.",
        cta: "Open match",
        rule: "For a user who follows nothing, send the peak of the match and nothing else. One per match, maximum. Not the toss, not every wicket.",
        tier: "live",
      },
      {
        day: 2,
        time: "20:15",
        context: "Group stage, two matches live",
        title: "Nothing sent",
        body: "Two matches were live. This user got neither.",
        rule: "No follow means no entitlement to interrupt. A generic score alert here is how the notification permission gets revoked on day two and never comes back.",
        tier: "silent",
      },
      {
        day: 4,
        time: "19:00",
        context: "Semi-final, one hour to toss",
        title: "Semi-final tonight",
        body: "Pick a team before the toss and we will keep you posted.",
        cta: "Pick a team",
        rule: "Second and final unprompted follow prompt. If two asks against live matches do not land, more asks will not either. They will just annoy.",
        tier: "onboarding",
      },
      {
        day: 7,
        time: "15:00",
        context: "Final, four hours out",
        title: "The final starts at 7pm",
        body: "Set a team now, or just tap in at the toss.",
        cta: "Open",
        rule: "A final is the one fixture that justifies reaching a user who has given us nothing. It is also the last easy chance to convert them before the tournament ends.",
        tier: "live",
      },
      {
        day: 12,
        time: "09:00",
        context: "Five days after the tournament ended",
        title: "Tournament wrapped",
        body: "Every century, every collapse, in a two minute read.",
        cta: "Read the wrap",
        rule: "This is the retention diagnosis's win-back experiment, sent day 5 after the day-7 final, exactly the window proposed there, running as an actual push rather than a description of one. This is the day this cohort goes quiet, so this is the day to send, and it is the single most important notification on this timeline.",
        tier: "winback",
      },
      {
        day: 15,
        time: "20:00",
        context: "No international cricket for five days",
        title: "Nothing sent",
        body: "Nothing worth interrupting for, and no follow to justify it.",
        rule: "The gap between the wrap-up and the domestic season is the hardest stretch. Filling it with generic content is the temptation and the mistake.",
        tier: "silent",
      },
      {
        day: 16,
        time: "08:30",
        context: "Domestic season underway",
        title: "Ranji Trophy quarter-finals start today",
        body: "Four matches, one screen.",
        cta: "See all four",
        rule: "Proves the app is not only for tournaments. If this lands, the user learns there is a reason to open on an ordinary day, which is the entire D30 problem in one notification.",
        tier: "quiet-day",
      },
      {
        day: 30,
        time: "10:00",
        context: "User has opened the app twice in 30 days",
        title: "We have not sent you much",
        body: "Pick one team and we will only tell you what matters. Or turn us off completely.",
        cta: "Choose, or mute",
        rule: "Honest re-permission, and it offers the off switch. A user who explicitly opts out is more valuable than one who silently mutes us, because the first is measurable and the second poisons every future open rate.",
        tier: "winback",
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: "cricket-follower",
    name: "New cricket follower",
    tone: "Format-paced",
    who: "Set up a favourite team during onboarding. The cohort the activation nudge is trying to create.",
    setup: "Follows India. Quiet hours 22:00 to 08:00, on by default.",
    cap: 12,
    principle:
      "A follow is a standing instruction about what to send, not a licence to send more. Density scales to the format: a T20 gets moments, a Test gets the shape of the day.",
    pushes: [
      {
        day: 1,
        time: "18:05",
        context: "Immediately after onboarding",
        title: "You are following India",
        body: "Wickets, milestones and results. Nothing else, unless you ask.",
        cta: "Change what you get",
        rule: "Tell the user exactly what they signed up for. Setting the expectation is what makes every later notification feel wanted rather than intrusive.",
        tier: "onboarding",
      },
      {
        day: 2,
        time: "19:48",
        context: "T20, Australia batting, 6.2 overs",
        title: "WICKET. Australia 45/3",
        body: "Bumrah gets Head for 18. Two in two overs.",
        cta: "Watch live",
        rule: "A T20 is three to four hours with high urgency, but one innings can hold fourteen boundaries. Wickets and milestones only, never every boundary, or the user mutes us inside a single match.",
        tier: "live",
      },
      {
        day: 2,
        time: "23:40",
        context: "T20 finished late, inside quiet hours",
        title: "India won by 5 wickets last night",
        body: "Bumrah 4/22. Full scorecard inside.",
        cta: "See the scorecard",
        rule: "Quiet hours do not delete a notification, they reschedule it and rewrite it. The copy changes from won to won last night, because a result that arrives at breakfast reading like it just happened is worse than not sending it at all.",
        held: "Fired 23:40, held and delivered 08:00",
        tier: "result",
      },
      {
        day: 5,
        time: "17:30",
        context: "Test match, day 1, stumps",
        title: "Stumps, Day 1",
        body: "India 287/4. Gill 112*, Jaiswal 74.",
        cta: "Day 1 report",
        rule: "A Test runs five days and almost nothing inside a single over is urgent. One day-close summary per day, plus genuine milestones, capped at two per day. Not one per session break: three sessions across five days is fifteen notifications from a single match, which would consume the entire monthly budget for this cohort on its own.",
        tier: "milestone",
      },
      {
        day: 6,
        time: "14:20",
        context: "Test match, day 2, afternoon session",
        title: "Gill reaches 150",
        body: "His highest score in Tests. India 402/5.",
        cta: "Watch the shot",
        rule: "Milestones only inside a Test. A century, a five-wicket haul, a follow-on, a declaration. Not wickets one at a time, because across five days that is roughly forty notifications.",
        tier: "milestone",
      },
      {
        day: 9,
        time: "20:00",
        context: "No India fixture, two other matches live",
        title: "Nothing sent",
        body: "Other matches were live. This user follows India, so this user gets silence.",
        rule: "The follow is a filter, not a starting point. Sending other teams because there is nothing else to send is exactly how a relevance setting stops being believed.",
        tier: "silent",
      },
      {
        day: 14,
        time: "09:15",
        context: "No cricket at all for eleven days",
        title: "India squad announced for the Australia tour",
        body: "Two uncapped players in. Full squad and first fixture inside.",
        cta: "See the squad",
        rule: "This is the notification that answers the quiet day question. The reason to reach out comes from the team they follow, not from a match being on. Without a follow, this notification cannot exist.",
        tier: "quiet-day",
      },
      {
        day: 21,
        time: "11:00",
        context: "No fixtures, archive content",
        title: "On this day, 2011",
        body: "India won the World Cup at home. Watch the last over.",
        cta: "Watch",
        rule: "Lowest tier, sent at most once a fortnight, and the first thing cut if open rates dip. Nostalgia is a real reason to open the app, but it is never urgent and must never compete with a live alert.",
        tier: "quiet-day",
      },
      {
        day: 28,
        time: "10:00",
        context: "Next series announced",
        title: "India v South Africa starts Friday",
        body: "First of three T20s. We will ping you at the toss.",
        cta: "Add to calendar",
        rule: "Sets up the next engagement cycle before this one closes. Telling the user what is coming turns a thirty day retention problem into a sixty day one.",
        tier: "quiet-day",
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: "football-follower",
    name: "Football club follower",
    tone: "Own club, consent first",
    who: "Premier League club follower. Weeknight kick-offs and a long season, so the pacing problem is completely different from cricket.",
    setup: "Follows Arsenal. Quiet hours 23:00 to 07:30.",
    cap: 10,
    principle:
      "A league match is one of thirty-eight and gets the user's own club only. A knockout final is a cultural event and earns wider reach, but only from people who agreed to that separately.",
    pushes: [
      {
        day: 1,
        time: "12:00",
        context: "Immediately after onboarding",
        title: "You are following Arsenal",
        body: "Goals, red cards and full time. Nothing else, unless you ask.",
        cta: "Change what you get",
        rule: "Same contract as the cricket cohort, but a narrower default, because a league season is long and the fixture list is relentless.",
        tier: "onboarding",
      },
      {
        day: 3,
        time: "21:14",
        context: "League match, 67th minute",
        title: "GOAL. Arsenal 1-0 Brighton",
        body: "Saka, 67'.",
        cta: "Watch it",
        rule: "League matches are lower stakes and there are many of them. The user's own club only, and only goals, red cards and the result. Not shots, not corners, not half time.",
        tier: "live",
      },
      {
        day: 3,
        time: "22:05",
        context: "League match, full time",
        title: "Full time. Arsenal 2-0 Brighton",
        body: "Saka and Odegaard. Arsenal move to second.",
        cta: "See the table",
        rule: "The result carries the table movement, because that is what a league follower actually wants to know and it saves sending a second notification.",
        tier: "result",
      },
      {
        day: 8,
        time: "23:50",
        context: "Midweek away fixture, finished inside quiet hours",
        title: "Arsenal drew 1-1 last night",
        body: "Late equaliser conceded in the 88th. Player ratings inside.",
        cta: "Player ratings",
        rule: "This is precisely what quiet hours exist for. Midweek European and league fixtures routinely finish after 23:00, and a phone lighting up at midnight is the most common single reason a sports app gets muted.",
        held: "Fired 23:50, held and delivered 07:30",
        tier: "result",
      },
      {
        day: 11,
        time: "16:00",
        context: "International break, no club football",
        title: "Nothing sent",
        body: "No Arsenal fixture, and international squads are not what this user asked for.",
        rule: "An international break is two weeks of nothing for a club follower. Resisting the urge to fill it is what protects the open rate for when the season restarts.",
        tier: "silent",
      },
      {
        day: 15,
        time: "09:00",
        context: "Transfer deadline day, no fixture",
        title: "Deadline day",
        body: "Arsenal linked with three midfielders. Live updates all day.",
        cta: "Follow live",
        rule: "Football rarely goes fully dark, which is the structural difference from cricket. Transfer windows, other leagues and midweek fixtures mean there is nearly always a legitimate reason to reach a football follower.",
        tier: "quiet-day",
      },
      {
        day: 19,
        time: "16:30",
        context: "No fixture, club news",
        title: "Saka out for three weeks",
        body: "Hamstring. Misses the north London derby.",
        cta: "Read more",
        rule: "Injury news to a club follower is high relevance and needs no match to justify it. This is the sort of notification that holds a follower through an international break.",
        tier: "quiet-day",
      },
      {
        day: 26,
        time: "18:00",
        context: "Champions League final. User follows neither club, but opted into big-moment alerts at onboarding",
        title: "Champions League final tonight",
        body: "You asked to hear about the big ones. Want the goals as they go in?",
        cta: "Yes, just tonight",
        rule: "The consent for this was given earlier, at onboarding, when the user opted into a major-events category. This push is not the first contact, it is the confirmation. A user who never opted into that category gets nothing tonight, not even the ask, because an unsolicited push asking permission is still an unsolicited push. It also does not override quiet hours.",
        tier: "live",
      },
      {
        day: 26,
        time: "22:40",
        context: "Final, extra time",
        title: "Full time. 2-1 after extra time",
        body: "Winner in the 112th minute. Highlights inside.",
        cta: "Highlights",
        rule: "Sent only to users who said yes at 18:00. One follow-up, not a running commentary, because this user has no side in the match.",
        tier: "result",
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: "multi-sport",
    name: "Multi-sport regular",
    tone: "Dense, so bundle",
    who: "Follows a cricket team and a football club, opens most days. The most engaged cohort, and the easiest one to lose by over-sending.",
    setup: "Follows India and Arsenal. Quiet hours 23:00 to 07:00.",
    cap: 20,
    principle:
      "For a user who follows several things the risk is not relevance, it is volume. Two follows should not mean double the notifications, so bundle by day and dedupe by event.",
    pushes: [
      {
        day: 1,
        time: "08:00",
        context: "Cricket and football both on today",
        title: "Your day: India bat at 14:00, Arsenal at 20:00",
        body: "Two matches. We will ping you for wickets and goals only.",
        cta: "See both",
        rule: "The morning digest exists only for this cohort. One notification that replaces four, sent before the day starts, which is also the only notification of the day the user can act on in advance.",
        tier: "quiet-day",
      },
      {
        day: 1,
        time: "15:20",
        context: "T20, India batting",
        title: "Kohli fifty. India 96/1",
        body: "Off 32 balls.",
        cta: "Watch live",
        rule: "Milestone tier. The digest at 08:00 does not remove the live alerts, it removes the need to send a separate heads-up for each fixture.",
        tier: "milestone",
      },
      {
        day: 4,
        time: "20:45",
        context: "Cricket and football live simultaneously",
        title: "GOAL. Arsenal 1-0. India need 40 off 30",
        body: "Both your matches just got interesting.",
        cta: "Open feed",
        rule: "When two followed matches peak inside the same few minutes, send one combined alert rather than two. Two phones buzzing thirty seconds apart is how a highly engaged user starts resenting the app.",
        tier: "live",
      },
      {
        day: 9,
        time: "19:00",
        context: "Both teams playing, low stakes fixtures",
        title: "Nothing sent",
        body: "Both matches were live and neither reached a moment worth interrupting.",
        rule: "Even for the most engaged cohort, live does not mean notify. The threshold is the moment, not the fixture, and a dead rubber never clears it.",
        tier: "silent",
      },
      {
        day: 13,
        time: "17:30",
        context: "Test day 3, Arsenal not playing",
        title: "Stumps, Day 3. India lead by 210",
        body: "Two sessions of resistance. Full day report inside.",
        cta: "Day 3 report",
        rule: "Format pacing still applies inside a bundled cohort. Following two sports does not turn a Test match into a T20.",
        tier: "milestone",
      },
      {
        day: 22,
        time: "09:30",
        context: "No live matches in either sport",
        title: "Quiet week for both your teams",
        body: "Arsenal next Saturday, India next Thursday. Transfer news in the meantime.",
        cta: "Catch up",
        rule: "A single low-priority digest rather than two separate quiet-day pushes. For dense cohorts, consolidation is the whole strategy on empty days too.",
        tier: "quiet-day",
      },
      {
        day: 27,
        time: "21:00",
        context: "Arsenal in a cup tie, India in a T20",
        title: "Red card. Arsenal down to ten with 20 to play",
        body: "India chase resumes after rain. Both live now.",
        cta: "Open feed",
        rule: "The Live Feed is the pressure valve for this cohort. Rather than notifying per event, one alert can point at a surface that holds everything, which is why the feed and the notification work belong in the same quarter.",
        tier: "live",
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: "fatigued",
    name: "Fatigue flagged",
    tone: "Back off automatically",
    who: "Opened one of the last twelve notifications. Has not muted us yet, which is the only reason there is still something to save.",
    setup: "Follows India. Engagement with pushes below threshold for 14 days.",
    cap: 3,
    principle:
      "Low open rates are the last warning before an OS-level mute, and an OS mute is permanent and invisible. The system should reduce its own volume before the user reaches for that switch.",
    pushes: [
      {
        day: 1,
        time: "19:48",
        context: "T20 live, wicket falls",
        title: "Nothing sent",
        body: "This would normally fire. The fatigue rule suppressed it.",
        rule: "The moment engagement drops below threshold, the default tier stops firing automatically. No product decision, no campaign, just a rule that runs.",
        tier: "silent",
      },
      {
        day: 3,
        time: "17:30",
        context: "Test match, stumps",
        title: "Nothing sent",
        body: "Milestone tier suppressed while the fatigue flag is active.",
        rule: "Suppression is not punishment, it is repair. Every notification not sent to a disengaged user is one that will not push them to the mute button.",
        tier: "silent",
      },
      {
        day: 6,
        time: "22:55",
        context: "T20, last over, India need 12",
        title: "India need 12 off the last over",
        body: "Two wickets in hand.",
        cta: "Watch the finish",
        rule: "One exception, for the genuine peak of a match. If a user will not open this, they will not open anything, and that is worth knowing. This single send is also the cheapest possible test of whether the fatigue is temporary.",
        tier: "live",
      },
      {
        day: 12,
        time: "20:00",
        context: "Multiple matches live",
        title: "Nothing sent",
        body: "Still suppressed. The day 6 alert went unopened.",
        rule: "The peak-moment exception is not repeated if it fails. One test, then back to silence.",
        tier: "silent",
      },
      {
        day: 20,
        time: "11:00",
        context: "No match, settings prompt",
        title: "You are getting fewer alerts from us",
        body: "We noticed you were not opening them. Tell us what you actually want, or turn them off.",
        cta: "Choose what you get",
        rule: "Say out loud that we reduced the volume. It reframes silence as respect rather than neglect, and it gives the user a route back that is not the mute button. Offering the off switch here is deliberate.",
        tier: "winback",
      },
      {
        day: 30,
        time: "09:00",
        context: "No response to the day 20 prompt",
        title: "Nothing sent",
        body: "No response. The cohort stays suppressed rather than escalating.",
        rule: "The instinct after being ignored is to try harder. That is exactly backwards. This user is one bad notification from a permanent mute, and a muted user cannot be recovered by any channel we own.",
        tier: "silent",
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: "lapsed",
    name: "Lapsed 30 days",
    tone: "Zero pressure, one ask",
    who: "Was a regular, has not opened the app in over a month. Not yet gone, but nothing about the product is currently pulling them back.",
    setup: "Follows India. Last session 34 days ago.",
    cap: 3,
    principle:
      "A lapsed user gets one genuinely high-relevance reason to return, not a campaign. Volume is what made them lapse, so more volume cannot be the fix.",
    pushes: [
      {
        day: 1,
        time: "10:00",
        context: "First day in the lapsed cohort",
        title: "Nothing sent",
        body: "No push on entering the cohort.",
        rule: "The obvious move is to fire a win-back immediately. Wait instead, for a moment that is worth returning for. A re-engagement push with nothing behind it burns the one attempt available.",
        tier: "silent",
      },
      {
        day: 4,
        time: "18:00",
        context: "India play a knockout match tomorrow",
        title: "India play tomorrow",
        body: "Quarter-final, 14:00. Your notifications are still set up.",
        cta: "See the fixture",
        rule: "The single highest relevance moment available: their own team, a high-stakes fixture, sent the day before so it can be planned around. This is the one attempt, spent well.",
        tier: "winback",
      },
      {
        day: 14,
        time: "17:00",
        context: "World Cup final on Sunday",
        title: "World Cup final on Sunday",
        body: "The one match everyone watches. We will keep it to the big moments.",
        cta: "Set a reminder",
        rule: "Major event category, which is the only tier permitted to reach a lapsed user twice. A final clears that bar. A group-stage match does not.",
        tier: "live",
      },
      {
        day: 21,
        time: "12:00",
        context: "No response to either attempt",
        title: "Nothing sent",
        body: "Two attempts, no return. Stop rather than escalate.",
        rule: "Knowing when to stop is part of the strategy. At this point the honest read is that this user's interest ended, and continuing to send makes a future return less likely, not more.",
        tier: "silent",
      },
      {
        day: 28,
        time: "10:00",
        context: "Final contact before dormancy",
        title: "We will stop sending for now",
        body: "Everything is still set up if you come back. Nothing else from us until you do.",
        cta: "Open the app",
        rule: "One closing message, then genuine silence. It leaves the door open, it does not ask for anything, and it is the last notification this user receives unless they return on their own.",
        tier: "winback",
      },
    ],
  },
];
