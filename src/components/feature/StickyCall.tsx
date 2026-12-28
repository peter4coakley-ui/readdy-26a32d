import { Link } from "react-router-dom";
import { business } from "@/mocks/business";

export default function StickyCall() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-white/10 bg-ink/95 backdrop-blur-sm">
      <div className="grid grid-cols-2 gap-px bg-white/10">
        <a
          href={business.phoneHref}
          className="bg-ink text-white py-3.5 flex items-center justify-center gap-2 text-[13px] font-bold uppercase tracking-wide cursor-pointer"
        >
          <i className="ri-phone-fill text-accent text-base"></i>
          Call Now
        </a>
        <Link
          to="/contact"
          className="bg-brand text-white py-3.5 flex items-center justify-center gap-2 text-[13px] font-bold uppercase tracking-wide cursor-pointer"
        >
          <i className="ri-file-text-line text-base"></i>
          Free Estimate
        </Link>
      </div>
    </div>
  );
}