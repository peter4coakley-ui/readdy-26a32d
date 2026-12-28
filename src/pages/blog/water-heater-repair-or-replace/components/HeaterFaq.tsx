import { useState } from "react";

const faqs = [
  {
    q: "The tank is leaking. Can I keep using it while I decide?",
    a: "No. Shut the cold water off to the heater and turn the unit off — the breaker for an electric one, the gas control for a gas one. A tank that is weeping through the shell is already past the point of holding pressure, and it can let go without warning rather than easing off. Compare that against the cost of the decision and the answer is straightforward: contained now, decided after.",
  },
  {
    q: "Is it worth repairing an older water heater?",
    a: "Age on its own does not decide it. What decides it is whether the shell is sound and whether the failure is a part that can be replaced on it. A failed element on a tank that is not leaking is a repair by almost any reading; a tank weeping at a seam is not worth another part regardless of how recently it was installed. Ask what specifically failed and have someone look at the base and the seams before you treat the date on the label as the answer.",
  },
  {
    q: "Does a replacement need a permit or an inspection?",
    a: "That depends on where the property is and what the work involves, so it is not something to answer from an article. Requirements vary, and gas work and venting are treated differently from a straight electric swap. The right sequence is to have the installation assessed for the specific address and confirm what applies there before the work is scheduled — the installer should be able to tell you plainly what is required for your job.",
  },
  {
    q: "What should I have ready when I call?",
    a: "Four things: whether the unit is gas or electric (or tankless), what it is doing — no hot water, lukewarm, leaking, tripping — where the water is appearing if you can see it, and whether anything else gas-fired in the building is still working. It also helps to know how the unit is reached: a basement, a closet, a crawlspace, or boxed in behind a panel. That last detail often shapes the visit more than the fault does.",
  },
];

export default function HeaterFaq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="pt-2">
      <h2 className="font-display font-extrabold text-2xl md:text-[32px] leading-[1.15] tracking-tight text-ink scroll-mt-28">
        Questions that come up at the kitchen table
      </h2>
      <p className="mt-3 text-[15px] md:text-base text-body leading-relaxed">
        Four things customers ask that the rest of this article does not answer.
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
                  aria-controls={`heater-faq-panel-${i}`}
                  id={`heater-faq-button-${i}`}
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
                id={`heater-faq-panel-${i}`}
                role="region"
                aria-labelledby={`heater-faq-button-${i}`}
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