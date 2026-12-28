import { useState } from "react";

const faqs = [
  {
    q: "Do chemical drain cleaners help or hurt?",
    a: "A chemical cleaner can open a slow sink, and it does nothing useful for the kind of blockage this article is about. Its real limitation is that it clears the liquid path, not the thing causing it \u2014 a body of wipes, roots, or grease that has set will still be there afterwards, and the drain starts slowing again. The other problem is that a caustic product sitting in a trap is hard on the fittings and seals it rests against, and on older pipe it is not something to leave in overnight. If a drain has already been treated once and slowed again, that is the point to stop pouring and start looking.",
  },
  {
    q: "Does a garbage disposal make it safe to send food down the drain?",
    a: "It makes scraps smaller, which is not the same as making them harmless. What the disposal grinds still has to travel a line with bends in it, and small wet particles settle where the flow slows \u2014 coffee grounds and starchy things especially. The practical habit is to run water while it grinds and for a little after, keep fibrous and greasy things out of it entirely, and treat the disposal as a convenience for the plate rather than a bin. Grease still goes in a can either way.",
  },
  {
    q: "Are wipes labelled septic safe any different?",
    a: "They are a different claim. A septic-safe label speaks to how a product behaves in a tank, and the blockages this article describes happen in the pipe before anything reaches a tank \u2014 at a joint, a scale buildup, or a root intrusion. A wipe still has to hold together while it is being used, and that strength is what lets it snag. If the concern is a septic system, keeping wipes, paper towels and grease out of the line serves the system better than choosing one label over another.",
  },
  {
    q: "Can a clog clear itself if I just wait?",
    a: "Sometimes a slow drain will speed up on its own, and that is almost always a partial blockage that shifted rather than disappeared. Grease does not dissolve in cold water, wipes do not disperse, and roots do not withdraw \u2014 so what is left behind keeps catching material until the drain stops again, usually at a less convenient moment. Waiting is reasonable for a single sluggish sink with nothing backing up anywhere else. Waiting is not reasonable once water is coming back up, more than one fixture is affected, or there is a smell.",
  },
];

export default function FlushFaq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="pt-2">
      <h2 className="font-display font-extrabold text-2xl md:text-[32px] leading-[1.15] tracking-tight text-ink scroll-mt-28">
        Questions this article doesn&rsquo;t already answer
      </h2>
      <p className="mt-3 text-[15px] md:text-base text-body leading-relaxed">
        Four that come up on the phone, answered in plain terms.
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
                  aria-controls={`flush-faq-panel-${i}`}
                  id={`flush-faq-button-${i}`}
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
                id={`flush-faq-panel-${i}`}
                role="region"
                aria-labelledby={`flush-faq-button-${i}`}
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