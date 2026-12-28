import { Link } from "react-router-dom";
import Reveal from "@/components/base/Reveal";
import { services } from "@/mocks/services";
import { business } from "@/mocks/business";

export default function ServicesGrid() {
  return (
    <section className="bg-white">
      <div className="w-full px-5 md:px-8 lg:px-12 py-14 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10 md:mb-14">
          <Reveal direction="up" className="lg:col-span-7">
            <div className="text-[11px] uppercase tracking-[0.28em] text-brand font-bold mb-4">Our Scope</div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl leading-[1.05] tracking-tight text-ink">
              Five areas of work.
              <br />
              One standard.
            </h2>
          </Reveal>
          <Reveal direction="up" delay={120} className="lg:col-span-5">
            <p className="text-[15px] md:text-base text-muted leading-relaxed max-w-[44ch]">
              Residential through commercial — repairs, replacements and full system rebuilds across {business.county}.
              Everything below is work we take on directly, with the owners on the job.
            </p>
          </Reveal>
        </div>

        <div className="border-t border-line">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={i * 60} direction="up">
              <article
                id={s.slug}
                className="group relative border-b border-line py-8 md:py-10 hover:bg-mist/60 transition-colors duration-500 scroll-mt-24"
              >
                <span className="absolute left-0 top-0 bottom-0 w-[3px] bg-brand scale-y-0 origin-top group-hover:scale-y-100 transition-transform duration-500"></span>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 px-0 md:px-6">
                  <div className="lg:col-span-4 flex items-start gap-4">
                    <span className="font-display font-extrabold text-lg text-line group-hover:text-brand transition-colors duration-500 mt-1">
                      {s.code}
                    </span>
                    <div>
                      <div className="w-11 h-11 flex items-center justify-center bg-mist text-ink group-hover:bg-brand group-hover:text-white transition-colors duration-500 mb-4">
                        <i className={`${s.icon} text-lg`}></i>
                      </div>
                      <h3 className="font-display font-bold text-xl md:text-2xl text-ink group-hover:text-brand transition-colors">
                        {s.name}
                      </h3>
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <p className="text-sm md:text-[15px] text-body leading-relaxed">{s.detail}</p>
                  </div>

                  <div className="lg:col-span-3">
                    <div className="text-[10px] uppercase tracking-[0.22em] text-muted font-bold mb-3">Typical scope</div>
                    <ul className="space-y-2">
                      {s.scope.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-[13px] text-ink/80">
                          <i className="ri-check-line text-brand mt-0.5"></i>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 lg:mt-5 md:px-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Link
                    to={s.slug === "drains-sewers" ? "/drains-and-sewer-lines" : "/contact"}
                    className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] font-bold text-brand hover:text-brand-dark cursor-pointer whitespace-nowrap"
                  >
                    Ask about this
                    <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform"></i>
                  </Link>
                  <a
                    href={business.phoneHref}
                    className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] font-bold text-ink hover:text-brand cursor-pointer whitespace-nowrap transition-colors"
                  >
                    <i className="ri-phone-fill"></i>
                    {business.phoneDisplay}
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal direction="up" delay={100}>
          <p className="mt-8 text-sm text-muted max-w-[60ch]">
            Don't see your exact situation listed? Most plumbing problems fall somewhere between these — describe it and
            we'll tell you honestly whether it's our work or someone else's.
          </p>
        </Reveal>
      </div>
    </section>
  );
}