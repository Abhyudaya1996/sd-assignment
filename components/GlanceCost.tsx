/**
 * Diagram, not a screenshot.
 *
 * The point of this figure is the step count, which is structurally true and
 * checkable by anyone holding both phones. It deliberately does not imitate
 * either app's real interface: a stylised diagram argues the mechanic honestly,
 * where a lifted screenshot would be claiming evidence I have not gathered.
 */

function Step({ n, label, muted }: { n: number; label: string; muted?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <span
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10.5px] font-semibold ${
          muted ? "bg-line text-muted" : "bg-ink text-white"
        }`}
      >
        {n}
      </span>
      <span className="text-[13px] leading-snug text-body">{label}</span>
    </div>
  );
}

function HomeScreen({ withWidget }: { withWidget: boolean }) {
  return (
    <div className="mx-auto w-[128px] rounded-[14px] border-[5px] border-[#1f1f1e] bg-[#1f1f1e]">
      <div className="rounded-[9px] bg-gradient-to-b from-[#3a4a63] to-[#26334a] px-2 pb-2.5 pt-2">
        <p className="text-center text-[13px] font-light leading-none text-white/90">
          9:41
        </p>

        {withWidget ? (
          <div className="mt-2 rounded-[7px] bg-white/90 px-1.5 py-1.5">
            <p className="text-[6px] font-semibold uppercase tracking-wide text-[#8b8a86]">
              Live
            </p>
            <p className="mt-0.5 text-[8px] font-bold leading-tight text-[#1d1d1b]">
              IND 148/4
            </p>
            <p className="text-[6.5px] leading-tight text-[#4a4945]">
              16.2 ov · need 37
            </p>
          </div>
        ) : (
          <div className="mt-2 rounded-[7px] border border-dashed border-white/25 px-1.5 py-3.5">
            <p className="text-center text-[6.5px] leading-tight text-white/45">
              no widget
            </p>
          </div>
        )}

        <div className="mt-2 grid grid-cols-4 gap-1">
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              className="aspect-square rounded-[3px] bg-white/20"
              aria-hidden
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function GlanceCost() {
  return (
    <figure className="my-6 overflow-hidden rounded-xl border border-line">
      <div className="grid sm:grid-cols-2">
        <div className="border-b border-line bg-shell p-5 sm:border-b-0 sm:border-r">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-good">
            Cricbuzz
          </p>
          <p className="mt-1 text-[14.5px] font-semibold text-ink">
            One step to the score
          </p>
          <div className="mt-4">
            <HomeScreen withWidget />
          </div>
          <div className="mt-4 space-y-2">
            <Step n={1} label="Pick up phone, read score" />
          </div>
          <p className="mt-4 border-t border-line pt-3 text-[12.5px] leading-relaxed text-muted">
            The score is already on the surface the user looks at dozens of times
            a day. No decision to open anything is ever made.
          </p>
        </div>

        <div className="p-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-flag">
            SD Live
          </p>
          <p className="mt-1 text-[14.5px] font-semibold text-ink">
            Five steps to the same score
          </p>
          <div className="mt-4">
            <HomeScreen withWidget={false} />
          </div>
          <div className="mt-4 space-y-2">
            <Step n={1} label="Pick up phone" muted />
            <Step n={2} label="Unlock" muted />
            <Step n={3} label="Find the app" muted />
            <Step n={4} label="Open and wait for load" muted />
            <Step n={5} label="Read score" />
          </div>
          <p className="mt-4 border-t border-line pt-3 text-[12.5px] leading-relaxed text-muted">
            Every step is a chance to not bother. The user has to decide the
            score is worth the effort before they find out what it is.
          </p>
        </div>
      </div>
      <figcaption className="border-t border-line bg-white px-5 py-3 text-[12.5px] leading-relaxed text-faint">
        Diagram, not a screenshot. It illustrates the step count, which is the
        mechanic being argued. Actual screenshots of both home screens would
        strengthen this and I would capture them before sending.
      </figcaption>
    </figure>
  );
}
