import Link from "next/link";
import { PARTS } from "@/lib/nav";
import Reveal from "@/components/Reveal";
import {
  PART_ICONS,
  IconArrow,
  IconMail,
  IconPhone,
  IconLinkedIn,
  IconTarget,
} from "@/components/icons";

export default function Home() {
  return (
    <main>
      {/* ================= hero: the problem ================= */}
      <section className="mx-auto w-full max-w-[780px] px-5 pb-4 pt-14 sm:px-10 sm:pt-20">
        <p
          className="rise text-[12px] font-semibold uppercase tracking-[0.1em] text-faint"
          style={{ animationDelay: "0ms" }}
        >
          Product Manager assignment, Sportsdunia (SD Live)
        </p>

        <h1
          className="rise mt-4 text-[2.4rem] font-bold leading-[1.12] tracking-[-0.025em] text-ink sm:text-[3.1rem]"
          style={{ animationDelay: "70ms" }}
        >
          A live scores app is easy to open on a match day. The problem is every
          other day.
        </h1>

        <div
          className="rise doc mt-6 text-[17px] leading-[1.7]"
          style={{ animationDelay: "140ms" }}
        >
          <p>
            Match days bring people in on their own. A big tournament brings a
            wave of installs with them. Neither is the hard part. The hard part is
            whether a user who installed during a tournament is still opening the
            app thirty days later, on a Tuesday, when their team is not playing.
          </p>
          <p>
            That is the gap this submission works on. Every one of the five parts
            below is answered against the same stated objective, and where my
            answer departs from what a framework or a score suggests, I have said
            so rather than quietly picking the convenient number.
          </p>
        </div>

        <div
          className="rise mt-7 flex items-start gap-3 rounded-lg border border-line bg-block p-5"
          style={{ animationDelay: "210ms" }}
        >
          <IconTarget className="mt-0.5 h-[18px] w-[18px] shrink-0 text-accent" />
          <div>
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-accent">
              The goal everything here is measured against
            </p>
            <p className="mt-1.5 text-[15.5px] leading-relaxed text-ink">
              Increase engagement, measured primarily by{" "}
              <strong>D30 retention</strong>, then <strong>match-day DAU</strong>
              , then <strong>MAU</strong>, in that order.
            </p>
          </div>
        </div>

        <div
          className="rise mt-7 rounded-lg border border-line bg-white p-5"
          style={{ animationDelay: "240ms" }}
        >
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-faint">
            How this was made
          </p>
          <p className="mt-1.5 text-[14.5px] leading-relaxed text-body">
            I used AI to draft prose, build this site, and argue against my own
            reasoning. The judgement is mine: the rankings, the two places I
            overrode my own framework, the decision to show that the revenue case
            does not work, and the call to put an idea that is not on the roadmap
            in front of you. I build with these tools daily and would rather say
            so than have you wonder.
          </p>
        </div>

        <div
          className="rise mt-6 flex flex-wrap items-center gap-2.5"
          style={{ animationDelay: "300ms" }}
        >
          <Link
            href="/prioritisation"
            className="group flex items-center gap-2 rounded-md bg-ink px-4 py-2.5 text-[14.5px] font-medium text-white transition-colors duration-200 hover:bg-accent"
          >
            Prioritisation
            <IconArrow className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
          <a
            href="#about"
            className="rounded-md border border-line px-4 py-2.5 text-[14.5px] font-medium text-ink transition-colors duration-200 hover:bg-shell"
          >
            Get in touch
          </a>
        </div>
      </section>

      {/* ================= the five parts ================= */}
      <section className="mx-auto w-full max-w-[780px] px-5 py-14 sm:px-10 sm:py-16">
        <Reveal>
          <h2 className="text-[12px] font-semibold uppercase tracking-[0.1em] text-faint">
            The submission
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-muted">
            Five parts, in the order they were set. Each one opens with the
            problem and my answer, then the working behind it.
          </p>
        </Reveal>

        <div className="mt-6 divide-y divide-line border-y border-line">
          {PARTS.map((item, i) => {
            const Icon = PART_ICONS[item.href];
            return (
              <Reveal key={item.href} delay={i * 45}>
                <Link
                  href={item.href}
                  className="group flex items-start gap-4 py-4 transition-colors duration-150 hover:bg-shell sm:px-2"
                >
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-line bg-white text-muted transition-colors duration-200 group-hover:border-faint group-hover:text-ink">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="text-[15.5px] font-semibold tracking-[-0.01em] text-ink">
                      {item.label}
                    </span>
                    <span className="mt-1 block text-[14.5px] leading-relaxed text-muted">
                      {item.blurb}
                    </span>
                  </span>
                  <IconArrow className="mt-3 h-4 w-4 shrink-0 text-line transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-muted" />
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ================= about me ================= */}
      <section
        id="about"
        className="scroll-mt-20 border-t border-line bg-shell"
      >
        <div className="mx-auto w-full max-w-[780px] px-5 py-14 sm:px-10 sm:py-16">
          <Reveal>
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.1em] text-faint">
              About me
            </h2>
            <h3 className="mt-2 text-[1.9rem] font-bold leading-tight tracking-[-0.02em] text-ink">
              Abhyudaya Singh
            </h3>
            <p className="mt-1.5 text-[15px] text-muted">
              Product Manager, consumer fintech. Gurugram, Haryana.
            </p>
          </Reveal>

          <Reveal delay={60}>
            <div className="doc mt-6">
              <p>
                I am an Assistant Manager, Product Management at CashKaro
                (BankKaro), where I own end to end product strategy for
                Great.Cards, a credit card discovery platform. That covers
                discovery, GTM, roadmap, experimentation and funnel
                optimisation.
              </p>
              <p>
                I built India&apos;s first spend based credit card recommendation
                engine, mapping user spend to card rewards and eligibility rules.
                It drove a 25% increase in applications and 66L+ in revenue
                across a four month pilot with zero marketing spend. I also built
                Agent BankKaro, a B2B2C platform that onboarded 2,000+ offline
                agents and took lead conversion from 6% to 12%.
              </p>
              <p>
                Day to day the work looks like what this role describes: owning a
                roadmap, writing specs engineers can build from, defining event
                tracking and funnels, running experiments, and leading a six
                person cross functional team on a weekly reporting cadence. I
                owned the SBI and Axis API integrations end to end, including
                status tracking and failure handling, which is the kind of real
                time flow where reliability is the product rather than a feature
                of it.
              </p>
              <p>
                I should be straight about the one gap. My domain has been
                fintech, not sports tech. What I bring instead is experience with
                event driven products where latency, data accuracy and trust
                decide whether someone comes back, and a habit of building
                working prototypes myself rather than waiting for capacity.
              </p>
            </div>
          </Reveal>

          <Reveal delay={110}>
            <div className="mt-8 flex flex-wrap gap-2.5">
              <a
                href="mailto:singh.abhyudaya1996@gmail.com"
                className="flex items-center gap-2 rounded-md bg-ink px-4 py-2.5 text-[14px] font-medium text-white transition-colors duration-200 hover:bg-accent"
              >
                <IconMail className="h-4 w-4" />
                singh.abhyudaya1996@gmail.com
              </a>
              <a
                href="tel:+918299207828"
                className="flex items-center gap-2 rounded-md border border-line bg-white px-4 py-2.5 text-[14px] font-medium text-ink transition-colors duration-200 hover:border-faint"
              >
                <IconPhone className="h-4 w-4 text-muted" />
                +91 82992 07828
              </a>
              <a
                href="https://linkedin.com/in/abhyudayasinghpm"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-md border border-line bg-white px-4 py-2.5 text-[14px] font-medium text-ink transition-colors duration-200 hover:border-faint"
              >
                <IconLinkedIn className="h-4 w-4 text-muted" />
                LinkedIn
              </a>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <dl className="mt-8 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3">
              {[
                {
                  k: "Experience",
                  v: "4+ years in product management, consumer facing",
                },
                {
                  k: "Analytics and tools",
                  v: "Mixpanel, CleverTap, SQL, Power Query, Figma, Jira",
                },
                {
                  k: "Domain",
                  v: "Credit eligibility, decisioning, bank API integration, B2B2C",
                },
              ].map((item) => (
                <div key={item.k} className="bg-white px-4 py-4">
                  <dt className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-faint">
                    {item.k}
                  </dt>
                  <dd className="mt-1.5 text-[14px] leading-relaxed text-body">
                    {item.v}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
