import type { Metadata } from "next";
import {
  Answer,
  Article,
  Callout,
  DetailStart,
  PageNav,
  PartHeader,
  Problem,
  Section,
} from "@/components/ui";
import { NAV } from "@/lib/nav";

const meta = NAV.find((n) => n.href === "/competitor-teardown")!;

export const metadata: Metadata = {
  title: "Part D, Competitor Teardown | Abhyudaya Singh",
  description:
    "Cricbuzz's home screen live score widget: the behavioural reason it works, an adapted version for SD Live, and the real tradeoff.",
};

export default function Page() {
  return (
    <Article>
      <PartHeader
        href="/competitor-teardown"
        part="Part D"
        title="Competitor teardown: Cricbuzz"
        brief={meta.brief}
      />

      <Problem>
        <p>
          Every live scores app is fighting for the same thing: the glance. A user
          wants to know the score, and the app that gets checked is the one that
          makes checking cheapest. The category leader has already solved this,
          and not with a feature inside the app.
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
          straight into the match centre.
        </p>
        <p>
          <strong>
            The tradeoff is staleness against engineering time, not server cost.
          </strong>{" "}
          At the app&apos;s current size the fan-out bill is a rounding error, so
          the real constraints are two platform specific builds to maintain and
          the refresh minimums the OS imposes. I would take the middle path:
          push-triggered refresh for major events only, wickets, goals and
          milestones, rather than every ball.
        </p>
      </Answer>

      <DetailStart />

      <Callout tone="flag" label="Before anything else">
        <p>
          This teardown draws on my general familiarity with Cricbuzz&apos;s
          product. I would re-verify the mechanic is still live and unchanged by
          opening the app myself before finalising, since competitor features
          shift and citing something inaccurately in front of a founder who
          checks daily would undercut the whole section.
        </p>
      </Callout>

      <Section title="The mechanic">
        <p>
          Not good UI. It is a distribution and engagement mechanic.
          Cricbuzz&apos;s widget sits on the user&apos;s home screen and updates
          the score of a followed match{" "}
          <strong>without the user ever unlocking into the app.</strong>
        </p>
      </Section>

      <Section title="Why it works, behaviourally">
        <p>
          It drops the cost of checking a score to zero. No unlock, no app open,
          no loading. That serves the partial attention moment directly: the
          commute, the desk, the mid-task glance, where opening a whole app is
          not worth it but knowing the score is.
        </p>
        <p>
          It also works passively. Every glance at the home screen, even with no
          intention of checking cricket, keeps the brand present and lowers the
          effort needed for the next deliberate check.{" "}
          <strong>
            It is engagement that does not require the user to decide to engage.
          </strong>
        </p>
      </Section>

      <Section title="Adapted version for SD Live">
        <p>
          A live updating home screen widget, Android widget plus iOS WidgetKit,
          showing the score of the user&apos;s followed or most recent match, and
          tapping straight through to the match centre.
        </p>
        <p>
          I did not find a home screen widget of this kind while testing SD Live.
          That is distinct from the live score widgets on the Sportsdunia web
          properties, and if one has shipped recently, treat this as the general
          argument for the mechanic rather than as a gap. Either way it is
          central enough to the category that the market leader builds its habit
          loop around it.
        </p>
      </Section>

      <Section title="The real tradeoff: staleness against cost">
        <p>
          Widgets cannot hold the same sub-3-second latency as the in-app
          experience. Android widgets typically refresh on a periodic background
          cycle the OS controls, often with 15 to 30 minute minimums, or via
          push-triggered updates.
        </p>
        <p>
          Push-triggered refresh stays closer to real time, but it means every
          scoring event has to fan out an update to every active widget instance,
          on top of the existing live fan-out.
        </p>

        <Callout tone="flag" label="Where I would have got this wrong">
          <p>
            The obvious way to write this tradeoff is as a server cost problem.
            At SD Live&apos;s current size that argument does not hold. The Play
            Store lists the app in the 10,000 to 50,000 cumulative install band,
            so widget fan-out is a rounding error against the WebSocket traffic
            already being served. Claiming infrastructure cost as the blocker
            would be borrowing a constraint from a company at a different stage.
          </p>
        </Callout>

        <p>
          The real tradeoff at this stage is different, and there are two parts
          to it. The first is <strong>engineering time</strong>, which is the
          genuinely scarce resource: a widget is two platform specific builds,
          Android and WidgetKit, that share almost no code with the app and add a
          permanent surface to maintain. The second is{" "}
          <strong>staleness the OS imposes on you</strong>. Android background
          refresh minimums mean a widget can show a wrong score for a quarter of
          an hour, and a live score product displaying a stale number on the home
          screen damages trust more than showing nothing at all.
        </p>

        <Callout tone="accent" label="The honest choice">
          <p>
            Accept OS-paced refresh and risk visible staleness, or drive updates
            by push and pay for it in engineering time now and in server cost
            later, once the base is large enough for that cost to be real.
          </p>
          <p>
            I would start with push-triggered updates for{" "}
            <strong>major events only</strong>, wickets, goals and milestones,
            rather than every ball. That keeps the widget trustworthy at the
            moments users check it, keeps the build small, and does not commit to
            fan-out economics that only start to bite at a size the app has not
            reached yet.
          </p>
        </Callout>
      </Section>

      <PageNav
        prev={{ href: "/retention-diagnosis", label: "Retention Diagnosis" }}
        next={{ href: "/domain-judgement", label: "Domain Judgement" }}
      />
    </Article>
  );
}
