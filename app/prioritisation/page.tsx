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
  title: "Part A, Prioritisation | Abhyudaya Singh",
  description:
    "Scoring the SD Live backlog, stress testing the scores, and the three items I would ship next quarter.",
};

export default function Page() {
  return (
    <Article>
      <PartHeader
        href="/prioritisation"
        part="Part A"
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
            <strong>Notification quiet hours and relevance controls.</strong> The
            only item that works on a day with no live match, and the cheapest
            way to be wrong at 1.5 person months.
          </>,
          <>
            <strong>Live Feed.</strong> The only item that creates a new reason
            to open the app rather than improving an existing one. Scope it hard
            or the estimate is fiction.
          </>,
          <>
            <strong>Faster app-resume, measured before it is built.</strong> It
            scores highest, but on an assumption nobody has checked. One week of
            instrumentation decides whether it is the best item here or a non
            issue.
          </>,
        ]}
      >
        <p>
          <strong>Not this quarter:</strong> the ad-free subscription tier. It
          optimises monetisation in a quarter that ranks retention above it.
        </p>
        <p className="mt-3 text-[15px] text-muted">
          RICE ranked these differently. I have overridden it twice, for the same
          stated reason both times, and the working below shows why the scores
          were not stable enough to decide it on their own.
        </p>
      </Answer>

      <DetailStart note="Scoring method, the full table, a sensitivity check on the inputs, and the reasoning behind each pick." />

      <Section title="An assumption I am stating up front">
        <p>
          Based on publicly reported coverage, I understand Sportsdunia raised
          around $1M in a pre-seed round backed by angel investors, earmarked for
          product development, AI integration, and the mobile app launch. At that
          stage and cheque size I am working with a base of roughly{" "}
          <strong>600K monthly active users</strong> rather than a mature scale.
          That number is an assumption, not internal data, and I would replace it
          with the real figure in my first week. I have used the same 600K base
          for every reach estimate below, so the numbers are at least consistent
          with each other.
        </p>

        <Callout label="Method">
          <p>
            RICE = (Reach × Impact × Confidence) / Effort. Reach is users touched
            per quarter. Confidence as a percentage. Effort in person months.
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
                540,000
                <span className="block text-[11.5px] text-faint">
                  90% of MAU
                </span>
              </>,
              "2",
              "70%",
              "2",
              <strong key="s">378,000</strong>,
            ],
            [
              <>
                <strong>2.</strong> Match Timeline Preview
              </>,
              <>
                360,000
                <span className="block text-[11.5px] text-faint">
                  60%, score-list browsers
                </span>
              </>,
              "1",
              "70%",
              "1",
              <strong key="s">252,000</strong>,
            ],
            [
              <>
                <strong>1.</strong> Live Feed
              </>,
              <>
                420,000
                <span className="block text-[11.5px] text-faint">
                  70%, match-day users
                </span>
              </>,
              "2",
              "80%",
              "3",
              <strong key="s">224,000</strong>,
            ],
            [
              <>
                <strong>3.</strong> Notification quiet hours and relevance
              </>,
              <>
                240,000
                <span className="block text-[11.5px] text-faint">
                  40%, notification opt-ins
                </span>
              </>,
              "2",
              "60%",
              "1.5",
              <strong key="s">192,000</strong>,
            ],
            [
              <>
                <strong>5.</strong> Expanded cricket player statistics
              </>,
              <>
                150,000
                <span className="block text-[11.5px] text-faint">
                  25%, cricket power users
                </span>
              </>,
              "0.5",
              "50%",
              "1.5",
              "25,000",
            ],
            [
              <>
                <strong>7.</strong> AI match-prediction module
              </>,
              <>
                180,000
                <span className="block text-[11.5px] text-faint">
                  30%, live-match users
                </span>
              </>,
              "1",
              "40%",
              "3",
              "24,000",
            ],
            [
              <>
                <strong>4.</strong> Portuguese localisation pilot
              </>,
              <>
                50,000
                <span className="block text-[11.5px] text-faint">
                  new-market pilot size
                </span>
              </>,
              "1",
              "40%",
              "2",
              "10,000",
            ],
            [
              <>
                <strong>8.</strong> Ad-free subscription tier
              </>,
              <>
                50,000
                <span className="block text-[11.5px] text-faint">
                  est. paywall-engaging users
                </span>
              </>,
              "0.5",
              "50%",
              "2.5",
              "5,000",
            ],
          ]}
          caption="Sorted by score. This order is not my recommendation. The next two sections explain why."
        />
      </Section>

      <Section title="Before I use these scores, here is where they are weak">
        <p>
          I scored the backlog honestly, then tested whether the scores could
          survive being questioned. They mostly cannot, and I would rather say
          that than present the table as an answer.
        </p>
        <p>
          Every number above is mine, not measured. Reach comes off an MAU figure
          I have assumed. Impact comes off a scale I wrote myself. Confidence is a
          guess dressed up as a percentage, because I have no internal data, so
          every one of those percentages represents the same thing: I do not
          know. And Effort is the one input that is not mine to give at all. It
          belongs to the engineers, and I have not met them.
        </p>
        <p>That matters because of how little it takes to reorder the list.</p>

        <Table
          head={["One change, one item", "Why it is reasonable", "What happens"]}
          rows={[
            [
              <>
                Live Feed Impact <strong>2 to 3</strong>
              </>,
              "By my own scale, creating a new reason to open the app is a 3. Live Feed is the only item here that adds one. The other seven improve something that already exists.",
              <>
                224,000 to <strong>336,000</strong>
                <span className="block text-[12.5px] text-faint">
                  moves to 2nd
                </span>
              </>,
            ],
            [
              <>
                Live Feed Effort <strong>3 to 6</strong>
              </>,
              "It needs cross-match updates, throttling on busy moments, a way to retract a wrong incident, catch-up after going offline, and country-level filtering. All of which I spec in Part B.",
              <>
                224,000 to <strong>112,000</strong>
                <span className="block text-[12.5px] text-faint">
                  falls to 4th
                </span>
              </>,
            ],
            [
              <>
                App-resume Impact <strong>2 to 1</strong>
              </>,
              "If resume speed is not actually a problem today, which nobody has measured.",
              <>
                378,000 to <strong>189,000</strong>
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
                192,000 to <strong>256,000</strong>
                <span className="block text-[12.5px] text-faint">
                  moves to 2nd
                </span>
              </>,
            ],
          ]}
        />

        <p>
          Four single notch changes, four different rankings. So I am not going to
          ask anyone to trust the scores. What the table is genuinely good for is
          making my assumptions visible so they can be argued with. The decision
          itself I would rather make on a question the table cannot answer:{" "}
          <strong>
            which of these changes what a new user does in their first thirty
            days?
          </strong>
        </p>

        <Callout tone="accent" label="The mismatch worth naming">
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
              the guardrail I set in Part B.
            </>
          }
        >
          <p>
            The only item on the backlog that creates a new reason to open the
            app rather than improving an existing one. Today a user with no strong
            reason to open gets nothing. A feed of what is happening across every
            live match gives them one. That is why it has the highest ceiling
            here, even though its score does not say so.
          </p>
          <p>
            It needs to be scoped hard or the three person month estimate is
            fiction. V1 should be cricket only, wickets and milestones only, with
            no correction pipeline. Details in Part B.
          </p>
          <Callout tone="flag" label="A second risk worth naming honestly">
            <p>
              Live Feed is most valuable on days with several matches running at
              once, which mostly means tournament days. Part C argues that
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
          My top 3 is not the table&apos;s top 3, and I would rather be explicit
          about that than let it pass quietly.
        </p>
        <List>
          <li>
            <strong>
              Match Timeline Preview scores 2nd and does not make my list.
            </strong>{" "}
            It is a good item, cheap, and it improves the screen people look at
            most. But it makes an existing visit slightly better. It does not
            create a return visit. Against an objective that puts D30 retention
            first, that is the wrong kind of improvement. If the objective were
            session quality or MAU, it would be in my top 3.
          </li>
          <li>
            <strong>App-resume scores 1st and I have made it conditional</strong>{" "}
            for the reason above. The score depends on a fact nobody has
            verified.
          </li>
        </List>
        <p>
          If I overrode the framework on every item it would just be decoration.
          Two departures, both for the same stated reason, is a position I can
          defend rather than a pattern of ignoring my own analysis. The reason is
          the same in both cases: the scores measure how many current users a
          feature touches, and the objective is about new users staying.
        </p>
      </Section>

      <Section title="Explicit non-goal: the ad-free subscription tier">
        <p>
          Lowest score on the list, and the reasoning holds without the score. It
          is a monetisation feature in a quarter where the brief ranks retention
          and engagement above monetisation. The pre-seed money was raised for
          product, AI, and the app launch, not for extending runway through user
          facing monetisation, so deprioritising it now matches how the round
          itself was scoped rather than just my preference.
        </p>
        <Callout label="Revisit trigger">
          <p>
            Once D30 retention is trending upward and the next raise is closer, at
            which point proof that users will pay starts to matter for the story.
          </p>
        </Callout>
      </Section>

      <Section title="One thing that is not on this list">
        <p>
          The strongest D30 lever I can see is not in the backlog:{" "}
          <strong>
            asking a new user to pick a favourite team or player during their
            first run.
          </strong>
        </p>
        <p>
          Everything above serves users who already have a reason to be here.
          Following a team is what creates the reason. It turns a generic scores
          app into one that has something to tell you. Part C proposes exactly
          this as an experiment, and Part E concludes that personalisation is the
          bridge that brings both cricket and football fans back on quiet days.
        </p>
        <p>
          I am not substituting it for one of my three, because the exercise is to
          choose from the eight given. But the main risk of any scoring exercise
          is that it makes the list feel complete, and I do not think this one is.
        </p>
      </Section>

      <PageNav
        prev={{ href: "/", label: "Overview" }}
        next={{ href: "/live-feed-prd", label: "Live Feed PRD" }}
      />
    </Article>
  );
}
