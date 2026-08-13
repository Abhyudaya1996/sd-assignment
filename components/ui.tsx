import type { ReactNode } from "react";
import Link from "next/link";
import Reveal from "./Reveal";
import {
  IconInfo,
  IconWarn,
  IconCheck,
  IconTarget,
  IconQuestion,
  IconArrow,
  PART_ICONS,
} from "./icons";

/* ================= page shell ================= */

export function Article({ children }: { children: ReactNode }) {
  return (
    <main className="mx-auto w-full max-w-[780px] px-5 py-12 sm:px-10 sm:py-16">
      <article>{children}</article>
    </main>
  );
}

/* ================= part header ================= */

export function PartHeader({
  href,
  part,
  title,
  brief,
}: {
  href: string;
  part: string;
  title: string;
  brief: string;
}) {
  const Icon = PART_ICONS[href] ?? IconInfo;
  return (
    <header className="rise">
      <Icon className="h-11 w-11 text-ink" strokeWidth={1.25} />
      <p className="mt-5 text-[12px] font-semibold uppercase tracking-[0.1em] text-faint">
        {part}
      </p>
      <h1 className="mt-2 text-[2.35rem] font-bold leading-[1.15] tracking-[-0.02em] text-ink sm:text-[2.75rem]">
        {title}
      </h1>
      <details className="group mt-6 rounded-md border border-line bg-shell">
        <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-3 text-[13.5px] font-medium text-muted transition-colors hover:text-ink">
          <svg
            viewBox="0 0 24 24"
            className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-open:rotate-90"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="m9 6 6 6-6 6" />
          </svg>
          What the brief asked for
        </summary>
        <p className="border-t border-line px-4 py-3 text-[14px] leading-relaxed text-muted">
          {brief}
        </p>
      </details>
    </header>
  );
}

/* ================= problem / answer / detail ================= */

export function Problem({ children }: { children: ReactNode }) {
  return (
    <Reveal>
      <section className="mt-10">
        <div className="flex items-center gap-2">
          <IconQuestion className="h-4 w-4 text-faint" />
          <h2 className="text-[12px] font-semibold uppercase tracking-[0.1em] text-faint">
            The problem
          </h2>
        </div>
        <div className="doc mt-3 text-[17px] leading-[1.7] text-ink">
          {children}
        </div>
      </section>
    </Reveal>
  );
}

export function Answer({
  points,
  children,
}: {
  points?: ReactNode[];
  children?: ReactNode;
}) {
  return (
    <Reveal>
      <section className="mt-8 rounded-lg border border-line bg-block p-6 sm:p-7">
        <div className="flex items-center gap-2">
          <IconCheck className="h-4 w-4 text-good" />
          <h2 className="text-[12px] font-semibold uppercase tracking-[0.1em] text-good">
            My answer, up front
          </h2>
        </div>
        {children && <div className="doc mt-3">{children}</div>}
        {points && (
          <ol className="mt-4 space-y-3">
            {points.map((p, i) => (
              <li key={i} className="flex gap-3 text-[15.5px] leading-relaxed">
                <span className="mt-[3px] flex h-[19px] w-[19px] shrink-0 items-center justify-center rounded-full bg-ink text-[11px] font-semibold text-white">
                  {i + 1}
                </span>
                <span>{p}</span>
              </li>
            ))}
          </ol>
        )}
      </section>
    </Reveal>
  );
}

export function DetailStart({ note }: { note?: string }) {
  return (
    <Reveal>
      <div className="mt-14 flex items-center gap-3">
        <h2 className="text-[12px] font-semibold uppercase tracking-[0.1em] text-faint">
          The detail
        </h2>
        <span className="h-px flex-1 bg-line" />
      </div>
      {note && (
        <p className="mt-2 text-[13.5px] leading-relaxed text-faint">{note}</p>
      )}
    </Reveal>
  );
}

/* ================= sections ================= */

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
      <section id={id} className="mt-10 scroll-mt-24">
        <h3 className="flex items-baseline gap-2.5 text-[1.2rem] font-semibold leading-snug tracking-[-0.01em] text-ink">
          {n && (
            <span className="shrink-0 text-[14px] font-medium tabular-nums text-faint">
              {n}
            </span>
          )}
          {title}
        </h3>
        <div className="doc mt-3">{children}</div>
      </section>
    </Reveal>
  );
}

export function Sub({ children }: { children: ReactNode }) {
  return (
    <h4 className="mt-7 mb-2 text-[15px] font-semibold tracking-[-0.01em] text-ink">
      {children}
    </h4>
  );
}

/* ================= callout ================= */

const TONES = {
  neutral: {
    box: "border-line bg-block",
    icon: "text-muted",
    label: "text-muted",
    Icon: IconInfo,
  },
  accent: {
    box: "border-[#cfe3f8] bg-accent-soft",
    icon: "text-accent",
    label: "text-accent",
    Icon: IconTarget,
  },
  flag: {
    box: "border-[#ebd7bd] bg-flag-soft",
    icon: "text-flag",
    label: "text-flag",
    Icon: IconWarn,
  },
  good: {
    box: "border-[#c9e3d6] bg-good-soft",
    icon: "text-good",
    label: "text-good",
    Icon: IconCheck,
  },
} as const;

