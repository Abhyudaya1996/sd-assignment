"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/nav";
import { PART_ICONS, IconInfo } from "@/components/icons";

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-0.5">
      <p className="px-3 pb-1.5 pt-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-faint">
        Submission
      </p>
      {NAV.map((item) => {
        const active = pathname === item.href;
        const Icon = PART_ICONS[item.href] ?? IconInfo;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={`group flex items-center gap-2.5 rounded-md px-3 py-[7px] text-[14px] transition-colors duration-150 ${
              active
                ? "bg-line-soft font-medium text-ink"
                : "text-muted hover:bg-line-soft hover:text-ink"
            }`}
          >
            <Icon
              className={`h-[17px] w-[17px] shrink-0 transition-colors ${
                active ? "text-ink" : "text-faint group-hover:text-muted"
              }`}
            />
            <span className="truncate">{item.label}</span>
            {item.part && (
              <span className="ml-auto shrink-0 text-[11px] tabular-nums text-faint">
                {item.part.replace("Part ", "")}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Never leave the drawer hanging open across a route change.
  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      {/* desktop rail */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[248px] flex-col border-r border-line bg-shell lg:flex">
        <div className="px-4 pb-3 pt-5">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-ink text-[11px] font-semibold text-white">
              AS
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[13.5px] font-medium text-ink">
                Abhyudaya Singh
              </span>
              <span className="block truncate text-[11.5px] text-faint">
                SD Live PM assignment
              </span>
            </span>
          </Link>
        </div>
        <div className="flex-1 overflow-y-auto px-2 pb-6">
          <NavList />
        </div>
        <div className="border-t border-line px-4 py-3">
          <a
            href="mailto:singh.abhyudaya1996@gmail.com"
            className="block truncate text-[12px] text-faint transition-colors hover:text-accent"
          >
            singh.abhyudaya1996@gmail.com
          </a>
        </div>
      </aside>

      {/* mobile bar */}
      <header className="sticky top-0 z-40 border-b border-line bg-white/90 backdrop-blur-md lg:hidden">
        <div className="flex h-14 items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-6.5 w-6.5 items-center justify-center rounded-md bg-ink px-1.5 py-1 text-[10.5px] font-semibold text-white">
              AS
            </span>
            <span className="text-[13.5px] font-medium text-ink">
              SD Live PM assignment
            </span>
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Toggle navigation"
            className="flex h-8 w-8 items-center justify-center rounded-md text-ink transition-colors hover:bg-line-soft"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
              {open ? (
                <path
                  d="M3 3l10 10M13 3L3 13"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  fill="none"
                />
              ) : (
                <path
                  d="M2 4.5h12M2 8h12M2 11.5h12"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  fill="none"
                />
              )}
            </svg>
          </button>
        </div>
        <div
          className={`overflow-hidden border-t border-line-soft transition-[max-height,opacity] duration-300 ease-out ${
            open ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="px-2 py-2">
            <NavList onNavigate={() => setOpen(false)} />
          </div>
        </div>
      </header>
    </>
  );
}
