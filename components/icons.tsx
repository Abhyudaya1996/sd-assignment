import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/* ---------- one per assignment part ---------- */

export function IconRank(p: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...p}>
      <path d="M4 18h3.5V9H4zM10.25 18h3.5V4h-3.5zM16.5 18H20v-6h-3.5z" />
      <path d="M3 21h18" />
    </svg>
  );
}

export function IconDoc(p: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...p}>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5M9 13h6M9 17h4" />
    </svg>
  );
}

export function IconDiagnose(p: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...p}>
      <path d="M3 20h18" />
      <path d="M4 15l4-5 3 3 4-6 3 4" />
      <circle cx="17" cy="16.5" r="3.2" />
      <path d="m19.4 18.8 1.9 1.9" />
    </svg>
  );
}

export function IconTeardown(p: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...p}>
      <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
      <rect x="8.5" y="6" width="7" height="4.5" rx="1" />
      <path d="M8.5 13.5h7M8.5 16.5h4.5" />
    </svg>
  );
}

export function IconGavel(p: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...p}>
      <path d="m13.5 4.5 6 6M16.5 1.5l6 6M15 6 6 15M18 9l-9 9" />
      <path d="m9.5 10.5 4 4" />
      <path d="M3 21h9" />
      <path d="m7.5 12.5-4 4a2.1 2.1 0 0 0 3 3l4-4" />
    </svg>
  );
}

export function IconBell(p: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...p}>
      <path d="M18 8.8a6 6 0 1 0-12 0c0 5.2-2 6.7-2 6.7h16s-2-1.5-2-6.7Z" />
      <path d="M13.7 19a2 2 0 0 1-3.4 0" />
    </svg>
  );
}

/* ---------- callouts and inline use ---------- */

export function IconInfo(p: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </svg>
  );
}

export function IconWarn(p: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...p}>
      <path d="M10.3 3.9 2.4 17.4A2 2 0 0 0 4.1 20.5h15.8a2 2 0 0 0 1.7-3.1L13.7 3.9a2 2 0 0 0-3.4 0Z" />
      <path d="M12 9.5v4M12 17h.01" />
    </svg>
  );
}

export function IconCheck(p: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12.2 2.4 2.4 4.6-4.9" />
    </svg>
  );
}

export function IconTarget(p: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...p}>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="1" />
    </svg>
  );
}

export function IconQuestion(p: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.6 9.4a2.5 2.5 0 1 1 3.3 2.4c-.6.2-.9.8-.9 1.4v.4M12 16.8h.01" />
    </svg>
  );
}

export function IconMail(p: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...p}>
      <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
      <path d="m3.5 7 7.4 5.3a2 2 0 0 0 2.2 0L20.5 7" />
    </svg>
  );
}

export function IconPhone(p: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...p}>
      <path d="M6.3 3.5h3l1.5 3.8-2 1.3a12 12 0 0 0 5.6 5.6l1.3-2 3.8 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.3 5.7a2 2 0 0 1 2-2.2Z" />
    </svg>
  );
}

export function IconLinkedIn(p: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...p}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M7.5 10.5V17M7.5 7.6v.01M11.5 17v-3.6a2.2 2.2 0 0 1 4.4 0V17" />
    </svg>
  );
}

export function IconArrow(p: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...p}>
      <path d="M4 12h15M13.5 6.5 20 12l-6.5 5.5" />
    </svg>
  );
}

/* ---------- part icon lookup ---------- */

export const PART_ICONS: Record<string, (p: P) => React.ReactElement> = {
  "/prioritisation": IconRank,
  "/live-feed-prd": IconDoc,
  "/retention-diagnosis": IconDiagnose,
  "/competitor-teardown": IconTeardown,
  "/notification-strategy": IconBell,
  "/auction-league": IconGavel,
};
