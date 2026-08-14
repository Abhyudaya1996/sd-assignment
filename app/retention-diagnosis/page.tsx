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

      <Callout label="Read before hypothesising">
        <p>
          These two symptoms plausibly share one cause, a shift toward lower
          intent event tourist acquisition, so I would look for a single
          explanation covering both before assuming two separate problems.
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
            A new sign-up step, a changed notification opt-in flow, or
            performance problems such as slow resume and crashes during peak
            tournament traffic would hurt new users disproportionately, since
            they have no loyalty built up, while existing users tolerate friction
            because they are already invested. This would show up as a worse
            activation funnel for the tournament cohort specifically.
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
        <Callout tone="flag" label="Run the power calculation before designing the test">
          <p>
            The Play Store lists SD Live in the 10,000 to 50,000 cumulative
            install band. A single tournament cohort is a fraction of that. To
            detect a 3 to 5 percentage point retention difference on a roughly
            20% baseline, you need somewhere around 3,000 users per arm at
            conventional power. That is not available here, and possibly not
            available in total.
          </p>
          <p>
            So a clean 50/50 A/B test on a small effect would produce a result
            that looks like an answer and is not one. I would rather say that up
            front than run it and report noise as a finding.
          </p>
        </Callout>

        <p>
          That does not mean not experimenting. It means changing what counts as
          evidence:
        </p>
        <List>
          <li>
            <strong>Only chase large effects.</strong> A 15 to 20 point swing is
            detectable at this scale. A 3 point one is not. So test changes big
            enough to matter, not copy tweaks.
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
            underpowered test. That is not a consolation prize, it is the right
            instrument for the sample size.
          </li>
        </List>

        <Sub>1. Activation nudge for tournament-acquired users</Sub>
        <p>
          At signup, prompt new users to follow a favourite team or player
          immediately, against the standard onboarding. This directly tests
          whether personalising the moment of acquisition converts event tourists
          into returning users, which turns the H1 diagnosis into something
          actionable rather than just an explanation.
        </p>
        <p>
          Given the sample constraint, I would run this as a full ship at the
          start of the next tournament with a pre and post cohort read on D7 and
          D10, not a split test, and I would only act on a large movement.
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

        <Callout tone="accent" label="Both experiments are built, not just described">
          <p>
            The notification strategy page runs a tournament installer cohort
            through thirty days of actual copy. Its day 1 push is experiment 1,
            the follow prompt fired against a live match. Its day 12 push, five
            days after the day-7 final, is experiment 2, the win-back. Reading
            them there shows what a user actually receives if this plan ships,
            not just what the plan says it will do.
          </p>
        </Callout>
      </Section>

      <Section n="4." title="Decision rule">
        <Callout label="On the thresholds below">
          <p>
            The bars are set deliberately high, because at this sample size a
            small movement cannot be distinguished from noise. I would rather
            miss a real 3 point gain than act on a fake one, and I would agree
            these bars with whoever owns the numbers before running anything.
          </p>
        </Callout>

        <List>
          <li>
            <strong>
              If channel-segmented retention shows the gap concentrated in one or
              two channels
            </strong>{" "}
            retaining well below the organic baseline, say under half, then move
            acquisition spend away from those channels even though it lowers raw
            install and DAU numbers. The stated objective is D30 retention first,
            not top-line installs. This one needs no experiment at all, only the
            data pull in section 2, which is why I would do it first.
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
            <strong>If neither moves the needle</strong>, treat the gap as
            structural. Tournament driven users are simply worth less over their
            lifetime, closer to H3 or event-only interest, so adjust CAC targets
            and channel spend accordingly rather than chasing a retention parity
            that may not be achievable for that type of user.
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
