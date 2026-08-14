import type { Metadata } from "next";
import {
  Answer,
  Article,
  Callout,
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
    "Cricbuzz's Android home screen widget: verified on device, why it works, an adapted version for SD Live, and the real tradeoff.",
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
          Every live scores app competes for the same thing: the glance. The app
          that gets checked is the one that makes checking cheapest, and the
          category leader solved that outside the app entirely.
        </p>
      </Problem>

      <Answer>
        <p>
          <strong>
            The mechanic is Cricbuzz&apos;s Android home screen widget. It works
            because it removes the decision to open anything.
          </strong>{" "}
          SD Live has no equivalent. I would build one, cricket only, refreshed
          on major events rather than every ball.
        </p>
        <p>
          <strong>The tradeoff is staleness against engineering time.</strong> At
          this app&apos;s size the fan-out cost is negligible, so the real price
          is a second surface to maintain and an OS refresh floor that can leave
          a wrong score on someone&apos;s home screen.
        </p>
      </Answer>

      <Callout tone="good" label="What I verified, and what I did not">
        <Table
          head={["Claim", "Status"]}
          rows={[
            [
              "Cricbuzz ships an Android home screen widget",
              "Verified. Placed on device.",
            ],
            [
              "SD Live offers no home screen widget",
              "Verified. Checked the Android widget picker.",
            ],
            [
              "Android widgets refresh on an OS cycle or via push, with minimums",
              "Documented platform behaviour, not a Cricbuzz-specific claim.",
            ],
            [
              "The widget updates live without opening the app",
              "Not claimed. I did not observe it loaded.",
            ],
            ["iOS behaviour", "Out of scope. Android device only."],
          ]}
        />
        <p>
          The argument below rests only on the first three rows. I have scoped it
          to Android rather than assert a cross-platform mechanic I cannot test.
        </p>
      </Callout>

      <Section title="Why it works">
        <p>
          It drops the cost of a score check to almost nothing, and that gap is
          the whole mechanic.
        </p>

        <GlanceCost />

        <p>
          That serves the partial attention moment: the commute, the desk, the
          glance between tasks, where opening an app is not worth it but knowing
          the score is. It also works passively. Every look at the home screen,
          including the ones with no intent to check cricket, keeps the brand
          present and lowers the effort for the next deliberate check.{" "}
          <strong>
            It is engagement that does not require the user to decide to engage.
          </strong>
        </p>
      </Section>

      <Section title="Adapted for SD Live">
        <p>
          An Android widget showing the user&apos;s followed or most recent
          match, tapping through to the match centre. Scoped tight for v1:
          cricket only, one small size, push-triggered refresh on major events
          with the OS cycle in between, and a visible last-updated timestamp so a
          stale score never pretends to be live. Football, larger layouts and
          ball-by-ball refresh all wait.
        </p>
      </Section>

      <Section title="The tradeoff">
        <p>
          Writing this as a server cost problem would be wrong at this stage. The
          app sits in the 10,000 to 50,000 install band, so widget fan-out is a
          rounding error against traffic already being served.
        </p>
        <p>
          The real cost is <strong>engineering time</strong>, a platform-specific
          surface sharing almost no code with the app and needing maintenance
          forever, against <strong>staleness the OS imposes</strong>. Android
          background refresh minimums mean the widget can sit on a wrong score,
          and for a live scores product a confidently wrong number damages trust
          more than showing nothing. Hence major events only, plus the timestamp.
        </p>
      </Section>

      <Section title="Verdict">
        <p>
          Build it, but not this quarter. It is a second surface to maintain
          before the first one retains anybody, so it belongs immediately after
          the current three and it is the strongest candidate for the quarter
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
