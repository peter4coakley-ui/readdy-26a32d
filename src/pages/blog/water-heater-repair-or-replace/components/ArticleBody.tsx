import { Link } from "react-router-dom";
import { business, towns } from "@/mocks/business";
import HeaterFaq from "./HeaterFaq";

const P = "text-[15px] md:text-base leading-[1.78] text-body";
const H2 = "font-display font-extrabold text-2xl md:text-[32px] leading-[1.15] tracking-tight text-ink scroll-mt-28";
const H3 = "font-display font-bold text-lg md:text-xl leading-snug text-ink scroll-mt-28";
const LINK =
  "text-brand font-semibold hover:text-brand-dark underline decoration-line underline-offset-4 transition-colors";

const symptomCategories = [
  {
    icon: "ri-fire-line",
    tag: "Gas",
    title: "No ignition, no flame",
    body: "A gas unit that will not light is usually the ignition path rather than the tank: the pilot, the thermocouple or flame sensor, the igniter, or the gas valve. There is one useful thing to notice before anyone arrives. If the range and the furnace still work, gas is reaching the house and the problem sits at the heater. If nothing gas-fired in the building works, stop looking at the heater and treat it as a supply problem.",
  },
  {
    icon: "ri-flashlight-line",
    tag: "Electric",
    title: "A heating element that has failed",
    body: "Electric heaters run on one or two screw-in elements. An element can fail outright while the tank and everything around it stays sound — the water simply stops warming, or warms slowly because only one element is still doing the work. A breaker that trips when the unit calls for heat is a different symptom with a different cause, and the two are not fixed the same way.",
  },
  {
    icon: "ri-temp-hot-line",
    tag: "Control",
    title: "A thermostat or control that has drifted",
    body: "The unit fires, the water gets warm, and then it goes lukewarm again. Or it never reaches the temperature set on the dial. A thermostat that has drifted, or a control that is not reading the tank correctly, is a part — and a part on a tank that is not leaking is a repair conversation, not a replacement one.",
  },
  {
    icon: "ri-contrast-drop-line",
    tag: "Dip tube",
    title: "A dip tube that has broken off",
    body: "Cold water enters at the top through a tube that carries it down to the bottom, so the hot water sitting at the top of the tank is what leaves first. When that tube cracks or drops off, incoming cold water short-circuits straight to the outlet. The symptom is specific: hot water for a minute or two, then cool — from a tank whose burner or elements are still working perfectly well.",
  },
  {
    icon: "ri-water-percent-line",
    tag: "Sediment",
    title: "Sediment piled on the bottom of the tank",
    body: "Minerals settle out of the water and build up on the floor of the tank, above the burner or around the lower element. The heater rumbles and pops, recovery gets slower, and there is less hot water than the tank should hold. Sediment shortens the life of a tank, but a tank that is still holding water can still be worked with.",
  },
  {
    icon: "ri-plug-line",
    tag: "Supply",
    title: "Power or gas that never arrived",
    body: "A tripped breaker, a fuse blown at the unit, a gas cock left part-way open after other work, an empty propane tank on a rural property. It sounds obvious, and it is still one of the most common reasons a heater 'fails' overnight — worth ruling out before anyone talks about a new unit.",
  },
];

const leakRepair = [
  "The inlet or outlet connection, where the pipe meets the tank",
  "The temperature and pressure relief valve, or the pipe running from it",
  "The drain valve at the bottom, which is opened and closed and can weep",
  "An element gasket on an electric unit",
  "A condensate line on a high-efficiency gas unit",
];

const leakTank = [
  "A rust streak running from a seam or a fitting weld down the side of the jacket",
  "Water at the base of the unit that returns after you dry it, with nothing above it wet",
  "Damp insulation visible where the jacket meets the base",
  "A bulge or a soft spot in the shell",
];

const replaceSigns = [
  {
    title: "The leak is coming through the tank itself",
    body: "The tank is the pressure vessel. Once water is escaping through the shell, the shell is the problem, and there is no seal to re-establish from the outside. This is the one finding that decides the job before anything else is discussed.",
  },
  {
    title: "Corrosion at the base or along the seams",
    body: "Flaking rust at the bottom, a crust around the fittings, or hot water that runs rust-coloured while the cold side is clear. Corrosion that has reached the point of weeping has already thinned the steel underneath, and a patch on the outside does not address that.",
  },
  {
    title: "The same component failing again",
    body: "One failed element is bad luck. Three in the same unit, a thermocouple replaced twice, a control board that has gone more than once — that pattern is the tank telling you something the part never could. This is the same reasoning the company applies to pipework: repair what is worth repairing, rebuild what is not.",
  },
  {
    title: "Water that never gets properly hot, despite the settings",
    body: "If the thermostat has been checked, the elements or burner are working, and the water still will not hold temperature, the accumulated sediment or the condition inside the tank is the limit — and that limit is not adjustable.",
  },
];

