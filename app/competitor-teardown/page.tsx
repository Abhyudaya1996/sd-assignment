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
import GlanceCost from "@/components/GlanceCost";
import { NAV } from "@/lib/nav";

const meta = NAV.find((n) => n.href === "/competitor-teardown")!;

export const metadata: Metadata = {
  title: "Competitor Teardown | Abhyudaya Singh",
  description:
    "Cricbuzz's home screen live score widget: the behavioural reason it works, an adapted version for SD Live, and the real tradeoff.",
};

export default function Page() {
  return (
    <Article>
      <PartHeader
        href="/competitor-teardown"
        title="Competitor teardown: Cricbuzz"
        brief={meta.brief}
      />

      <Problem>
        <p>
          Every live scores app is fighting for the same thing: the glance. A
          user wants to know the score, and the app that gets checked is the one
          that makes checking cheapest. The category leader has already solved
          this, and not with a feature inside the app.
        </p>
      </Problem>

      <Answer>
        <p>
          <strong>
            The mechanic is Cricbuzz&apos;s home screen widget, and it works
            because it removes the decision to engage entirely.
          </strong>
        </p>
        <p>
          The score updates on the home screen with no unlock and no app open, so
          checking costs nothing. Every incidental glance also keeps the brand
          present, which lowers the effort for the next deliberate check. SD Live
          should build the same thing, Android widget and iOS WidgetKit, tapping
          straight through into the match centre.
        </p>
        <p>
          <strong>
            The tradeoff is staleness against engineering time, not server cost.
          </strong>{" "}
          At the app&apos;s current size the fan-out bill is a rounding error, so
          the real constraints are two platform specific builds to maintain and
          the refresh minimums the OS imposes. Push-triggered refresh for major
          events only, not every ball.
        </p>
      </Answer>

      <DetailStart />

      {/* ---------- 1 ---------- */}
      <Section n="1." title="At a glance">
        <Table
          head={["", "Detail"]}
          rows={[
            [
              "Competitor",
              "Cricbuzz. Category leader in Indian cricket scores.",
            ],
            [
              "Mechanic examined",
              "Home screen live score widget, Android and iOS.",
            ],
            [
              "Category",
              "Distribution and habit formation, not an in-app feature.",
            ],
            [
              "What it costs them",
              "Two platform specific builds, plus an update path for every scoring event.",
            ],
            [
              "SD Live today",
              "No home screen widget of this kind found in testing. Distinct from the live score widgets on the Sportsdunia web properties.",
            ],
            [
              "Recommendation",
              "Build it, scoped to major events only. Section 5.",
            ],
          ]}
        />

        <Callout tone="flag" label="Confidence note">
          <p>
            This draws on my general familiarity with Cricbuzz&apos;s product. I
            would re-verify the mechanic is still live and unchanged by opening
            the app myself before finalising, since competitor features shift and
            citing something inaccurately in front of a founder who checks daily
            would undercut the whole section.
          </p>
        </Callout>
      </Section>

      {/* ---------- 2 ---------- */}
      <Section n="2." title="The mechanic">
        <p>
          Not good UI. It is a distribution and engagement mechanic.
          Cricbuzz&apos;s widget sits on the user&apos;s home screen and updates
          the score of a followed match{" "}
          <strong>without the user ever unlocking into the app.</strong>
        </p>
        <List>
          <li>
            Lives outside the app, on the surface the user already looks at
          </li>
          <li>Updates without being opened</li>
          <li>
            Taps through into the match centre when the user does want depth
          </li>
          <li>Set up once, then runs forever</li>
        </List>
      </Section>

      {/* ---------- 3 ---------- */}
      <Section n="3." title="Why it works, behaviourally">
        <p>
          It drops the cost of checking a score to zero. No unlock, no app open,
          no loading. That serves the partial attention moment directly: the
          commute, the desk, the mid-task glance, where opening a whole app is
          not worth it but knowing the score is.
        </p>

        <GlanceCost />
        <p>
          It also works passively. Every glance at the home screen, even with no
          intention of checking cricket, keeps the brand present and lowers the
          effort needed for the next deliberate check.{" "}
          <strong>
            It is engagement that does not require the user to decide to engage.
          </strong>
        </p>
        <Callout tone="accent" label="The strategic point">
          <p>
            A widget turns a user who checks scores into a user who is reminded
            that scores exist. Those are different products. The first competes
            on data quality and speed. The second competes on being already
            there, which is a much harder position to attack.
          </p>
        </Callout>
      </Section>

      {/* ---------- 4 ---------- */}
      <Section n="4." title="Cricbuzz against SD Live today">
        <Table
          head={["Dimension", "Cricbuzz", "SD Live"]}
          rows={[
            [
              "Home screen presence",
              "Live updating widget",
              "None found in testing",
            ],
            [
              "Cost of a score check",
              "Zero. Glance at a locked home screen",
              "Unlock, open app, wait for load",
            ],
            [
              "Passive brand exposure",
              "Every time the phone is picked up",
              "Only when the user chooses to open",
            ],
            [
              "Follow and favourites",
              "Yes, drives what the widget shows",
              "Yes, and works without sign-in",
            ],
            [
              "Depth once inside",
              "Strong commentary and scorecards",
              "Comparable. Ball-by-ball, timelines, momentum",
            ],
          ]}
          caption="The gap is not depth. SD Live is competitive once a user is inside. The gap is everything that happens before the user decides to open anything."
        />
      </Section>

      {/* ---------- 5 ---------- */}
      <Section n="5." title="Proposed adaptation for SD Live">
        <p>
          A live updating home screen widget, Android widget plus iOS WidgetKit,
          showing the score of the user&apos;s followed or most recent match, and
          tapping straight through to the match centre.
        </p>

        <Table
          head={["Scope", "In v1", "Deferred"]}
          rows={[
            [
              "Sports",
              "Cricket only",
              "Football, once the refresh model is proven",
            ],
            [
              "Sizes",
              "One small widget. Score, and over or minute",
              "Medium and large layouts, scorecards, multiple matches",
            ],
            [
              "Refresh",
              "Push-triggered on major events. OS periodic refresh in between",
              "Ball-by-ball refresh",
            ],
            [
              "Match selection",
              "Followed team, falling back to the most recent match viewed",
              "User-configurable match pinning",
            ],
          ]}
        />
      </Section>

      {/* ---------- 6 ---------- */}
      <Section
        n="6."
        title="The real tradeoff: staleness against engineering time"
      >
        <p>
          Widgets cannot hold the same sub-3-second latency as the in-app
          experience. Android widgets typically refresh on a periodic background
          cycle the OS controls, often with 15 to 30 minute minimums, or via
          push-triggered updates. Push-triggered refresh stays closer to real
          time, but it means every scoring event has to fan out an update to
          every active widget instance.
        </p>

        <Callout tone="flag" label="Where I would have got this wrong">
          <p>
            The obvious way to write this tradeoff is as a server cost problem.
            At SD Live&apos;s current size that argument does not hold. The Play
            Store lists the app in the 10,000 to 50,000 cumulative install band,
            so widget fan-out is a rounding error against the traffic already
            being served. Claiming infrastructure cost as the blocker would be
            borrowing a constraint from a company at a different stage.
          </p>
        </Callout>

        <p>
          The real constraint has two parts. The first is{" "}
          <strong>engineering time</strong>, which is the genuinely scarce
          resource: a widget is two platform specific builds that share almost no
          code with the app and add a permanent surface to maintain. The second
          is <strong>staleness the OS imposes on you</strong>. Android background
          refresh minimums mean a widget can show a wrong score for a quarter of
          an hour, and a live score product displaying a stale number on the home
          screen damages trust more than showing nothing at all.
        </p>
      </Section>

      {/* ---------- 7 ---------- */}
      <Section n="7." title="Verdict">
        <Callout tone="good" label="Recommendation">
          <p>
            <strong>Build it, scoped to major events only.</strong>{" "}
            Push-triggered updates for wickets, goals and milestones, OS periodic
            refresh in between, and a visible last-updated timestamp so a stale
            score never pretends to be live.
          </p>
          <p>
            That keeps the widget trustworthy at the moments users actually
            check, keeps the build small enough to justify against the
            quarter&apos;s other work, and does not commit to fan-out economics
            that only start to bite at a size the app has not reached yet.
          </p>
        </Callout>
        <p>
          Worth being honest about sequencing. This did not make my top three for
          the quarter, because it is a second surface to build and maintain
          before the first one is retaining people. It belongs immediately after,
          and it is the strongest candidate on the list for the quarter
          following.
        </p>
      </Section>

      <PageNav
        prev={{ href: "/retention-diagnosis", label: "Retention Diagnosis" }}
        next={{ href: "/notification-strategy", label: "Notification Strategy" }}
      />
    </Article>
  );
}
