import type { ReactNode } from "react";
import Reveal from "./Reveal";

/* ---------- page + section scaffolding ---------- */

export function PartHeader({
  part,
  title,
  brief,
  meta,
}: {
  part: string;
  title: string;
  brief: string;
  meta?: string;
}) {
  return (
    <header className="rise border-b border-line pb-10">
      <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
        {part}
      </p>
      <h1 className="mt-3 font-serif text-[2.1rem] leading-[1.15] tracking-tight text-ink sm:text-[2.6rem]">
        {title}
      </h1>
      {meta && <p className="mt-3 text-sm text-muted">{meta}</p>}
      <div className="mt-7 rounded-lg border border-line bg-surface px-5 py-4">
        <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-faint">
          What the brief asked
        </p>
        <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{brief}</p>
      </div>
    </header>
  );
}

export function Section({
  n,
  title,
  id,
  children,
}: {
  n?: string;
  title: string;
  id?: string;
  children: ReactNode;
}) {
  return (
    <Reveal>
      <section id={id} className="scroll-mt-28 border-t border-line-soft pt-10">
        <h2 className="flex items-baseline gap-3 font-serif text-[1.5rem] leading-snug tracking-tight text-ink">
          {n && (
            <span className="shrink-0 text-sm font-sans font-medium text-faint tabular-nums">
              {n}
            </span>
          )}
          {title}
        </h2>
        <div className="prose-doc mt-4">{children}</div>
      </section>
    </Reveal>
  );
}

export function Sub({ children }: { children: ReactNode }) {
  return (
    <h3 className="mt-8 mb-3 text-[15px] font-semibold tracking-tight text-ink">
      {children}
    </h3>
  );
}

/* ---------- callouts ---------- */

export function Note({
  label,
  tone = "neutral",
  children,
}: {
  label?: string;
  tone?: "neutral" | "accent" | "flag";
  children: ReactNode;
}) {
  const tones = {
    neutral: "border-line bg-surface",
    accent: "border-[#c7d7fe] bg-accent-soft",
    flag: "border-[#fcd9a0] bg-flag-soft",
  } as const;

  const labelTones = {
    neutral: "text-faint",
    accent: "text-accent",
    flag: "text-flag",
  } as const;

  return (
    <div className={`my-6 rounded-lg border px-5 py-4 ${tones[tone]}`}>
      {label && (
        <p
          className={`mb-2 text-[11px] font-medium uppercase tracking-[0.14em] ${labelTones[tone]}`}
        >
          {label}
        </p>
      )}
      <div className="text-[15px] leading-relaxed [&>p+p]:mt-3">{children}</div>
    </div>
  );
}

/* ---------- lists ---------- */

export function List({
  children,
  ordered = false,
}: {
  children: ReactNode;
  ordered?: boolean;
}) {
  const cls =
    "mt-3 space-y-2.5 text-[15.5px] leading-relaxed marker:text-faint " +
    (ordered ? "list-decimal pl-5" : "list-disc pl-5");
  return ordered ? (
    <ol className={cls}>{children}</ol>
  ) : (
    <ul className={cls}>{children}</ul>
  );
}

/* ---------- tables ---------- */

type Align = "left" | "right";

export function Table({
  head,
  rows,
  align = [],
  highlight = [],
  caption,
}: {
  head: string[];
  rows: ReactNode[][];
  align?: Align[];
  highlight?: number[];
  caption?: string;
}) {
  return (
    <figure className="my-6">
      <div className="table-scroll rounded-lg border border-line">
        <table className="w-full border-collapse text-[14px]">
          <thead>
            <tr className="bg-surface">
              {head.map((h, i) => (
                <th
                  key={i}
                  scope="col"
                  className={`whitespace-nowrap border-b border-line px-4 py-3 font-medium text-ink ${
                    align[i] === "right" ? "text-right" : "text-left"
                  }`}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr
                key={r}
                className={`border-b border-line-soft last:border-0 transition-colors duration-150 hover:bg-surface ${
                  highlight.includes(r) ? "bg-accent-soft/60" : ""
                }`}
              >
                {row.map((cell, c) => (
                  <td
                    key={c}
                    className={`px-4 py-3 align-top ${
                      align[c] === "right"
                        ? "text-right tabular-nums whitespace-nowrap"
                        : "text-left"
                    } ${c === 0 ? "text-ink" : "text-body"}`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-[13px] leading-relaxed text-faint">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/* ---------- the ranked recommendation blocks in Part A ---------- */

export function Pick({
  rank,
  title,
  metric,
  risk,
  children,
}: {
  rank: number;
  title: string;
  metric: ReactNode;
  risk: ReactNode;
  children: ReactNode;
}) {
  return (
    <Reveal>
      <div className="mt-6 rounded-xl border border-line bg-white p-6 transition-shadow duration-300 hover:shadow-[0_1px_3px_rgba(15,23,42,0.06),0_12px_28px_-12px_rgba(15,23,42,0.14)]">
        <div className="flex items-start gap-4">
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-[13px] font-semibold text-white">
            {rank}
          </span>
          <div className="min-w-0">
            <h3 className="font-serif text-[1.3rem] leading-snug tracking-tight text-ink">
              {title}
            </h3>
            <div className="prose-doc mt-3 text-[15.5px]">{children}</div>

            <dl className="mt-5 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
              <div className="bg-surface px-4 py-3.5">
                <dt className="text-[11px] font-medium uppercase tracking-[0.14em] text-faint">
                  Primary metric
                </dt>
                <dd className="mt-1.5 text-[14.5px] leading-relaxed text-body">
                  {metric}
                </dd>
              </div>
              <div className="bg-surface px-4 py-3.5">
                <dt className="text-[11px] font-medium uppercase tracking-[0.14em] text-flag">
                  Risk
                </dt>
                <dd className="mt-1.5 text-[14.5px] leading-relaxed text-body">
                  {risk}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

/* ---------- next / prev ---------- */

export function PageNav({
  prev,
  next,
}: {
  prev?: { href: string; label: string };
  next?: { href: string; label: string };
}) {
  return (
    <nav className="mt-16 flex items-stretch gap-4 border-t border-line pt-8">
      {prev ? (
        <a
          href={prev.href}
          className="group flex-1 rounded-lg border border-line px-5 py-4 transition-colors duration-200 hover:border-faint hover:bg-surface"
        >
          <span className="text-[11px] uppercase tracking-[0.14em] text-faint">
            Previous
          </span>
          <span className="mt-1 block text-[15px] font-medium text-ink">
            {prev.label}
          </span>
        </a>
      ) : (
        <span className="flex-1" />
      )}
      {next ? (
        <a
          href={next.href}
          className="group flex-1 rounded-lg border border-line px-5 py-4 text-right transition-colors duration-200 hover:border-faint hover:bg-surface"
        >
          <span className="text-[11px] uppercase tracking-[0.14em] text-faint">
            Next
          </span>
          <span className="mt-1 block text-[15px] font-medium text-ink">
            {next.label}
          </span>
        </a>
      ) : (
        <span className="flex-1" />
      )}
    </nav>
  );
}

export function Article({ children }: { children: ReactNode }) {
  return (
    <main className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
      <article className="space-y-10">{children}</article>
    </main>
  );
}
