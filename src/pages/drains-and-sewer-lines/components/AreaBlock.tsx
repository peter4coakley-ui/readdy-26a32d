import { Link } from "react-router-dom";
import Reveal from "@/components/base/Reveal";
import { business, towns } from "@/mocks/business";

export default function AreaBlock() {
  return (
    <section className="bg-white">
      <div className="w-full px-5 md:px-8 lg:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <Reveal direction="right" className="lg:col-span-6">
            <div className="text-[11px] uppercase tracking-[0.28em] text-brand font-bold mb-4">Where We Work</div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl leading-[1.05] tracking-tight text-ink">
              Anne Arundel
              <br />
              County, Maryland.
            </h2>
            <p className="mt-6 text-[15px] md:text-base text-muted leading-relaxed max-w-[46ch]">
              Based in the county and working across it — homes, rental properties and commercial buildings alike. If
              you're nearby and not sure, call and ask.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3">
              {towns.map((t, i) => (
                <Reveal key={t} delay={i * 35} direction="up">
                  <div className="flex items-center gap-2.5 border-b border-line pb-2.5">
                    <i className="ri-map-pin-fill text-brand text-[13px]"></i>
                    <span className="text-[13px] md:text-sm text-ink font-medium whitespace-nowrap">{t}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>

          <Reveal direction="left" delay={120} className="lg:col-span-6">
            <div className="border border-line bg-mist h-full p-6 md:p-9 flex flex-col">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 flex items-center justify-center bg-white text-brand">
                  <i className="ri-question-line text-lg"></i>
                </span>
                <h3 className="font-display font-bold text-xl text-ink leading-snug">
                  Not sure if this is your problem?
                </h3>
              </div>
              <p className="mt-5 text-[15px] text-body leading-relaxed">
                Describe what's happening — where it backs up, when it started, what you've already tried. We'll tell you
                straight whether it's drain and sewer work, something else on the plumbing side, or a job for someone
                else entirely.
              </p>
              <p className="mt-4 text-[15px] text-body leading-relaxed">
                You don't need the right words for it. Plain description is enough to get a straight answer.
              </p>

              <div className="mt-8 pt-6 border-t border-line flex flex-col sm:flex-row sm:items-center gap-4">
                <a
                  href={business.phoneHref}
                  className="inline-flex items-center gap-2.5 text-[13px] font-bold uppercase tracking-[0.14em] text-ink hover:text-brand cursor-pointer whitespace-nowrap transition-colors"
                >
                  <i className="ri-phone-fill text-brand"></i>
                  {business.phoneDisplay}
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.14em] text-brand hover:text-ink cursor-pointer whitespace-nowrap transition-colors group sm:ml-auto"
                >
                  Send the details
                  <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform"></i>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}