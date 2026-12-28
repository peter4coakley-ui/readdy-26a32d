import { useState } from "react";

const faqs = [
  {
    q: "Is a running toilet actually costing me money?",
    a: "Yes. The fixture is moving water continuously, and metered water is billed by volume — so a toilet that runs all day is billed all day, whether or not you are home. How much it comes to depends on how much is passing and what the water and sewer rates are where you live, which is why it is better to think of it as water leaving the house until the part is fixed rather than in pounds and pence. It is also water running into a fixture that is already not working correctly.",
  },
  {
    q: "Can I just shut the water off to it and deal with it later?",
    a: "Closing the stop valve behind the toilet stops the water and stops the waste, so it is a reasonable stopgap when the running starts at an awkward moment — but it leaves the fixture unusable, and a stop valve that gets left closed for a long time can seize or weep when it is finally opened again. If there is only one bathroom in the house, that stopgap has a practical limit. Use it to get through the night, not through the month.",
  },
  {
    q: "Can I replace the flapper myself?",
    a: "Often, yes — it is the one part on this list most homeowners can change, and it needs no special tools. Two things make the difference. Get the part that matches the valve in your tank rather than a universal one that nearly fits, and clean the seat the flapper lands on before fitting the new one, because new rubber on a scaled seat will weep exactly like the old rubber did. If the seat is rough and will not clean up, that is the point where it stops being a homeowner job.",
  },
  {
    q: "Why did it start right after I replaced the handle?",
    a: "Almost always the chain. A replacement handle can sit at a slightly different angle, which changes how much slack the chain has — too much and it drops under the flapper, too little and it holds the flapper off its seat. Check that the chain hangs with a little slack, that it is not hooked on itself or on the overflow tube, and that the handle returns fully on its own when you let go. If the handle still does not come back, the lever inside the tank is the next thing to look at.",
  },
];

export default function ToiletFaq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="pt-2">
      <h2 className="font-display font-extrabold text-2xl md:text-[32px] leading-[1.15] tracking-tight text-ink scroll-mt-28">
        Questions people ask before they call
      </h2>
      <p className="mt-3 text-[15px] md:text-base text-body leading-relaxed">
        Four things this article does not already cover, answered plainly.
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
                  aria-controls={`toilet-faq-panel-${i}`}
                  id={`toilet-faq-button-${i}`}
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
                id={`toilet-faq-panel-${i}`}
                role="region"
                aria-labelledby={`toilet-faq-button-${i}`}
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