const heaterTypes = [
  {
    tag: "Storage tank",
    title: "Tank",
    delivery:
      "A tank holds a set volume of hot water ready at all times and refills as you draw it down. Draw faster than it recovers and the last shower in the house feels it.",
    needs:
      "Floor space, a flue or power supply depending on the fuel, and clearances for service. A like-for-like swap is the least disruptive path when the existing venting and connections are sound.",
  },
  {
    tag: "On demand",
    title: "Tankless",
    delivery:
      "Heats water as it passes through, so there is no stored volume to run out — but output is limited by how much it can heat per minute, and several fixtures at once compete for that.",
    needs:
      "The most demanding of the three to retrofit. It depends on the gas line capacity or the electrical service, the venting it requires, and where it can physically be mounted. None of that can be settled from a brochure.",
  },
  {
    tag: "Efficient",
    title: "Heat pump",
    delivery:
      "Moves heat out of the surrounding air into the tank rather than generating it directly. It recovers more slowly than a conventional unit, which matters in a busy house.",
    needs:
      "Air volume and clearances around it, a condensate path, and — depending on the unit — electrical work. Often best where there is a basement or utility space with room to breathe.",
  },
];

interface CheckItem {
  title: string;
  body: string;
  linkTo?: string;
  linkLabel?: string;
  tail?: string;
}

const checks: CheckItem[] = [
  {
    title: "The manufacturer's label",
    body: "Model, serial and the date of manufacture. It tells the crew what they are looking at before anything is drained, and it makes parts and venting decisions possible without guesswork.",
  },
  {
    title: "Where the water is actually coming from",
    body: "Not where it pools on the floor — where it starts. Water runs down the jacket, along a pipe and into the insulation, so a fitting leak ten inches up can present as a leak at the base. Drying the unit and watching it again is often what separates the two.",
  },
  {
    title: "Venting, on a gas unit",
    body: "The flue type, its slope and its condition, and whether it matches what the unit requires. Venting is a safety system, so this is checked against the manufacturer's instructions rather than by eye.",
  },
  {
    title: "Gas supply or electrical circuit",
    body: "Gas line size, the condition of the shut-off, and whether the unit is getting the supply it was built for. On electric, the circuit, the breaker and the disconnect at the unit.",
  },
  {
    title: "Water pressure and expansion control",
    body: "House pressure, and whether there is a thermal expansion tank or another means of handling expansion on a closed system. Pressure problems elsewhere in the house show up here too — the same reasoning behind our note on ",
    linkTo: "/blog/low-water-pressure-causes",
    linkLabel: "low water pressure causes",
    tail: ".",
  },
  {
    title: "The shut-offs and the access",
    body: "Whether the cold inlet valve and the gas cock still work, whether there is a pan and where it drains, and whether the unit can actually be removed from where it sits. What it takes to get the old one out shapes the work as much as the new one going in.",
  },
];

const maintenance = [
  {
    icon: "ri-drop-line",
    title: "Flush the sediment",
    body: "Drawing water off the bottom of the tank clears the mineral layer before it hardens onto the surface. The interval and the procedure belong to the manufacturer's manual for that unit — they are not the same across models, and some setups make it a job for someone with the right fittings.",
  },
  {
    icon: "ri-shield-check-line",
    title: "Check the anode rod",
    body: "The anode is the sacrificial part inside the tank: it corrodes so the steel does not. Once it is consumed, the tank starts to go. Whether it can be inspected or replaced depends on the unit, so check the manual first — some rods are not serviceable and some tanks are built without one.",
  },
  {
    icon: "ri-temp-cold-line",
    title: "Test the relief valve",
    body: "The temperature and pressure relief valve is the safety device of last resort on the whole tank. It should be operated the way the manufacturer describes, at the interval they set — and if it weeps afterwards or will not reseat, that is not something to leave. Never cap, plug or block it.",
  },
];

