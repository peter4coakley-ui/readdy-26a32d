import { Link } from "react-router-dom";
import Reveal from "@/components/base/Reveal";
import { business } from "@/mocks/business";

const points = [
  {
    icon: "ri-user-heart-line",
    title: "Father and son",
    desc: "The names on the truck are the names on the job. You're not routed through a call centre or a rotating crew.",
  },
  {
    icon: "ri-stack-line",
    title: "Residential to commercial",
    desc: "The same team handles a house call and a commercial rebuild — one standard, whichever side of the work it is.",
  },
  {
    icon: "ri-refresh-line",
    title: "Rebuild, not patch",
    desc: "We repair what's worth repairing and rebuild what isn't, so the system stops being a recurring problem.",
  },
];

export default function Intro() {
  return (
    <section className="bg-white">
      <div className="w-full px-5 md:px-8 lg:px-12 py-16 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <Reveal direction="right" className="lg:col-span-5">
            <div className="relative bg-ink p-8 md:p-12 overflow-hidden">
              <div className="absolute inset-0 blueprint-grid-dark opacity-70"></div>
              <div className="absolute -top-16 -right-16 w-48 h-48 border border-accent/20 rounded-full"></div>
              <div className="absolute -bottom-20 -left-20 w-56 h-56 border border-white/5 rounded-full"></div>

              <div className="relative flex flex-col items-center text-center">
                <img
                  src={business.logoBadge}
                  alt="Jackowski Plumbing Infrastructure badge logo"
                  title="Jackowski Plumbing Infrastructure"
                  className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover ring-1 ring-white/20"
                />
                <div className="mt-7 text-[10px] uppercase tracking-[0.26em] text-accent font-bold">
                  Jackowski Plumbing Infrastructure, LLC
                </div>
                <div className="mt-3 font-display font-extrabold text-2xl md:text-3xl text-white tracking-tight">
                  {business.tagline}
                </div>
                <div className="mt-6 w-14 h-[3px] bg-brand"></div>
                <div className="mt-6 text-[11px] uppercase tracking-[0.2em] text-white/45">
                  {business.region}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal direction="left" delay={120} className="lg:col-span-7">
            <div className="text-[11px] uppercase tracking-[0.28em] text-brand font-bold mb-4">The Business</div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl leading-[1.06] tracking-tight text-ink">
              Family behind
              <br />
              the name.
            </h2>
            <div className="mt-6 space-y-4 text-[15px] md:text-lg text-body leading-relaxed max-w-[52ch]">
              <p>
                Jackowski Plumbing Infrastructure is a father and son owned and operated plumbing company based in Anne
                Arundel County, Maryland.
              </p>
              <p>
                From residential plumbing all the way to commercial work, we rebuild and maintain the systems that keep
                your water running. When you hire us, you get family behind the name.
              </p>
            </div>

            <div className="mt-9 space-y-5">
              {points.map((p, i) => (
                <Reveal key={p.title} delay={i * 90} direction="up">
                  <div className="group flex items-start gap-4 pb-5 border-b border-line last:border-b-0 cursor-default">
                    <span className="w-10 h-10 shrink-0 flex items-center justify-center bg-mist text-brand group-hover:bg-brand group-hover:text-white transition-colors duration-300">
                      <i className={`${p.icon} text-lg`}></i>
                    </span>
                    <div>
                      <div className="font-display font-bold text-[15px] md:text-base text-ink">{p.title}</div>
                      <p className="mt-1 text-sm text-muted leading-relaxed max-w-[46ch]">{p.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Link
              to="/services"
              className="group mt-8 inline-flex items-center gap-3 border-2 border-ink hover:bg-ink hover:text-white text-ink px-6 py-3.5 text-[12px] font-bold uppercase tracking-[0.14em] cursor-pointer whitespace-nowrap transition-all duration-300 hover:gap-5"
            >
              See the full scope
              <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform"></i>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}