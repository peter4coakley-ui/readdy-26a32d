import { useState } from "react";

const faqs = [
  {
    q: "Can this work be done outside business hours?",
    a: "Often, yes — but it is decided job by job rather than promised in advance. What the site states plainly is that commercial work is sequenced around tenant hours so the doors stay open. If a particular repair cannot be done while a suite is trading, the timing is worked out with the property manager when the scope is put in writing, so nobody is guessing about who needs to be told what.",
  },
  {
    q: "Do you work on rental properties and portfolios?",
    a: "Yes. Rental properties are named on this site alongside homes and commercial buildings, and property managers are one of the customer types the commercial side is built around. A single rental unit and a multi-building portfolio are looked at the same way: what is actually failing, what is worth repairing, and what should be planned rather than patched.",
  },
  {
    q: "Will one visit cover the drains and the supply side?",
    a: "It can. The same team handles drain and sewer work and the supply, fixture and rebuild side, which is the practical advantage of not splitting a building between two contractors. One visit is not automatically the right shape for every building, though — if a line needs locating and assessment first, that is what gets done before anyone quotes the repair.",
  },
  {
    q: "We don't know which line is failing. Is that a problem?",
    a: "No. That is the normal starting point. On site the cause gets found rather than guessed at from the symptom — a complaint about a restroom, a slow drain in one suite, water showing up where nobody expected it. The scope and the price go in writing after that, in plain language, before anything is opened up.",
  },
];

export default function MaintenanceFaq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div>
      <div className="text-[10px] uppercase tracking-[0.22em] text-brand font-bold mb-3">Questions</div>
      <h2 className="font-display font-extrabold text-2xl md:text-[32px] leading-[1.15] tracking-tight text-ink scroll-mt-28">
        A few things property managers ask
      </h2>

      <div className="mt-6 border border-line divide-y divide-line">
        {faqs.map((faq, i) => {
          const isOpen = open === i;
          return (
            <div key={faq.q} className="bg-white">
              <h3>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`commercial-faq-panel-${i}`}
                  className="w-full flex items-start justify-between gap-4 text-left px-5 py-5 cursor-pointer hover:bg-mist transition-colors"
                >
                  <span className="font-display font-bold text-base md:text-lg text-ink leading-snug">{faq.q}</span>
                  <span className="w-7 h-7 flex items-center justify-center shrink-0 text-brand mt-0.5">
                    <i className={isOpen ? "ri-subtract-line text-lg" : "ri-add-line text-lg"}></i>
                  </span>
                </button>
              </h3>
              <div id={`commercial-faq-panel-${i}`} hidden={!isOpen} className="px-5 pb-5">
                <p className="text-[15px] text-body leading-relaxed max-w-[62ch]">{faq.a}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}