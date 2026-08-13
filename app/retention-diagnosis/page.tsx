import type { Metadata } from "next";
import {
  Article,
  List,
  Note,
  PageNav,
  PartHeader,
  Section,
  Sub,
} from "@/components/ui";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Part C — Retention Diagnosis | Abhyudaya Singh",
  description:
    "Installs up, match-day DAU/MAU down, tournament cohorts retaining worse: hypotheses, data, experiments, and a decision rule.",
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
      <div className="mt-5 rounded-xl border border-line bg-white p-6 transition-shadow duration-300 hover:shadow-[0_1px_3px_rgba(15,23,42,0.06),0_12px_28px_-12px_rgba(15,23,42,0.14)]">
        <div className="flex items-start gap-4">
          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-[12px] font-semibold text-ink">
            H{rank}
          </span>
          <div className="min-w-0">
            <h3 className="text-[16px] font-semibold tracking-tight text-ink">
              {title}
            </h3>
            <div className="prose-doc mt-2.5 text-[15.5px]">{children}</div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export default function Page() {
  return (
    <Article>
      <PartHeader
        part="Part C"
        title="Diagnosis case"
        meta="Installs and app opens up versus the prior tournament — but match-day DAU as a share of MAU down, and tournament-acquired users retaining worse."
        brief="During a major cricket tournament, installs and app opens both increased versus the prior tournament. But match-day DAU as a share of MAU declined, and D7 retention for users acquired during the tournament looks weaker by day 10 post-tournament than for users acquired outside tournament windows. Walk through your top 3 hypotheses ranked, the specific data, cohorts and events you'd pull to test each, two experiments you would run, and the decision rule you'd use to act on the results."
      />

      <Section title="Read before hypothesising">
        <p>
          These two symptoms plausibly share one cause — a shift toward
          lower-intent, &ldquo;event tourist&rdquo; acquisition — so I&apos;d
          look for a single explanation covering both before assuming two
          separate problems.
        </p>
      </Section>

      <Section n="1" title="Top 3 hypotheses, ranked">
        <Hypothesis rank={1} title="Acquisition quality shift">
          <p>
            Whether from a change in channel mix (broader, cheaper channels) or a
            drift in quality within the same channels, this tournament pulled in
            more casual, opportunistic users relative to committed fans.
          </p>
          <p>
            This one hypothesis explains <em>both</em> symptoms: it dilutes the
            match-day DAU/MAU ratio (many new installs never open on match days)
            and it explains the weaker retention curve specifically for the
            tournament cohort (they came for the event, not the product).
          </p>
        </Hypothesis>

        <Hypothesis
          rank={2}
          title="Onboarding or activation friction for new users at peak load"
        >
          <p>
            A new sign-up step, a changed notification opt-in flow, or
            performance problems (slow resume, crashes) during peak tournament
            traffic would hurt <em>new</em> users disproportionately, since they
            have no loyalty built up, while existing users tolerate friction
            because they&apos;re already invested. This would show up as a worse
            activation funnel for the tournament cohort specifically.
          </p>
        </Hypothesis>

        <Hypothesis rank={3} title="Tournament structure / match saturation">
          <p>
            If this tournament had more matches per day or more overlapping
            fixtures than the last one, attention could fragment across low-stakes
            group-stage games, pulling down match-day DAU/MAU even among engaged
            users.
          </p>
          <p>
            This mainly explains the DAU/MAU decline. It could touch the
            retention gap indirectly — casual fans may tire faster under high
            match density — but that&apos;s a second-order path compared with
            H1&apos;s direct explanation of both symptoms, so I&apos;d still rank
            it third while treating the indirect link as worth checking rather
            than dismissing.
          </p>
        </Hypothesis>
      </Section>

      <Section n="2" title="Data, cohorts and events to test each hypothesis">
        <Sub>For H1 — acquisition quality</Sub>
        <List>
          <li>
            Channel-level breakdown of installs for both tournaments (paid
            social, organic, referral, push-driven, app-store featuring) and the
            change in mix year over year
          </li>
          <li>
            Per-channel D7/D10 retention curves within the tournament cohort — if
            specific channels retain materially worse than organic/search,
            that&apos;s the answer
          </li>
          <li>
            <strong>&ldquo;Zero-return&rdquo; rate:</strong> the share of
            tournament installs that opened the app only during the tournament
            and never again
          </li>
          <li>
            Recompute match-day DAU/MAU <em>excluding</em> the new tournament
            cohort — if the ratio holds for existing users, the decline is
            dilution from low-quality new installs, not an engagement drop among
            the people we already had
          </li>
        </List>

        <Sub>For H2 — onboarding / friction</Sub>
        <List>
          <li>
            Full funnel: install → signup/notification opt-in → first match-day
            open → D1/D3/D7, split by this tournament vs the prior one, to find
            which step got worse
          </li>
          <li>
            Crash-free session rate and resume latency during peak traffic,
            compared against D7 retention by session-quality bucket
          </li>
          <li>
            A diff against any onboarding or UX change shipped just before this
            tournament
          </li>
        </List>

        <Sub>For H3 — match saturation</Sub>
        <List>
          <li>
            Matches per day and frequency of overlapping fixtures, this
            tournament vs prior
          </li>
          <li>
            Per-match-day DAU distribution — is the decline concentrated in
            low-stakes group-stage matches rather than knockouts?
          </li>
          <li>
            Notifications sent per user this tournament vs prior
            (over-notification could itself be driving opt-outs, which is really
            a version of H2)
          </li>
        </List>
      </Section>

      <Section n="3" title="Two experiments">
        <Sub>1. Activation-nudge A/B for tournament-acquired users</Sub>
        <p>
          At signup, test onboarding that prompts new users to follow a favourite
          team or player immediately, against standard onboarding. Measure the
          D7/D10 retention difference. This directly tests whether personalising
          the moment of acquisition converts event tourists into returning users
          — turning the H1 diagnosis into something actionable rather than just
          an explanation.
        </p>

        <Sub>2. Post-tournament win-back campaign</Sub>
        <p>
          For tournament-acquired users, A/B test a targeted re-engagement push
          at day 5–7 after the tournament ends (wrap-up content, &ldquo;your
          team&apos;s next fixture&rdquo;) against a holdout. Measure D10–D14
          retention recovery. This tests whether the drop-off is fixable with
          quiet-period engagement tactics, or whether it&apos;s a harder
          acquisition-quality problem that re-engagement can&apos;t reach.
        </p>
      </Section>

      <Section n="4" title="Decision rule">
        <Note label="On the thresholds below">
          <p>
            These are illustrative. In practice I&apos;d agree the actual
            significance bar in advance, based on a power calculation against
            real cohort size, rather than picking a round number.
          </p>
        </Note>

        <List>
          <li>
            <strong>
              If channel-segmented retention shows the gap concentrated in one or
              two channels
            </strong>{" "}
            retaining well below the organic baseline (say, under half) → move
            acquisition spend away from those channels, even though it lowers raw
            install and DAU numbers. The stated objective is D30 retention first,
            not top-line installs.
          </li>
          <li>
            <strong>If the activation-nudge experiment shows a lift</strong> —
            pre-agreed and statistically significant on D7/D10 (say, 3–5
            percentage points) → ship it permanently as the default onboarding
            for all future high-volume acquisition events.
          </li>
          <li>
            <strong>If the win-back campaign recovers a meaningful share</strong>{" "}
            of the retention gap (say, at least half the difference versus the
            off-tournament cohort) → make post-tournament re-engagement a
            standing playbook tied to every major tournament&apos;s end date.
          </li>
          <li>
            <strong>If neither experiment moves the needle</strong> → treat the
            gap as structural. Tournament-driven users are simply worth less over
            their lifetime, closer to H3 or event-only interest, so adjust CAC
            targets and channel spend accordingly rather than chasing a retention
            parity that may not be achievable for that type of user.
          </li>
        </List>
      </Section>

      <PageNav
        prev={{ href: "/live-feed-prd", label: "Part B — Live Feed PRD" }}
        next={{
          href: "/competitor-teardown",
          label: "Part D — Competitor Teardown",
        }}
      />
    </Article>
  );
}
