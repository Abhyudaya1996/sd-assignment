"use client";

import { useState } from "react";

type Input = {
  key: string;
  label: string;
  hint: string;
  step: number;
  min: number;
  max: number;
  suffix?: string;
};

const INPUTS: Input[] = [
  {
    key: "mau",
    label: "Monthly active users",
    hint: "Replace with the real figure. Default is deliberately conservative.",
    step: 1000,
    min: 1000,
    max: 2000000,
  },
  {
    key: "matchDayShare",
    label: "Share who open on match days",
    hint: "The only users who ever see the feed.",
    step: 5,
    min: 5,
    max: 100,
    suffix: "%",
  },
  {
    key: "sessions",
    label: "Match-day sessions per user per month",
    hint: "How often a match-day user comes back in a month.",
    step: 1,
    min: 1,
    max: 40,
  },
  {
    key: "screens",
    label: "Feed screens viewed per session",
    hint: "A screen is roughly one scroll depth of feed items.",
    step: 1,
    min: 1,
    max: 20,
  },
  {
    key: "slots",
    label: "Ad slots per feed screen",
    hint: "Held at 1 on purpose. See the guardrail below.",
    step: 1,
    min: 0,
    max: 4,
  },
  {
    key: "fill",
    label: "Fill rate",
    hint: "Share of slots programmatic actually fills.",
    step: 5,
    min: 10,
    max: 100,
    suffix: "%",
  },
  {
    key: "ecpm",
    label: "eCPM",
    hint: "Revenue per thousand impressions, in rupees.",
    step: 5,
    min: 5,
    max: 500,
    suffix: "₹",
  },
];

const SCENARIOS: Record<string, Record<string, number>> = {
  Conservative: {
    mau: 10000,
    matchDayShare: 30,
    sessions: 5,
    screens: 2,
    slots: 1,
    fill: 55,
    ecpm: 25,
  },
  Realistic: {
    mau: 10000,
    matchDayShare: 40,
    sessions: 8,
    screens: 3,
    slots: 1,
    fill: 70,
    ecpm: 40,
  },
  Aggressive: {
    mau: 10000,
    matchDayShare: 55,
    sessions: 12,
    screens: 5,
    slots: 2,
    fill: 85,
    ecpm: 65,
  },
};

const DEFAULTS = SCENARIOS.Realistic;

