"use client";

import { useMemo, useState } from "react";
import {
  AUCTION_POOL,
  LEAGUE_RULES,
  ROLE_LABEL,
  bidIncrement,
  type AuctionPlayer,
} from "@/lib/auction";

type Won = AuctionPlayer & { paid: number };

const ROLES: AuctionPlayer["role"][] = ["BAT", "AR", "BOWL"];

/**
 * The rival's walk-away price is what that league actually paid for the player,
 * so the user bids against a market that behaved the way a real one did.
 */
function rivalCeiling(p: AuctionPlayer) {
  return p.leaguePaid;
}

/** Round to the nearest valid step on the increment grid. */
function toGrid(v: number) {
  const step = bidIncrement(v);
  return +(Math.round(v / step) * step).toFixed(2);
}

/**
 * Rivals close most of the gap to their ceiling each time, so a lot resolves in
 * about four exchanges. Slower than this and bidding feels like it never ends.
 */
function rivalCounter(youBid: number, ceiling: number) {
  const gap = ceiling - youBid;
  const jump = Math.max(bidIncrement(youBid), toGrid(gap * 0.6));
  return Math.min(ceiling, toGrid(youBid + jump));
}

export default function AuctionDemo() {
  const [index, setIndex] = useState(0);
  const [bid, setBid] = useState(AUCTION_POOL[0].base);
  const [squad, setSquad] = useState<Won[]>([]);
  const [log, setLog] = useState<string[]>([]);
  const [outcome, setOutcome] = useState<"live" | "won" | "lost">("live");
  /** standing rival bid, null when the lot is unopened or already yours */
  const [rival, setRival] = useState<number | null>(null);

  const player = AUCTION_POOL[index];
  const spent = squad.reduce((s, p) => s + p.paid, 0);
  const remaining = LEAGUE_RULES.purse - spent;

  const roleCount = useMemo(() => {
    const c: Record<string, number> = { BAT: 0, AR: 0, BOWL: 0 };
    squad.forEach((p) => (c[p.role] += 1));
    return c;
  }, [squad]);

  const franchiseCount = useMemo(() => {
    const c: Record<string, number> = {};
    squad.forEach((p) => (c[p.team] = (c[p.team] ?? 0) + 1));
    return c;
  }, [squad]);

  /** Every rule from the league's own sheet, checked live against this player. */
  const blocks = useMemo(() => {
    const out: string[] = [];
    if (squad.length >= LEAGUE_RULES.squadSize) out.push("Squad is full at 18");
    if (roleCount[player.role] >= LEAGUE_RULES.maxPerRole)
      out.push(
        `Already have ${LEAGUE_RULES.maxPerRole} ${ROLE_LABEL[player.role].toLowerCase()}s, the max`,
      );
    if ((franchiseCount[player.team] ?? 0) >= LEAGUE_RULES.maxPerFranchise)
      out.push(`Already have 3 players from ${player.team}, the max per franchise`);
    // Guard on the amount clicking would actually commit, not the standing bid,
    // so the button never offers a price that leaves the squad unfillable.
    const nextBid = +(bid + bidIncrement(bid)).toFixed(2);
    const slotsAfter = LEAGUE_RULES.squadSize - squad.length - 1;
    if (nextBid > remaining - slotsAfter * 0.5)
      out.push(
        `Cannot afford it. ${slotsAfter} slots left to fill after this, at 0.5 minimum each`,
      );
    return out;
  }, [squad, roleCount, franchiseCount, player, bid, remaining]);

  const canBid = blocks.length === 0 && outcome === "live";

  const winNowPrice = +(
    rivalCeiling(player) + bidIncrement(rivalCeiling(player))
  ).toFixed(2);
  const slotsAfterWin = LEAGUE_RULES.squadSize - squad.length - 1;
  const canWinNow =
    outcome === "live" &&
    squad.length < LEAGUE_RULES.squadSize &&
    roleCount[player.role] < LEAGUE_RULES.maxPerRole &&
    (franchiseCount[player.team] ?? 0) < LEAGUE_RULES.maxPerFranchise &&
    winNowPrice <= remaining - slotsAfterWin * 0.5;

  function nextPlayer(from: number) {
    const n = from + 1;
    if (n >= AUCTION_POOL.length) return;
    setIndex(n);
    setBid(AUCTION_POOL[n].base);
    setRival(null);
    setOutcome("live");
  }

  function raise() {
    const yourBid = +(bid + bidIncrement(bid)).toFixed(2);
    const ceiling = rivalCeiling(player);

    if (yourBid >= ceiling) {
      // Rivals will not go higher. The lot is yours at your bid.
      setSquad((s) => [...s, { ...player, paid: yourBid }]);
      setLog((l) => [
        `Won ${player.name} for ${yourBid.toFixed(2)} Cr. The league paid ${player.leaguePaid} Cr.`,
        ...l,
      ]);
      setBid(yourBid);
      setRival(null);
      setOutcome("won");
      return;
    }

    const counter = rivalCounter(yourBid, ceiling);
    setBid(counter);
    setRival(counter);
  }

  /** Proxy bid: commit to whatever it takes, resolved in one step. */
  function winNow() {
    const price = +(rivalCeiling(player) + bidIncrement(rivalCeiling(player))).toFixed(2);
    setSquad((s) => [...s, { ...player, paid: price }]);
    setLog((l) => [
      `Won ${player.name} for ${price.toFixed(2)} Cr. The league paid ${player.leaguePaid} Cr.`,
      ...l,
    ]);
    setBid(price);
    setRival(null);
    setOutcome("won");
  }

  function pass() {
    setLog((l) => [
      `Passed on ${player.name}. Sold for ${player.leaguePaid} Cr.`,
      ...l,
    ]);
    setRival(null);
    setOutcome("lost");
  }

  function reset() {
    setIndex(0);
    setBid(AUCTION_POOL[0].base);
    setSquad([]);
    setLog([]);
    setRival(null);
    setOutcome("live");
  }

  const squadComplete = squad.length >= LEAGUE_RULES.squadSize;

  return (
    <div className="mt-6 overflow-hidden rounded-xl border border-line bg-white">
      {/* ---------- purse strip ---------- */}
      <div className="grid grid-cols-2 gap-px border-b border-line bg-line sm:grid-cols-4">
        {[
          { k: "Purse left", v: `${remaining.toFixed(2)} Cr`, s: `of ${LEAGUE_RULES.purse}` },
          { k: "Squad", v: `${squad.length} / 18`, s: squadComplete ? "complete" : "incomplete" },
          {
            k: "Roles",
            v: `${roleCount.BAT}/${roleCount.AR}/${roleCount.BOWL}`,
            s: "bat / all / bowl, 4 min each",
          },
          {
            k: "Spent",
            v: `${spent.toFixed(2)} Cr`,
            s: squad.length ? `avg ${(spent / squad.length).toFixed(2)}` : "nothing yet",
          },
        ].map((c) => (
          <div key={c.k} className="bg-shell px-4 py-3">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-faint">
              {c.k}
            </p>
            <p className="mt-1 text-[17px] font-semibold leading-tight tracking-tight text-ink tabular-nums">
              {c.v}
            </p>
            <p className="mt-0.5 text-[11.5px] text-faint">{c.s}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1fr_260px]">
        {/* ---------- the lot ---------- */}
        <div className="border-b border-line p-5 lg:border-b-0 lg:border-r">
          <div className="flex items-center justify-between">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-faint">
              Set {player.setNo} · lot {index + 1} of {AUCTION_POOL.length}
            </p>
            <button
              onClick={reset}
              className="rounded border border-line px-2 py-1 text-[11.5px] text-muted transition-colors hover:bg-block hover:text-ink"
            >
              Restart
            </button>
          </div>

          <div className="mt-3 rounded-lg border border-line bg-shell p-5">
            <div className="flex flex-wrap items-baseline gap-2">
              <h4 className="text-[1.4rem] font-bold tracking-tight text-ink">
                {player.name}
              </h4>
              <span className="rounded border border-line bg-white px-2 py-0.5 text-[11.5px] font-medium text-muted">
                {ROLE_LABEL[player.role]}
              </span>
              <span className="rounded border border-line bg-white px-2 py-0.5 text-[11.5px] font-medium text-muted">
                {player.team}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap items-end gap-x-8 gap-y-3">
              <div>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-faint">
                  {rival !== null
                    ? "Another owner has bid"
                    : "Opening at base price"}
                </p>
                <p className="mt-0.5 text-[2rem] font-bold leading-none tabular-nums text-ink">
                  {bid.toFixed(2)}
                  <span className="ml-1 text-[14px] font-medium text-muted">Cr</span>
                </p>
              </div>
              <div>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-faint">
                  Base
                </p>
                <p className="mt-0.5 text-[15px] tabular-nums text-body">
                  {player.base} Cr
                </p>
              </div>
              <div>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-faint">
                  Real IPL price
                </p>
                <p className="mt-0.5 text-[15px] tabular-nums text-body">
                  {player.ipl} Cr
                </p>
              </div>
            </div>

            {/* outcome */}
            {outcome === "won" && (
              <div className="mt-4 rounded-md border border-[#c9e3d6] bg-good-soft px-4 py-3 text-[14px] leading-relaxed text-good">
                <strong>Sold to you.</strong> You paid {bid.toFixed(2)} Cr. The
                real league paid {player.leaguePaid} Cr for him.
              </div>
            )}
            {outcome === "lost" && (
              <div className="mt-4 rounded-md border border-[#ebd7bd] bg-flag-soft px-4 py-3 text-[14px] leading-relaxed text-flag">
                <strong>Gone.</strong> Sold for {player.leaguePaid} Cr to another
                owner.
              </div>
            )}

            {/* rule blocks */}
            {outcome === "live" && blocks.length > 0 && (
              <ul className="mt-4 space-y-1.5">
                {blocks.map((b) => (
                  <li
                    key={b}
                    className="rounded-md border border-[#ebd7bd] bg-flag-soft px-3 py-2 text-[13.5px] leading-relaxed text-flag"
                  >
                    {b}
                  </li>
                ))}
              </ul>
            )}

            {/* controls */}
            <div className="mt-5 flex flex-wrap gap-2">
              {outcome === "live" ? (
                <>
                  <button
                    onClick={raise}
                    disabled={!canBid}
                    className="rounded-md bg-ink px-4 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    Bid {(bid + bidIncrement(bid)).toFixed(2)} Cr
                  </button>
                  <button
                    onClick={winNow}
                    disabled={!canWinNow}
                    title="Commit to the winning price in one step"
                    className="rounded-md border border-ink px-4 py-2.5 text-[14px] font-medium text-ink transition-colors hover:bg-block disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    Win it now, {winNowPrice.toFixed(2)} Cr
                  </button>
                  <button
                    onClick={pass}
                    className="rounded-md border border-line px-4 py-2.5 text-[14px] font-medium text-ink transition-colors hover:bg-block"
                  >
                    Pass
                  </button>
                </>
              ) : (
                <button
                  onClick={() => nextPlayer(index)}
                  disabled={index >= AUCTION_POOL.length - 1}
                  className="rounded-md bg-ink px-4 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-accent disabled:opacity-35"
                >
                  Next lot
                </button>
              )}
            </div>
          </div>

          {/* log */}
          {log.length > 0 && (
            <div className="mt-4">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-faint">
                Auction log
              </p>
              <ul className="mt-2 space-y-1">
                {log.slice(0, 6).map((l, i) => (
                  <li key={i} className="text-[13px] leading-relaxed text-muted">
                    {l}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* ---------- squad ---------- */}
        <div className="bg-shell p-5">
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-faint">
            Your squad
          </p>

          {/* role constraint bars */}
          <div className="mt-3 space-y-2">
            {ROLES.map((r) => {
              const n = roleCount[r];
              const ok = n >= LEAGUE_RULES.minPerRole;
              return (
                <div key={r} className="flex items-center gap-2">
                  <span className="w-[74px] shrink-0 text-[12px] text-muted">
                    {ROLE_LABEL[r]}
                  </span>
                  <span className="flex flex-1 gap-0.5">
                    {Array.from({ length: LEAGUE_RULES.maxPerRole }).map((_, i) => (
                      <span
                        key={i}
                        className={`h-1.5 flex-1 rounded-full ${
                          i < n
                            ? ok
                              ? "bg-good"
                              : "bg-ink"
                            : i < LEAGUE_RULES.minPerRole
                              ? "bg-line"
                              : "bg-line-soft"
                        }`}
                      />
                    ))}
                  </span>
                  <span className="w-[26px] shrink-0 text-right text-[12px] tabular-nums text-faint">
                    {n}
                  </span>
                </div>
              );
            })}
          </div>
          <p className="mt-2 text-[11.5px] leading-relaxed text-faint">
            Minimum 4, maximum 7 of each. Green once the minimum is met.
          </p>

          {squad.length === 0 ? (
            <p className="mt-5 rounded-md border border-dashed border-line px-3 py-6 text-center text-[13px] text-faint">
              Nothing bought yet. Bid on the lot to build a squad.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-line">
              {squad.map((p) => (
                <li key={p.name} className="flex items-baseline gap-2 py-2">
                  <span className="min-w-0 flex-1 truncate text-[13px] text-ink">
                    {p.name}
                  </span>
                  <span className="shrink-0 text-[11px] text-faint">
                    {p.team}
                  </span>
                  <span className="shrink-0 text-[12.5px] tabular-nums text-body">
                    {p.paid.toFixed(2)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
