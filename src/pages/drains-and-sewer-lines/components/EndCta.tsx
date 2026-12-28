import { Link } from "react-router-dom";
import Reveal from "@/components/base/Reveal";
import { business } from "@/mocks/business";

export default function EndCta() {
  return (
    <section className="relative bg-ink text-white overflow-hidden">
      <div className="absolute inset-0 blueprint-grid-dark opacity-55 pointer-events-none"></div>
      <div className="absolute -bottom-28 -left-16 w-80 h-80 border border-white/5 rounded-full pointer-events-none"></div>

      <div className="relative w-full px-5 md:px-8 lg:px-12 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <Reveal direction="right" className="lg:col-span-7">
            <div className="text-[11px] uppercase tracking-[0.28em] text-accent font-bold mb-4">Free Estimates</div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl leading-[1.04] tracking-tight max-w-[24ch]">
              Call, or send the form.
            </h2>
            <p className="mt-5 text-white/60 text-[15px] md:text-base max-w-[52ch] leading-relaxed">
              Either way you get a free estimate in writing — what the line needs, what it doesn't, and the price before
              anything is opened up.
            </p>
          </Reveal>
          <Reveal direction="left" delay={140} className="lg:col-span-5">
            <div className="flex flex-col gap-3 lg:items-end">
              <a
                href={business.phoneHref}
                className="btn-shine bg-brand hover:bg-brand-dark text-white px-6 py-4 text-[12px] font-bold uppercase tracking-[0.14em] cursor-pointer whitespace-nowrap inline-flex items-center justify-center gap-3 transition-all duration-300 w-full lg:w-auto"
              >
                <i className="ri-phone-fill text-base"></i>
                {business.phoneDisplay}
              </a>
              <Link
                to="/contact"
                className="border-2 border-white/50 hover:bg-white hover:text-ink hover:border-white text-white px-6 py-4 text-[12px] font-bold uppercase tracking-[0.14em] cursor-pointer whitespace-nowrap inline-flex items-center justify-center gap-3 transition-all duration-300 w-full lg:w-auto"
              >
                Send the form
                <i className="ri-arrow-right-line"></i>
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}