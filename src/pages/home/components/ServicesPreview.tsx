import { Link } from "react-router-dom";
import Reveal from "@/components/base/Reveal";
import { services } from "@/mocks/services";

export default function ServicesPreview() {
  return (
    <section className="bg-ink text-white relative overflow-hidden">
      <div className="absolute inset-0 blueprint-grid-dark opacity-50 pointer-events-none"></div>

      <div className="relative w-full px-5 md:px-8 lg:px-12 py-16 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 md:mb-16">
          <Reveal direction="up" className="lg:col-span-7">
            <div className="text-[11px] uppercase tracking-[0.28em] text-accent font-bold mb-4">What We Do</div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.04] tracking-tight">
              Plumbing work,
              <br />
              top to bottom.
            </h2>
          </Reveal>
          <Reveal direction="up" delay={140} className="lg:col-span-5">
            <p className="text-[15px] md:text-base text-white/60 leading-relaxed max-w-[44ch]">
              Five areas of work, one crew. Whether it's a fixture in a family home or a full system rebuild on a
              commercial property, the approach doesn't change.
            </p>
          </Reveal>
        </div>

        <div data-product-shop className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-white/10">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={i * 70} direction="up" className={i === 4 ? "md:col-span-2" : ""}>
              <Link
                to={s.slug === "drains-sewers" ? "/drains-and-sewer-lines" : "/services"}
                className="group relative flex flex-col h-full bg-ink/60 border-r border-b border-white/10 p-6 md:p-8 hover:bg-white/[0.04] transition-colors duration-500 cursor-pointer overflow-hidden"
              >
                <span className="absolute left-0 top-0 bottom-0 w-[3px] bg-brand scale-y-0 origin-top group-hover:scale-y-100 transition-transform duration-500"></span>

                <div className="flex items-start justify-between gap-4">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-white/35 font-bold">{s.code}</span>
                  <span className="w-11 h-11 flex items-center justify-center border border-white/15 text-accent group-hover:bg-brand group-hover:border-brand group-hover:text-white transition-all duration-300">
                    <i className={`${s.icon} text-lg`}></i>
                  </span>
                </div>

                <h3 className="mt-7 font-display font-bold text-xl md:text-2xl text-white group-hover:text-accent transition-colors">
                  {s.name}
                </h3>
                <p className="mt-3 text-sm text-white/55 leading-relaxed max-w-[52ch] flex-1">{s.short}</p>

                <div className="mt-6 flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] font-bold text-white/50 group-hover:text-white transition-colors">
                  View scope
                  <i className="ri-arrow-right-line text-accent group-hover:translate-x-1.5 transition-transform duration-300"></i>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal direction="up" delay={120}>
          <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="text-sm text-white/50 max-w-[46ch]">
              Not sure which one you need? Describe what's happening and we'll tell you straight.
            </div>
            <Link
              to="/contact"
              className="btn-shine bg-brand hover:bg-brand-dark text-white text-[12px] font-bold uppercase tracking-[0.14em] px-6 py-3.5 cursor-pointer whitespace-nowrap inline-flex items-center gap-2 transition-all duration-300 hover:gap-4"
            >
              Ask a question
              <i className="ri-arrow-right-line"></i>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}