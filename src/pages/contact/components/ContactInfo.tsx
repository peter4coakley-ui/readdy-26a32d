import { Link } from "react-router-dom";
import { business } from "@/mocks/business";

export default function ContactInfo() {
  return (
    <aside className="bg-ink text-white p-7 md:p-9">
      <div className="text-[10px] uppercase tracking-[0.26em] text-accent font-bold mb-3">Direct line</div>
      <h2 className="font-display font-extrabold text-2xl md:text-3xl leading-tight">
        Talk to the
        <br />
        people doing the work.
      </h2>
      <p className="mt-4 text-sm text-white/60 leading-relaxed">
        No call centre and no dispatcher. Call and you're talking to the father and son who own the company.
      </p>

      <a
        href={business.phoneHref}
        className="btn-shine mt-7 flex items-center justify-center gap-3 bg-brand hover:bg-brand-dark text-white px-5 py-4 cursor-pointer whitespace-nowrap transition-colors duration-300"
      >
        <i className="ri-phone-fill text-lg"></i>
        <span className="font-display font-bold text-lg tracking-tight">{business.phoneDisplay}</span>
      </a>

      <div className="mt-8 space-y-6 border-t border-white/10 pt-7">
        <div className="flex items-start gap-3">
          <i className="ri-map-pin-2-line text-accent mt-0.5"></i>
          <div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">Service area</div>
            <div className="text-sm text-white/85 mt-1 leading-relaxed">
              {business.county}, Maryland
              <br />
              Residential &amp; commercial
            </div>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <i className="ri-facebook-circle-line text-accent mt-0.5"></i>
          <div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">Facebook</div>
            <a
              href={business.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-white/85 hover:text-accent mt-1 inline-block cursor-pointer transition-colors"
            >
              Jackowski Plumbing Infrastructure
            </a>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <i className="ri-user-heart-line text-accent mt-0.5"></i>
          <div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">Ownership</div>
            <div className="text-sm text-white/85 mt-1">Father and son owned and operated</div>
          </div>
        </div>
      </div>

      <div className="mt-8 pt-7 border-t border-white/10">
        <div className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold mb-3">What happens next</div>
        <ol className="space-y-3">
          {[
            "We read your request and call you back.",
            "We look at the actual problem on site.",
            "You get a written scope and price.",
          ].map((step, i) => (
            <li key={step} className="flex items-start gap-3 text-sm text-white/70 leading-relaxed">
              <span className="font-display font-bold text-accent text-xs mt-0.5">0{i + 1}</span>
              {step}
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-8 pt-7 border-t border-white/10">
        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] font-bold text-white/70 hover:text-white cursor-pointer whitespace-nowrap transition-colors"
        >
          Browse our services
          <i className="ri-arrow-right-line text-accent"></i>
        </Link>
      </div>
    </aside>
  );
}