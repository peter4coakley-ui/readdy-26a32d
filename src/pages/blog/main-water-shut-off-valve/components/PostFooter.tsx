import { Link } from "react-router-dom";
import { business } from "@/mocks/business";

export default function PostFooter() {
  return (
    <div className="mt-12">
      <div className="border-l-4 border-brand bg-mist px-5 py-6 md:px-7">
        <p className="text-[15px] md:text-base text-ink leading-[1.75]">
          A main that will not close is worth sorting out while nothing is leaking. Have a look at it this week: close
          it once, open a tap below it, and see what happens. If it will not turn, or the water keeps running, that is
          the point to get it looked at \u2014 the{" "}
          <Link
            to="/contact"
            className="text-brand font-semibold underline decoration-line underline-offset-4 hover:text-brand-dark transition-colors"
          >
            estimate request
          </Link>{" "}
          is free and answered in writing, and the{" "}
          <Link
            to="/services"
            className="text-brand font-semibold underline decoration-line underline-offset-4 hover:text-brand-dark transition-colors"
          >
            service list
          </Link>{" "}
          covers supply, drain and fixture work from a house call to a commercial rebuild.
        </p>
        <p className="mt-3 text-sm text-muted">
          {business.name} &middot; {business.region} &middot;{" "}
          <a
            href={business.phoneHref}
            className="text-ink font-semibold hover:text-brand whitespace-nowrap transition-colors"
          >
            {business.phoneDisplay}
          </a>
        </p>
      </div>

      <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-ink hover:text-brand cursor-pointer whitespace-nowrap transition-colors"
        >
          <i className="ri-arrow-left-line"></i>
          All field notes
        </Link>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 bg-ink hover:bg-brand text-white text-[11px] font-bold uppercase tracking-[0.14em] px-5 py-3 cursor-pointer whitespace-nowrap transition-colors"
        >
          Free estimate
          <i className="ri-arrow-right-line"></i>
        </Link>
      </div>
    </div>
  );
}