import Reveal from "@/components/base/Reveal";
import { sewerSteps } from "@/mocks/sewer";

export default function SewerProcess() {
  return (
    <section className="bg-mist">
      <div className="w-full px-5 md:px-8 lg:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-end mb-10 md:mb-14">
          <Reveal direction="up" className="lg:col-span-7">
            <div className="text-[11px] uppercase tracking-[0.28em] text-brand font-bold mb-4">How It Goes</div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl leading-[1.05] tracking-tight text-ink">
              You call. We look.
              <br />
              You get it in writing.
            </h2>
          </Reveal>
          <Reveal direction="up" delay={120} className="lg:col-span-5">
            <p className="text-[15px] md:text-base text-muted leading-relaxed max-w-[44ch]">
              Four steps, in this order, every time — including when the answer turns out to be a repair rather than a
              rebuild.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line">
          {sewerSteps.map((s, i) => (
            <Reveal key={s.n} delay={i * 90} direction="up">
              <div className="group relative bg-white p-6 md:p-8 h-full hover:bg-ink transition-colors duration-500 overflow-hidden">
                <span className="absolute inset-x-0 bottom-0 h-[3px] bg-brand origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></span>
                <div className="flex items-start justify-between">
                  <span className="font-display font-extrabold text-3xl text-line group-hover:text-accent transition-colors duration-500">
                    {s.n}
                  </span>
                  <span className="w-11 h-11 flex items-center justify-center bg-mist text-ink group-hover:bg-brand group-hover:text-white transition-colors duration-500">
                    <i className={`${s.icon} text-lg`}></i>
                  </span>
                </div>
                <h3 className="mt-10 font-display font-bold text-lg text-ink group-hover:text-white transition-colors duration-500">
                  {s.title}
                </h3>
                <p className="mt-2.5 text-sm text-muted leading-relaxed group-hover:text-white/60 transition-colors duration-500">
                  {s.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}