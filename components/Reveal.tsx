import type { ReactNode } from "react";

/**
 * Layout passthrough for body content.
 *
 * This used to fade each block in as it scrolled into view. It no longer
 * animates anything, on purpose. Two earlier versions gated visibility on
 * something firing, an IntersectionObserver callback and then a scroll
 * position check, and in both cases a section could end up stuck at opacity 0
 * with no way to recover. On a page whose only job is to be read, body content
 * must have no hidden resting state at all.
 *
 * Entrance animation now lives only on above-the-fold headers, where it is
 * seen and cannot hide anything the reader needs. The `delay` prop is kept so
 * call sites do not have to change.
 */
export default function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return className ? <div className={className}>{children}</div> : <>{children}</>;
}
