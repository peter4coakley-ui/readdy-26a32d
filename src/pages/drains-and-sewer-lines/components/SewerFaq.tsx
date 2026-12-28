import { useState } from "react";
import Reveal from "@/components/base/Reveal";
import { sewerFaqs } from "@/mocks/sewer";

export default function SewerFaq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-white">
      <div className="w-full px-5 md:px-8 lg:px-12 pb-16 md:pb-24 pt-2">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <Reveal direction="up" className="lg:col-span-4">
            <div className="text-[11px] uppercase tracking-[0.28em] text-brand font-bold mb-4">Questions</div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl leading-[1.08] tracking-tight text-ink">
              Straight answers.
            </h2>
            <p className="mt-5 text-[15px] text-muted leading-relaxed max-w-[34ch]">
              The four things people ask most before a line gets opened up.
            </p>
          </Reveal>

          <Reveal direction="up" delay={120} className="lg:col-span-8">
            <div className="border-t border-line">
              {sewerFaqs.map((item, i) => {
                const isOpen = open === i;
                return (
                  <div key={item.q} className="border-b border-line">
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="w-full flex items-start justify-between gap-5 py-5 text-left cursor-pointer group"
                    >
                      <span className="font-display font-bold text-base md:text-lg text-ink group-hover:text-brand transition-colors leading-snug">
                        {item.q}
                      </span>
                      <span
                        className={`shrink-0 w-6 h-6 flex items-center justify-center text-muted mt-0.5 transition-transform duration-300 ${
                          isOpen ? "rotate-45 text-brand" : ""
                        }`}
                      >
                        <i className="ri-add-line text-lg"></i>
                      </span>
                    </button>
                    <div
                      className={`overflow-hidden transition-all duration-300 ${
                        isOpen ? "max-h-[32rem] opacity-100" : "max-h-0 opacity-0"
                      }`}
                    >
                      <p className="pb-5 pr-8 text-[15px] text-body leading-relaxed">{item.a}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}