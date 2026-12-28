import { Link } from "react-router-dom";
import { business } from "@/mocks/business";

const items = [
  {
    to: "/services",
    icon: "ri-tools-line",
    label: "What We Do",
    desc: "Residential & commercial plumbing",
    highlight: false,
  },
  {
    to: "/gallery",
    icon: "ri-play-circle-line",
    label: "Our Work",
    desc: "Field footage & job scopes",
    highlight: false,
  },
  {
    to: "/contact",
    icon: "ri-file-text-line",
    label: "Free Estimate",
    desc: "Tell us what's happening",
    highlight: true,
  },
];

export default function QuickNav() {
  return (
    <section className="bg-ink text-white border-t border-white/10">
      <div className="w-full">
        <div className="grid grid-cols-1 md:grid-cols-3">
          {items.map((i) => (
            <Link
              key={i.label}
              to={i.to}
              className={`group relative flex items-center gap-4 px-5 md:px-8 lg:px-12 py-6 cursor-pointer transition-all duration-300 border-b md:border-b-0 md:border-r border-white/10 last:border-r-0 overflow-hidden ${
                i.highlight ? "bg-brand hover:bg-brand-dark" : "hover:bg-white/5"
              }`}
            >
              {!i.highlight && (
                <span className="absolute inset-0 bg-brand origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out"></span>
              )}
              <span className="relative w-11 h-11 flex items-center justify-center border border-white/30 shrink-0 group-hover:border-white transition-colors duration-300">
                <i className={`${i.icon} text-xl`}></i>
              </span>
              <div className="relative flex-1 min-w-0">
                <div className="font-display font-bold text-[15px] md:text-base leading-tight whitespace-nowrap">
                  {i.label}
                </div>
                <div className="text-[11px] md:text-xs text-white/65 mt-1 group-hover:text-white/85 transition-colors truncate">
                  {i.desc}
                </div>
              </div>
              <i className="relative ri-arrow-right-line text-lg opacity-60 group-hover:opacity-100 group-hover:translate-x-1.5 transition-all duration-300"></i>
            </Link>
          ))}
        </div>
      </div>
      <a
        href={business.phoneHref}
        className="md:hidden flex items-center justify-center gap-2 py-3.5 bg-navy border-t border-white/10 text-[12px] font-bold uppercase tracking-[0.14em] cursor-pointer"
      >
        <i className="ri-phone-fill text-accent"></i>
        {business.phoneDisplay}
      </a>
    </section>
  );
}