function inr(n: number) {
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(2)} Cr`;
  if (n >= 100000) return `₹${(n / 100000).toFixed(2)} L`;
  return `₹${Math.round(n).toLocaleString("en-IN")}`;
}

function compute(v: Record<string, number>) {
  const matchDayUsers = v.mau * (v.matchDayShare / 100);
  const sessions = matchDayUsers * v.sessions;
  const screens = sessions * v.screens;
  const slots = screens * v.slots;
  const impressions = slots * (v.fill / 100);
  const monthly = (impressions / 1000) * v.ecpm;
  return {
    matchDayUsers,
    sessions,
    impressions,
    monthly,
    annual: monthly * 12,
  };
}

export default function RevenueModel() {
  const [v, setV] = useState<Record<string, number>>(DEFAULTS);
  const [scenario, setScenario] = useState("Realistic");
  const r = compute(v);

  const set = (key: string, raw: number, i: Input) => {
    setScenario("Custom");
    setV((prev) => ({
      ...prev,
      [key]: Math.max(i.min, Math.min(i.max, isNaN(raw) ? i.min : raw)),
    }));
  };

  const applyScenario = (name: string) => {
    setScenario(name);
    // MAU is the one input a scenario should not overwrite, since it is a fact
    // about the business rather than an optimism setting.
    setV((prev) => ({ ...SCENARIOS[name], mau: prev.mau }));
  };

  // same model, three different scales, so the shape of the curve is visible
  const scales = [10000, 100000, 500000].map((mau) => ({
    mau,
    ...compute({ ...v, mau }),
  }));

  return (
    <div className="mt-5 overflow-hidden rounded-xl border border-line">
      <div className="grid lg:grid-cols-[1fr_260px]">
        {/* inputs */}
        <div className="border-b border-line p-5 lg:border-b-0 lg:border-r">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-faint">
            Scenario
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {["Conservative", "Realistic", "Aggressive"].map((s) => (
              <button
                key={s}
                onClick={() => applyScenario(s)}
                aria-pressed={scenario === s}
                className={`rounded-md border px-3 py-1.5 text-[12.5px] font-medium transition-colors duration-150 ${
                  scenario === s
                    ? "border-ink bg-ink text-white"
                    : "border-line bg-white text-body hover:bg-shell"
                }`}
              >
                {s}
              </button>
            ))}
            {scenario === "Custom" && (
              <span className="rounded-md border border-dashed border-line px-3 py-1.5 text-[12.5px] text-faint">
                Custom
              </span>
            )}
          </div>

          <div className="mt-5 flex items-center justify-between">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-faint">
              Assumptions, all editable
            </p>
            <button
              onClick={() => {
                setV(DEFAULTS);
                setScenario("Realistic");
              }}
              className="rounded border border-line px-2 py-1 text-[11.5px] text-muted transition-colors hover:bg-block hover:text-ink"
            >
              Reset
            </button>
          </div>

          <div className="mt-2 divide-y divide-line-soft">
            {INPUTS.map((i) => (
              <div key={i.key} className="py-3 first:pt-1">
                <div className="flex items-baseline gap-4">
                  <label
                    htmlFor={`in-${i.key}`}
                    className="min-w-0 flex-1 text-[13.5px] font-medium text-ink"
                  >
                    {i.label}
                  </label>
                  <div className="flex shrink-0 items-center gap-1">
                    {i.suffix === "₹" && (
                      <span className="text-[13px] text-faint">₹</span>
                    )}
                    <input
                      id={`in-${i.key}`}
                      type="number"
                      value={v[i.key]}
                      step={i.step}
                      min={i.min}
                      max={i.max}
                      onChange={(e) => set(i.key, Number(e.target.value), i)}
                      className="w-[88px] rounded-md border border-line bg-white px-2.5 py-1 text-right text-[13.5px] tabular-nums text-ink outline-none transition-colors focus:border-accent"
                    />
                    {i.suffix === "%" && (
                      <span className="text-[13px] text-faint">%</span>
                    )}
                  </div>
                </div>
                <input
                  type="range"
                  aria-label={`${i.label} slider`}
                  value={v[i.key]}
                  step={i.step}
                  min={i.min}
                  max={i.max}
                  onChange={(e) => set(i.key, Number(e.target.value), i)}
                  className="mt-2 h-1 w-full cursor-pointer appearance-none rounded-full bg-line accent-accent"
                />
                <p className="mt-1 text-[12px] leading-snug text-faint">
                  {i.hint}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-4 rounded-md border border-line bg-shell px-3.5 py-2.5 font-mono text-[12px] leading-relaxed text-muted">
            impressions = MAU × match-day share × sessions × screens × slots ×
            fill
            <br />
            revenue = impressions ÷ 1000 × eCPM
          </p>
        </div>

        {/* output */}
        <div className="bg-shell p-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-faint">
            Result
          </p>

          <div className="mt-3 space-y-2.5">
            <div>
              <p className="text-[12px] text-faint">Match-day users</p>
              <p className="text-[16px] font-semibold tabular-nums text-ink">
                {Math.round(r.matchDayUsers).toLocaleString("en-IN")}
              </p>
            </div>
            <div>
              <p className="text-[12px] text-faint">Ad impressions per month</p>
              <p className="text-[16px] font-semibold tabular-nums text-ink">
                {Math.round(r.impressions).toLocaleString("en-IN")}
              </p>
            </div>
            <div className="rounded-lg border border-line bg-white px-3.5 py-3">
              <p className="text-[12px] text-faint">Revenue per month</p>
              <p className="mt-0.5 text-[26px] font-bold leading-none tracking-tight text-ink">
                {inr(r.monthly)}
              </p>
              <p className="mt-2 text-[12.5px] text-muted">
                {inr(r.annual)} per year
              </p>
            </div>
          </div>

          <div className="mt-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-faint">
              Same model, three scales
            </p>
            <div className="mt-2 space-y-1.5">
              {scales.map((s) => (
                <div
                  key={s.mau}
                  className="flex items-baseline justify-between gap-2 border-b border-line-soft pb-1.5 text-[13px] last:border-0"
                >
                  <span className="tabular-nums text-muted">
                    {s.mau.toLocaleString("en-IN")} MAU
                  </span>
                  <span className="font-medium tabular-nums text-ink">
                    {inr(s.annual)}
                    <span className="ml-1 text-[11.5px] font-normal text-faint">
                      /yr
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
