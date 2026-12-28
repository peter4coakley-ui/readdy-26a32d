import Reveal from "@/components/base/Reveal";
import { sewerScopes } from "@/mocks/sewer";

export default function ScopeList() {
  return (
    <section className="bg-white">
      <div className="w-full px-5 md:px-8 lg:px-12 py-14 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10 md:mb-14">
          <Reveal direction="up" className="lg:col-span-7">
            <div className="text-[11px] uppercase tracking-[0.28em] text-brand font-bold mb-4">What We Handle</div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl leading-[1.05] tracking-tight text-ink">
              Four scopes.
              <br />
              One line of work.
            </h2>
          </Reveal>
          <Reveal direction="up" delay={120} className="lg:col-span-5">
            <p className="text-[15px] md:text-base text-muted leading-relaxed max-w-[44ch]">
              Everything below is drain and sewer work we take on directly — from a slow fixture to a failed line out in
              the yard.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line">
          {sewerScopes.map((s, i) => (
            <Reveal key={s.name} delay={i * 80} direction="up">
              <article className="group relative h-full bg-white p-6 md:p-7 hover:bg-mist transition-colors duration-500 overflow-hidden">
                <span className="absolute inset-x-0 top-0 h-[3px] bg-brand origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></span>
                <span className="w-11 h-11 flex items-center justify-center bg-mist text-ink group-hover:bg-brand group-hover:text-white transition-colors duration-500">
                  <i className={`${s.icon} text-lg`}></i>
                </span>
                <h3 className="mt-7 font-display font-bold text-lg text-ink">{s.name}</h3>
                <p className="mt-2.5 text-sm text-muted leading-relaxed">{s.line}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}