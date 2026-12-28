import { Link } from "react-router-dom";
import { business } from "@/mocks/business";

const sections = [
  { href: "#why-fails", label: "Why commercial fails differently" },
  { href: "#visit-covers", label: "What a visit should cover" },
  { href: "#drains", label: "Drains are not all emergencies" },
  { href: "#sequencing", label: "Sequencing around tenants" },
  { href: "#repair-rebuild", label: "Repair or rebuild" },
  { href: "#rhythm", label: "A maintenance rhythm" },
  { href: "#ask", label: "What to ask a contractor" },
  { href: "#area", label: "Serving Anne Arundel" },
];

export default function PostSidebar() {
  return (
    <div className="space-y-6 lg:sticky lg:top-24">
      <div className="border border-line bg-white">
        <div className="px-5 py-4 border-b border-line">
          <div className="text-[10px] uppercase tracking-[0.22em] text-muted font-bold">In this article</div>
        </div>
        <ul className="py-2">
          {sections.map((s) => (
            <li key={s.href}>
              <a
                href={s.href}
                className="flex items-center gap-2.5 px-5 py-2.5 text-sm text-body hover:text-brand hover:bg-mist cursor-pointer transition-colors"
              >
                <span className="w-1 h-1 bg-line shrink-0"></span>
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="border border-line bg-ink text-white relative overflow-hidden">
        <div className="absolute inset-0 blueprint-grid-dark opacity-60 pointer-events-none"></div>
        <div className="relative px-5 py-6">
          <div className="w-10 h-10 flex items-center justify-center bg-brand text-white mb-4">
            <i className="ri-phone-line text-lg"></i>
          </div>
          <div className="text-[10px] uppercase tracking-[0.22em] text-accent font-bold mb-2">Free written estimate</div>
          <p className="text-white/70 text-sm leading-relaxed">
            Commercial work is planned around tenant hours. Start with a look at the building.
          </p>
          <a
            href={business.phoneHref}
            className="mt-5 flex items-center gap-2 font-display font-extrabold text-lg text-white hover:text-accent cursor-pointer whitespace-nowrap transition-colors"
          >
            {business.phoneDisplay}
          </a>
          <Link
            to="/contact"
            className="mt-4 inline-flex items-center gap-2 bg-brand hover:bg-brand-dark text-white text-[11px] font-bold uppercase tracking-[0.14em] px-4 py-3 cursor-pointer whitespace-nowrap transition-colors"
          >
            Request an estimate
            <i className="ri-arrow-right-line"></i>
          </Link>
        </div>
      </div>

      <div className="border border-line bg-mist px-5 py-5">
        <div className="text-[10px] uppercase tracking-[0.22em] text-muted font-bold mb-3">Related</div>
        <ul className="space-y-2.5">
          <li>
            <Link
              to="/services"
              className="inline-flex items-start gap-2 text-sm text-ink hover:text-brand cursor-pointer transition-colors"
            >
              <i className="ri-arrow-right-up-line text-brand mt-0.5"></i>
              All five service areas
            </Link>
          </li>
          <li>
            <Link
              to="/drains-and-sewer-lines"
              className="inline-flex items-start gap-2 text-sm text-ink hover:text-brand cursor-pointer transition-colors"
            >
              <i className="ri-arrow-right-up-line text-brand mt-0.5"></i>
              Drains &amp; sewer lines
            </Link>
          </li>
          <li>
            <Link
              to="/gallery"
              className="inline-flex items-start gap-2 text-sm text-ink hover:text-brand cursor-pointer transition-colors"
            >
              <i className="ri-arrow-right-up-line text-brand mt-0.5"></i>
              Field footage and job scopes
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}