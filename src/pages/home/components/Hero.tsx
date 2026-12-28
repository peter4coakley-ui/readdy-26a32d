import { Link } from "react-router-dom";
import Reveal from "@/components/base/Reveal";
import { business } from "@/mocks/business";

export default function Hero() {
  return (
    <section className="relative bg-ink text-white overflow-hidden">
      <div className="absolute inset-0 blueprint-grid-dark opacity-50 pointer-events-none"></div>
      <div className="absolute -top-32 -right-32 w-96 h-96 border border-brand/20 rounded-full pointer-events-none"></div>

      <div className="relative w-full px-5 md:px-8 lg:px-12 pt-10 pb-0 md:pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <Reveal direction="up">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-white/25 bg-white/5 text-[10px] md:text-[11px] font-bold uppercase tracking-[0.2em] mb-6 whitespace-nowrap">
                <span className="w-2 h-2 bg-accent rounded-full pulse-dot inline-block"></span>
                Father &amp; son owned · {business.county}
              </div>
            </Reveal>

            <Reveal direction="up" delay={80}>
              <h1 className="font-display font-extrabold text-[42px] leading-[1.02] sm:text-5xl md:text-6xl lg:text-[68px] xl:text-[76px] tracking-tight">
                Built to carry
                <br />
                <span className="text-accent">the load.</span>
              </h1>
            </Reveal>

            <Reveal direction="up" delay={170}>
              <p className="mt-6 text-[15px] md:text-lg text-white/70 max-w-[52ch] leading-relaxed">
                Jackowski Plumbing Infrastructure is a father and son outfit working from residential plumbing all the
                way to commercial work. We rebuild and maintain the systems that keep your water running.
              </p>
            </Reveal>

            <Reveal direction="up" delay={270}>
              <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
                <a
                  href={business.phoneHref}
                  className="btn-shine bg-brand hover:bg-brand-dark text-white text-[13px] font-bold uppercase tracking-[0.14em] px-6 py-4 cursor-pointer whitespace-nowrap inline-flex items-center justify-center gap-3 transition-all duration-300 hover:gap-4"
                >
                  <i className="ri-phone-fill text-base"></i>
                  {business.phoneDisplay}
                </a>
                <Link
                  to="/contact"
                  className="border-2 border-white/60 hover:bg-white hover:text-ink text-white text-[13px] font-bold uppercase tracking-[0.14em] px-6 py-4 cursor-pointer whitespace-nowrap inline-flex items-center justify-center gap-3 transition-all duration-300"
                >
                  Get a free estimate
                  <i className="ri-arrow-right-line"></i>
                </Link>
              </div>
            </Reveal>

            <Reveal direction="up" delay={360}>
              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[10px] md:text-[11px] uppercase tracking-[0.16em] text-white/50">
                <span className="flex items-center gap-2 whitespace-nowrap">
                  <i className="ri-home-4-line text-accent"></i> Residential
                </span>
                <span className="flex items-center gap-2 whitespace-nowrap">
                  <i className="ri-building-2-line text-accent"></i> Commercial
                </span>
                <span className="flex items-center gap-2 whitespace-nowrap">
                  <i className="ri-tools-line text-accent"></i> Repairs &amp; rebuilds
                </span>
              </div>
            </Reveal>
          </div>

          <Reveal direction="left" delay={200} className="lg:col-span-5">
            <div className="relative group">
              <div className="absolute -top-3 -left-3 w-16 h-16 border-t-2 border-l-2 border-brand pointer-events-none hidden md:block"></div>
              <div className="absolute -bottom-3 -right-3 w-16 h-16 border-b-2 border-r-2 border-brand pointer-events-none hidden md:block"></div>

              <div className="relative bg-navy overflow-hidden">
                <video
                  className="w-full h-[300px] sm:h-[380px] lg:h-[470px] object-cover"
                  src={business.heroVideo}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  aria-label="Jackowski Plumbing Infrastructure crew on a job site"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent pointer-events-none"></div>

                <div className="absolute top-4 left-4 flex items-center gap-2 px-2.5 py-1.5 bg-ink/70 backdrop-blur-sm border border-white/20 text-[9px] uppercase tracking-[0.18em] font-bold text-white">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full pulse-dot inline-block"></span>
                  On site
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="text-[9px] uppercase tracking-[0.22em] text-accent font-bold">Our own footage</div>
                  <div className="font-display font-bold text-white text-base md:text-lg mt-1">
                    Father and son. Big jobs, clean work.
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-10 md:mt-14 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Ownership", value: "Father & son" },
            { label: "Scope", value: "Residential + commercial" },
            { label: "County", value: "Anne Arundel, MD" },
            { label: "Estimates", value: "Free, in writing" },
          ].map((item, i) => (
            <div
              key={item.label}
              className={`py-4 md:py-6 border-white/15 ${i % 2 === 1 ? "border-l pl-4 md:pl-5" : ""} ${
                i > 1 ? "border-t lg:border-t-0" : ""
              } lg:border-l lg:pl-6 ${i === 0 ? "lg:border-l-0 lg:pl-0" : ""}`}
            >
              <div className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">
                {item.label}
              </div>
              <div className="font-display font-bold text-[12px] md:text-[15px] text-white mt-1.5 whitespace-nowrap">
                {item.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}