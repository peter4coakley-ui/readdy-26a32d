import { business } from "@/mocks/business";
import Reveal from "@/components/base/Reveal";

export default function WorkReel() {
  return (
    <section className="bg-white">
      <div className="w-full px-5 md:px-8 lg:px-12 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <Reveal direction="up" className="lg:col-span-8">
            <div className="relative bg-ink h-full group overflow-hidden">
              <video
                className="w-full h-[280px] sm:h-[400px] lg:h-[520px] object-cover"
                src={business.heroVideo}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-label="Jackowski Plumbing Infrastructure job site footage"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-ink/25 pointer-events-none"></div>

              <div className="absolute top-4 left-4 md:top-5 md:left-5 flex items-center gap-2 px-3 py-1.5 bg-ink/70 backdrop-blur-sm border border-white/20 text-[10px] uppercase tracking-[0.18em] font-bold text-white">
                <span className="w-2 h-2 bg-accent rounded-full pulse-dot inline-block"></span>
                Live from the field
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-5 md:p-7 pointer-events-none">
                <div className="text-[10px] uppercase tracking-[0.22em] text-accent font-bold">Job footage</div>
                <div className="font-display font-bold text-white text-lg md:text-2xl mt-1.5 max-w-[26ch]">
                  Big jobs, clean work — every run, every joint.
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal direction="left" delay={120} className="lg:col-span-4">
            <div className="bg-ink text-white p-7 md:p-8 h-full flex flex-col">
              <div className="text-[10px] uppercase tracking-[0.24em] text-accent font-bold">On this page</div>
              <h2 className="mt-3 font-display font-extrabold text-2xl leading-tight">Our work, as it happens.</h2>
              <p className="mt-4 text-sm text-white/60 leading-relaxed">
                We'd rather show you the actual job than a stock photo. The footage on this page is our own work, shot on
                site in {business.county}. Photos of completed jobs are added as they come in.
              </p>

              <div className="mt-6 space-y-4 border-t border-white/10 pt-6">
                <div className="flex items-start gap-3">
                  <i className="ri-map-pin-2-line text-accent mt-0.5"></i>
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">Area</div>
                    <div className="text-sm text-white/85 mt-0.5">{business.county}, MD</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <i className="ri-home-4-line text-accent mt-0.5"></i>
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">Work type</div>
                    <div className="text-sm text-white/85 mt-0.5">Residential &amp; commercial</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <i className="ri-user-voice-line text-accent mt-0.5"></i>
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">Who you get</div>
                    <div className="text-sm text-white/85 mt-0.5">Father &amp; son, on the job</div>
                  </div>
                </div>
              </div>

              <a
                href={business.phoneHref}
                className="mt-auto pt-7 inline-flex items-center justify-center gap-2 bg-brand hover:bg-brand-dark text-white text-[12px] font-bold uppercase tracking-[0.14em] px-5 py-3.5 whitespace-nowrap cursor-pointer transition-colors duration-300"
              >
                <i className="ri-phone-fill"></i>
                {business.phoneDisplay}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}