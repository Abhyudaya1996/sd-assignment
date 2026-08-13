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

const meta = NAV.find((n) => n.href === "/domain-judgement")!;

export const metadata: Metadata = {
  title: "Part E, Domain Judgement | Abhyudaya Singh",
  description:
    "Notification strategy by match format and stakes, and what earns a return visit on a day with no live match.",
};

function Split({
  left,
  right,
}: {
  left: { title: string; sub: string; body: React.ReactNode };
  right: { title: string; sub: string; body: React.ReactNode };
}) {
  return (
    <Reveal>
      <div className="mt-4 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
        {[left, right].map((col, i) => (
          <div key={i} className="bg-white p-5">
            <h4 className="text-[15px] font-semibold tracking-[-0.01em] text-ink">
              {col.title}
            </h4>
            <p className="mt-0.5 text-[12.5px] text-faint">{col.sub}</p>
            <div className="doc mt-3 text-[15px]">{col.body}</div>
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
        href="/domain-judgement"
        part="Part E"
        title="Sports domain judgement"
        brief={meta.brief}
      />

      <Problem>
        <p>
          A notification strategy that treats every match the same is wrong twice
          over. It spams users through a five day Test and under-serves them
          through a knockout final. And on the days when nothing is live at all,
          which is most days for most fans, the app has no natural reason to
          exist. Both problems come down to the same thing: knowing what is worth
          interrupting someone for.
        </p>
      </Problem>

      <Answer>
        <p>
          <strong>
            Alert density should scale to how long the match lasts and how much it
            matters, not to how many events occur.
          </strong>{" "}
          A T20 needs wickets, milestones and the closing overs. A Test needs the
          shape of the day. A league match needs the user&apos;s own team only. A
          final justifies wider reach, but only through a separate opted-in
          category, never by overriding somebody&apos;s quiet hours.
        </p>
        <p>
          <strong>
            On quiet days, personalisation is the only thing that reliably works.
          </strong>{" "}
          If a user follows a team or a player, there is always something
          legitimate to tell them. If they follow nothing, there is not. That is
          why following should not be scoped as a match-day feature, and it is
          the same conclusion Part A reaches from the other direction.
        </p>
      </Answer>

      <DetailStart />

      <Section n="1." title="Notification strategy by format and stakes">
        <Sub>T20 against Test match</Sub>
        <Split
          left={{
            title: "T20",
            sub: "3 to 4 hours, high urgency",
            body: (
              <p>
                Short window and high urgency, but fatigue within a single session
                is real too. A T20 innings can have 10 to 14 or more boundaries,
                so alerting on every one would be too much even in a short match.
                Keep it to{" "}
                <strong>
                  wickets, milestones such as fifties and hundreds, and the
                  closing-overs chase moment.
                </strong>{" "}
                Not every boundary.
              </p>
            ),
          }}
          right={{
            title: "Test match",
            sub: "5 days, low urgency per ball",
            body: (
              <p>
                Multi-day and low urgency ball to ball. Shift to{" "}
                <strong>milestones only</strong>: wickets, session breaks, day
                close summaries, follow-on and declaration calls, centuries and
                five-wicket hauls. Users want the shape of the day, not every
                delivery.
              </p>
            ),
          }}
        />

        <Sub>Football league match against knockout final</Sub>
        <Split
          left={{
            title: "League match",
            sub: "One fixture among many",
            body: (
              <p>
                Lower stakes. Notify{" "}
                <strong>only for the user&apos;s followed team</strong> on goals,
                red cards and the final result. Opt-in, and respect quiet hours,
                since many league matches fall on weeknights.
              </p>
            ),
          }}
          right={{
            title: "Knockout final",
            sub: "Single elimination, cultural moment",
            body: (
              <p>
                Near-real-time alerts on all key events for followers of both
                teams, plus wider reach for lapsed and neutral users. That wider
                reach has to be handled carefully, which is the point below.
              </p>
            ),
          }}
        />

        <Callout tone="accent" label="On extending reach for a final">
          <p>
            The wider reach goes through a separate,{" "}
            <strong>explicitly opted-in major event category</strong>. It is not
            an override of anyone&apos;s existing quiet hours or per-team
            settings. That respects the consent boundary while still treating a
            final as the re-engagement opportunity it is. A product that quietly
            overrides a user&apos;s notification settings for a big match wins
            one night and loses the opt-in permanently.
          </p>
        </Callout>
      </Section>

      <Section
        n="2."
        title="What keeps each fan coming back on a day with no live match"
      >
        <Split
          left={{
            title: "Cricket fan",
            sub: "Gaps between tournaments are total",
            body: (
              <List>
                <li>IPL auction news</li>
                <li>Player transfers and contract updates</li>
                <li>
                  Domestic and second tier league scores, Ranji and county
                  cricket, for the deeper fan
                </li>
                <li>On this day historical stats</li>
                <li>Fantasy team prep</li>
                <li>Build-up content for the next series or tournament</li>
              </List>
            ),
          }}
          right={{
            title: "Football fan",
            sub: "Rarely goes fully dark",
            body: (
              <List>
                <li>Transfer window rumours and deadline day coverage</li>
                <li>
                  Table movements from other leagues still running. Football
                  rarely goes fully dark everywhere at once, unlike a single
                  cricket tournament ending
                </li>
                <li>Fixture list releases</li>
                <li>Injury news</li>
                <li>
                  Post-match ratings and highlights from recent midweek fixtures
                </li>
              </List>
            ),
          }}
        />

        <Callout tone="accent" label="Common thread">
          <p>
            Personalisation is the bridge in both cases. If a user follows a
            specific team or player there is always a legitimate reason to reach
            them, even with nothing live in progress. That is why favourite team
            and favourite player personalisation should not be scoped as a
            match-day-only feature.{" "}
            <strong>It is what makes the quiet days survivable.</strong>
          </p>
        </Callout>
      </Section>

      <PageNav
        prev={{ href: "/competitor-teardown", label: "Competitor Teardown" }}
      />
    </Article>
  );
}
