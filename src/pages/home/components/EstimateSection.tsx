import { Link } from "react-router-dom";
import Reveal from "@/components/base/Reveal";
import { business } from "@/mocks/business";
import QuoteForm from "@/pages/contact/components/QuoteForm";

export default function EstimateSection() {
  return (
    <section id="estimate" className="bg-mist">
      <div className="w-full px-5 md:px-8 lg:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <Reveal direction="up" className="lg:col-span-7">
            <div className="bg-white border border-line p-6 md:p-9">
              <div className="text-[11px] uppercase tracking-[0.26em] text-brand font-bold mb-3">Free estimate</div>
              <h2 className="font-display font-extrabold text-2xl md:text-4xl leading-[1.08] tracking-tight text-ink">
                Tell us what's going on.
              </h2>
              <p className="mt-3 text-[15px] text-muted max-w-[48ch] leading-relaxed">
                Send the details and we'll call you back. No obligation, and no pressure to book anything on the spot.
              </p>
              <div className="mt-7">
                <QuoteForm />
              </div>
            </div>
          </Reveal>

          <Reveal direction="left" delay={120} className="lg:col-span-5">
            <div className="bg-ink text-white p-7 md:p-9 relative overflow-hidden">
              <div className="absolute inset-0 blueprint-grid-dark opacity-50 pointer-events-none"></div>
              <div className="relative">
                <div className="text-[10px] uppercase tracking-[0.26em] text-accent font-bold mb-3">Rather call?</div>
                <h3 className="font-display font-extrabold text-2xl md:text-3xl leading-tight">
                  Straight to the
                  <br />
                  people on the job.
                </h3>

                <a
                  href={business.phoneHref}
                  className="btn-shine mt-6 flex items-center justify-center gap-3 bg-brand hover:bg-brand-dark text-white px-5 py-4 cursor-pointer whitespace-nowrap transition-colors duration-300"
                >
                  <i className="ri-phone-fill text-lg"></i>
                  <span className="font-display font-bold text-lg tracking-tight">{business.phoneDisplay}</span>
                </a>

                <div className="mt-8 space-y-5 border-t border-white/10 pt-7">
                  <div className="flex items-start gap-3">
                    <i className="ri-map-pin-2-line text-accent mt-0.5"></i>
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">Service area</div>
                      <div className="text-sm text-white/85 mt-1">{business.county}, Maryland</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <i className="ri-home-4-line text-accent mt-0.5"></i>
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">We handle</div>
                      <div className="text-sm text-white/85 mt-1">Residential &amp; commercial plumbing</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <i className="ri-user-heart-line text-accent mt-0.5"></i>
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">Ownership</div>
                      <div className="text-sm text-white/85 mt-1">Father and son, on the job</div>
                    </div>
                  </div>
                </div>

                <Link
                  to="/services"
                  className="mt-8 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] font-bold text-white/70 hover:text-white cursor-pointer whitespace-nowrap transition-colors"
                >
                  See what we do
                  <i className="ri-arrow-right-line text-accent"></i>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}