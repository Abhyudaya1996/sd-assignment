import type { Metadata } from "next";
import {
  Article,
  List,
  Note,
  PageNav,
  PartHeader,
  Section,
  Sub,
  Table,
} from "@/components/ui";

export const metadata: Metadata = {
  title: "Part B — Live Feed PRD | Abhyudaya Singh",
  description:
    "A condensed PRD for SD Live's Live Feed: problem, goal and guardrail metrics, flows, edge cases, analytics, and rollout.",
};

export default function Page() {
  return (
    <Article>
      <PartHeader
        part="Part B"
        title="Condensed PRD — Live Feed"
        meta="Chosen because Live Feed is in my top 3 in Part A, so the two parts stay consistent rather than reading as unrelated exercises."
        brief="Choose ONE: Live Feed, or Notification quiet hours + relevance controls. Write a condensed PRD covering problem and evidence, goal metric and one guardrail metric, non-goals, primary user flow, at least 5 states or edge cases, India vs Brazil implications, 5 analytics events with key properties, 3 testable acceptance criteria, and a rollout plan including a rollback trigger."
      />

      <Section n="1" title="Problem and evidence">
        <Note tone="flag" label="Assumption stated explicitly — this is not given in the brief">
          <p>
            Today, key incidents (goals, cards, wickets, VAR/DRS reviews) are
            only visible inside a single match centre. During tournament windows
            with several matches running at once, I&apos;m assuming analytics
            would show that most match-day sessions stay inside one match centre
            — meaning users never discover action happening in other live matches
            unless they manually back out and check each one.
          </p>
          <p>
            Before committing build effort I&apos;d validate this with a single
            query against existing session logs (matches viewed per session,
            filtered to multi-match days) rather than building on the assumption
            alone.
          </p>
        </Note>
        <p>
          This under-serves cross-match engagement on precisely the
          highest-traffic days, which is exactly when match-day DAU should be at
          its peak.
        </p>
      </Section>

      <Section n="2" title="Goal metric and guardrail metric">
        <List>
          <li>
            <strong>Goal metric:</strong> match-day DAU, specifically sessions
            where a user views incidents from more than one live match{" "}
            <em>and</em> taps through to at least one. Requiring the tap keeps
            the metric from being satisfied by an accidental scroll, and it
            ladders up to the stated #2 objective.
          </li>
          <li>
            <strong>Guardrail metric:</strong> average match-centre session depth
            (tabs/screens viewed per match-centre visit) must not decline. This
            protects against the feed becoming a shallow substitute that eats
            into deeper match-centre engagement instead of adding to it.
          </li>
        </List>
      </Section>

      <Section n="3" title="Non-goals">
        <List>
          <li>
            Not shipping push notifications for every feed item in v1 —
            that&apos;s the separate notification quiet hours/relevance feature.
          </li>
          <li>Not including football odds/betting content in the feed.</li>
          <li>
            Not building personalised feed ranking in v1 — chronological,
            filterable by &ldquo;my teams&rdquo; vs &ldquo;all live,&rdquo; is
            enough for a first version.
          </li>
          <li>
            Not extending to non-live (pre/post-match) content in v1 — live
            incidents only.
          </li>
        </List>
      </Section>

      <Section n="4" title="Primary user flow">
        <Sub>Cricket</Sub>
        <p>
          User opens the Live/Home tab → feed shows a chronological list of key
          incidents (wickets, milestones, DRS reviews) across all live matches,
          each item tagged with a match-context chip (teams, current score,
          over.ball) → tapping an item deep-links into that match&apos;s
          commentary, anchored to the specific ball.
        </p>

        <Sub>Football</Sub>
        <p>
          The same feed surfaces goals, cards, and VAR reviews across live
          matches, tagged with match minute → tapping deep-links into the match
          timeline/momentum view at that event.
        </p>

        <Note tone="accent" label="Key difference">
          <p>
            Cricket produces far more incidents than football — potentially
            something on nearly every ball — against football&apos;s sparser
            stream. So cricket needs a default filter (for example,{" "}
            <em>wickets and milestones only</em>) to stop it swamping the feed
            when both sports are live at the same time.
          </p>
        </Note>
      </Section>

      <Section n="5" title="States and edge cases">
        <List ordered>
          <li>
            <strong>No live matches anywhere</strong> — feed shows an empty state
            with upcoming fixtures rather than a blank screen (this ties to the
            quiet-day retention problem: always give the user a next reason to
            return).
          </li>
          <li>
            <strong>Only one live match</strong> — feed still renders
            meaningfully rather than feeling like a redundant copy of that
            match&apos;s own incident list.
          </li>
          <li>
            <strong>Cricket and football live at the same time</strong> — feed
            needs clear visual separation by sport and a default &ldquo;my teams
            only&rdquo; vs &ldquo;all&rdquo; filter so one sport doesn&apos;t
            crowd out the other.
          </li>
          <li>
            <strong>High incident-density moment</strong> (last over of a close
            chase) — the feed could flood with near-every-ball items; it needs
            importance-weighting or throttling so it doesn&apos;t turn into spam
            at exactly the moment engagement matters most.
          </li>
          <li>
            <strong>Data correction</strong> — an incident is later overturned (a
            wicket reversed on DRS review). The feed item must visibly update or
            retract, not sit there silently wrong.
          </li>
          <li>
            <strong>User follows nothing</strong> — feed defaults to the biggest
            live matches rather than showing empty.
          </li>
          <li>
            <strong>Reconnect after being offline</strong> — feed must backfill
            incidents missed during the gap, not just resume from the present.
          </li>
        </List>
      </Section>

      <Section n="6" title="India vs Brazil implications">
        <p>
          India is cricket-primary with a large existing base across tier-1 (IPL)
          and tier-2 domestic coverage, so the feed will be cricket-heavy by
          default there. Brazil is football-only, so cricket incidents should be
          suppressed entirely by locale rather than just pushed down the list —
          otherwise Brazilian users open to a feed that&apos;s mostly irrelevant
          to them.
        </p>
        <p>
          Since Portuguese localisation is only a pilot and isn&apos;t committed
          this quarter per Part A, incident copy templates (&ldquo;OUT!&rdquo;,
          &ldquo;GOAL!&rdquo;, &ldquo;REVIEW&rdquo;) should be built ready for
          translation now to avoid rework later, even if the translation itself
          doesn&apos;t ship.
        </p>
        <Note tone="flag" label="Dependency risk">
          <p>
            Data provider latency and reliability may differ by market (India
            cricket feed vs Brazil football feed), so the feed&apos;s real-time
            promise may not hold equally in both markets at launch.
          </p>
        </Note>
      </Section>

      <Section n="7" title="Analytics events">
        <Table
          head={["Event", "Key properties"]}
          rows={[
            [
              <code key="a" className="text-[13.5px] text-ink">
                feed_viewed
              </code>,
              "session_id, sport_filter_active, match_count_shown, timestamp",
            ],
            [
              <code key="b" className="text-[13.5px] text-ink">
                feed_item_impression
              </code>,
              "incident_id, match_id, sport, incident_type (wicket/goal/card/VAR/DRS/milestone), position_in_feed, timestamp",
            ],
            [
              <code key="c" className="text-[13.5px] text-ink">
                feed_item_tapped
              </code>,
              "incident_id, match_id, sport, incident_type, position_in_feed, destination_screen, time_since_impression",
            ],
            [
              <code key="d" className="text-[13.5px] text-ink">
                feed_filter_changed
              </code>,
              "filter_type (all/my_teams/sport), previous_value, new_value, timestamp",
            ],
            [
              <code key="e" className="text-[13.5px] text-ink">
                feed_item_corrected
              </code>,
              "incident_id, match_id, original_value, corrected_value, correction_reason, time_to_correction_ms",
            ],
          ]}
        />
      </Section>

      <Section n="8" title="Acceptance criteria">
        <List ordered>
          <li>
            When two or more matches are live at the same time, a key incident
            from any live match appears in the Live Feed{" "}
            <strong>within 5 seconds</strong> of that same incident appearing in
            its own match centre.
          </li>
          <li>
            When a user has no live matches available, the feed renders the
            upcoming-fixtures empty state in <strong>100%</strong> of such
            sessions — never a blank or error screen.
          </li>
          <li>
            Tapping any feed item deep-links into the correct match centre,
            anchored to the specific incident (ball or minute), verified across
            both cricket and football incident types.
          </li>
        </List>
      </Section>

      <Section n="9" title="Rollout plan and rollback trigger">
        <List>
          <li>
            <strong>Phase 1:</strong> internal dogfood plus limited beta (5% of
            India match-day DAU), cricket only, during a{" "}
            <strong>multi-match window</strong> — an IPL group stage, or a period
            with several simultaneous domestic fixtures. Deliberately not a
            bilateral series: those usually have one match live at a time, which
            can&apos;t test the thing Live Feed exists to do.
          </li>
          <li>
            <strong>Phase 2:</strong> full India rollout for cricket. Add
            football incidents once Phase 1 data confirms latency and
            correction-handling hold up.
          </li>
          <li>
            <strong>Phase 3:</strong> extend to Brazil market football coverage.
          </li>
        </List>

        <Note tone="flag" label="Rollback trigger">
          <p>
            Revert the affected group to the previous home experience if any of
            these happen — crash-free session rate drops more than 1 percentage
            point traceable to feed rendering; match-centre session depth (the
            guardrail) drops more than 10% with no matching DAU gain; or the rate
            of corrected incidents passes an agreed threshold, which would mean
            the underlying data isn&apos;t reliable enough to support a
            cross-match feed at all.
          </p>
        </Note>
      </Section>

      <PageNav
        prev={{ href: "/prioritisation", label: "Part A — Prioritisation" }}
        next={{
          href: "/retention-diagnosis",
          label: "Part C — Retention Diagnosis",
        }}
      />
    </Article>
  );
}
