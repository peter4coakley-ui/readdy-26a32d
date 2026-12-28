import { useState } from "react";

const faqs = [
  {
    q: "How cold does it actually have to get before a pipe freezes?",
    a: "There is no single number that applies to every house. A line in an exterior wall behind a closed cabinet, with cold air leaking past the sill plate, is at risk on a night that would not trouble pipe running through a heated basement. What pushes a marginal run over the edge is duration plus wind plus a pipe sitting in a space that is not heated \u2014 which is why the same house can be fine for several winters and then split on one bad night.",
  },
  {
    q: "Can I turn the heat down or off while the house is empty?",
    a: "Down, yes; off, no. A building with the heat off for days in a cold stretch is how vacant-property freeze damage happens, and a dripping tap does not make up for it. Keep the heat on at a setting that holds the interior above freezing, and if the building will sit empty through the coldest part of the year, decide between keeping it heated and properly winterizing it rather than assuming it will be fine.",
  },
  {
    q: "Will a space heater in the crawlspace keep a pipe from freezing?",
    a: "Only with care, and only as a stopgap. A unit left unattended in a crawlspace needs clearance from anything combustible and has to be rated for that kind of use, and it does not fix the reason the pipe is cold in the first place \u2014 usually air moving through the rim joist or a vent that should be closed for the season. Sealing the air path and insulating the run is the durable answer; a heater pointed at a pipe is a patch.",
  },
];

export default function FrozenFaq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="pt-2">
      <h2 className="font-display font-extrabold text-2xl md:text-[32px] leading-[1.15] tracking-tight text-ink scroll-mt-28">
        Questions that come up before a cold snap
      </h2>
      <p className="mt-3 text-[15px] md:text-base text-body leading-relaxed">
        Three things customers ask that the rest of this note does not cover.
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
                  aria-controls={`frozen-faq-panel-${i}`}
                  id={`frozen-faq-button-${i}`}
                  className="w-full flex items-start justify-between gap-4 text-left px-5 py-4 md:px-6 md:py-5 cursor-pointer hover:bg-mist transition-colors"
                >
                  <span className="font-display font-bold text-[15px] md:text-base text-ink leading-snug">
                    {faq.q}
                  </span>
                  <i
                    className={`${
                      isOpen ? "ri-subtract-line" : "ri-add-line"
                    } text-brand text-lg mt-0.5 shrink-0 transition-transform`}
                  ></i>
                </button>
              </h3>
              <div
                id={`frozen-faq-panel-${i}`}
                role="region"
                aria-labelledby={`frozen-faq-button-${i}`}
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