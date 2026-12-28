import Reveal from "@/components/base/Reveal";
import { business, towns } from "@/mocks/business";

export default function ServiceArea() {
  return (
    <section className="bg-white">
      <div className="w-full px-5 md:px-8 lg:px-12 py-16 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <Reveal direction="right" className="lg:col-span-5">
            <div className="text-[11px] uppercase tracking-[0.28em] text-brand font-bold mb-4">Where We Work</div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl leading-[1.05] tracking-tight text-ink">
              Local to
              <br />
              Anne Arundel.
            </h2>
            <p className="mt-6 text-[15px] md:text-lg text-muted leading-relaxed max-w-[44ch]">
              We're based in Anne Arundel County, Maryland and work across the county — homes, rental properties and
              commercial buildings. If you're nearby and not sure, call and ask.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3">
              {towns.map((t, i) => (
                <Reveal key={t} delay={i * 40} direction="up">
                  <div className="group flex items-center gap-2.5 border-b border-line pb-2.5 hover:border-brand transition-colors cursor-default">
                    <i className="ri-map-pin-fill text-brand text-[13px] group-hover:scale-110 transition-transform"></i>
                    <span className="text-[13px] md:text-sm text-ink font-medium whitespace-nowrap">{t}</span>
                  </div>
                </Reveal>
              ))}
            </div>

            <a
              href={business.phoneHref}
              className="mt-8 inline-flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.14em] text-ink hover:text-brand border-b-2 border-ink hover:border-brand pb-1.5 cursor-pointer whitespace-nowrap transition-colors"
            >
              <i className="ri-phone-fill text-brand"></i>
              {business.phoneDisplay}
            </a>
          </Reveal>

          <Reveal direction="left" delay={120} className="lg:col-span-7">
            <div className="relative w-full h-[320px] md:h-[500px] bg-mist border border-line overflow-hidden group">
              <iframe
                title="Jackowski Plumbing Infrastructure service area — Anne Arundel County, Maryland"
                src="https://www.google.com/maps?q=Anne%20Arundel%20County%2C%20Maryland&output=embed"
                loading="lazy"
                className="w-full h-full border-0 grayscale-[35%] contrast-105 group-hover:grayscale-0 transition-all duration-700"
              ></iframe>
              <div className="absolute top-4 left-4 bg-ink text-white px-4 py-3 max-w-[230px] pointer-events-none">
                <div className="text-[9px] uppercase tracking-[0.22em] text-accent font-bold flex items-center gap-2">
                  <span className="w-2 h-2 bg-accent rounded-full pulse-dot inline-block"></span>
                  Service area
                </div>
                <div className="font-display font-bold text-sm mt-1.5">Anne Arundel County, MD</div>
                <div className="text-[11px] text-white/55 mt-1">Residential &amp; commercial</div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}