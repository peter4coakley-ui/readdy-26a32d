import { useState } from "react";

const faqs = [
  {
    q: "Should I shut the main off while I wait for someone to come out?",
    a: "If water is visibly running, a fixture will not stop, or you can hear it moving with everything closed, then yes — closing the main is the right move, and it is why the valve is worth finding before you need it. If the loss is slow enough that the meter creeps but nothing is flooding, leaving the water on is usually safe enough until the cause is looked at, and it keeps the house usable. If you are not sure which situation you are in, close it and call.",
  },
  {
    q: "Will the utility adjust the bill once the leak is fixed?",
    a: "That is the utility's decision, not a plumber's, and the answer varies. What is certain is that the bill you have already received reflects water that physically passed through the meter, so fixing the leak stops the next one climbing rather than clearing the last one. If you want to ask about an adjustment, the number on your statement is the one to call — and having the date the leak was found and repaired to hand is the detail that tends to matter.",
  },
  {
    q: "My neighbour's bill is lower than mine. Does that mean I have a leak?",
    a: "Not on its own. Two houses of different sizes, with different numbers of people, appliances and habits, will use different amounts of water. A comparison is only useful against your own previous bills, because that is the only baseline where the other variables are held still. A jump against your own pattern is the signal worth chasing; a difference against someone else's household is not.",
  },
  {
    q: "Can a leaky tap really move the bill that much?",
    a: "A tap that drips steadily is losing water every hour of every day, including the hours nobody is home, and that adds up over a billing period in a way a single dripping episode does not suggest. It is also the cheapest kind of leak to stop, which is why it sits near the top of the list. The one caveat: a tap loses water down the drain, so it will not necessarily show as a damp patch anywhere — the meter reading is what tells you.",
  },
];

export default function BillFaq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="pt-2">
      <h2 className="font-display font-extrabold text-2xl md:text-[32px] leading-[1.15] tracking-tight text-ink scroll-mt-28">
        Questions that come up after the meter test
      </h2>
      <p className="mt-3 text-[15px] md:text-base text-body leading-relaxed">
        Four things this article does not already answer, in plain terms.
      </p>

      <div className="mt-6 border border-line divide-y divide-line bg-white">
        {faqs.map((faq, i) => {
          const isOpen = open === i;
          return (
            <div key={faq.q}>
              <h3 className="m-0">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`bill-faq-panel-${i}`}
                  id={`bill-faq-button-${i}`}
                  className="w-full flex items-start justify-between gap-4 text-left px-5 py-4 md:px-6 md:py-5 cursor-pointer hover:bg-mist transition-colors"
                >
                  <span className="font-display font-bold text-[15px] md:text-base text-ink leading-snug">{faq.q}</span>
                  <i
                    className={`${
                      isOpen ? "ri-subtract-line" : "ri-add-line"
                    } text-brand text-lg mt-0.5 shrink-0 transition-transform`}
                  ></i>
                </button>
              </h3>
              <div
                id={`bill-faq-panel-${i}`}
                role="region"
                aria-labelledby={`bill-faq-button-${i}`}
                hidden={!isOpen}
                className="px-5 md:px-6 pb-5 -mt-1"
              >
                <p className="text-[15px] text-body leading-relaxed border-l-2 border-line pl-4">{faq.a}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}