export function Callout({
  label,
  tone = "neutral",
  children,
}: {
  label?: string;
  tone?: keyof typeof TONES;
  children: ReactNode;
}) {
  const t = TONES[tone];
  const Icon = t.Icon;
  return (
    <div className={`my-5 flex gap-3.5 rounded-md border px-4 py-3.5 ${t.box}`}>
      <Icon className={`mt-[3px] h-[18px] w-[18px] shrink-0 ${t.icon}`} />
      <div className="min-w-0">
        {label && (
          <p
            className={`mb-1 text-[11.5px] font-semibold uppercase tracking-[0.08em] ${t.label}`}
          >
            {label}
          </p>
        )}
        <div className="text-[15px] leading-relaxed [&>p+p]:mt-2.5">
          {children}
        </div>
      </div>
    </div>
  );
}

/* ================= lists ================= */

export function List({
  children,
  ordered = false,
}: {
  children: ReactNode;
  ordered?: boolean;
}) {
  const cls =
    "mt-3 space-y-2 text-[15.5px] leading-relaxed marker:text-faint " +
    (ordered ? "list-decimal pl-5" : "list-disc pl-5");
  return ordered ? (
    <ol className={cls}>{children}</ol>
  ) : (
    <ul className={cls}>{children}</ul>
  );
}

/* ================= table ================= */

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
    <figure className="my-5">
      <div className="table-scroll rounded-md border border-line">
        <table className="w-full border-collapse text-[13.5px]">
          <thead>
            <tr className="bg-shell">
              {head.map((h, i) => (
                <th
                  key={i}
                  scope="col"
                  className={`whitespace-nowrap border-b border-line px-3.5 py-2.5 font-semibold text-ink ${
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
                className={`border-b border-line-soft transition-colors duration-150 last:border-0 hover:bg-shell ${
                  highlight.includes(r) ? "bg-accent-soft" : ""
                }`}
              >
                {row.map((cell, c) => (
                  <td
                    key={c}
                    className={`px-3.5 py-2.5 align-top leading-relaxed ${
                      align[c] === "right"
                        ? "whitespace-nowrap text-right tabular-nums"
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
        <figcaption className="mt-2 text-[12.5px] leading-relaxed text-faint">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/* ================= ranked pick card ================= */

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
      <div className="mt-5 rounded-lg border border-line p-5 transition-colors duration-200 hover:border-faint sm:p-6">
        <div className="flex items-center gap-3">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink text-[12px] font-semibold text-white">
            {rank}
          </span>
          <h4 className="text-[1.05rem] font-semibold leading-snug tracking-[-0.01em] text-ink">
            {title}
          </h4>
        </div>
        <div className="doc mt-3">{children}</div>
        <dl className="mt-5 grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2">
          <div className="bg-shell px-4 py-3">
            <dt className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-faint">
              Primary metric
            </dt>
            <dd className="mt-1 text-[14px] leading-relaxed text-body">
              {metric}
            </dd>
          </div>
          <div className="bg-shell px-4 py-3">
            <dt className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-flag">
              Risk
            </dt>
            <dd className="mt-1 text-[14px] leading-relaxed text-body">
              {risk}
            </dd>
          </div>
        </dl>
      </div>
    </Reveal>
  );
}

/* ================= prev / next ================= */

export function PageNav({
  prev,
  next,
}: {
  prev?: { href: string; label: string };
  next?: { href: string; label: string };
}) {
  return (
    <nav className="mt-16 flex items-stretch gap-3 border-t border-line pt-6">
      {prev ? (
        <Link
          href={prev.href}
          className="flex-1 rounded-md border border-line px-4 py-3 transition-colors duration-200 hover:bg-shell"
        >
          <span className="text-[11.5px] uppercase tracking-[0.08em] text-faint">
            Previous
          </span>
          <span className="mt-0.5 block text-[14.5px] font-medium text-ink">
            {prev.label}
          </span>
        </Link>
      ) : (
        <span className="flex-1" />
      )}
      {next ? (
        <Link
          href={next.href}
          className="group flex-1 rounded-md border border-line px-4 py-3 text-right transition-colors duration-200 hover:bg-shell"
        >
          <span className="text-[11.5px] uppercase tracking-[0.08em] text-faint">
            Next
          </span>
          <span className="mt-0.5 flex items-center justify-end gap-1.5 text-[14.5px] font-medium text-ink">
            {next.label}
            <IconArrow className="h-3.5 w-3.5 text-faint transition-transform duration-200 group-hover:translate-x-0.5" />
          </span>
        </Link>
      ) : (
        <span className="flex-1" />
      )}
    </nav>
  );
}
