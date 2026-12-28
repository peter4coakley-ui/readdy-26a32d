import { Link } from "react-router-dom";
import Reveal from "@/components/base/Reveal";
import { business } from "@/mocks/business";
import { fieldScopes } from "@/mocks/jobs";

export default function FieldReel() {
  return (
    <section className="bg-mist">
      <div className="w-full px-5 md:px-8 lg:px-12 py-16 md:py-28">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-14">
          <Reveal direction="up">
            <div className="text-[11px] uppercase tracking-[0.28em] text-brand font-bold mb-4">From The Field</div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.04] tracking-tight text-ink max-w-[18ch]">
              What the work actually looks like.
            </h2>
          </Reveal>
          <Reveal direction="up" delay={120}>
            <Link
              to="/gallery"
              className="group inline-flex items-center gap-3 border-2 border-ink hover:bg-ink hover:text-white text-ink px-5 py-3 text-[12px] font-bold uppercase tracking-[0.14em] cursor-pointer whitespace-nowrap transition-all duration-300 hover:gap-5"
            >
              Open the reel
              <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform"></i>
            </Link>
          </Reveal>
        </div>

        <Reveal direction="up">
          <div className="relative bg-ink group overflow-hidden">
            <video
              className="w-full h-[300px] sm:h-[420px] md:h-[560px] object-cover"
              src={business.heroVideo}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="On-site footage of Jackowski Plumbing Infrastructure work"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-ink/20 pointer-events-none"></div>

            <div className="absolute top-5 left-5 flex items-center gap-2 px-3 py-1.5 bg-ink/70 backdrop-blur-sm border border-white/20 text-[10px] uppercase tracking-[0.18em] font-bold text-white">
              <span className="w-2 h-2 bg-accent rounded-full pulse-dot inline-block"></span>
              On site · Anne Arundel County
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-5 md:p-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <div>
                <div className="text-[10px] md:text-[11px] uppercase tracking-[0.22em] text-accent font-bold">
                  Job footage
                </div>
                <div className="font-display font-bold text-white text-lg md:text-2xl mt-1.5">
                  Father and son. Big jobs, clean work.
                </div>
              </div>
              <a
                href={business.phoneHref}
                className="self-start sm:self-auto bg-white/10 hover:bg-brand border border-white/30 hover:border-brand text-white text-[11px] font-bold uppercase tracking-[0.14em] px-5 py-3 whitespace-nowrap inline-flex items-center gap-2 backdrop-blur-sm transition-colors duration-300 cursor-pointer"
              >
                <i className="ri-phone-fill"></i>
                {business.phoneDisplay}
              </a>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 md:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-line border border-line">
          {fieldScopes.slice(0, 3).map((s, i) => (
            <Reveal key={s.code} delay={i * 90} direction="up">
              <div className="group bg-white p-6 h-full hover:bg-white transition-colors">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-muted font-bold">{s.tag}</span>
                  <span className="font-display font-extrabold text-lg text-line group-hover:text-brand transition-colors">
                    {s.code}
                  </span>
                </div>
                <h3 className="mt-4 font-display font-bold text-base md:text-lg text-ink">{s.title}</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">{s.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}