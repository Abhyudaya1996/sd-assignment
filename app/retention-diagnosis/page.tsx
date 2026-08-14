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
  Sub,
} from "@/components/ui";
import Reveal from "@/components/Reveal";
import { NAV } from "@/lib/nav";

const meta = NAV.find((n) => n.href === "/retention-diagnosis")!;

export const metadata: Metadata = {
  title: "Retention Diagnosis | Abhyudaya Singh",
  description:
    "Installs up, match-day DAU as a share of MAU down, tournament cohorts retaining worse: hypotheses, data, experiments and a decision rule.",
};

function Hypothesis({
  rank,
  title,
  children,
}: {
  rank: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal>
      <div className="mt-4 rounded-lg border border-line p-5 transition-colors duration-200 hover:border-faint">
        <div className="flex items-center gap-3">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink text-[11px] font-semibold text-white">
            H{rank}
          </span>
          <h4 className="text-[15.5px] font-semibold tracking-[-0.01em] text-ink">
            {title}
          </h4>
        </div>
        <div className="doc mt-2.5">{children}</div>
      </div>
    </Reveal>
  );
}

export default function Page() {
  return (
    <Article>
      <PartHeader
        href="/retention-diagnosis"
        title="Diagnosis case"
        brief={meta.brief}
      />

      <Problem>
        <p>
          Two numbers moved in opposite directions during the same tournament.
          Installs and app opens went up against the prior tournament, which
          looks like growth. But match-day DAU as a share of MAU fell, and the
          users acquired during the tournament are retaining worse at day 10 than
          users acquired at any other time. Something about this tournament
          brought in more people who count as users but do not behave like them.
        </p>
      </Problem>

      <Answer>
        <p>
          <strong>
            I would treat these as one problem, not two, and the most likely
            single cause is a shift in acquisition quality.
          </strong>
        </p>
        <p>
          A move toward broader or cheaper channels, or a quality drift inside
          existing ones, explains both symptoms at once. It dilutes the DAU/MAU
          ratio because many new installs never open on a match day, and it
          explains the weak retention curve because those users came for the
          event rather than the product. The first thing I would pull is
          per-channel retention inside the tournament cohort. If the gap
          concentrates in one or two channels, that is the answer and the fix is
          a spend decision, not a product one.
        </p>
        <p>
          Then two experiments: an onboarding nudge that asks new users to follow
          a team immediately, and a post-tournament win-back push. Between them
          they tell us whether these users are fixable or simply worth less.
        </p>
      </Answer>

      <DetailStart note="Three ranked hypotheses, what I would pull to test each, the two experiments, and the rule I would use to act on the results." />

      <Callout label="Step zero: check the metrics mean what we think">
        <p>
          Before hypothesising I would confirm the numbers describe what they
          appear to describe. &ldquo;D7 retention looks weaker by day 10
          post-tournament&rdquo; needs definition before it can be diagnosed.
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-[15px]">
          <li>
            Exact DAU and MAU windows, and whether match-day DAU counts a
            calendar day or a match window
          </li>
          <li>
            Install-day alignment, so a D7 number is not being compared across
            cohorts measured from different anchors
          </li>
          <li>
            Right-censoring: recent installs have not had time to reach D10, and
            including them drags the curve down mechanically
          </li>
          <li>
            Day-of-week and fixture exposure, since a cohort acquired mid-week
            with no weekend fixture has fewer chances to return
          </li>
        </ul>
        <p>
          If any of these differ between the two tournaments, part of the gap is
          measurement rather than behaviour, and I would rather find that in an
          afternoon than build a quarter on it.
        </p>
      </Callout>

      <Callout label="Then the framing">
        <p>
          The two symptoms plausibly share one cause, a shift toward lower-intent
          event-tourist acquisition, so I would look for a single explanation
          covering both before assuming two separate problems.
        </p>
      </Callout>

      <Section n="1." title="Top 3 hypotheses, ranked">
        <Hypothesis rank={1} title="Acquisition quality shift">
          <p>
            Whether from a change in channel mix, meaning broader and cheaper
            channels, or a drift in quality within the same channels, this
            tournament pulled in more casual opportunistic users relative to
            committed fans.
          </p>
          <p>
            This one hypothesis explains both symptoms. It dilutes the match-day
            DAU/MAU ratio, because many new installs never open on match days,
            and it explains the weaker retention curve specifically for the
            tournament cohort, because they came for the event and not the
            product.
          </p>
        </Hypothesis>

        <Hypothesis
          rank={2}
          title="Onboarding or activation friction for new users at peak load"
        >
          <p>
            New users have no loyalty built up, so friction hurts them
            disproportionately while existing users tolerate it. This would show
            as a worse activation funnel for the tournament cohort specifically.
          </p>
          <p>
            As written that is three different causes wearing one label, and a
            hypothesis that cannot be falsified as a unit is not much use. Split
            into ones that can be:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-[15px]">
            <li>
              <strong>H2a, flow change.</strong> A sign-up or opt-in step was
              added or altered before this tournament. Falsified by a diff of
              shipped changes plus step-level funnel conversion.
            </li>
            <li>
              <strong>H2b, performance under load.</strong> Crashes or resume
              latency degraded at peak traffic. Falsified by crash-free rate and
              p95 resume during peak against off-peak.
            </li>
            <li>
              <strong>H2c, notification volume.</strong> Tournament-period send
              volume drove opt-outs or uninstalls. Falsified by sends per user
              and opt-out rate across the two tournaments.
            </li>
          </ul>
          <p>
            Each has a different owner and a different fix, which is the practical
            reason to separate them.
          </p>
        </Hypothesis>

        <Hypothesis rank={3} title="Tournament structure and match saturation">
          <p>
            If this tournament had more matches per day or more overlapping
            fixtures than the last one, attention could fragment across low
            stakes group-stage games, pulling down match-day DAU/MAU even among
            engaged users.
          </p>
          <p>
            This mainly explains the DAU/MAU decline. It could touch the
            retention gap indirectly, since casual fans may tire faster under
            high match density, but that is a second order path compared with
            H1&apos;s direct explanation of both symptoms. So I rank it third
            while treating the indirect link as worth checking rather than
            dismissing.
          </p>
        </Hypothesis>
      </Section>

      <Section n="2." title="Data, cohorts and events to test each hypothesis">
        <Sub>For H1, acquisition quality</Sub>
        <List>
          <li>
            Channel level breakdown of installs for both tournaments across paid
            social, organic, referral, push driven and app-store featuring, plus
            the change in mix year over year
          </li>
          <li>
            Per-channel D7 and D10 retention curves within the tournament cohort.
            If specific channels retain materially worse than organic and search,
            that is the answer
          </li>
          <li>
            <strong>Zero-return rate:</strong> the share of tournament installs
            that opened the app only during the tournament and never again
          </li>
          <li>
            Recompute match-day DAU/MAU excluding the new tournament cohort. If
            the ratio holds for existing users, the decline is dilution from low
            quality new installs rather than an engagement drop among the people
            we already had
          </li>
        </List>

        <Sub>For H2, onboarding and friction</Sub>
        <List>
          <li>
            Full funnel from install to signup and notification opt-in to first
            match-day open to D1, D3 and D7, split by this tournament against the
            prior one, to find which step got worse
          </li>
          <li>
            Crash-free session rate and resume latency during peak traffic,
            compared against D7 retention by session quality bucket
          </li>
          <li>
            A diff against any onboarding or UX change shipped just before this
            tournament
          </li>
        </List>

        <Sub>For H3, match saturation</Sub>
        <List>
          <li>
            Matches per day and frequency of overlapping fixtures, this
            tournament against prior
          </li>
          <li>
            Per-match-day DAU distribution. Is the decline concentrated in low
            stakes group-stage matches rather than knockouts?
          </li>
          <li>
            Notifications sent per user this tournament against prior. Over
            notification could itself be driving opt-outs, which is really a
            version of H2
          </li>
        </List>
      </Section>

      <Section n="3." title="Two experiments, and an honest constraint on both">
        <Callout tone="flag" label="I ran the power calculation, and it changed my answer">
          <p>
            I originally wrote that experiments here are underpowered and could
            not be run. Then I did the arithmetic, and it does not support that.
            At a 20% baseline, 80% power and a two-sided 5% test, the sample
            needed per arm is:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-[15px]">
            <li>
              <strong>+3 points:</strong> about 2,940 per arm. Not available.
            </li>
            <li>
              <strong>+5 points:</strong> about 1,090 per arm. Probably not.
            </li>
            <li>
              <strong>+10 points:</strong> about 290 per arm.{" "}
              <strong>Plausibly available</strong> in a single tournament cohort,
              even at the 10,000 to 50,000 install band.
            </li>
          </ul>
          <p>
            My action threshold is a 10-point move. So the test I actually care
            about is the one I can run. What I cannot do is detect small effects,
            which means the design has to chase a large one and I have to accept
            that a real 3-point gain will be invisible to me.
          </p>
          <p>
            Before designing anything I would pull the actual eligible cohort
            size and the real baseline retention, because both numbers above move
            with them. The point is that the power calculation is a five-minute
            input to the design, not a reason to avoid designing.
          </p>
        </Callout>

        <p>That shapes the design rather than preventing it:</p>
        <List>
          <li>
            <strong>Only chase large effects.</strong> A 10 point swing is
            detectable at roughly 290 per arm. A 3 point one needs ten times
            that. So test changes big enough to matter, not copy tweaks.
          </li>
          <li>
            <strong>Use sequential and pre and post cohort comparison</strong>{" "}
            rather than splitting an already small cohort in half. Ship to
            everyone in the next tournament and compare against the last one,
            accepting that the comparison is dirtier and saying so.
          </li>
          <li>
            <strong>Add qualitative evidence deliberately.</strong> At a few
            thousand users, twenty conversations with people who installed during
            the tournament and never came back will teach more than an
            underpowered test. Not a consolation prize. The right instrument for
            the sample size.
          </li>
        </List>

        <Sub>1. Activation nudge for tournament-acquired users</Sub>
        <p>
          <strong>Treatment:</strong> an in-product prompt during first-run
          onboarding asking the new user to follow a team or player, against
          standard onboarding with no prompt. In-product only. This is a
          different lever from any push notification, and I have kept the two
          separate rather than blurring them.
        </p>
        <p>
          <strong>Design:</strong> randomised 50/50 on install identifier, run
          across a single tournament. At roughly 290 per arm this is powered for
          the 10-point move that is also my action threshold, so it is a real
          test rather than a historical comparison. Randomising concurrently also
          removes the fixture-calendar confound that a tournament-against-last-
          tournament read would carry.
        </p>
        <p>
          <strong>Read:</strong> D7 and D10 retention by arm, with the share of
          users who set at least one follow as the intermediate check. If the
          follow rate does not move, the treatment did not work and the retention
          number is not worth interpreting.
        </p>

        <Sub>2. Post-tournament win-back campaign</Sub>
        <p>
          For tournament-acquired users, send a targeted re-engagement push at day
          5 to 7 after the tournament ends, using wrap-up content and the
          user&apos;s next fixture, against a holdout. Measure D10 to D14
          retention recovery. This tests whether the drop-off is fixable with
          quiet period engagement tactics, or whether it is a harder acquisition
          quality problem that re-engagement cannot reach.
        </p>
        <p>
          This one can stay a holdout design, because the effect being tested is
          large and immediate. Either a meaningful share of a dead cohort comes
          back within days or it does not, and that is visible without fine
          resolution.
        </p>

        <Callout tone="accent" label="How this relates to the notification model">
          <p>
            The notification strategy page runs a tournament-installer cohort
            through thirty days of real copy, and its day 12 push is this
            win-back experiment written as the actual notification.
          </p>
          <p>
            Its day 1 push is <strong>not</strong> experiment 1. Experiment 1 is
            an in-product onboarding prompt; the day 1 push is a follow prompt
            sent to users who finished onboarding without setting one. Different
            channel, different eligibility, different mechanism. They are
            complementary levers and I would test them separately, because
            running both at once means neither result is attributable.
          </p>
        </Callout>
      </Section>

      <Section n="4." title="Decision rule">
        <Callout label="On the thresholds below">
          <p>
            The bars are set deliberately high, because at this sample size a
            small movement cannot be distinguished from noise. Missing a real 3
            point gain costs less than acting on a fake one. I would agree
            these bars with whoever owns the numbers before running anything.
          </p>
        </Callout>

        <List>
          <li>
            <strong>
              If channel-segmented retention shows the gap concentrated in one or
              two channels
            </strong>{" "}
            retaining well below the organic baseline, say under half, then look
            at cost before cutting. Retention rate alone is the wrong input: a
            channel that retains half as well but costs a third as much is still
            the better buy. The decision metric is{" "}
            <strong>cost per retained user at D30</strong>, and I would cut on
            that. This needs no experiment at all, only the data pull in section
            2, which is why I would do it first.
          </li>
          <li>
            <strong>If the activation nudge shows a large movement</strong> on D7
            and D10 against the previous tournament cohort, on the order of 10
            points or more, then ship it permanently as the default onboarding.
            If it moves by less than that, treat it as unproven rather than as a
            failure, and keep it if the qualitative signal supports it, since a
            small real effect and no effect look the same at this scale.
          </li>
          <li>
            <strong>If the win-back campaign recovers a meaningful share</strong>{" "}
            of the retention gap, say at least half the difference against the
            off-tournament cohort, then make post-tournament re-engagement a
            standing playbook tied to every major tournament&apos;s end date.
          </li>
          <li>
            <strong>If neither moves the needle</strong>, that is not yet
            evidence these users are worth less. A null result at this sample
            size is equally consistent with low power, a weak treatment, or
            broken instrumentation, and I would check those three before
            concluding anything about the users. Only if the follow rate moved
            and retention still did not would I treat the gap as structural, and
            even then the decision is about spend, not worth.
          </li>
        </List>

        <Callout tone="accent" label="The decision this actually leads to">
          <p>
            Note where the weight sits. Three of the four rules above turn on
            acquisition spend and cohort quality rather than on a product change.
            At this stage of the app that is the honest conclusion: the
            tournament retention gap is mostly bought, not built, and the
            cheapest fix is to stop buying it.
          </p>
        </Callout>
      </Section>

      <PageNav
        prev={{ href: "/live-feed-prd", label: "Live Feed PRD" }}
        next={{ href: "/competitor-teardown", label: "Competitor Teardown" }}
      />
    </Article>
  );
}
