import { Link } from "react-router-dom";
import Reveal from "@/components/base/Reveal";

const findings = [
  "The line located and assessed before any number is quoted",
  "What we found, explained in plain language",
  "Repair and replacement laid out before work starts",
];

export default function Approach() {
  return (
    <section className="relative bg-ink text-white overflow-hidden">
      <div className="absolute inset-0 blueprint-grid-dark opacity-50 pointer-events-none"></div>
      <div className="absolute -top-24 -right-24 w-72 h-72 border border-brand/25 rounded-full pointer-events-none"></div>

      <div className="relative w-full px-5 md:px-8 lg:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <Reveal direction="right" className="lg:col-span-7">
            <div className="text-[11px] uppercase tracking-[0.28em] text-accent font-bold mb-4">The Assessment</div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl leading-[1.05] tracking-tight max-w-[26ch]">
              We find the problem before we quote the fix.
            </h2>

            <div className="mt-7 space-y-5 text-[15px] md:text-base text-white/65 leading-relaxed max-w-[58ch]">
              <p>
                Most drain and sewer line calls start with a symptom — a floor drain backing up, a tub that won't clear,
                water where there shouldn't be any. The cause is somewhere in the line, and it isn't always under the
                spot where the water shows up.
              </p>
              <p>
                Quoting a fix before the line has been located and assessed is guesswork with your money. So that's where
                we start: where the line runs, what condition it's in, and what has actually failed.
              </p>
              <p>
                Then we tell you what we found in plain language. From there we walk through repair versus replacement
                with real numbers in front of you, so the call is yours to make.
              </p>
            </div>

            <Link
              to="/services"
              className="mt-8 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-accent hover:text-white cursor-pointer whitespace-nowrap transition-colors group"
            >
              All plumbing services
              <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform"></i>
            </Link>
          </Reveal>

          <Reveal direction="left" delay={140} className="lg:col-span-5">
            <div className="border border-white/12 bg-white/[0.03] p-6 md:p-8 h-full">
              <div className="text-[10px] uppercase tracking-[0.22em] text-white/45 font-bold">Before anything opens up</div>
              <ul className="mt-6 space-y-5">
                {findings.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <span className="w-6 h-6 shrink-0 flex items-center justify-center bg-brand text-white mt-0.5">
                      <i className="ri-check-line text-xs"></i>
                    </span>
                    <span className="text-sm md:text-[15px] text-white/75 leading-relaxed">{f}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 pt-6 border-t border-white/10 text-sm text-white/50 leading-relaxed">
                Often the honest answer is a repair, not a rebuild. You'll hear that from us if it's true.
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}