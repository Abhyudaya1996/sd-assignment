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
  Table,
} from "@/components/ui";
import { NAV } from "@/lib/nav";

const meta = NAV.find((n) => n.href === "/live-feed-prd")!;

export const metadata: Metadata = {
  title: "Part B, Live Feed PRD | Abhyudaya Singh",
  description:
    "A condensed PRD for SD Live's cross-match Live Feed: problem, scope, flows, acceptance criteria, analytics, edge cases and rollout.",
};

const code = "font-mono text-[12.5px] text-ink";

export default function Page() {
  return (
    <Article>
      <PartHeader
        href="/live-feed-prd"
        part="Part B"
        title="Condensed PRD: Live Feed"
        brief={meta.brief}
      />

      <Problem>
        <p>
          Key incidents live inside one match centre at a time. On the days when
          several matches run at once, which are the highest traffic days of the
          year, a user watching one game has no idea a chase is collapsing in
          another. They would have to back out and check each match manually, and
          almost nobody does that.
        </p>
      </Problem>

      <Answer>
        <p>
          <strong>
            Build a chronological feed of key incidents across every live match,
            with a tap that deep links into the exact ball or minute.
          </strong>
        </p>
        <p>
          V1 is cricket only, wickets and milestones only, chronological rather
          than ranked. Success is a multi-match session where the user actually
          taps through, not a scroll past. The guardrail is match centre depth,
          which must not fall, because a feed that replaces the match centre
          rather than feeding it has made things worse. Roll out during a
          multi-match window, never a bilateral series, because a bilateral series
          cannot test the one thing this feature exists to do.
        </p>
      </Answer>

      <DetailStart note="Written in the PRD template I use day to day, scoped down to what a condensed PRD needs. Section numbers follow that template, so the gaps are deliberate and explained." />

      <Callout tone="neutral" label="Document control">
        <div className="grid gap-x-8 gap-y-1 sm:grid-cols-2">
          <p>
            <strong>Owner:</strong> Abhyudaya Singh
          </p>
          <p>
            <strong>Status:</strong> Draft, v0.1
          </p>
          <p>
            <strong>Reviewers:</strong> Design, Engineering, Data, Editorial
          </p>
          <p>
            <strong>Target release:</strong> Q1, phased
          </p>
        </div>
      </Callout>

      <Callout tone="flag" label="What I cut from my template, and why">
        <p>
          My working template runs to thirteen sections. Sections 4 to 7 cover
          field level validation, business logic and formulas, backend data
          mapping, and API contracts. Live Feed has no input fields, no
          eligibility rules and no computed formulas, so filling those in would
          be padding rather than rigour. Section 7 in particular belongs with the
          data provider contract, which I would write against a real SLA rather
          than invent. Sections 10, 12 and 13 are link and glossary sections that
          need a live prototype and a real doc library to point at.
        </p>
        <p>
          The brief asked for a condensed PRD. Keeping the structure and dropping
          the sections with nothing real to say is the scoping call I would make
          on the job.
        </p>
      </Callout>

      {/* ---------- 1 ---------- */}
      <Section n="1." title="Overview and problem statement">
        <Sub>1.1 Background and problem statement</Sub>
        <Callout tone="flag" label="Assumption, not given in the brief">
          <p>
            Today, key incidents (goals, cards, wickets, VAR and DRS reviews) are
            only visible inside a single match centre. During tournament windows
            with several matches running at once, I am assuming analytics would
            show that most match-day sessions stay inside one match centre, which
            means users never discover action happening elsewhere unless they
            manually back out and check.
          </p>
          <p>
            Before committing build effort I would validate this with a single
            query against existing session logs: matches viewed per session,
            filtered to multi-match days. If the median is already above one, the
            problem is smaller than I think and this PRD needs reworking.
          </p>
        </Callout>
        <p>
          This under-serves cross-match engagement on precisely the highest
          traffic days, which is exactly when match-day DAU should be at its
          peak.
        </p>

        <Sub>1.2 Objective</Sub>
        <p>
          Give users a reason to stay in the app between moments in the match
          they came for, by making every other live match discoverable without
          leaving the screen they are on. Success for the business is a lift in
          match-day DAU. Success for the user is not missing something they would
          have wanted to see.
        </p>

        <Sub>1.3 Success metrics</Sub>
        <Table
          head={["Metric", "Current", "Target", "Measurement source"]}
          rows={[
            [
              <>
                <strong>Goal.</strong> Multi-match sessions with tap through
              </>,
              "Not baselined",
              "Set after two weeks of baseline",
              <>
                <code className={code}>feed_item_tapped</code> joined to session,
                distinct match_id count &gt; 1
              </>,
            ],
            [
              <>
                <strong>Guardrail.</strong> Match centre session depth
              </>,
              "Not baselined",
              "No decline vs pre-launch",
              "Screens per match-centre visit, existing screen view events",
            ],
            [
              "Feed engagement rate",
              "n/a, new surface",
              "Set after Phase 1",
              <>
                <code className={code}>feed_item_tapped</code> /{" "}
                <code className={code}>feed_item_impression</code>
              </>,
            ],
            [
              "Incident latency, feed vs match centre",
              "n/a",
              "Under 5 seconds, p95",
              "Server timestamp diff, incident publish to feed render",
            ],
          ]}
          caption="Targets are deliberately left open. Setting a number before a baseline exists is how a metric becomes theatre. I would commit to targets at the end of Phase 1."
        />
      </Section>

      {/* ---------- 2 ---------- */}
      <Section n="2." title="Scope">
        <Sub>2.1 In scope</Sub>
        <List>
          <li>
            Chronological cross-match incident feed on the Live or Home tab
          </li>
          <li>
            Match context chip per item: teams, current score, over and ball for
            cricket, minute for football
          </li>
          <li>Deep link from any item into the match centre at that incident</li>
          <li>
            Filter between all live matches and my teams, plus a sport filter
          </li>
          <li>Default cricket incident filter of wickets and milestones only</li>
          <li>Correction and retraction handling for overturned incidents</li>
        </List>

        <Sub>2.2 Out of scope</Sub>
        <List>
          <li>
            Push notifications for feed items. That is the separate notification
            quiet hours and relevance feature.
          </li>
          <li>Football odds or betting content in the feed.</li>
          <li>
            Personalised or ranked feed ordering. Chronological with a filter is
            enough for v1.
          </li>
          <li>Pre-match and post-match content. Live incidents only.</li>
        </List>

        <Sub>2.3 Assumptions and dependencies</Sub>
        <Table
          head={["Assumption or dependency", "Owner", "Status"]}
          rows={[
            [
              "Most match-day sessions today are single match centre sessions",
              "Product and Data",
              "Pending, one query",
            ],
            [
              "Data provider emits incidents for all concurrent matches on one stream, not per match subscription",
              "Engineering and vendor",
              "Pending",
            ],
            [
              "Incident corrections are delivered as an update event, not a silent overwrite",
              "Engineering and vendor",
              "Pending, blocks edge case 5",
            ],
            [
              "Existing follow and favourites data is queryable at session start for the my teams filter",
              "Engineering",
              "Pending",
            ],
            [
              "Effort estimate of three person months",
              "Engineering",
              "Not confirmed, see Part A",
            ],
          ]}
        />

        <Sub>2.4 Market implications, India and Brazil (added for this brief)</Sub>
        <p>
          India is cricket primary with a large existing base across tier-1 (IPL)
          and tier-2 domestic coverage, so the feed will be cricket heavy by
          default there. Brazil is football only, so cricket incidents should be
          suppressed entirely by locale rather than pushed down the list.
          Otherwise Brazilian users open to a feed that is mostly irrelevant to
          them.
        </p>
        <p>
          Portuguese localisation is only a pilot and is not committed this
          quarter per Part A. Incident copy templates such as OUT, GOAL and
          REVIEW should still be built ready for translation now, to avoid rework
          later even if the translation itself does not ship.
        </p>
        <Callout tone="flag" label="Dependency risk">
          <p>
            Data provider latency and reliability may differ by market, India
            cricket feed against Brazil football feed. The feed&apos;s real time
            promise may not hold equally in both markets at launch, and the
            acceptance criteria below would need a per market read.
          </p>
        </Callout>
      </Section>

      {/* ---------- 3 ---------- */}
      <Section n="3." title="User flow">
        <Sub>3.2 Screen by screen breakdown</Sub>
        <Table
          head={["#", "Screen or state", "What the user sees", "Action", "Next"]}
          align={["right", "left", "left", "left", "left"]}
          rows={[
            [
              "1",
              "Live or Home tab",
              "Chronological feed of key incidents across all live matches, each with a match context chip",
              "Scroll, or tap filter",
              "2 or 4",
            ],
            [
              "2",
              "Feed item tapped, cricket",
              "Incident card for a wicket, milestone or DRS review",
              "Tap",
              "Match commentary, anchored to that ball",
            ],
            [
              "3",
              "Feed item tapped, football",
              "Incident card for a goal, card or VAR review",
              "Tap",
              "Match timeline, anchored to that minute",
            ],
            [
              "4",
              "Filter sheet",
              "All live, my teams, and sport toggles",
              "Select",
              "Back to 1, feed re-renders",
            ],
            [
              "5",
              "Empty state",
              "No live matches, upcoming fixtures shown instead",
              "Tap a fixture",
              "Match preview page",
            ],
          ]}
        />

        <Sub>3.3 Personas</Sub>
        <Table
          head={["Persona", "Context", "Primary need in this flow"]}
          rows={[
            [
              "Tournament follower, India",
              "Cricket primary, follows several teams, opens on most match days",
              "Not missing a moment in a match they are not currently watching",
            ],
            [
              "Single team fan",
              "Follows one team, opens mainly when that team plays",
              "A reason to stay in the app when their own match goes quiet",
            ],
            [
              "New user, follows nothing",
              "Installed recently, no favourites set",
              "Something worth watching without having to configure anything first",
            ],
          ]}
        />

        <Sub>3.4 User stories and acceptance criteria</Sub>
        <Table
          head={["US#", "Role", "Story", "Priority"]}
          rows={[
            [
              "US1",
              "Match-day user",
              "As a user watching one live match, I want to see key incidents from other live matches, so that I do not miss a moment happening elsewhere.",
              "P0",
            ],
            [
              "US2",
              "Any user",
              "As a user, I want the feed to show me something useful even when nothing is live, so that opening the app is never a dead end.",
              "P0",
            ],
            [
              "US3",
              "Match-day user",
              "As a user, I want tapping an incident to take me to that exact moment, so that I get context without hunting for it.",
              "P0",
            ],
          ]}
        />

        <p className="mt-6">
          Acceptance criteria, written Given, When, Then. Engineering and QA sign
          off against these, so anything not written here is out of scope for the
          story.
        </p>
        <Table
          head={["Scenario", "Given", "When", "Then"]}
          rows={[
            [
              <strong key="a">US1.1</strong>,
              "Two or more matches are live and the user is on the Live tab",
              "A key incident is published in any of those matches",
              "It appears in the Live Feed within 5 seconds of appearing in its own match centre, with the correct match context chip",
            ],
            [
              <strong key="b">US2.1</strong>,
              "No matches are live in any sport available to the user",
              "The user opens the Live tab",
              "The upcoming fixtures empty state renders in 100% of such sessions. Never a blank screen, never an error",
            ],
            [
              <strong key="c">US3.1</strong>,
              "A cricket incident is visible in the feed",
              "The user taps it",
              "The correct match commentary opens, scrolled to that specific ball",
            ],
            [
              <strong key="d">US3.2</strong>,
              "A football incident is visible in the feed",
              "The user taps it",
              "The correct match timeline opens, anchored to that minute",
            ],
          ]}
        />
      </Section>

      {/* ---------- 8 ---------- */}
      <Section n="8." title="Analytics events">
        <Callout tone="accent" label="On the tracking system">
          <p>
            My template writes this section against Journey Track, the in-house
            session grain tracking table we use at BankKaro. SD Live does not
            have that, so I have written it against the stack named in the job
            description instead: <strong>GA4 with Mixpanel or Firebase</strong>.
            The subsection that defines Journey Track table columns is dropped,
            and the metric mapping does the same job here.
          </p>
        </Callout>

        <Sub>8.1 Questions this feature must answer</Sub>
        <p>
          Written before the events, then worked backwards. Instrumentation
          specified from questions tends to be complete. Instrumentation
          specified as log a click here tends to miss the one property that makes
          the analysis possible.
        </p>
        <Table
          head={["Question", "Answered by", "Decision it informs"]}
          rows={[
            [
              "Are users actually engaging across matches, or just scrolling past?",
              "Impression to tap ratio, distinct match_id per session",
              "Whether the goal metric is real or vanity",
            ],
            [
              "Is the feed cannibalising the match centre?",
              "Match centre depth, split by feed users and non-feed users",
              "The rollback trigger",
            ],
            [
              "Which incident types earn taps?",
              "incident_type on impression and tap",
              "What the default cricket filter should contain",
            ],
            [
              "Does feed position matter?",
              "position_in_feed on impression and tap",
              "Whether ranking is worth building in v2",
            ],
            [
              "How often is the underlying data wrong?",
              "Correction event volume and time to correction",
              "Whether provider data can support this at all",
            ],
          ]}
        />

        <Sub>8.2 Events to fire</Sub>
        <Table
          head={["Screen", "Event name", "Fires when", "Attributes"]}
          rows={[
            [
              "Live or Home",
              <code key="a" className={code}>
                feed_viewed
              </code>,
              "Feed surface becomes visible",
              "sport_filter_active, match_count_shown",
            ],
            [
              "Live or Home",
              <code key="b" className={code}>
                feed_item_impression
              </code>,
              "An item is 50% visible for 1 second or more",
              "incident_id, match_id, sport, incident_type, position_in_feed",
            ],
            [
              "Live or Home",
              <code key="c" className={code}>
                feed_item_tapped
              </code>,
              "User taps an item",
              "incident_id, match_id, sport, incident_type, position_in_feed, destination_screen, time_since_impression",
            ],
            [
              "Filter sheet",
              <code key="d" className={code}>
                feed_filter_changed
              </code>,
              "Filter selection committed",
              "filter_type, previous_value, new_value",
            ],
            [
              "Live or Home",
              <code key="e" className={code}>
                feed_item_corrected
              </code>,
              "An already rendered item is updated or retracted",
              "incident_id, match_id, original_value, corrected_value, correction_reason, time_to_correction_ms",
            ],
          ]}
          caption="Names are snake_case in object_action order, proposed and pending sign-off from engineering and analytics. A name that ships is permanent in practice, because renaming splits the data at the rename date."
        />

        <Sub>8.3 Standard parameters</Sub>
        <p>
          Sent on every event above, so they are not repeated per event. The
          fourth row is the one worth flagging.
        </p>
        <Table
          head={["Parameter", "Description", "Available on every event?"]}
          rows={[
            ["session_id", "Session identifier", "Yes"],
            ["timestamp", "Event time, server authoritative", "Yes"],
            ["platform", "Android, iOS", "Yes"],
            [
              "user_id",
              "Internal user identifier",
              <strong key="x">
                No. Following and favourites work without sign-in on SD Live, so
                a large share of sessions have no user_id. Cohort and retention
                analysis has to key off a device or install identifier, or the
                D30 numbers will silently exclude signed-out users.
              </strong>,
            ],
            ["app_version", "Build number, for rollout comparison", "Yes"],
            ["locale", "Market and language, drives cricket suppression", "Yes"],
            ["screen_name", "Surface the event fired on", "Yes"],
          ]}
        />

        <Sub>8.6 Metric mapping</Sub>
        <Table
          head={["Metric from 1.3", "Events used", "Calculation"]}
          rows={[
            [
              "Multi-match sessions with tap through",
              <>
                <code className={code}>feed_item_tapped</code>,{" "}
                <code className={code}>feed_viewed</code>
              </>,
              "Sessions with COUNT(DISTINCT match_id on tap) > 1, divided by sessions with feed_viewed",
            ],
            [
              "Feed engagement rate",
              <>
                <code className={code}>feed_item_tapped</code> /{" "}
                <code className={code}>feed_item_impression</code>
              </>,
              "Taps divided by impressions, split by incident_type",
            ],
            [
              "Match centre depth (guardrail)",
              "Existing screen view events",
              "Screens per match-centre visit, feed-exposed cohort vs holdout",
            ],
          ]}
        />

        <Sub>8.7 QA and validation</Sub>
        <p>
          Every event above verified on a staging session before release, checked
          in the GA4 DebugView and against a Mixpanel live view, signed off by
          engineering and whoever owns analytics. Events that ship unvalidated
          get discovered as broken only when someone needs the number, and by
          then the data is already missing and cannot be backfilled.
        </p>
      </Section>

      {/* ---------- 9 ---------- */}
      <Section n="9." title="Edge cases and error handling">
        <Table
          head={["#", "Scenario", "Expected behaviour"]}
          align={["right", "left", "left"]}
          rows={[
            [
              "1",
              "No live matches anywhere",
              "Empty state with upcoming fixtures, never a blank screen. Ties to the quiet day retention problem: always give a next reason to return.",
            ],
            [
              "2",
              "Only one live match",
              "Feed still renders meaningfully rather than mirroring that match's own incident list.",
            ],
            [
              "3",
              "Cricket and football live at the same time",
              "Clear visual separation by sport, plus the my teams and all filter, so one sport does not crowd out the other.",
            ],
            [
              "4",
              "High incident density, last over of a close chase",
              "Importance weighting or throttling, so the feed does not become spam at exactly the moment engagement matters most.",
            ],
            [
              "5",
              "Data correction, wicket reversed on DRS",
              "The item visibly updates or retracts. It must never sit there silently wrong.",
            ],
            [
              "6",
              "User follows nothing",
              "Feed defaults to the biggest live matches rather than showing empty.",
            ],
            [
              "7",
              "Reconnect after being offline",
              "Backfill incidents missed during the gap rather than resuming from the present.",
            ],
          ]}
        />
      </Section>

      {/* ---------- 10 ---------- */}
      <Section n="10." title="Rollout and rollback (added for this brief)">
        <Callout tone="flag" label="Why this is not a 5% ring">
          <p>
            A percentage rollout does two different jobs: it limits blast radius,
            and it produces a measurable holdout. At SD Live&apos;s current size,
            the Play Store lists the app in the 10,000 to 50,000 cumulative
            install band, a 5% ring during a single match window is a few dozen
            sessions. That is enough to catch a crash and nowhere near enough to
            read an engagement metric.
          </p>
          <p>
            So I would size the phases for blast radius only, and be explicit
            that the learning comes from the full-population comparison in Phase
            2 rather than from Phase 1.
          </p>
        </Callout>

        <List>
          <li>
            <strong>Phase 1, safety only.</strong> Internal dogfood plus a
            limited beta, cricket only, during a multi-match window such as an
            IPL group stage or a period with several simultaneous domestic
            fixtures. Deliberately not a bilateral series, because those usually
            have one match live at a time and cannot test the thing Live Feed
            exists to do. Success here is defined as no crashes, correct deep
            links and correct corrections. Not as a DAU number, which this sample
            cannot produce.
          </li>
          <li>
            <strong>Phase 2, the measurement phase.</strong> Full India rollout
            for cricket, read against the equivalent pre-launch period rather
            than against a holdout, since holding out a meaningful slice of a
            small base costs more information than it buys. Football incidents
            added once Phase 1 confirms latency and correction handling hold up.
          </li>
          <li>
            <strong>Phase 3.</strong> Brazil market football coverage.
          </li>
        </List>

        <Callout tone="flag" label="Rollback trigger">
          <p>
            Revert the affected group to the previous home experience if any one
            of these happens. Crash-free session rate drops more than 1
            percentage point traceable to feed rendering. Match centre session
            depth, the guardrail, drops more than 10% with no matching DAU gain.
            Or the rate of corrected incidents passes an agreed threshold, which
            would mean the underlying data is not reliable enough to support a
            cross-match feed at all.
          </p>
        </Callout>
      </Section>

      {/* ---------- 11 ---------- */}
      <Section n="11." title="Open questions and risks">
        <Table
          head={["#", "Question or risk", "Owner", "Status"]}
          align={["right", "left", "left", "left"]}
          rows={[
            [
              "1",
              "Is the single match centre session assumption actually true? The whole PRD rests on it.",
              "Product and Data",
              "Open, one query",
            ],
            [
              "2",
              "Three person months is my estimate, not engineering's. Part A shows the ranking flips if it is closer to six.",
              "Engineering",
              "Open",
            ],
            [
              "3",
              "Does the provider deliver corrections as update events? If not, edge case 5 cannot be built as specified.",
              "Engineering and vendor",
              "Open, blocking",
            ],
            [
              "4",
              "Signed-out sessions have no user_id, which affects how D30 is computed for this feature.",
              "Data",
              "Open",
            ],
            [
              "5",
              "Feed value concentrates on tournament days, and Part C argues that cohort retains worst. Judge on returning users.",
              "Product",
              "Noted, see Part A",
            ],
          ]}
        />
      </Section>

      <PageNav
        prev={{ href: "/prioritisation", label: "Prioritisation" }}
        next={{ href: "/retention-diagnosis", label: "Retention Diagnosis" }}
      />
    </Article>
  );
}
