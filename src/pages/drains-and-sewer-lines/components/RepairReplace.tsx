import { Link } from "react-router-dom";
import Reveal from "@/components/base/Reveal";

const paths = [
  {
    icon: "ri-tools-line",
    label: "Path one",
    title: "When a repair is the right call",
    body: "A single blockage, a failed fitting, or one damaged section of line with sound pipe on either side of it — that's a repair. Open the failed spot, fix it, put the system back in service. It's the smaller job, and it's the correct one when the surrounding line holds up.",
    tradeoff: "The trade-off: a repair only makes sense if the rest of the line is genuinely in good shape.",
  },
  {
    icon: "ri-route-line",
    label: "Path two",
    title: "When replacement is the honest answer",
    body: "A line that keeps failing in the same place is telling you something different from a single blockage. Repeat stoppages, repeat repairs, or a line that has deteriorated along its run all point at the line itself rather than one bad spot. Patching it again buys time, not a fix.",
    tradeoff: "That's the rebuild, not patch position: repair what's worth repairing, replace what isn't.",
  },
];

export default function RepairReplace() {
  return (
    <section className="bg-mist">
      <div className="w-full px-5 md:px-8 lg:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10 md:mb-14">
          <Reveal direction="up" className="lg:col-span-7">
            <div className="text-[11px] uppercase tracking-[0.28em] text-brand font-bold mb-4">Repair or Replace</div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl leading-[1.05] tracking-tight text-ink">
              Two answers.
              <br />
              Only one is right.
            </h2>
          </Reveal>
          <Reveal direction="up" delay={120} className="lg:col-span-5">
            <p className="text-[15px] md:text-base text-muted leading-relaxed max-w-[44ch]">
              Neither path is the default. What decides it is the condition of the line itself — which is why the
              assessment comes first.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-line border border-line">
          {paths.map((p, i) => (
            <Reveal key={p.title} delay={i * 100} direction="up">
              <article className="h-full bg-white p-6 md:p-9">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-muted font-bold">{p.label}</span>
                  <span className="w-11 h-11 flex items-center justify-center bg-mist text-brand">
                    <i className={`${p.icon} text-lg`}></i>
                  </span>
                </div>
                <h3 className="mt-7 font-display font-bold text-xl md:text-2xl text-ink leading-snug">{p.title}</h3>
                <p className="mt-4 text-[15px] text-body leading-relaxed">{p.body}</p>
                <p className="mt-5 pt-5 border-t border-line text-sm text-muted leading-relaxed">{p.tradeoff}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal direction="up" delay={120}>
          <div className="mt-8 border-l-4 border-brand bg-white px-5 py-6 md:px-7">
            <p className="text-[15px] md:text-base text-ink leading-[1.75] max-w-[70ch]">
              The assessment isn't a sales step. It exists so the decision isn't guesswork — you see what we see, both
              paths get explained, and the choice stays yours.{" "}
              <Link
                to="/gallery"
                className="text-brand font-semibold underline decoration-line underline-offset-4 hover:text-brand-dark cursor-pointer transition-colors"
              >
                See the kind of work this covers
              </Link>
              .
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}