import { useState } from "react";

const faqs = [
  {
    q: "How do I know if my house has galvanized pipes?",
    a: "Look at the exposed supply lines near the water heater or where the main line comes into the house. Galvanized steel is dull grey and usually has bulky threaded fittings; a magnet will stick to it, and it won't stick to copper or PEX. If the pipe has been painted, check a spot that doesn't show. If you're not sure what you're looking at, that gets identified during the estimate.",
  },
  {
    q: "Does a repipe mean tearing out all my walls?",
    a: "Not all of them. Openings are made where lines have to be reached and where fixtures connect — usually fewer and smaller than people expect, and planned before the work starts. The written scope lists what gets opened, so there are no surprises once the drop cloths come out.",
  },
  {
    q: "How long does a repipe take?",
    a: "It depends on the size of the house, how many fixtures are involved and how accessible the lines are. Rather than promise a number before seeing the property, the expected working days go into the written scope so you can plan around them.",
  },
];

export default function PostFaq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="mt-14 pt-10 border-t border-line">
      <div className="text-[11px] uppercase tracking-[0.28em] text-brand font-bold mb-3">Questions</div>
      <h2 className="font-display font-extrabold text-2xl md:text-3xl leading-[1.15] tracking-tight text-ink mb-6">
        Answered quickly.
      </h2>

      <div className="border-t border-line">
        {faqs.map((item, i) => {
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
    </section>
  );
}