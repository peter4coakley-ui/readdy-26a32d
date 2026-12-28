import { useState } from "react";
import Reveal from "@/components/base/Reveal";
import { business } from "@/mocks/business";
import { homeFaqs } from "@/mocks/homeFaq";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-mist">
      <div className="w-full px-5 md:px-8 lg:px-12 py-16 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <Reveal direction="up" className="lg:col-span-4">
            <div className="text-[11px] uppercase tracking-[0.28em] text-brand font-bold mb-4">Questions</div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl leading-[1.05] tracking-tight text-ink">
              Straight answers.
            </h2>
            <p className="mt-5 text-[15px] md:text-base text-muted leading-relaxed max-w-[34ch]">
              Common questions, answered plainly.
            </p>

            <a
              href={business.phoneHref}
              className="mt-8 inline-flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.14em] text-ink hover:text-brand border-b-2 border-ink hover:border-brand pb-1.5 cursor-pointer whitespace-nowrap transition-colors"
            >
              <i className="ri-phone-fill text-brand"></i>
              {business.phoneDisplay}
            </a>
          </Reveal>

          <Reveal direction="up" delay={120} className="lg:col-span-8">
            <div className="border-t border-line bg-white/40">
              {homeFaqs.map((item, i) => {
                const isOpen = open === i;
                const panelId = `home-faq-panel-${i}`;
                const buttonId = `home-faq-button-${i}`;
                return (
                  <div key={item.q} className="border-b border-line">
                    <h3 className="m-0">
                      <button
                        id={buttonId}
                        type="button"
                        onClick={() => setOpen(isOpen ? null : i)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className="w-full flex items-start justify-between gap-5 px-5 md:px-6 py-5 text-left cursor-pointer group"
                      >
                        <span className="font-display font-bold text-base md:text-lg text-ink group-hover:text-brand transition-colors leading-snug">
                          {item.q}
                        </span>
                        <span
                          className={`shrink-0 w-6 h-6 flex items-center justify-center text-muted mt-0.5 transition-transform duration-300 ${
                            isOpen ? "rotate-45 text-brand" : ""
                          }`}
                          aria-hidden="true"
                        >
                          <i className="ri-add-line text-lg"></i>
                        </span>
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      hidden={!isOpen}
                      className={`overflow-hidden transition-all duration-300 ${
                        isOpen ? "max-h-[40rem] opacity-100" : "max-h-0 opacity-0"
                      }`}
                    >
                      <p className="px-5 md:px-6 pb-6 pr-10 md:pr-14 text-[15px] text-body leading-relaxed">
                        {item.a}
                      </p>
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