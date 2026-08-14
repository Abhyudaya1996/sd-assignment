"use client";

import { useMemo, useState } from "react";
import { COHORTS, TIER_LABEL, type Push } from "@/lib/notifications";

const TIER_STYLE: Record<Push["tier"], string> = {
  onboarding: "bg-accent-soft text-accent border-[#cfe3f8]",
  live: "bg-good-soft text-good border-[#c9e3d6]",
  milestone: "bg-good-soft text-good border-[#c9e3d6]",
  result: "bg-block text-muted border-line",
  "quiet-day": "bg-flag-soft text-flag border-[#ebd7bd]",
  winback: "bg-flag-soft text-flag border-[#ebd7bd]",
};

/** A day with no entry at all: nothing was sent and nothing needed to be. */
function isSilentDay(day: number, pushes: Push[]) {
  return !pushes.some((p) => p.day === day);
}

export default function NotificationExplorer() {
  const [cohortId, setCohortId] = useState(COHORTS[1].id);
  const [selected, setSelected] = useState(0);

  const cohort = COHORTS.find((c) => c.id === cohortId)!;
  const pushes = cohort.pushes;
  const active = pushes[Math.min(selected, pushes.length - 1)];

  const days = useMemo(() => Array.from({ length: 30 }, (_, i) => i + 1), []);
  const activeDays = useMemo(
    () => new Set(pushes.map((p) => p.day)),
    [pushes],
  );

  function pickCohort(id: string) {
    setCohortId(id);
    setSelected(0);
  }

  function pickDay(day: number) {
    const idx = pushes.findIndex((p) => p.day === day);
    if (idx >= 0) setSelected(idx);
  }

  return (
    <div className="mt-6 overflow-hidden rounded-xl border border-line">
      {/* ---------- cohort tabs ---------- */}
      <div className="flex flex-wrap gap-1 border-b border-line bg-shell p-2">
        {COHORTS.map((c) => (
          <button
            key={c.id}
            onClick={() => pickCohort(c.id)}
            aria-pressed={c.id === cohortId}
            className={`rounded-md px-3 py-2 text-left text-[13px] font-medium transition-colors duration-150 ${
              c.id === cohortId
                ? "bg-white text-ink shadow-[0_1px_2px_rgba(15,23,42,0.08)]"
                : "text-muted hover:bg-white/60 hover:text-ink"
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1fr_290px]">
        {/* ---------- left: cohort, timeline, rule ---------- */}
        <div className="border-b border-line p-5 lg:border-b-0 lg:border-r">
          <p className="text-[14.5px] leading-relaxed text-body">{cohort.who}</p>

          <dl className="mt-4 grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2">
            <div className="bg-shell px-3.5 py-2.5">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-faint">
                Setup
              </dt>
              <dd className="mt-1 text-[13px] text-body">{cohort.setup}</dd>
            </div>
            <div className="bg-shell px-3.5 py-2.5">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-faint">
                Volume
              </dt>
              <dd className="mt-1 text-[13px] text-body">{cohort.volume}</dd>
            </div>
          </dl>

          <p className="mt-4 border-l-2 border-ink pl-3.5 text-[14.5px] leading-relaxed text-ink">
            {cohort.principle}
          </p>

          {/* day strip */}
          <div className="mt-6">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-faint">
                Day 1 to 30
              </p>
              <p className="text-[11.5px] text-faint">
                Filled days sent something. Tap one.
              </p>
            </div>
            <div className="mt-2 flex flex-wrap gap-1">
              {days.map((d) => {
                const has = activeDays.has(d);
                const isActive = has && active.day === d;
                return (
                  <button
                    key={d}
                    onClick={() => pickDay(d)}
                    disabled={!has}
                    aria-label={
                      has ? `Day ${d}, notification sent` : `Day ${d}, silent`
                    }
                    className={`h-7 w-7 rounded text-[11px] tabular-nums transition-all duration-150 ${
                      isActive
                        ? "bg-ink text-white"
                        : has
                          ? "bg-block text-ink hover:bg-line"
                          : "cursor-default bg-white text-faint/50"
                    } ${has ? "border border-line" : "border border-line-soft"}`}
                  >
                    {d}
                  </button>
                );
              })}
            </div>
            <p className="mt-2.5 text-[12.5px] leading-relaxed text-faint">
              {isSilentDay(2, pushes) ? "" : ""}
              The empty days are the strategy working, not the strategy missing.
              Every one of them is a decision not to interrupt.
            </p>
          </div>

          {/* rule for the selected push */}
          <div className="mt-6 rounded-md border border-line bg-shell p-4">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded border px-2 py-0.5 text-[11px] font-medium ${TIER_STYLE[active.tier]}`}
              >
                {TIER_LABEL[active.tier]}
              </span>
              <span className="text-[12px] text-faint">
                Day {active.day}, {active.time}
              </span>
            </div>
            <p className="mt-2.5 text-[12.5px] uppercase tracking-[0.06em] text-faint">
              {active.context}
            </p>
            <p className="mt-3 text-[14.5px] leading-relaxed text-body">
              <span className="font-semibold text-ink">Why this fires. </span>
              {active.rule}
            </p>
            {active.held && (
              <p className="mt-3 flex items-start gap-2 rounded border border-[#ebd7bd] bg-flag-soft px-3 py-2 text-[13px] leading-relaxed text-flag">
                <span className="font-semibold">Quiet hours:</span>
                {active.held}
              </p>
            )}
          </div>
        </div>

        {/* ---------- right: phone ---------- */}
        <div className="flex items-start justify-center bg-shell p-5">
          <div className="sticky top-24 w-[236px]">
            <div className="rounded-[28px] border-[7px] border-[#1f1f1e] bg-[#1f1f1e] shadow-[0_16px_40px_-16px_rgba(0,0,0,0.5)]">
              <div className="relative overflow-hidden rounded-[21px] bg-gradient-to-b from-[#3a4a63] via-[#31415a] to-[#26334a]">
                {/* notch */}
                <div className="absolute left-1/2 top-1.5 h-[18px] w-[74px] -translate-x-1/2 rounded-full bg-[#1f1f1e]" />

                {/* lock screen clock */}
                <div className="px-4 pb-3 pt-9 text-center text-white">
                  <p className="text-[34px] font-light leading-none tabular-nums">
                    {active.time}
                  </p>
                  <p className="mt-1 text-[11px] font-light text-white/70">
                    Day {active.day} of 30
                  </p>
                </div>

                {/* notification card */}
                <div className="px-2.5 pb-5">
                  {active.title === "Nothing sent" ? (
                    <div className="rounded-[15px] border border-dashed border-white/25 px-3.5 py-5 text-center">
                      <p className="text-[12.5px] font-medium text-white/85">
                        No notification
                      </p>
                      <p className="mt-1 text-[11.5px] leading-relaxed text-white/55">
                        {active.body}
                      </p>
                    </div>
                  ) : (
                    <div className="rounded-[15px] bg-white/92 px-3 py-2.5 shadow-lg backdrop-blur-md">
                      <div className="flex items-center gap-1.5">
                        <span className="flex h-[15px] w-[15px] items-center justify-center rounded-[4px] bg-ink text-[7.5px] font-bold text-white">
                          SD
                        </span>
                        <span className="text-[10px] font-medium uppercase tracking-wide text-[#5b5a56]">
                          SD Live
                        </span>
                        <span className="ml-auto text-[10px] text-[#8b8a86]">
                          now
                        </span>
                      </div>
                      <p className="mt-1.5 text-[12.5px] font-semibold leading-snug text-[#1d1d1b]">
                        {active.title}
                      </p>
                      <p className="mt-0.5 text-[12px] leading-snug text-[#4a4945]">
                        {active.body}
                      </p>
                    </div>
                  )}

                  {active.held && (
                    <p className="mt-2 px-1 text-center text-[10px] leading-relaxed text-white/60">
                      Delivered at 08:00, not when it fired
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* stepper */}
            <div className="mt-3 flex items-center justify-between">
              <button
                onClick={() => setSelected((s) => Math.max(0, s - 1))}
                disabled={selected === 0}
                className="rounded-md border border-line bg-white px-2.5 py-1.5 text-[12px] text-ink transition-colors hover:bg-block disabled:opacity-35"
              >
                Previous
              </button>
              <span className="text-[11.5px] tabular-nums text-faint">
                {selected + 1} of {pushes.length}
              </span>
              <button
                onClick={() =>
                  setSelected((s) => Math.min(pushes.length - 1, s + 1))
                }
                disabled={selected === pushes.length - 1}
                className="rounded-md border border-line bg-white px-2.5 py-1.5 text-[12px] text-ink transition-colors hover:bg-block disabled:opacity-35"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
