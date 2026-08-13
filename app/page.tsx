import Link from "next/link";
import { PARTS } from "@/lib/nav";
import Reveal from "@/components/Reveal";

export default function Home() {
  return (
    <main>
      {/* ---------- hero ---------- */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-28">
          <p
            className="rise text-[11px] font-medium uppercase tracking-[0.18em] text-accent"
            style={{ animationDelay: "0ms" }}
          >
            Product Manager — Sportsdunia (SD Live)
          </p>

          <h1
            className="rise mt-5 max-w-3xl font-serif text-[2.5rem] leading-[1.1] tracking-tight text-ink sm:text-[3.4rem]"
            style={{ animationDelay: "80ms" }}
          >
            Abhyudaya Singh
          </h1>

          <p
            className="rise mt-6 max-w-2xl text-[1.15rem] leading-relaxed text-body sm:text-[1.25rem]"
            style={{ animationDelay: "160ms" }}
          >
            Product Manager with 4+ years building consumer fintech products —
            owning strategy end to end, from discovery and GTM through
            experimentation and funnel work.
          </p>

          <p
            className="rise mt-5 max-w-2xl text-[15.5px] leading-relaxed text-muted"
            style={{ animationDelay: "240ms" }}
          >
            This site presents my written submission for the SD Live Product
            Manager assignment — five parts, in the order they were set. It
            exists because the answers run long, and a founder should be able to
            jump straight to the part he wants to push on rather than scroll
            through a document to find it.
          </p>

          <div
            className="rise mt-9 flex flex-wrap items-center gap-3"
            style={{ animationDelay: "320ms" }}
          >
            <Link
              href="/prioritisation"
              className="rounded-lg bg-ink px-5 py-2.5 text-[14.5px] font-medium text-white transition-all duration-200 hover:bg-accent hover:shadow-[0_8px_20px_-8px_rgba(29,78,216,0.6)]"
            >
              Start with Part A →
            </Link>
            <a
              href="mailto:singh.abhyudaya1996@gmail.com"
              className="rounded-lg border border-line px-5 py-2.5 text-[14.5px] font-medium text-ink transition-colors duration-200 hover:border-faint hover:bg-surface"
            >
              Get in touch
            </a>
          </div>
        </div>
      </section>

      {/* ---------- the five parts ---------- */}
      <section className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
        <Reveal>
          <h2 className="font-serif text-[1.6rem] tracking-tight text-ink">
            The submission
          </h2>
          <p className="mt-2 max-w-2xl text-[15.5px] leading-relaxed text-muted">
            Every part is anchored to the same stated objective: increase
            engagement, measured primarily by D30 retention, then match-day DAU,
            then MAU — in that order.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
          {PARTS.map((item, i) => (
            <Reveal key={item.href} delay={i * 60}>
              <Link
                href={item.href}
                className="group flex h-full flex-col bg-white p-6 transition-colors duration-200 hover:bg-surface"
              >
                <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-faint transition-colors group-hover:text-accent">
                  {item.part}
                </span>
                <span className="mt-2 font-serif text-[1.3rem] leading-snug tracking-tight text-ink">
                  {item.label}
                </span>
                <span className="mt-2 text-[14.5px] leading-relaxed text-muted">
                  {item.blurb}
                </span>
                <span className="mt-4 text-[13.5px] font-medium text-accent opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  Read →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- about ---------- */}
      <section className="border-t border-line bg-surface">
        <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
          <Reveal>
            <h2 className="font-serif text-[1.6rem] tracking-tight text-ink">
              About the candidate
            </h2>
          </Reveal>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            <Reveal>
              <div className="prose-doc text-[15.5px]">
                <p>
                  I&apos;m an Assistant Manager — Product Management at
                  CashKaro (BankKaro) in Gurugram, where I own end-to-end
                  product strategy for Great.Cards, a credit card discovery
                  platform: discovery, GTM, roadmap, experimentation and funnel
                  optimisation.
                </p>
                <p>
                  I built India&apos;s first spend-based credit card
                  recommendation engine — mapping user spend to card rewards and
                  eligibility rules — which drove a 25% increase in applications
                  and 66L+ in revenue across a four-month pilot with zero
                  marketing spend. I also built Agent BankKaro, a B2B2C platform
                  that onboarded 2,000+ offline agents and doubled lead
                  conversion from 6% to 12%.
                </p>
                <p>
                  Day to day that means the same work this role describes:
                  owning a roadmap, writing specs engineers can build from,
                  defining event tracking and funnels, running experiments, and
                  leading a six-person cross-functional team on a weekly
                  reporting cadence. I&apos;ve owned API integrations with SBI
                  and Axis end to end, including failure handling and status
                  tracking — real-time, high-stakes flows where reliability is
                  the product.
                </p>
                <p>
                  I should be straight about the one gap: my domain has been
                  fintech, not sports tech. What I&apos;d bring instead is
                  experience with event-driven products where latency, data
                  accuracy and trust decide whether users come back — and a
                  habit of building working prototypes myself rather than
                  waiting for capacity.
                </p>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <dl className="space-y-5 rounded-xl border border-line bg-white p-6 text-[14.5px]">
                <div>
                  <dt className="text-[11px] font-medium uppercase tracking-[0.14em] text-faint">
                    Current
                  </dt>
                  <dd className="mt-1.5 text-ink">
                    Assistant Manager, Product Management
                    <span className="block text-muted">
                      CashKaro (BankKaro) · Aug 2022 – present
                    </span>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-medium uppercase tracking-[0.14em] text-faint">
                    Experience
                  </dt>
                  <dd className="mt-1.5 text-body">
                    4+ years in product management, consumer-facing
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-medium uppercase tracking-[0.14em] text-faint">
                    Location
                  </dt>
                  <dd className="mt-1.5 text-body">Gurugram, Haryana</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-medium uppercase tracking-[0.14em] text-faint">
                    Analytics &amp; tools
                  </dt>
                  <dd className="mt-1.5 text-body">
                    Mixpanel, CleverTap, SQL, Power Query, Figma, Jira
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-medium uppercase tracking-[0.14em] text-faint">
                    Contact
                  </dt>
                  <dd className="mt-1.5">
                    <a
                      href="mailto:singh.abhyudaya1996@gmail.com"
                      className="text-accent transition-opacity hover:opacity-70"
                    >
                      singh.abhyudaya1996@gmail.com
                    </a>
                    <span className="block text-muted">+91 82992 07828</span>
                    <a
                      href="https://linkedin.com/in/abhyudayasinghpm"
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 block text-accent transition-opacity hover:opacity-70"
                    >
                      linkedin.com/in/abhyudayasinghpm
                    </a>
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
