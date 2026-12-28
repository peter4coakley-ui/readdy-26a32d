import { useState } from "react";

const faqs = [
  {
    q: "What if the only shutoff I can find is out at the meter pit by the street?",
    a: "That pit and the curb stop inside it usually belong to the water utility, and the stop itself is turned with a long key rather than by hand. The valve you want for your own use is the one inside the building, on the pipe leaving that wall. If there is genuinely no valve inside the house, the utility is the right call for the outside one, and having a valve installed inside is work for a plumber.",
  },
  {
    q: "My main valve has not been touched in years. Should I replace it before something goes wrong?",
    a: "Test it first and let the answer decide. A valve that closes, holds and reopens is doing its job and does not need to be replaced for its age alone. A valve that will not turn, or turns without stopping the flow, is already not a shutoff \u2014 and replacing it on a weekday with nothing leaking is a far calmer job than dealing with it during a burst.",
  },
  {
    q: "Does closing the main drain the water heater or affect the boiler?",
    a: "Closing the main stops new water entering; it does not drain anything on its own. The water heater stays full, and the taps hold what is already in the lines. Draining the system for a repair is a separate procedure, and if the house has a boiler, a tankless unit or any equipment you are not sure about, say so before shutting things down so nobody is guessing at what needs to stay on.",
  },
  {
    q: "I rent the property. Is the valve my problem?",
    a: "The building's plumbing belongs to the owner or the property manager to maintain, so a valve that will not close is theirs to fix. But you are the one who will be standing in the water when something lets go, so it is still worth finding it and testing it once. If it will not turn or will not stop the flow, tell them what you found \u2014 that report is usually what gets it fixed before it matters.",
  },
];

export default function ValveFaq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="pt-2">
      <h2 className="font-display font-extrabold text-2xl md:text-[32px] leading-[1.15] tracking-tight text-ink scroll-mt-28">
        Questions that come up after you find it
      </h2>
      <p className="mt-3 text-[15px] md:text-base text-body leading-relaxed">
        Four things customers ask that the rest of this guide does not answer.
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
                  aria-controls={`valve-faq-panel-${i}`}
                  id={`valve-faq-button-${i}`}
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
                id={`valve-faq-panel-${i}`}
                role="region"
                aria-labelledby={`valve-faq-button-${i}`}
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