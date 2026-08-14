import type { Metadata } from "next";
import {
  Answer,
  Article,
  Callout,
  DetailStart,
  List,
  PageNav,
  PartHeader,
  Problem,
  Section,
  Table,
} from "@/components/ui";
import NotificationExplorer from "@/components/NotificationExplorer";
import { NAV } from "@/lib/nav";

const meta = NAV.find((n) => n.href === "/notification-strategy")!;

export const metadata: Metadata = {
  title: "Notification Strategy | Abhyudaya Singh",
  description:
    "How alert density changes by match format and stakes, modelled as three user cohorts across their first thirty days, with the actual copy.",
};

export default function Page() {
  return (
    <Article>
      <PartHeader
        href="/notification-strategy"
        title="Notification strategy"
        brief={meta.brief}
      />

      <Problem>
        <p>
          A notification strategy that treats every match the same is wrong twice
          over. It spams a user through a five day Test and under-serves them
          through a knockout final. And on the days when nothing is live at all,
          which is most days for most fans, the app has no natural reason to
          speak at all. Both problems are the same question: what is worth
          interrupting someone for, and in whose judgement.
        </p>
      </Problem>

      <Answer>
        <p>
          <strong>
            Alert density scales to how long a match lasts and how much it
            matters, never to how many events occur in it.
          </strong>{" "}
          A T20 gets wickets, milestones and the closing overs. A Test gets the
          shape of the day, one alert per session break. A league match gets the
          user&apos;s own club only. A final earns wider reach, but only from
          people who agreed to that separately.
        </p>
        <p>
          <strong>
            On days with nothing live, the follow is what makes contact
            legitimate.
          </strong>{" "}
          A squad announcement, a transfer rumour or an injury is a real reason to
          reach someone who follows that team. For a user who follows nobody,
          none of those notifications can exist, which is why the follow prompt
          matters more than any individual alert.
        </p>
      </Answer>

      <DetailStart note="The model below is the answer in working form. Pick a cohort, then step through what they receive across thirty days, and why each one is allowed to interrupt." />

      <Callout tone="accent" label="This is the diagnosis case's experiments, running as real copy">
        <p>
          The retention diagnosis proposes two experiments for tournament
          acquired users: an activation nudge at signup, and a win-back push
          five to seven days after the tournament ends. The tournament installer
          cohort below is that same population, and its day 1 and day 12 pushes
          are those two experiments, written as the actual notification a user
          would see rather than described in the abstract. If either experiment
          shipped tomorrow, this is what it would say.
        </p>
      </Callout>

      <Callout tone="flag" label="Size the problem before building the fix">
        <p>
          A reviewer pushed back on this section and he was right, so I have
          rewritten it. The model below designs an elaborate response to
          over-notification without ever measuring how bad over-notification
          actually is at SD Live. That is backwards. The first question is not
          what the caps should be, it is{" "}
          <strong>how many users leave because of a notification.</strong>
        </p>
        <p>
          Four numbers answer that, and all four are available before writing a
          line of code:
        </p>
        <List>
          <li>
            <strong>Uninstalls within 24 hours of a push.</strong> Firebase
            reports <code>app_remove</code> on Android. Join it to push send logs
            and you have the number directly. This is the one that sizes the
            problem.
          </li>
          <li>
            <strong>Push token invalidation rate.</strong> The cross-platform
            proxy, and the only real option on iOS, where no uninstall event
            exists.
          </li>
          <li>
            <strong>Notification permission revoked.</strong> Check permission
            status on every app open and chart the trend. A user who revokes has
            not left, but is now unreachable.
          </li>
          <li>
            <strong>Per-channel disable rate, Android.</strong> Users can switch
            off one notification type without touching the rest. It is the
            earliest warning available and the most specific, because it tells
            you which category is doing the damage.
          </li>
        </List>
        <p>
          <strong>The honest possibility is that the number is small.</strong> At
          10,000 to 50,000 installs, uninstalls-after-push may be a handful a
          week, in which case the six-cohort system below is over-engineered for
          this stage and the correct build is much simpler: basic quiet hours,
          per-category toggles, and nothing else. One query settles which of those
          two worlds we are in. Shipping a suppression engine for an unconfirmed
          problem does not.
        </p>
      </Callout>

      <Callout label="So what is the model below for">
        <p>
          It is the designed response if the data says there is a real problem,
          and the reference for what good looks like if it says there is not.
          Every cap and cadence in it is mine, not measured, the same way the
          RICE scores are mine elsewhere on this site. Treat each number as a
          hypothesis to test against opt-out and mute-rate data in the first two
          weeks, not as an answer.
        </p>
        <p>
          What is not a guess is the direction of the logic. A notification
          strategy has one job against the stated objective: earn enough trust in
          the send to still be permitted to send on day thirty. That framing
          holds whether the current problem is severe or trivial, because a muted
          or uninstalled app cannot be reopened by any channel it owns.
        </p>
      </Callout>

      <Section title="Six cohorts, thirty days, actual copy">
        <p>
          Rules written as prose hide the thing that actually decides whether a
          notification strategy works, which is what the user reads on a lock
          screen at 23:40. So this is modelled rather than described. Each cohort
          has a tone, a hard cap on sends per month, and a thirty day arc that
          runs through several match contexts: a tournament, a Test, a league
          season, a final, and long stretches with nothing on.
        </p>

        <NotificationExplorer />

        <Callout tone="accent" label="Three things worth clicking through">
          <p>
            <strong>The silent days.</strong> Day 2 of the tournament installer:
            two matches live, nothing sent, because that user follows nobody.
            Most notification strategies are a list of what to send. The
            decisions that protect retention are nearly all decisions not to
            send, and they are invisible in a document that only lists triggers.
          </p>
          <p>
            <strong>The fatigue flagged cohort.</strong> Volume drops
            automatically when open rates fall, before the user reaches for the
            OS mute. That switch is permanent and invisible to us, so the system
            has to protect itself from ever provoking it.
          </p>
          <p>
            <strong>Day 30 of the lapsed cohort.</strong> The product says it is
            going to stop, and then stops. Knowing when to give up on a user is a
            strategy decision, and almost no notification plan writes it down.
          </p>
        </Callout>
      </Section>

      <Section title="The rules underneath the model">
        <Table
          head={["Context", "What fires", "What does not", "Why"]}
          rows={[
            [
              <strong key="a">T20</strong>,
              "Wickets, fifties and hundreds, the closing-overs chase moment",
              "Boundaries, the toss, over-by-over updates",
              "Three to four hours and high urgency, but a single innings can hold fourteen boundaries. Alert on all of them and the user mutes us inside one match.",
            ],
            [
              <strong key="b">Test match</strong>,
              "One day-close summary per day, plus centuries, five-wicket hauls, follow-on and declaration calls. Hard cap of two per day",
              "Individual wickets, and session-break alerts. Three sessions across five days is fifteen sends from one match",
              "Five days, and almost nothing in a given over is urgent. The cap matters as much as the trigger list: a format this long can exhaust a month's budget by itself.",
            ],
            [
              <strong key="c">Football league match</strong>,
              "Goals, red cards and full time, for the user's own club only",
              "Other clubs, shots, corners, half time",
              "One fixture among thirty-eight. Low individual stakes, high frequency, and many of them fall on weeknights, which is why quiet hours matter most here.",
            ],
            [
              <strong key="d">Knockout final</strong>,
              "All key events for followers of both clubs. For non-followers who previously opted into a major-events category, one ask before kick-off and one result after",
              "Anything to a user who never opted into that category, including the ask itself. And anything overriding quiet hours or per-team settings",
              "A final justifies reaching lapsed and neutral users who agreed to hear about big moments. It does not create consent that was never given: an unsolicited push asking permission is still an unsolicited push.",
            ],
          ]}
        />

        <Callout tone="flag" label="The line I would not cross">
          <p>
            The obvious growth move for a big final is to override quiet hours,
            because one night of reach looks great on a dashboard. It is the
            wrong trade. A product that quietly ignores a user&apos;s
            notification settings wins that night and loses the permission
            permanently, and notification permission is the only channel that
            reaches someone who has not opened the app.
          </p>
          <p>
            Wider reach for a final goes through a major-events category the user
            opted into earlier, at onboarding or in settings. The pre-match ask
            goes only to people already in that category, never as a cold send,
            because a push asking permission is still a push.
          </p>
        </Callout>
      </Section>

      <Section title="What brings each fan back on a day with nothing live">
        <p>
          The two sports fail differently, and that changes what has to be built.
        </p>

        <Table
          head={["", "Cricket fan", "Football fan"]}
          rows={[
            [
              <strong key="a">The gap</strong>,
              "Total. When a tournament ends there can be weeks with nothing at all.",
              "Rarely total. Some league somewhere is usually running, and the transfer window fills the rest.",
            ],
            [
              <strong key="b">What earns a return</strong>,
              <>
                <List>
                  <li>IPL auction and squad news</li>
                  <li>Transfers and contract updates</li>
                  <li>Ranji and county scores for the deeper fan</li>
                  <li>On this day, and archive moments</li>
                  <li>Fantasy team prep</li>
                  <li>Build-up to the next series</li>
                </List>
              </>,
              <>
                <List>
                  <li>Transfer rumours and deadline day</li>
                  <li>Tables moving in other live leagues</li>
                  <li>Fixture list releases</li>
                  <li>Injury and suspension news</li>
                  <li>Ratings and highlights from midweek games</li>
                </List>
              </>,
            ],
            [
              <strong key="c">What this implies</strong>,
              "Cricket needs manufactured reasons to return, which means editorial and archive content have to be treated as a retention surface, not as filler.",
              "Football mostly needs surfacing, not manufacturing. The content already exists, it just has to reach the right follower.",
            ],
          ]}
        />

        <Callout tone="accent" label="The common thread">
          <p>
            Every single quiet-day notification in the model above depends on the
            user having followed something. A squad announcement is only
            interesting if it is your team. An injury only matters if it is your
            player. Without a follow there is nothing legitimate to send, which
            is why the tournament installer cohort gets so few notifications and
            why two of them are asking for a follow.
          </p>
          <p>
            That is the same conclusion the prioritisation reaches from the other
            direction, and it is why following should never be scoped as a
            match-day feature.
          </p>
        </Callout>
      </Section>

      <PageNav
        prev={{ href: "/competitor-teardown", label: "Competitor Teardown" }}
        next={{ href: "/auction-league", label: "Auction League" }}
      />
    </Article>
  );
}
