import { Link } from "react-router-dom";
import { business } from "@/mocks/business";

export default function PostFooter() {
  return (
    <div className="mt-12">
      <div className="border-l-4 border-brand bg-mist px-5 py-6 md:px-7">
        <p className="text-[15px] md:text-base text-ink leading-[1.75]">
          If a drain has already been cleared once and is slowing again, the useful next step is a look at the line
          rather than a third bottle of cleaner. The{" "}
          <Link
            to="/drains-and-sewer-lines"
            className="text-brand font-semibold underline decoration-line underline-offset-4 hover:text-brand-dark transition-colors"
          >
            drain and sewer line work
          </Link>{" "}
          starts with locating and assessing the line, and the{" "}
          <Link
            to="/contact"
            className="text-brand font-semibold underline decoration-line underline-offset-4 hover:text-brand-dark transition-colors"
          >
            estimate request
          </Link>{" "}
          is free and comes back in writing.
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