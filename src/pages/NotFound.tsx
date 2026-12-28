import { Link } from "react-router-dom";
import { business } from "@/mocks/business";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-5 py-16 bg-ink text-white relative overflow-hidden">
      <div className="absolute inset-0 blueprint-grid-dark opacity-50 pointer-events-none"></div>
      <div className="relative">
        <img
          src={business.logoBadge}
          alt="Jackowski Plumbing Infrastructure"
          className="w-20 h-20 rounded-full object-cover mx-auto ring-1 ring-white/20"
        />
        <div className="mt-6 text-[11px] uppercase tracking-[0.28em] text-accent font-bold">Page not found</div>
        <h1 className="mt-3 font-display font-extrabold text-3xl md:text-5xl tracking-tight">
          This line doesn't run here.
        </h1>
        <p className="mt-4 text-white/60 text-sm md:text-base max-w-[44ch] mx-auto">
          The page you were looking for isn't on the site. Head back home, or call us and we'll point you the right way.
        </p>
        <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="bg-brand hover:bg-brand-dark text-white text-[12px] font-bold uppercase tracking-[0.14em] px-6 py-3.5 whitespace-nowrap cursor-pointer transition-colors"
          >
            Back to home
          </Link>
          <a
            href={business.phoneHref}
            className="border-2 border-white/50 hover:bg-white hover:text-ink text-white text-[12px] font-bold uppercase tracking-[0.14em] px-6 py-3.5 whitespace-nowrap cursor-pointer transition-colors"
          >
            Call {business.phoneDisplay}
          </a>
        </div>
      </div>
    </div>
  );
}