export default function ArticleBody() {
  return (
    <div className="space-y-7">
      <p className="text-[17px] md:text-lg leading-[1.72] text-ink font-medium">
        If the tank body itself is leaking, if corrosion has gone through the shell, or if the same part keeps failing,
        replacement is usually the right answer. If it is a failed component on an otherwise sound tank — a heating
        element, a thermostat, an ignition or pilot problem, a thermocouple, a valve or a fitting — a repair usually is.
        &ldquo;No hot water&rdquo; is a symptom with several causes, and a leaking tank, a tripped breaker and a burner
        that will not light all sound identical over the phone. The honest answer comes from looking at the unit.
      </p>

      <p className={P}>
        What follows is the sequence a plumber works through in the basement: what the symptom can mean, what the
        location of a leak tells you, what actually gets checked before a number is put on paper, and where the safety
        lines are. It is written to help you ask better questions — not to replace having the unit looked at.
      </p>

      <h2 id="symptom" className={H2}>
        What &ldquo;no hot water&rdquo; or &ldquo;not enough hot water&rdquo; can actually mean
      </h2>

      <p className={P}>
        These are the categories, not a diagnosis. Which one applies depends on the fuel, the age of the unit and what
        the tank is doing while it runs — and several of them feel exactly the same from the shower.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-line border border-line">
        {symptomCategories.map((c) => (
          <article key={c.title} className="h-full bg-white p-6">
            <div className="flex items-center justify-between gap-4">
              <span className="text-[10px] uppercase tracking-[0.22em] text-muted font-bold">{c.tag}</span>
              <span className="w-10 h-10 flex items-center justify-center bg-mist text-brand">
                <i className={`${c.icon} text-base`}></i>
              </span>
            </div>
            <h3 className="mt-5 font-display font-bold text-lg md:text-xl text-ink leading-snug">{c.title}</h3>
            <p className="mt-3 text-[15px] text-body leading-relaxed">{c.body}</p>
          </article>
        ))}
      </div>

      <div className="border-l-4 border-brand bg-mist px-5 py-5 md:px-6">
        <div className="text-[10px] uppercase tracking-[0.22em] text-brand font-bold mb-3">Worth knowing</div>
        <p className="text-[15px] text-ink leading-relaxed">
          A tank does not have to be old to fail, and it does not have to be new to be worth repairing. What separates
          the two outcomes is which part has given up — a component bolted to the outside of the tank, or the vessel
          itself. That is the whole question, and it is answered by looking.
        </p>
      </div>

      <h2 id="leak" className={H2}>
        Where the leak is decides the answer
      </h2>

      <p className={P}>
        A water heater leak is either water escaping from a joint, a valve or a gasket, or water escaping through the
        tank. One is a repair. The other is not. The complication is that both arrive at the floor in the same place,
        because water runs down the jacket, into the insulation and out at the bottom — so a leak at a fitting can look
        exactly like a leak at the base by the time anyone sees it.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-line border border-line">
        <article className="h-full bg-white p-6">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-brand font-bold">
            <i className="ri-tools-line"></i>
            Usually a repair
          </div>
          <h3 className="mt-3 font-display font-bold text-lg md:text-xl text-ink leading-snug">
            A leak at a fitting, valve or gasket
          </h3>
          <ul className="mt-4 space-y-2.5">
            {leakRepair.map((item) => (
              <li key={item} className="flex items-start gap-2 text-[14px] text-body leading-relaxed">
                <i className="ri-check-line text-brand mt-0.5 shrink-0"></i>
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[13px] text-muted leading-relaxed border-t border-line pt-3">
            Each of these is a point where something is joined or seated. They can be re-seated or replaced on a tank
            that is otherwise holding pressure.
          </p>
        </article>

        <article className="h-full bg-ink text-white p-6 relative overflow-hidden">
          <div className="absolute inset-0 blueprint-grid-dark opacity-60 pointer-events-none"></div>
          <div className="relative">
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-accent font-bold">
              <i className="ri-alert-line"></i>
              Usually a replacement
            </div>
            <h3 className="mt-3 font-display font-bold text-lg md:text-xl leading-snug">
              A leak from the tank body itself
            </h3>
            <ul className="mt-4 space-y-2.5">
              {leakTank.map((item) => (
                <li key={item} className="flex items-start gap-2 text-[14px] text-white/75 leading-relaxed">
                  <i className="ri-close-line text-accent mt-0.5 shrink-0"></i>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[13px] text-white/50 leading-relaxed border-t border-white/15 pt-3">
              A tank is a pressure vessel. Once water is coming through the shell, the shell is the failure and there is
              nothing on the outside that fixes it.
            </p>
          </div>
        </article>
      </div>

      <h2 id="replace" className={H2}>
        The signs that point to replacement rather than repair
      </h2>

      <p className={P}>
        Four findings move the conversation from parts to a unit. None of them is about how old the heater looks.
      </p>

      <ol className="border border-line divide-y divide-line">
        {replaceSigns.map((sign, i) => (
          <li key={sign.title} className="flex gap-4 p-5 md:p-6 bg-white">
            <span className="font-display font-extrabold text-lg text-line shrink-0 pt-0.5">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <div className={H3}>{sign.title}</div>
              <p className="mt-2 text-[15px] text-body leading-relaxed">{sign.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <h3 id="age" className={H3}>
        What the date on the label does and does not tell you
      </h3>

      <p className={P}>
        The manufacture date is context, not a verdict. It tells you how much of the unit's life has been used and it
        helps weigh a repair against a replacement — but a heater does not fail because of the year it was built. The
        two mistakes at this point are mirror images of each other: replacing a sound tank because a cheap part failed,
        and pouring parts into a tank that is already weeping at a seam. Both are decided by looking, not by the label.
      </p>

      <h2 id="types" className={H2}>
        Tank, tankless or heat pump — the real trade-offs
      </h2>

      <p className={P}>
        Three categories, and each one asks something different of the house. This is the part of the decision that
        cannot be made from a spec sheet, because the limits are almost always in the building rather than the box.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-line border border-line">
        {heaterTypes.map((t) => (
          <article key={t.title} className="h-full bg-white p-6 flex flex-col">
            <div className="text-[10px] uppercase tracking-[0.22em] text-brand font-bold">{t.tag}</div>
            <h3 className="mt-3 font-display font-bold text-lg md:text-xl text-ink leading-snug">{t.title}</h3>
            <p className="mt-3 text-[14px] text-body leading-relaxed">{t.delivery}</p>
            <div className="mt-4 pt-4 border-t border-line">
              <div className="text-[10px] uppercase tracking-[0.2em] text-muted font-bold mb-2">What the house needs</div>
              <p className="text-[13px] text-muted leading-relaxed">{t.needs}</p>
            </div>
          </article>
        ))}
      </div>

      <p className={P}>
        Which one fits a particular house depends on the existing venting, the fuel and line size or the electrical
        capacity, the space it has to go in, and how the household actually uses hot water. That assessment is done on
        site, before anything is ordered — the unit that suits the house is not always the one that was asked for, and
        the reverse is just as true.
      </p>

      <h2 id="checks" className={H2}>
        What gets checked on site before anyone quotes
      </h2>

      <p className={P}>
        A price given over the phone for a water heater is a guess dressed as a quote. These are the things that change
        the work, and all of them need the unit in front of someone.
      </p>

      <div className="border border-line divide-y divide-line">
        {checks.map((check) => (
          <div key={check.title} className="flex flex-col sm:flex-row gap-4 p-5 md:p-6 bg-white">
            <span className="w-10 h-10 flex items-center justify-center bg-mist text-brand shrink-0">
              <i className="ri-checkbox-circle-line text-base"></i>
            </span>
            <div>
              <div className="font-display font-bold text-base md:text-lg text-ink leading-snug">{check.title}</div>
              <p className="mt-2 text-[15px] text-body leading-relaxed">
                {check.body}
                {check.linkTo && (
                  <>
                    <Link to={check.linkTo} className={LINK}>
                      {check.linkLabel}
                    </Link>
                    {check.tail}
                  </>
                )}
              </p>
            </div>
          </div>
        ))}
      </div>

      <h2 id="maintenance" className={H2}>
        Maintenance that stretches a heater&rsquo;s life
      </h2>

      <p className={P}>
        Three items do most of the work. The intervals and the exact procedure belong to the manufacturer&rsquo;s manual
        for the specific unit — they vary between models, and following the wrong one on the wrong tank is how a
        maintenance job turns into a repair.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-line border border-line">
        {maintenance.map((m) => (
          <article key={m.title} className="h-full bg-white p-6">
            <span className="w-10 h-10 flex items-center justify-center bg-mist text-brand">
              <i className={`${m.icon} text-base`}></i>
            </span>
            <h3 className="mt-4 font-display font-bold text-base md:text-lg text-ink leading-snug">{m.title}</h3>
            <p className="mt-2 text-[14px] text-body leading-relaxed">{m.body}</p>
          </article>
        ))}
      </div>

      <div id="safety" className="border border-line bg-ink text-white relative overflow-hidden scroll-mt-28">
        <div className="absolute inset-0 blueprint-grid-dark opacity-60 pointer-events-none"></div>
        <div className="relative px-5 py-6 md:px-7 md:py-7">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-accent font-bold mb-3">
            <i className="ri-error-warning-line"></i>
            Safety, before anything else
          </div>
          <h2 className="font-display font-extrabold text-xl md:text-2xl leading-snug text-white">
            Gas, venting and the relief valve are not DIY systems
          </h2>
          <div className="mt-4 space-y-3 text-[15px] text-white/75 leading-relaxed">
            <p>
              If you smell gas, do not investigate it and do not switch anything on or off. Get everyone out of the
              building and call the gas utility or emergency services from outside. That step comes before any
              conversation about the heater.
            </p>
            <p>
              On any combustion appliance, working carbon monoxide alarms matter — they are the only warning you get for
              a problem you cannot see or smell. And venting is a safety system in its own right: a flue that is the
              wrong type, the wrong slope or in poor condition is not a performance issue.
            </p>
            <p>
              Venting work and anything involving the temperature and pressure relief valve should be done by a licensed
              plumber and confirmed against the manufacturer&rsquo;s instructions and the requirements that apply at the
              property. The relief valve is the last line of defence on the tank; it is never capped, plugged or blocked,
              and it should never be piped somewhere that would hide it discharging.
            </p>
          </div>
        </div>
      </div>

      <h2 id="how" className={H2}>
        How the work runs here
      </h2>

      <p className={P}>
        {business.name} is a father and son owned and operated company, which changes one thing that matters on a job
        like this: the people who look at the heater are the people who do the work. There is no call centre in between
        and no rotating crew arriving at the door.
      </p>

      <ol className="border border-line divide-y divide-line">
        {[
          {
            title: "You call and reach the people doing the work.",
            body: "Describe what is happening — no hot water, lukewarm, leaking, tripping — and where it is coming from if you can see it.",
          },
          {
            title: "We come out and find the real cause.",
            body: "The unit is looked at rather than the symptom being quoted. Which part failed, and whether the tank itself is still sound, is the whole basis of the decision.",
          },
          {
            title: "You get the scope and a straight price in writing.",
            body: "In plain language, before anything is opened up or ordered. The estimate is free, and there is no obligation to book on the spot.",
          },
          {
            title: "The work is done clean and finished properly.",
            body: "Repair what is worth repairing and rebuild what is not — the same rule applied to a water heater as to a pipe run that keeps failing.",
          },
        ].map((step, i) => (
          <li key={step.title} className="flex gap-4 p-5 md:p-6 bg-white">
            <span className="font-display font-extrabold text-lg text-line shrink-0 pt-0.5">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <div className="font-display font-bold text-base md:text-lg text-ink leading-snug">{step.title}</div>
              <p className="mt-2 text-[15px] text-body leading-relaxed">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <HeaterFaq />

      <h2 id="area" className={H2}>
        Serving Anne Arundel County
      </h2>

      <p className={P}>
        Work runs across {business.region}, from a house call to commercial infrastructure work with property managers,
        builders and business owners. The full{" "}
        <Link to="/services" className={LINK}>
          scope of work
        </Link>{" "}
        covers residential supply, drain and fixture systems, repipes and rebuilds, drains and sewer lines, and ongoing
        maintenance. More notes like this one sit on the{" "}
        <Link to="/blog" className={LINK}>
          field notes index
        </Link>
        .
      </p>

      <ul className="flex flex-wrap gap-2">
        {towns.map((town) => (
          <li
            key={town}
            className="inline-flex items-center gap-1.5 border border-line bg-mist px-3 py-1.5 text-[12px] text-ink"
          >
            <i className="ri-map-pin-2-line text-brand text-[13px]"></i>
            {town}
          </li>
        ))}
      </ul>

      <p className={P}>
        If the heater is leaking, lukewarm or refusing to light, call{" "}
        <a
          href={business.phoneHref}
          className="text-ink font-bold hover:text-brand transition-colors whitespace-nowrap"
        >
          {business.phoneDisplay}
        </a>{" "}
        or send the details through the{" "}
        <Link to="/contact" className={LINK}>
          free estimate request
        </Link>
        . Someone will look at the unit, tell you what has actually failed, and put the repair or the replacement in
        writing — with no pressure to decide on the spot.
      </p>
    </div>
  );
}