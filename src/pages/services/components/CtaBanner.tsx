import { Link } from "react-router-dom";
import Reveal from "@/components/base/Reveal";
import { business } from "@/mocks/business";

export default function CtaBanner() {
  return (
    <section className="bg-brand text-white relative overflow-hidden">
      <div className="absolute inset-0 blueprint-grid-dark opacity-40 pointer-events-none"></div>
      <div className="absolute -top-24 -right-24 w-72 h-72 border border-white/15 rounded-full pointer-events-none"></div>

      <div className="relative w-full px-5 md:px-8 lg:px-12 py-14 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <Reveal direction="right" className="lg:col-span-8">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl leading-[1.05] tracking-tight max-w-[24ch]">
              Get a free, written estimate.
            </h2>
            <p className="mt-4 text-white/85 text-[15px] md:text-base max-w-[50ch]">
              Call {business.phoneDisplay} or send the form. We'll look at the actual problem and put the price in
              writing before anything starts.
            </p>
          </Reveal>
          <Reveal direction="left" delay={120} className="lg:col-span-4">
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
              <Link
                to="/contact"
                className="btn-shine bg-white hover:bg-ink hover:text-white text-brand px-6 py-4 text-[12px] font-bold uppercase tracking-[0.14em] cursor-pointer whitespace-nowrap inline-flex items-center justify-center gap-3 transition-all duration-300 w-full lg:w-auto"
              >
                Request an Estimate
                <i className="ri-arrow-right-line"></i>
              </Link>
              <a
                href={business.phoneHref}
                className="border-2 border-white/70 hover:bg-white hover:text-brand text-white px-6 py-4 text-[12px] font-bold uppercase tracking-[0.14em] cursor-pointer whitespace-nowrap inline-flex items-center justify-center gap-3 transition-all duration-300 w-full lg:w-auto"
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