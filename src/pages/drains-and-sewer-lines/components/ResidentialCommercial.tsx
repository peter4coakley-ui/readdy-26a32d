import { Link } from "react-router-dom";
import Reveal from "@/components/base/Reveal";

const customers = ["Property managers", "Builders", "Business owners"];

export default function ResidentialCommercial() {
  return (
    <section className="bg-white">
      <div className="w-full px-5 md:px-8 lg:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <Reveal direction="right" className="lg:col-span-6">
            <div className="text-[11px] uppercase tracking-[0.28em] text-brand font-bold mb-4">Residential &amp; Commercial</div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl leading-[1.05] tracking-tight text-ink">
              House calls and
              <br />
              commercial work.
              <br />
              Same team.
            </h2>
            <p className="mt-6 text-[15px] md:text-base text-muted leading-relaxed max-w-[46ch]">
              A sewer line under a family home and a drain line in a working building are different jobs with the same
              starting point: find out what has actually failed. Because the company is father and son, the people who
              assess the line are the people who do the work.
            </p>
            <Link
              to="/services"
              className="mt-8 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-brand hover:text-ink cursor-pointer whitespace-nowrap border-b-2 border-brand hover:border-ink pb-1.5 transition-colors group"
            >
              Residential &amp; commercial scope
              <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform"></i>
            </Link>
          </Reveal>

          <Reveal direction="left" delay={140} className="lg:col-span-6">
            <div className="border border-line">
              <div className="p-6 md:p-8 bg-mist">
                <div className="flex items-center gap-3">
                  <span className="w-11 h-11 flex items-center justify-center bg-white text-ink">
                    <i className="ri-building-2-line text-lg"></i>
                  </span>
                  <h3 className="font-display font-bold text-lg md:text-xl text-ink">On a commercial job</h3>
                </div>
                <p className="mt-5 text-[15px] text-body leading-relaxed">
                  The building sets the sequence. Access windows, inspections and other trades all have to line up, so
                  the work is planned around them rather than run straight through. The doors stay open and nobody on
                  site is left waiting on us.
                </p>
              </div>
              <div className="p-6 md:p-8">
                <div className="text-[10px] uppercase tracking-[0.22em] text-muted font-bold mb-4">Who we work with</div>
                <div className="flex flex-wrap gap-2">
                  {customers.map((c) => (
                    <span
                      key={c}
                      className="inline-flex items-center gap-2 border border-line bg-white px-3.5 py-2 text-[13px] font-medium text-ink"
                    >
                      <i className="ri-checkbox-circle-line text-brand"></i>
                      {c}
                    </span>
                  ))}
                </div>
                <p className="mt-5 text-sm text-muted leading-relaxed">
                  From a single house call to a commercial line, the scope gets written down the same way.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}