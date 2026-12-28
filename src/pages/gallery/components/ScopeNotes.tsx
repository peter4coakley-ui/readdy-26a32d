import { useState } from "react";
import { Link } from "react-router-dom";
import { fieldScopes } from "@/mocks/jobs";
import Reveal from "@/components/base/Reveal";

const filters = ["All", "Residential", "Commercial", "Infrastructure", "Maintenance"];

export default function ScopeNotes() {
  const [active, setActive] = useState("All");

  const visible = active === "All" ? fieldScopes : fieldScopes.filter((s) => s.tag === active);

  return (
    <section className="bg-mist">
      <div className="w-full px-5 md:px-8 lg:px-12 py-14 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-8 md:mb-10">
          <Reveal direction="up" className="lg:col-span-7">
            <div className="text-[11px] uppercase tracking-[0.28em] text-brand font-bold mb-4">Job Scopes</div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl leading-[1.05] tracking-tight text-ink">
              The kind of work
              <br />
              we take on.
            </h2>
          </Reveal>
          <Reveal direction="up" delay={120} className="lg:col-span-5">
            <p className="text-[15px] text-muted leading-relaxed max-w-[44ch]">
              A snapshot of the scopes we run most often. Each one is quoted on its own merits — no packages, no
              padding.
            </p>
          </Reveal>
        </div>

        <div className="flex flex-wrap items-center gap-2 mb-8">
          {filters.map((f) => {
            const isActive = active === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setActive(f)}
                className={`px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] cursor-pointer whitespace-nowrap border transition-colors duration-300 ${
                  isActive
                    ? "bg-ink border-ink text-white"
                    : "bg-white border-line text-muted hover:border-ink hover:text-ink"
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-line border border-line">
          {visible.map((s, i) => (
            <div
              key={s.code}
              style={{ animation: "fadeUp 500ms cubic-bezier(0.22,1,0.36,1) both", animationDelay: `${i * 60}ms` }}
              className="group relative bg-white p-6 md:p-7 hover:bg-ink transition-colors duration-500"
            >
              <span className="absolute inset-x-0 top-0 h-[3px] bg-brand scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500"></span>
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.2em] text-brand font-bold">{s.tag}</span>
                <span className="font-display font-extrabold text-xl text-line group-hover:text-accent transition-colors duration-500">
                  {s.code}
                </span>
              </div>
              <h3 className="mt-5 font-display font-bold text-lg text-ink group-hover:text-white transition-colors duration-500">
                {s.title}
              </h3>
              <p className="mt-2.5 text-sm text-muted leading-relaxed group-hover:text-white/60 transition-colors duration-500">
                {s.note}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-line px-5 py-5 md:px-7">
          <div className="flex items-start gap-3">
            <i className="ri-camera-line text-brand text-xl mt-0.5"></i>
            <p className="text-sm text-body max-w-[54ch] leading-relaxed">
              Project photos are added as jobs wrap up. Want to see something closer to your situation? Ask — we'll walk
              you through comparable work.
            </p>
          </div>
          <Link
            to="/contact"
            className="shrink-0 inline-flex items-center gap-2 bg-ink hover:bg-brand text-white text-[11px] font-bold uppercase tracking-[0.14em] px-5 py-3 whitespace-nowrap cursor-pointer transition-colors duration-300"
          >
            Ask us
            <i className="ri-arrow-right-line"></i>
          </Link>
        </div>
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}