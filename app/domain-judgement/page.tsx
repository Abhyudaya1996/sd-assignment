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
  title: "Part E — Domain Judgement | Abhyudaya Singh",
  description:
    "Notification strategy by match format and stakes, and what earns a return visit on a day with no live match.",
};

function Split({
  left,
  right,
}: {
  left: { title: string; body: React.ReactNode };
  right: { title: string; body: React.ReactNode };
}) {
  return (
    <Reveal>
      <div className="mt-5 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
        {[left, right].map((col, i) => (
          <div key={i} className="bg-white p-6">
            <h3 className="text-[15px] font-semibold tracking-tight text-ink">
              {col.title}
            </h3>
            <div className="prose-doc mt-2.5 text-[15px]">{col.body}</div>
          </div>
        ))}
      </div>
    </Reveal>
  );
}

export default function Page() {
  return (
    <Article>
      <PartHeader
        part="Part E"
        title="Sports-domain judgement"
        brief="How would your notification strategy differ for a T20 match vs a Test match, and for a football league match vs a knockout final? A cricket fan and a football fan both open the app on a day with no live match for their sport. What, specifically, keeps each of them coming back?"
      />

      <Section n="1" title="Notification strategy by match format and stakes">
        <Sub>T20 vs Test match</Sub>
        <Split
          left={{
            title: "T20",
            body: (
              <p>
                A short window (3–4 hours) and high urgency, but fatigue within a
                single session is real too. A T20 innings can have 10–14 or more
                boundaries, so alerting on every one would be too much even in a
                short match. Keep it to{" "}
                <strong>
                  wickets, milestones (fifties, hundreds), and the closing-overs
                  chase moment
                </strong>{" "}
                — not every boundary.
              </p>
            ),
          }}
          right={{
            title: "Test match",
            body: (
              <p>
                Multi-day, low urgency ball to ball. Shift to{" "}
                <strong>milestones only</strong>: wickets, session breaks,
                day-close summaries, follow-on and declaration calls, centuries,
                five-wicket hauls. Users want the shape of the day, not every
                delivery.
              </p>
            ),
          }}
        />

        <Sub>Football league match vs knockout final</Sub>
        <Split
          left={{
            title: "League match",
            body: (
              <p>
                Lower stakes, one fixture among many. Notify{" "}
                <strong>only for the user&apos;s followed team</strong> (goals,
                red cards, final result), opt-in, and respect quiet hours, since
                many league matches fall on weeknights.
              </p>
            ),
          }}
          right={{
            title: "Knockout final",
            body: (
              <p>
                Single elimination, and culturally a much bigger moment than a
                normal fixture. Near-real-time alerts on all key events for
                followers of both teams — plus a wider reach for lapsed or
                neutral users, handled carefully. See below.
              </p>
            ),
          }}
        />

        <Note tone="accent" label="On extending reach for a final">
          <p>
            The wider reach goes through a separate,{" "}
            <strong>explicitly opted-in &ldquo;major event&rdquo; category</strong>{" "}
            — not an override of anyone&apos;s existing quiet hours or per-team
            settings. That respects the consent boundary while still treating a
            final as the re-engagement opportunity it is.
          </p>
        </Note>
      </Section>

      <Section
        n="2"
        title="What keeps each fan coming back on a day with no live match?"
      >
        <Split
          left={{
            title: "Cricket fan",
            body: (
              <List>
                <li>IPL auction news</li>
                <li>Player transfers and contract updates</li>
                <li>
                  Domestic and second-tier league scores (Ranji, county cricket)
                  for the deeper fan
                </li>
                <li>&ldquo;On this day&rdquo; historical stats</li>
                <li>Fantasy-team prep</li>
                <li>Build-up content for the next series or tournament</li>
              </List>
            ),
          }}
          right={{
            title: "Football fan",
            body: (
              <List>
                <li>Transfer window rumours and deadline-day coverage</li>
                <li>
                  Table movements from other leagues still running — football
                  rarely goes fully dark everywhere at once, unlike a single
                  cricket tournament ending
                </li>
                <li>Fixture list releases</li>
                <li>Injury news</li>
                <li>
                  Post-match ratings or highlights from recent midweek fixtures
                </li>
              </List>
            ),
          }}
        />

        <Note tone="accent" label="Common thread">
          <p>
            Personalisation is the bridge in both cases. If a user follows a
            specific team or player, there&apos;s always a legitimate reason to
            reach them even with nothing live in progress. That&apos;s why
            favourite-team and favourite-player personalisation shouldn&apos;t be
            scoped as a match-day-only feature —{" "}
            <strong>it&apos;s the thing that makes the quiet days survivable.</strong>
          </p>
        </Note>
      </Section>

      <PageNav
        prev={{
          href: "/competitor-teardown",
          label: "Part D — Competitor Teardown",
        }}
      />
    </Article>
  );
}
