import type { Metadata } from "next";
import {
  Article,
  Note,
  PageNav,
  PartHeader,
  Section,
} from "@/components/ui";

export const metadata: Metadata = {
  title: "Part D — Competitor Teardown | Abhyudaya Singh",
  description:
    "Cricbuzz's home-screen live score widget: why it works behaviourally, an adapted version for SD Live, and the real tradeoff.",
};

export default function Page() {
  return (
    <Article>
      <PartHeader
        part="Part D"
        title="Competitor teardown — Cricbuzz"
        meta="Mechanic: the home-screen live score widget."
        brief="Pick ONE competitor. Identify one specific mechanic they use for engagement or retention — not just “good UI.” Explain the behavioural reason it works. Propose an adapted version for SD Live, and name one real tradeoff (cost, latency, data dependency, notification fatigue, or similar). Max 1 page."
      />

      <Section title="The mechanic">
        <Note tone="flag" label="Before anything else">
          <p>
            This teardown draws on my general familiarity with Cricbuzz&apos;s
            product. I&apos;d re-verify the mechanic is still live and unchanged
            by opening the app myself before finalising, since competitor
            features shift and citing something inaccurately in front of a
            founder who checks daily would undercut the whole section.
          </p>
        </Note>

        <p>
          Not &ldquo;good UI&rdquo; — it&apos;s a distribution and engagement
          mechanic. Cricbuzz&apos;s widget sits on the user&apos;s home screen
          and updates the score of a followed match{" "}
          <strong>without the user ever unlocking into the app</strong>.
        </p>
      </Section>

      <Section title="Why it works, behaviourally">
        <p>
          It drops the cost of checking a score to zero — no unlock, no app open,
          no loading. That serves the partial-attention moment directly: the
          commute, the desk, the mid-task glance, where opening a whole app
          isn&apos;t worth it but knowing the score is.
        </p>
        <p>
          It also works passively. Every glance at the home screen, even with no
          intention of checking cricket, keeps the brand present and lowers the
          effort needed for the <em>next</em> deliberate check.{" "}
          <strong>
            It&apos;s engagement that doesn&apos;t require the user to decide to
            engage.
          </strong>
        </p>
      </Section>

      <Section title="Adapted version for SD Live">
        <p>
          A live-updating home-screen widget (Android widget plus iOS WidgetKit)
          showing the score of the user&apos;s followed or most recent match,
          tapping straight through to the match centre.
        </p>
        <p>
          I didn&apos;t find a home-screen widget of this kind while testing SD
          Live — which is distinct from the live score widgets on the Sportsdunia
          web properties, and if one has shipped recently, treat this as the
          general argument for the mechanic rather than as a gap. Either way
          it&apos;s central enough to the category that the market leader builds
          its habit loop around it.
        </p>
      </Section>

      <Section title="The real tradeoff — staleness vs cost">
        <p>
          Widgets can&apos;t hold the same sub-3-second latency as the in-app
          experience. Android widgets typically refresh on a periodic background
          cycle the OS controls, often with 15–30 minute minimums, or via
          push-triggered updates.
        </p>
        <p>
          Push-triggered refresh stays closer to real time, but it means every
          scoring event has to fan out an update to every active widget instance.
          At an assumed 600K MAU, consistent with the Part A sizing, that&apos;s
          real backend cost on top of the existing live fan-out, not a trivial
          addition.
        </p>

        <Note tone="accent" label="The honest choice">
          <p>
            Accept some staleness for near-zero cost, or pay for near-real-time
            widgets at meaningfully higher infrastructure load — worth weighing
            carefully against a pre-seed budget rather than assuming it away.
          </p>
          <p>
            I&apos;d start with push-triggered updates for{" "}
            <strong>major events only</strong> (wickets, goals, milestones)
            rather than every ball. That&apos;s the middle ground that keeps the
            widget useful without matching full in-app cost.
          </p>
        </Note>
      </Section>

      <PageNav
        prev={{
          href: "/retention-diagnosis",
          label: "Part C — Retention Diagnosis",
        }}
        next={{ href: "/domain-judgement", label: "Part E — Domain Judgement" }}
      />
    </Article>
  );
}
