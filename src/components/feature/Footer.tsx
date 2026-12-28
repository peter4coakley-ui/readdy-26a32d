import { Link } from "react-router-dom";
import { business } from "@/mocks/business";
import { services } from "@/mocks/services";

const company = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Our Work", to: "/gallery" },
  { label: "Blog", to: "/blog" },
  { label: "Free Estimate", to: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-navy text-white/70">
      <div className="w-full px-5 md:px-8 lg:px-12 pt-16 md:pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          <div className="md:col-span-5">
            <Link to="/" className="inline-flex items-center gap-3 cursor-pointer whitespace-nowrap">
              <img
                src={business.logoBadge}
                alt="Jackowski Plumbing Infrastructure logo"
                title="Jackowski Plumbing Infrastructure"
                className="w-14 h-14 rounded-full object-cover ring-1 ring-white/25"
              />
              <span className="flex flex-col leading-none">
                <span className="font-display font-extrabold text-lg tracking-[0.06em] text-white">JACKOWSKI</span>
                <span className="text-[9px] tracking-[0.24em] text-accent font-semibold mt-1">
                  PLUMBING INFRASTRUCTURE
                </span>
              </span>
            </Link>

            <p className="mt-6 text-sm leading-relaxed text-white/65 max-w-[42ch]">
              Father and son owned and operated. From residential plumbing all the way to commercial work — we rebuild
              and maintain the systems that keep your water running.
            </p>

            <div className="mt-7 font-display font-extrabold text-xl text-white/90">
              &ldquo;{business.tagline}&rdquo;
            </div>

            <div className="flex items-center gap-3 mt-7">
              <a
                href={business.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Jackowski Plumbing Infrastructure on Facebook"
                className="w-10 h-10 flex items-center justify-center border border-white/20 hover:bg-brand hover:border-brand text-white cursor-pointer transition-colors"
              >
                <i className="ri-facebook-fill text-base"></i>
              </a>
              <a
                href={business.phoneHref}
                aria-label="Call Jackowski Plumbing Infrastructure"
                className="w-10 h-10 flex items-center justify-center border border-white/20 hover:bg-brand hover:border-brand text-white cursor-pointer transition-colors"
              >
                <i className="ri-phone-fill text-base"></i>
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="text-[11px] uppercase tracking-[0.24em] text-white font-bold mb-5">Services</div>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    to={s.slug === "drains-sewers" ? "/drains-and-sewer-lines" : "/services"}
                    className="text-sm text-white/65 hover:text-white cursor-pointer transition-colors inline-block"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="text-[11px] uppercase tracking-[0.24em] text-white font-bold mb-5">Company</div>
            <ul className="space-y-3">
              {company.map((c) => (
                <li key={c.label}>
                  <Link
                    to={c.to}
                    className="text-sm text-white/65 hover:text-white cursor-pointer transition-colors inline-block"
                  >
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="text-[11px] uppercase tracking-[0.24em] text-white font-bold mb-5">Contact</div>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <i className="ri-phone-fill text-accent mt-0.5"></i>
                <a
                  href={business.phoneHref}
                  className="text-white/85 hover:text-white cursor-pointer whitespace-nowrap font-semibold"
                >
                  {business.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <i className="ri-map-pin-2-fill text-accent mt-0.5"></i>
                <span className="text-white/70 leading-relaxed">
                  Anne Arundel County
                  <br />
                  Maryland
                </span>
              </li>
              <li className="flex items-start gap-3">
                <i className="ri-mail-send-line text-accent mt-0.5"></i>
                <Link to="/contact" className="text-white/70 hover:text-white cursor-pointer transition-colors">
                  Request a free estimate
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-white/55">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <span>© 2026 {business.legalName}</span>
            <span className="hidden sm:inline text-white/25">|</span>
            <span>Father &amp; son owned</span>
            <span className="hidden sm:inline text-white/25">|</span>
            <span>Serving {business.county}</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link to="/contact" className="hover:text-white cursor-pointer whitespace-nowrap">
              Free Estimate
            </Link>
            <a
              href={business.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white cursor-pointer whitespace-nowrap"
            >
              Facebook
            </a>
            <a
              href="https://app.nocoos.com/signin?redirect=/project"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white cursor-pointer whitespace-nowrap transition-colors"
            >
              <i className="ri-lock-2-line text-[13px]"></i>
              Admin Login
            </a>
          </div>
        </div>

        <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-white/40">
          <a
            href="https://nocoos.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-white/75 cursor-pointer whitespace-nowrap transition-colors"
          >
            <span className="inline-flex items-center justify-center w-4 h-4">
              <i className="ri-code-s-slash-line text-[13px]"></i>
            </span>
            Built on NOCO OS
            <i className="ri-arrow-right-up-line text-[11px]"></i>
          </a>
          <span className="tracking-[0.14em] uppercase text-center sm:text-right">
            Residential &amp; commercial plumbing
          </span>
        </div>
      </div>
    </footer>
  );
}