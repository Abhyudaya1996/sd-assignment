import type { Metadata } from "next";
import {
  Answer,
  Article,
  Callout,
  DetailStart,
  List,
  PageNav,
  PartHeader,
  Pick,
  Problem,
  Section,
  Sub,
  Table,
} from "@/components/ui";
import { NAV } from "@/lib/nav";

const meta = NAV.find((n) => n.href === "/prioritisation")!;

export const metadata: Metadata = {
  title: "Prioritisation | Abhyudaya Singh",
  description:
    "Scoring the SD Live backlog, stress testing the scores, and the three items I would ship next quarter.",
};

export default function Page() {
  return (
    <Article>
      <PartHeader
        href="/prioritisation"
        title="Prioritisation"
        brief={meta.brief}
      />

      <Problem>
        <p>
          Eight items, one quarter, and an engineering team that cannot build all
          of them. The objective ranks D30 retention above match-day DAU and MAU,
          so the real question is not which features are good. It is which of
          them changes what a new user does in their first thirty days, and which
          ones only make life better for people who were already coming back.
        </p>
      </Problem>

      <Answer
        points={[
          <>
            <strong>Notification relevance controls, then quiet hours.</strong>{" "}
            Let users choose which alerts they get, and stop the app waking them
            at 2am. Notifications are the only channel that reaches a user who
            has not opened the app, so protecting that channel protects the only
            lever we have on someone who has drifted. To be precise about the
            mechanism: quiet hours prevent harm when an event fires at a bad
            hour, they do not create value on a dead day. The relevance half is
            what earns the return visit.
          </>,
          <>
            <strong>Live Feed.</strong> A single feed of what is happening across
            every live match, instead of the action being locked inside one match
            page at a time. It is the only item here that gives someone a new
            reason to open the app rather than improving a visit they were
            already making, which is why it scores Impact 3 and why it is the
            one item I would protect if the quarter got shorter.
          </>,
          <>
            <strong>Faster app-resume, measured in week one.</strong> How
            quickly the app shows the current score when you switch back to it.
            It scores highest of all eight, but only because I assumed resume is
            slow, and nobody has checked. One week of instrumentation decides it.{" "}
            <strong>
              If p95 resume is already good, the slot goes to Match Timeline
              Preview
            </strong>{" "}
            , which is one person month and improves the screen people look at
            most. That is the commitment either way, not a gap.
          </>,
        ]}
      >
        <p>
          <strong>Not this quarter:</strong> the ad-free subscription tier. It
          optimises monetisation in a quarter that ranks retention above it.
        </p>
        <p className="mt-3 text-[15px] text-muted">
          RICE ranks these differently. I promote quiet hours over its raw score
          for a reason I state below, and I make the top-scoring item
          conditional on a measurement. The working shows why the scores were
          not stable enough to decide this on their own.
        </p>
      </Answer>

      <DetailStart note="Scoring method, the full table, a sensitivity check on the inputs, and the reasoning behind each pick." />

      <Section title="What I know about the size of the base, and what I do not">
        <p>
          The one number I can verify is public. The Play Store lists SD Live at{" "}
          <strong>10K+ downloads</strong>, rated 4.7 across 297 reviews. Google
          publishes installs in bands, so that means somewhere between 10,000 and
          50,000 cumulative installs.
        </p>
        <p>
          I do not know the monthly active base, and no third party does either.
          Rather than invent a number and build on it, I have written every reach
          estimate below as a share of MAU, called <strong>M</strong>. That turns
          out to matter far less than it sounds, for a reason worth stating
          plainly.
        </p>

        <Callout tone="accent" label="Why not knowing M does not stop me ranking">
          <p>
            Reach enters RICE linearly. If every item&apos;s reach is expressed
            as a share of the same base, the base cancels out of the ordering.
            The seven items below are <strong>ranked identically</strong> whether
            M is 2,500 or 600,000.
          </p>
          <p>
            That only works because they all reach a slice of the{" "}
            <em>existing</em> base. The Portuguese localisation pilot does not,
            so I have taken it out of the table rather than force it onto a
            denominator it does not share. It is handled separately below.
          </p>
          <p>
            What the absolute number does change is not the order of the list. It
            is what can actually be measured once something ships. That is a real
            constraint at this scale and I have carried it into the PRD and the diagnosis case
            rather than leaving it here.
          </p>
        </Callout>

        <Callout label="Method">
          <p>
            RICE = (Reach × Impact × Confidence) / Effort. Reach is users touched
            per quarter, written as a share of M. Confidence as a percentage.
            Effort in person months.
          </p>
        </Callout>

        <Sub>
          Impact scale, written down before scoring so the scores are not picked
          to fit a conclusion I had already reached
        </Sub>
        <List>
          <li>
            <strong>3</strong>, creates a new reason to open the app
          </li>
          <li>
            <strong>2</strong>, strong and direct pull on D30 retention
          </li>
          <li>
            <strong>1</strong>, helps, but indirectly
          </li>
          <li>
            <strong>0.5</strong>, matters to a narrow group only
          </li>
          <li>
            <strong>0.25</strong>, housekeeping
          </li>
        </List>
      </Section>

      <Section title="The backlog, scored">
        <Table
          head={["Item", "Reach", "Impact", "Confidence", "Effort", "RICE"]}
          align={["left", "right", "right", "right", "right", "right"]}
          rows={[
            [
              <>
                <strong>6.</strong> Faster app-resume performance
              </>,
              <>
                0.90M
                <span className="block text-[11.5px] text-faint">
                  universal
                </span>
              </>,
              "2",
              "70%",
              "2",
              <strong key="s">0.630M</strong>,
            ],
            [
              <>
                <strong>1.</strong> Live Feed
              </>,
              <>
                0.70M
                <span className="block text-[11.5px] text-faint">
                  match-day users
                </span>
              </>,
              "3",
              "80%",
              "3",
              <strong key="s">0.560M</strong>,
            ],
            [
              <>
                <strong>2.</strong> Match Timeline Preview
              </>,
              <>
                0.60M
                <span className="block text-[11.5px] text-faint">
                  score-list browsers
                </span>
              </>,
              "1",
              "70%",
              "1",
              <strong key="s">0.420M</strong>,
            ],
            [
              <>
                <strong>3.</strong> Notification quiet hours and relevance
              </>,
              <>
                0.40M
                <span className="block text-[11.5px] text-faint">
                  notification opt-ins
                </span>
              </>,
              "2",
              "60%",
              "1.5",
              <strong key="s">0.320M</strong>,
            ],
            [
              <>
                <strong>5.</strong> Expanded cricket player statistics
              </>,
              <>
                0.25M
                <span className="block text-[11.5px] text-faint">
                  cricket power users
                </span>
              </>,
              "0.5",
              "50%",
              "1.5",
              "0.042M",
            ],
            [
              <>
                <strong>7.</strong> AI match-prediction module
              </>,
              <>
                0.30M
                <span className="block text-[11.5px] text-faint">
                  live-match users
                </span>
              </>,
              "1",
              "40%",
              "3",
              "0.040M",
            ],
            [
              <>
                <strong>8.</strong> Ad-free subscription tier
              </>,
              <>
                0.08M
                <span className="block text-[11.5px] text-faint">
                  est. paywall-engaging
                </span>
              </>,
              "0.5",
              "50%",
              "2.5",
              "0.008M",
            ],
          ]}
          caption="Sorted by score. Multiply the last column by whatever M turns out to be. At M = 10,000 the top item scores 6,300. At M = 600,000 it scores 378,000. The order does not move either way. This order is also not my recommendation, and the next two sections explain why."
        />
      </Section>

      <Section title="Before I use these scores, here is where they are weak">
        <p>
          I scored the backlog honestly, then tested whether the scores could
          survive being questioned. They mostly cannot. So I am not presenting the
          table as an answer.
        </p>
        <p>
          Every number above is mine, not measured. The reach shares are my
          estimates of who each item touches. Impact comes off a scale I wrote
          myself. Confidence is a guess dressed up as a percentage, because I
          have no internal data, so every one of those percentages represents the
          same thing: I do not know. And Effort is the one input that is not mine
          to give at all. It belongs to the engineers, and I have not met them.
        </p>
        <p>That matters because of how little it takes to reorder the list.</p>

        <Table
          head={["One change, one item", "Why it is reasonable", "What happens"]}
          rows={[
            [
              <>
                App-resume Effort <strong>2 to 4</strong>
              </>,
              "Cold start, cache hydration and socket reconnect are three different problems. Two person months assumes they are one.",
              <>
                0.630M to <strong>0.315M</strong>
                <span className="block text-[12.5px] text-faint">
                  falls to 4th
                </span>
              </>,
            ],
            [
              <>
                Live Feed Effort <strong>3 to 6</strong>
              </>,
              "It needs cross-match updates, throttling on busy moments, a way to retract a wrong incident, catch-up after going offline, and country-level filtering. All of which I spec in the Live Feed PRD.",
              <>
                0.560M to <strong>0.280M</strong>
                <span className="block text-[12.5px] text-faint">
                  falls to 3rd
                </span>
              </>,
            ],
            [
              <>
                App-resume Impact <strong>2 to 1</strong>
              </>,
              "If resume speed is not actually a problem today, which nobody has measured.",
              <>
                0.630M to <strong>0.315M</strong>
                <span className="block text-[12.5px] text-faint">
                  falls from 1st to 4th
                </span>
              </>,
            ],
            [
              <>
                Quiet hours Confidence <strong>60% to 80%</strong>
              </>,
              "No more arbitrary than 60% was.",
              <>
                0.320M to <strong>0.427M</strong>
                <span className="block text-[12.5px] text-faint">
                  moves to 2nd
                </span>
              </>,
            ],
            [
              <>
                MAU base <strong>600,000 to 2,500</strong>
              </>,
              "The base I do not know, and the one I would most obviously have got wrong.",
              <>
                <strong>No change</strong>
                <span className="block text-[12.5px] text-faint">
                  order is identical
                </span>
              </>,
            ],
          ]}
          caption="The last row is the point of writing the table in terms of M. The input I am least sure about is the one that cannot change the answer. The inputs I am most confident in, Impact and Effort, are the ones that flip it."
        />

        

        <p>
          Four single notch changes, four different rankings. So I am not going to
          ask anyone to trust the scores. What the table is genuinely good for is
          making my assumptions visible so they can be argued with. The decision comes
          down to a question the table cannot answer:{" "}
          <strong>
            which of these changes what a new user does in their first thirty
            days?
          </strong>
        </p>

        <Callout tone="accent" label="The mismatch">
          <p>
            The Reach column counts everyone using the app today. D30 retention
            is not about everyone using the app today. It is about people in
            their first month. A feature that reaches 90% of current users can
            barely move D30 if most of those users passed their thirtieth day
            long ago. Read the list that way and the order changes.
          </p>
        </Callout>
      </Section>

      <Section title="What I would ship next quarter, sequenced">
        <Pick
          rank={1}
          title="Notification quiet hours and relevance controls"
          metric={
            <>
              D30 retention. Read alongside notification opt-in rate, which
              should not fall.
            </>
          }
          risk={
            <>
              It works by sending fewer notifications. Push CTR and match-day DAU
              may dip before the retention gain appears. If the team watches the
              wrong dashboard for the first month, a working feature looks like a
              failure and gets rolled back. I would agree up front which metric
              is allowed to go down.
            </>
          }
        >
          <p>
            The loop that keeps people in a live scores app is simple. Follow a
            team, get told when something happens, open the app, have a good
            time, repeat. Notifications are the only part of that loop that
            reaches out to the user. Everything else waits for them to remember
            on their own.
          </p>
          <p>
            The relevance half is the load bearing half. Getting the right alert
            is what earns a return visit. Getting the wrong one at the wrong hour
            is one of the most common reasons people uninstall a sports app. It
            is also the only item on this list that does any work on a day with
            no live match, which is exactly where D30 is won or lost, because a
            user&apos;s first thirty days will contain plenty of days their team
            is not playing. At 1.5 person months it is the cheapest item in the
            top group, which means being wrong about it costs the least.
          </p>
        </Pick>

        <Pick
          rank={2}
          title="Live Feed"
          metric={
            <>
              Match-day DAU, counted as sessions where a user sees incidents from
              more than one live match and taps into at least one. Passive
              scrolling past does not count.
            </>
          }
          risk={
            <>
              It becomes a shallow substitute for the match centre instead of a
              way into it, so people skim the feed and stop going deep. That is
              the guardrail I set in the Live Feed PRD.
            </>
          }
        >
          <p>
            The only item on the backlog that creates a new reason to open the
            app rather than improving an existing one. Today a user with no
            strong reason to open gets nothing. A feed of what is happening
            across every live match gives them one, which is why it scores
            Impact 3 on my own scale.
          </p>
          <p>
            V1 is frozen at cricket only, wickets and milestones only,
            chronological. It does <strong>include</strong> correction handling,
            because a feed whose headline items are wickets cannot ship without
            handling a wicket being reversed on review. An earlier draft of this
            page said corrections could wait, which made the item look cheaper
            than it is. Three person months covers the version with corrections,
            and it is still my estimate rather than engineering&apos;s. Full scope
            in the Live Feed PRD.
          </p>
          <Callout tone="flag" label="A second risk, and it is a real one">
            <p>
              Live Feed is most valuable on days with several matches running at
              once, which mostly means tournament days. the diagnosis case argues that
              tournament acquired users are the worst retaining group we have. So
              this feature is strongest exactly where the audience is weakest.
              That does not kill it, but it does mean I would judge it on
              returning users rather than raw tournament window numbers.
            </p>
          </Callout>
        </Pick>

        <Pick
          rank={3}
          title="Faster app-resume performance, measured before it is built"
          metric={
            <>
              D30 retention, with resume latency and crash-free session rate as
              the direct read.
            </>
          }
          risk={
            <>
              Performance work has nothing to demo. There is no screenshot, and
              it is hard to prove which part of a retention change it caused, so
              it tends to get quietly deprioritised halfway through a quarter
              when something more visible turns up.
            </>
          }
        >
          <p>
            This scores highest and I am still not putting it first, because the
            score rests on something nobody has checked: that resume is slow
            today. If it is already fast, the impact is close to zero and the
            item disappears. There is also a quieter problem with it. Resuming is
            something a user who already comes back does. A first week user is
            doing cold starts and first sessions. So the item with the biggest
            reach number may mostly be serving people who were never at risk of
            leaving.
          </p>
          <p>
            I would spend the first week instrumenting resume time and crash-free
            sessions, then let that data decide whether this is the highest value
            fix on the list or a non issue. That is a cheap way to avoid spending
            two person months on an assumption.
          </p>
        </Pick>
      </Section>

      <Section title="Where I have departed from the scores, stated plainly">
        <p>
          My top 3 is not the table&apos;s top 3. One promotion and one
          condition, both stated.
        </p>
        <List>
          <li>
            <strong>Quiet hours and relevance is 4th by score and 1st on my
            list.</strong>{" "}
            The score measures how many current users an item touches. The
            objective is about new users staying, and notifications are the only
            channel that reaches someone who has stopped opening the app. A
            feature that protects the sole outbound channel outranks its own
            reach number.
          </li>
          <li>
            <strong>App-resume is 1st by score and conditional on week one.</strong>{" "}
            Its score rests on an unverified assumption. If the measurement says
            resume is fine, Match Timeline Preview takes the slot.
          </li>
        </List>
        <p>
          Match Timeline Preview at 3rd is the item I am closest to being wrong
          about. It is cheap, and it improves the most-viewed screen. I have it
          out of the committed three because it makes an existing visit better
          rather than creating a return visit, and this quarter is judged on
          returns. On an MAU or session-quality objective it would be top three.
        </p>
      </Section>

      <Section title="The one item RICE cannot score: the Portuguese pilot">
        <p>
          Every other item reaches a slice of the users SD Live already has. A
          new-market pilot does not. Its reach is people who are not in the base
          yet, so putting it on the same denominator as the rest would be
          comparing a retention lever against an acquisition bet using a number
          that means different things in each case.
        </p>
        <p>
          So I have scored it with judgement instead. It is out this quarter,
          for the same reason the ad-free tier is out: the objective ranks
          keeping the users we have above finding new ones, and a market entry
          is the most expensive way to test a product that does not yet hold the
          audience it has. Worth noting that the Live Feed PRD still assumes
          Brazil exists, which is why it specifies copy templates built ready
          for translation now. Preparing for a market is cheap. Entering one is
          not.
        </p>
        <Callout label="Revisit trigger">
          <p>
            When D30 for the India base is trending up, or when the web ecosystem
            shows meaningful Portuguese-language traffic that the app cannot
            currently serve.
          </p>
        </Callout>
      </Section>

      <Section title="Explicit non-goal: the ad-free subscription tier">
        <p>
          Lowest score on the list, and the reasoning holds without the score. It
          is a monetisation feature in a quarter where the brief ranks retention
          and engagement above monetisation.
        </p>
        <p>
          The scale point makes it clearer still. With the app in the 10,000 to
          50,000 cumulative install band, the addressable population for a paid
          ad-free tier is small enough that even a strong conversion rate returns
          very little, while the build cost is 2.5 person months and the
          engineering time is the genuinely scarce resource. A subscription tier
          is something you launch once there is a base worth converting. Building
          the base is this quarter&apos;s job.
        </p>
        <Callout label="Revisit trigger">
          <p>
            Once D30 retention is trending upward and the next raise is closer, at
            which point proof that users will pay starts to matter for the story.
          </p>
        </Callout>
      </Section>

      <Section title="Three things that are not on this list">
        <p>
          I am not substituting either of these for one of my three, because the
          exercise is to choose from the eight given. But the main risk of any
          scoring exercise is that it makes the list feel complete, and I do not
          think this one is.
        </p>

        <Sub>1. The web to app funnel</Sub>
        <p>
          The brief says Sportsdunia also runs a web and content ecosystem that
          feeds users into the app. The job description names web to app and
          ecosystem journeys as a core responsibility, and web to app conversion
          as a tracked KPI. Meanwhile the app itself sits in the 10,000 to 50,000
          cumulative install band.
        </p>
        <p>
          So the established audience is on the web and the app is the newer
          surface. Every item on this backlog competes for attention{" "}
          <strong>inside</strong> the app, among people who already found it.
          None of them addresses the larger group who are already reading
          Sportsdunia content and have not installed anything. At this stage that
          funnel is likely to move the objective harder than any in-app feature
          on the list, and it is the one lever the backlog does not touch.
        </p>

        <Sub>2. First run team selection</Sub>
        <p>
          Everything on the list serves users who already have a reason to be
          here. Following a team is what creates the reason. It turns a generic
          scores app into one that has something to tell you. The diagnosis case proposes
          exactly this as an experiment, and the notification strategy concludes that personalisation
          is the bridge that brings both cricket and football fans back on quiet
          days.
        </p>

        <Sub>3. A season-long auction league</Sub>
        <p>
          The roadmap I was given is a sample, so the fair question is whether
          anything beats what is on it. One thing does, and it is the only idea
          here that fixes the quiet day at the root rather than working around
          it: give every user a squad drafted at a live auction, spread across
          all ten franchises, so every match contains someone they own.
        </p>
        <p>
          It is too big for this quarter and I have not put it in my top three.
          It also has the strongest evidence behind it of anything in this
          submission, because a group of people already run exactly this format
          by hand in a spreadsheet rather than go without it.{" "}
          <a
            href="/auction-league/"
            className="font-medium text-accent underline underline-offset-2 transition-opacity hover:opacity-70"
          >
            The full case, and a working auction to try.
          </a>
        </p>
      </Section>

      <PageNav
        prev={{ href: "/", label: "Overview" }}
        next={{ href: "/live-feed-prd", label: "Live Feed PRD" }}
      />
    </Article>
  );
}
