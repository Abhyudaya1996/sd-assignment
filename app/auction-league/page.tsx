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
  Table,
} from "@/components/ui";
import AuctionDemo from "@/components/AuctionDemo";
import { NAV } from "@/lib/nav";

const meta = NAV.find((n) => n.href === "/auction-league")!;

export const metadata: Metadata = {
  title: "Auction League | Abhyudaya Singh",
  description:
    "A season-long auction fantasy league for SD Live: the one concept that structurally fixes the quiet-day retention problem, with a working auction demo built on real league data.",
};

export default function Page() {
  return (
    <Article>
      <PartHeader
        href="/auction-league"
        title="Bonus: the Auction League"
        brief={meta.brief}
      />

      <Problem>
        <p>
          The eight items on the backlog all improve the app for someone who
          already opens it. None of them changes the underlying problem, which
          is that a live scores app only has a reason to exist when your team is
          playing. That is roughly two days a week in a good month, and none at
          all between tournaments.
        </p>
      </Problem>

      <Answer>
        <p>
          <strong>
            Give every user a stake in every match by running a season-long
            auction league.
          </strong>
        </p>
        <p>
          Ten friends, a fake purse of 120 crore, a live auction night, and an
          18-player squad each. Squad rules force players across all ten
          franchises, so whoever is playing, you own someone on the pitch. The
          user who cared about one team now has a reason to open the app for all
          74 matches.
        </p>
        <p>
          I am not claiming this is easy or that it belongs in this quarter. It
          is a much bigger build than anything on the list. I am claiming it is
          the only idea I found that attacks D30 at the root instead of nudging
          it, and that there is unusually strong evidence it works.
        </p>
      </Answer>

      <DetailStart note="Why the format retains, the evidence it already works, a working auction to try, and an honest account of what it costs." />

      <Section n="1." title="Where this came from">
        <p>
          This is not a format I invented. A group of ten people run exactly this
          league every IPL season, and they run it in a spreadsheet: nineteen
          sheets, a full rulebook, a 236-player auction list, 11,500 rows of
          per-match player scoring, gameweek tables and a weekly leaderboard, all
          maintained by hand.
        </p>

        <Callout tone="accent" label="The most important fact in this section">
          <p>
            People built and maintained a nineteen-sheet spreadsheet, by hand,
            for an entire season, rather than not play. That is not a hypothesis
            about what fans want. It is demonstrated demand with manual labour as
            the receipt, and manual labour is the most honest signal a product
            idea can have.
          </p>
        </Callout>

        <p>
          Everything below, including the auction you can play further down, uses
          the real rules and the real prices from that league. The owners&apos;
          names are theirs, so I have left them out.
        </p>
      </Section>

      <Section n="2." title="Why the format retains, mechanism by mechanism">
        <Table
          head={["Mechanic", "What it does", "Which retention problem it solves"]}
          rows={[
            [
              <strong key="a">Squad spread across franchises</strong>,
              "Max 3 players from any one IPL team, so an 18-player squad touches every franchise",
              "The quiet day. Whoever is playing, you own someone in that match. This is the one that matters most",
            ],
            [
              <strong key="b">The auction night</strong>,
              "One scheduled event, everyone attends live, bidding against each other in real time",
              "Appointment viewing before a ball is bowled. The highest-engagement session of the season happens pre-season",
            ],
            [
              <strong key="c">Ownership</strong>,
              "You spent 16 crore of a fake purse on this bowler",
              "Attention that content cannot buy. You will watch a player you own bowl a spell you would otherwise skip",
            ],
            [
              <strong key="d">Private league of ten</strong>,
              "You know everyone in it, and the table is public within the group",
              "Social obligation. People quietly stop opening apps. They do not quietly stop showing up to something their friends are in",
            ],
            [
              <strong key="e">Season-long arc</strong>,
              "Trades before match 1, transfers after match 20 and match 40, weekly winners throughout",
              "Turns a 30-day retention question into a two-month engagement contract with scheduled re-engagement points built in",
            ],
          ]}
        />

        <Callout tone="accent" label="Against the stated objective">
          <p>
            The objective ranks D30 retention first, then match-day DAU, then
            MAU. This is the only concept in this submission that moves all three
            through the same mechanism. D30, because a season is longer than
            thirty days and the user has a reason to return on every one of them.
            Match-day DAU, because every match now contains your players. MAU,
            because leagues recruit: people bring their friends, since the format
            does not work alone.
          </p>
        </Callout>
      </Section>

      <Section n="3." title="Try the auction">
        <p>
          Real players, real base prices, real IPL prices, and rival bidding
          calibrated to what that league actually paid for each player. Every
          squad rule is enforced live as you buy: the purse, the 18-player limit,
          minimum four and maximum seven per role, and the maximum of three from
          any one franchise.
        </p>

        <AuctionDemo />

        <Callout label="What to notice while playing">
          <p>
            The constraints are the game. Overpay early and the purse stops you
            filling eighteen slots. Load up on batsmen and the role minimums
            block you later. Take three players from one franchise and that
            franchise closes. Every one of those is a decision that makes you
            care about the outcome, which is exactly the mechanism that produces
            retention.
          </p>
        </Callout>
      </Section>

      <Section n="4." title="What it would cost, honestly">
        <p>
          This is a significantly larger build than Live Feed, and I do not want
          to present it as a quick win.
        </p>

        <Table
          head={["Component", "What it needs", "Difficulty"]}
          rows={[
            [
              "Scoring engine",
              "Per-match player impact points, computed from the existing ball-by-ball feed",
              "Medium. The data is already flowing in for the match centre",
            ],
            [
              "Live auction",
              "Real-time bidding across ten simultaneous users, with timers and conflict handling",
              "Hard. This is the genuinely difficult part",
            ],
            [
              "League management",
              "Create a league, invite friends, squad validation, trades and transfers",
              "Medium, but a lot of surface area",
            ],
            [
              "Leaderboards and gameweeks",
              "Weekly tables, season standings, per-owner squad views",
              "Low. Mostly reads off the scoring engine",
            ],
          ]}
        />

        <Callout tone="flag" label="The obvious objection, and it is a fair one">
          <p>
            Fantasy cricket in India is a crowded, well-funded market. Dream11
            and its competitors have spent enormous sums acquiring exactly these
            users, and SD Live is not going to out-spend them.
          </p>
          <p>
            The answer is that this is a different product. Dream11 is daily,
            contest-based, and you play against strangers for money. This is
            season-long, auction-based, and you play against people you know for
            standing. The spreadsheet league exists precisely because the big
            platforms do not serve this format, and the people playing it are
            willing to do manual work to get it.
          </p>
        </Callout>

        <Callout tone="flag" label="The legal line, which I would not cross without counsel">
          <p>
            Real-money fantasy sport in India is heavily regulated, taxed under a
            specific GST regime, and banned outright in several states. I would
            build this as free and social, with standing and bragging rights as
            the prize, and no entry fees or cash payouts. That keeps it clear of
            the regime entirely. If anyone wanted to monetise it later, that is a
            conversation to start with a lawyer, not with a PRD.
          </p>
        </Callout>
      </Section>

      <Section n="5." title="How I would actually phase it">
        <p>
          The full version is too big to start with. The point of the phasing
          below is that phase 1 tests the retention claim without building the
          hard part.
        </p>

        <Table
          head={["Phase", "What ships", "What it proves"]}
          rows={[
            [
              <strong key="a">1. Draft, no live auction</strong>,
              "Snake draft instead of live bidding. Pick in turn, no real-time bidding infrastructure. Scoring and leaderboards live.",
              "Whether owning a squad actually changes match-day behaviour. This is the whole hypothesis, and it does not need the hard part",
            ],
            [
              <strong key="b">2. Live auction</strong>,
              "Real-time bidding, timers, the auction night as an event",
              "Whether the auction itself is the engagement spike I think it is",
            ],
            [
              <strong key="c">3. Season depth</strong>,
              "Trades, mid-season transfers, injury replacements, multi-league support",
              "Whether engagement holds across a full season rather than fading after week 3",
            ],
          ]}
        />

        <Callout tone="good" label="The measurement that decides it">
          <p>
            One number settles whether this works:{" "}
            <strong>
              match-day opens on days the user&apos;s own favourite team is not
              playing
            </strong>
            , for league members against everyone else. That is the exact
            behaviour the format is supposed to create, and it is measurable
            within one tournament of phase 1 shipping.
          </p>
          <p>
            If league members do not open on other teams&apos; match days, the
            mechanism does not work and phases 2 and 3 should not be built.
          </p>
        </Callout>
      </Section>

      <Section n="6." title="Where this sits against the rest of the submission">
        <p>
          It does not displace my top three for the quarter. Those are chosen
          under a constraint of one quarter and a small engineering team, and
          this does not fit that constraint honestly.
        </p>
        <p>
          What it does do is answer a question the backlog does not: what would
          actually change the shape of retention, rather than improving it at the
          margin. The notification work protects the users you have. The Live
          Feed gives them a reason to stay in a session. This gives them a reason
          to have a session at all, on a day when nothing about the fixture list
          says they should.
        </p>
        <p>
          If I joined and had one thing to argue for beyond the given roadmap, it
          would be phase 1 of this, scoped small and measured against that single
          number.
        </p>
      </Section>

      <PageNav
        prev={{ href: "/notification-strategy", label: "Notification Strategy" }}
      />
    </Article>
  );
}
