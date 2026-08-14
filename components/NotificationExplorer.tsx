"use client";

import { useMemo, useState } from "react";
import { COHORTS, TIER_LABEL, type Push } from "@/lib/notifications";

const TIER_STYLE: Record<Push["tier"], string> = {
  onboarding: "bg-accent-soft text-accent border-[#cfe3f8]",
  live: "bg-good-soft text-good border-[#c9e3d6]",
  milestone: "bg-good-soft text-good border-[#c9e3d6]",
  result: "bg-block text-muted border-line",
  "quiet-day": "bg-accent-soft text-accent border-[#cfe3f8]",
  winback: "bg-flag-soft text-flag border-[#ebd7bd]",
  silent: "bg-block text-muted border-line",
};

export default function NotificationExplorer() {
  const [cohortId, setCohortId] = useState(COHORTS[1].id);
  const [index, setIndex] = useState(0);

  const cohort = COHORTS.find((c) => c.id === cohortId)!;
  const pushes = cohort.pushes;
  const active = pushes[Math.min(index, pushes.length - 1)];
  const isSilent = active.tier === "silent";

  const stats = useMemo(() => {
    const sends = pushes.filter((p) => p.tier !== "silent");
    const held = pushes.filter((p) => p.held).length;
    const silentDays = new Set(
      pushes.filter((p) => p.tier === "silent").map((p) => p.day),
    );
    const sendDays = new Set(sends.map((p) => p.day));
    return {
      sends: sends.length,
      held,
      quietDays: 30 - sendDays.size,
      shownSilent: silentDays.size,
    };
  }, [pushes]);

  function pickCohort(id: string) {
    setCohortId(id);
    setIndex(0);
  }

  return (
    <div className="mt-6 overflow-hidden rounded-xl border border-line bg-white">
      {/* ================= KPI strip ================= */}
      <div className="grid grid-cols-2 gap-px border-b border-line bg-line sm:grid-cols-4">
        {[
          {
            k: "Sends in 30 days",
            v: `${stats.sends}`,
            s: `cap ${cohort.cap}`,
          },
          {
            k: "Days with nothing",
            v: `${stats.quietDays}`,
            s: "of 30",
          },
          {
            k: "Held by quiet hours",
            v: `${stats.held}`,
            s: "rescheduled, not dropped",
          },
          { k: "Tone", v: cohort.tone, s: "how this cohort is written" },
        ].map((c) => (
          <div key={c.k} className="bg-shell px-4 py-3">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-faint">
              {c.k}
            </p>
            <p className="mt-1 text-[17px] font-semibold leading-tight tracking-tight text-ink">
              {c.v}
            </p>
            <p className="mt-0.5 text-[11.5px] text-faint">{c.s}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-[268px_1fr]">
        {/* ================= phone, left ================= */}
        <div className="border-b border-line bg-shell p-5 lg:border-b-0 lg:border-r">
          <div className="sticky top-24">
            <p className="mb-2 text-center text-[11px] font-semibold uppercase tracking-[0.08em] text-faint">
              Lock screen, day {active.day}
            </p>

            <div className="mx-auto w-[218px] rounded-[26px] border-[7px] border-[#1f1f1e] bg-[#1f1f1e] shadow-[0_16px_40px_-18px_rgba(0,0,0,0.55)]">
              <div className="relative overflow-hidden rounded-[19px] bg-gradient-to-b from-[#3a4a63] via-[#31415a] to-[#26334a]">
                <div className="absolute left-1/2 top-1.5 h-[16px] w-[66px] -translate-x-1/2 rounded-full bg-[#1f1f1e]" />

                <div className="px-3 pb-3 pt-8 text-center text-white">
                  <p className="text-[32px] font-light leading-none tabular-nums">
                    {active.time}
                  </p>
                  <p className="mt-1 text-[10.5px] font-light text-white/65">
                    {active.context}
                  </p>
                </div>

                <div className="px-2 pb-5">
                  {isSilent ? (
                    <div className="rounded-[14px] border border-dashed border-white/25 px-3 py-6 text-center">
                      <p className="text-[12px] font-medium text-white/85">
                        No notification
                      </p>
                      <p className="mt-1 text-[11px] leading-relaxed text-white/55">
                        {active.body}
                      </p>
                    </div>
                  ) : (
                    <div className="rounded-[14px] bg-white/95 px-2.5 py-2.5 shadow-lg">
                      <div className="flex items-center gap-1.5">
                        <span className="flex h-[15px] w-[15px] items-center justify-center rounded-[4px] bg-ink text-[7.5px] font-bold text-white">
                          SD
                        </span>
                        <span className="text-[9.5px] font-semibold text-[#5b5a56]">
                          SD Live
                        </span>
                        <span className="text-[9.5px] text-[#9b9a97]">
                          · Push · now
                        </span>
                      </div>
                      <p className="mt-1.5 text-[12px] font-semibold leading-snug text-[#1d1d1b]">
                        {active.title}
                      </p>
                      <p className="mt-0.5 text-[11.5px] leading-snug text-[#4a4945]">
                        {active.body}
                      </p>
                      {active.cta && (
                        <div className="mt-2 rounded-[8px] bg-accent px-2 py-1.5 text-center text-[10.5px] font-semibold text-white">
                          {active.cta}
                        </div>
                      )}
                    </div>
                  )}

                  {active.held && (
                    <p className="mt-2 px-1 text-center text-[9.5px] leading-relaxed text-white/60">
                      Delivered at 08:00, not when it fired
                    </p>
                  )}
                </div>
              </div>
            </div>

            <p className="mt-2.5 text-center text-[11px] text-faint">
              {cohort.name} · {cohort.tone}
            </p>

            <div className="mt-3 flex items-center justify-between">
              <button
                onClick={() => setIndex((s) => Math.max(0, s - 1))}
                disabled={index === 0}
                className="rounded-md border border-line bg-white px-2.5 py-1.5 text-[12px] text-ink transition-colors hover:bg-block disabled:opacity-35"
              >
                Previous
              </button>
              <span className="text-[11.5px] tabular-nums text-faint">
                {index + 1} of {pushes.length}
              </span>
              <button
                onClick={() =>
                  setIndex((s) => Math.min(pushes.length - 1, s + 1))
                }
                disabled={index === pushes.length - 1}
                className="rounded-md border border-line bg-white px-2.5 py-1.5 text-[12px] text-ink transition-colors hover:bg-block disabled:opacity-35"
              >
                Next
              </button>
            </div>
          </div>
        </div>

        {/* ================= controls, right ================= */}
        <div className="p-5">
          {/* try this */}
          <div className="rounded-md border-l-2 border-accent bg-accent-soft/50 px-4 py-3">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-accent">
              Try this
            </p>
            <p className="mt-1.5 text-[14px] font-semibold text-ink">
              {cohort.name} on day {active.day}
            </p>
            <ul className="mt-2 space-y-1 text-[13px] leading-relaxed text-body">
              <li>
                {isSilent ? "Nothing fires today. " : "A push fires today. "}
                Tone for this cohort:{" "}
                <strong className="text-ink">{cohort.tone}</strong>. Cap:{" "}
                <strong className="text-ink">{cohort.cap} / 30 days</strong>.
              </li>
              <li>
                Sends on days{" "}
                {pushes
                  .filter((p) => p.tier !== "silent")
                  .map((p) => p.day)
                  .filter((d, i, a) => a.indexOf(d) === i)
                  .join(" · ")}
                .
              </li>
              <li>
                Switch cohorts above and step through the day chips to walk the
                30 day arc.
              </li>
            </ul>
          </div>

          {/* cohorts */}
          <p className="mt-5 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-faint">
            Cohort
          </p>
          <div className="mt-2 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
            {COHORTS.map((c) => (
              <button
                key={c.id}
                onClick={() => pickCohort(c.id)}
                aria-pressed={c.id === cohortId}
                className={`rounded-md border px-3 py-2.5 text-left transition-colors duration-150 ${
                  c.id === cohortId
                    ? "border-ink bg-block"
                    : "border-line hover:border-faint hover:bg-shell"
                }`}
              >
                <span className="block text-[13px] font-semibold text-ink">
                  {c.name}
                </span>
                <span className="mt-0.5 block text-[11.5px] leading-snug text-muted">
                  {c.tone}
                </span>
              </button>
            ))}
          </div>

          {/* day chips */}
          <div className="mt-5 flex items-center justify-between">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-faint">
              Day
            </p>
            <p className="flex items-center gap-3 text-[11px] text-faint">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-ink" /> fires
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full border border-line bg-white" />{" "}
                silent
              </span>
            </p>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {pushes.map((p, i) => {
              const on = i === index;
              const fires = p.tier !== "silent";
              return (
                <button
                  key={`${p.day}-${p.time}`}
                  onClick={() => setIndex(i)}
                  className={`flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-[12px] tabular-nums transition-colors duration-150 ${
                    on
                      ? "border-ink bg-ink text-white"
                      : "border-line bg-white text-body hover:bg-shell"
                  }`}
                >
                  D{p.day}
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      fires
                        ? on
                          ? "bg-white"
                          : "bg-ink"
                        : on
                          ? "border border-white/60"
                          : "border border-line bg-white"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* why */}
          <div className="mt-5 rounded-md border border-line bg-shell p-4">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded border px-2 py-0.5 text-[11px] font-medium ${TIER_STYLE[active.tier]}`}
              >
                {TIER_LABEL[active.tier]}
              </span>
              <span className="text-[12px] text-faint">
                Day {active.day} · {active.time}
              </span>
            </div>
            <p className="mt-3 text-[14px] leading-relaxed text-body">
              <span className="font-semibold text-ink">
                {isSilent ? "Why nothing fires. " : "Why this fires. "}
              </span>
              {active.rule}
            </p>
            {active.held && (
              <p className="mt-3 rounded border border-[#ebd7bd] bg-flag-soft px-3 py-2 text-[13px] leading-relaxed text-flag">
                <strong>Quiet hours.</strong> {active.held}
              </p>
            )}
          </div>

          <p className="mt-4 border-l-2 border-line pl-3.5 text-[13.5px] leading-relaxed text-muted">
            {cohort.principle}
          </p>
        </div>
      </div>
    </div>
  );
}
