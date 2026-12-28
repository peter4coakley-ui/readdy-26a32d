import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { business } from "@/mocks/business";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/gallery", label: "Our Work" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 bg-ink text-white transition-all duration-300 ${
        scrolled ? "h-[64px] border-b border-white/10" : "h-[76px]"
      }`}
    >
      <div className="w-full px-5 md:px-8 lg:px-12 h-full">
        <div className="flex items-center justify-between h-full gap-4">
          <Link to="/" className="flex items-center gap-3 cursor-pointer whitespace-nowrap group shrink-0">
            <img
              src={business.logoBadge}
              alt="Jackowski Plumbing Infrastructure logo"
              title="Jackowski Plumbing Infrastructure"
              className={`rounded-full object-cover ring-1 ring-white/20 transition-all duration-300 ${
                scrolled ? "w-10 h-10" : "w-12 h-12"
              } group-hover:ring-accent`}
            />
            <span className="flex flex-col leading-none">
              <span className="font-display font-extrabold text-base md:text-lg tracking-[0.06em]">
                JACKOWSKI
              </span>
              <span className="text-[9px] md:text-[10px] tracking-[0.24em] text-accent font-semibold mt-1">
                PLUMBING INFRASTRUCTURE
              </span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-4 lg:gap-8">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) =>
                  `relative text-[13px] font-semibold tracking-[0.14em] uppercase cursor-pointer whitespace-nowrap transition-colors group ${
                    isActive ? "text-white" : "text-white/65 hover:text-white"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{l.label}</span>
                    <span
                      className={`absolute -bottom-2 left-0 h-[2px] bg-accent transition-all duration-300 ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    ></span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-5">
            <a
              href={business.phoneHref}
              className="hidden lg:flex items-center gap-2 text-sm font-semibold whitespace-nowrap cursor-pointer text-white/85 hover:text-accent transition-colors"
            >
              <i className="ri-phone-fill text-accent"></i>
              {business.phoneDisplay}
            </a>
            <Link
              to="/contact"
              className="btn-shine bg-brand hover:bg-brand-dark text-white text-[12px] font-bold uppercase tracking-[0.14em] px-5 py-3 cursor-pointer whitespace-nowrap inline-flex items-center gap-2 transition-all duration-300 hover:gap-3"
            >
              Free Estimate
              <i className="ri-arrow-right-line"></i>
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="md:hidden w-10 h-10 flex items-center justify-center cursor-pointer"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <i className={`text-2xl transition-transform duration-300 ${open ? "ri-close-line rotate-90" : "ri-menu-line"}`}></i>
          </button>
        </div>
      </div>

      <div
        className={`md:hidden border-t border-white/10 bg-ink overflow-hidden transition-all duration-300 ${
          open ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-5 py-4 flex flex-col gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                `text-sm font-semibold uppercase tracking-[0.14em] py-3 cursor-pointer transition-colors border-b border-white/5 ${
                  isActive ? "text-accent" : "text-white/80 hover:text-white"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <a
            href={business.phoneHref}
            className="mt-3 flex items-center gap-2 text-white font-bold text-base cursor-pointer whitespace-nowrap"
          >
            <i className="ri-phone-fill text-accent"></i>
            {business.phoneDisplay}
          </a>
          <Link
            to="/contact"
            className="mt-3 bg-brand text-white text-sm font-bold uppercase tracking-[0.14em] px-5 py-3.5 cursor-pointer whitespace-nowrap inline-flex items-center justify-center gap-2"
          >
            Get a Free Estimate
            <i className="ri-arrow-right-line"></i>
          </Link>
        </div>
      </div>
    </header>
  );
}