import { Link } from "react-router-dom";
import { business, towns } from "@/mocks/business";
import BillFaq from "./BillFaq";

const P = "text-[15px] md:text-base leading-[1.78] text-body";
const H2 = "font-display font-extrabold text-2xl md:text-[32px] leading-[1.15] tracking-tight text-ink scroll-mt-28";
const H3 = "font-display font-bold text-lg md:text-xl leading-snug text-ink scroll-mt-28";
const LINK =
  "text-brand font-semibold hover:text-brand-dark underline decoration-line underline-offset-4 transition-colors";

const meterSteps = [
  {
    title: "Turn everything off, not just the taps",
    body: "Taps, the shower, the outside spigot, the washing machine mid-cycle, the dishwasher, a fridge with an ice maker, a humidifier, a boiler feed. Anything that fills on its own counts. If you have a pool with an auto top-up, turn that off too, or you will be reading the pool's water use rather than the house's.",
  },
  {
    title: "Find the meter and note which part moves",
    body: "Depending on the house, the meter sits in a basement, a utility closet, or a pit near the property line. Most have a small leak-indicator dial or a sweep hand that turns even when the flow is slight, in addition to the numbers. That indicator is the useful part — it will show movement long before the digits change.",
  },
  {
    title: "Watch it for a few minutes with nothing running",
    body: "Stand and look. Any movement on the indicator, with nothing drawing water anywhere in the house, means water is passing the meter. If it is a slow creep, give it more time rather than calling it after thirty seconds.",
  },
  {
    title: "Read the numbers, then read them again later",
    body: "Write the reading down. Come back an hour or two later, having drawn no water, and read it again. The difference is the volume that left the system while the house was idle — which is the number that tells you whether this is a constant loss or something that only happens when a fixture runs.",
  },
  {
    title: "If the house main is easy to reach, close it",
    body: "With the main closed, the house is isolated from the run that comes in from the street. If the meter still moves with the house main shut, the loss is on that incoming run rather than inside the walls. That one check saves a lot of searching — but only close a valve you can operate comfortably, and do not force one that has not moved in years.",
  },
];

const fixtureChecks = [
  {
    icon: "ri-water-flash-line",
    title: "A tap that drips",
    body: "Steady, quiet and easy to ignore — and it runs every hour of the day, including the ones nobody is home. A tap dripping into a drain shows no damp patch anywhere, so the meter is the only place the loss becomes visible.",
  },
  {
    icon: "ri-showers-line",
    title: "A shower head that will not shut off",
    body: "A head that keeps running after the valve is closed, or weeps from the joint where it meets the arm, is losing water constantly. It is often mistaken for a drainage issue because the water disappears down the shower drain.",
  },
  {
    icon: "ri-link",
    title: "Supply lines under sinks and behind the toilet",
    body: "Look at the braided or plastic line feeding each fixture and the valve it connects to. The signs are a damp fitting, green or white crust on the metal, a swollen or blistered hose, or water tracking along the pipe to somewhere unexpected. These fail quietly and then all at once.",
  },
  {
    icon: "ri-contrast-drop-line",
    title: "The toilet fill valve",
    body: "A valve that hisses after the tank is already full, or a water level set high enough to spill down the overflow tube, sends water into the bowl continuously. It looks like a toilet problem rather than a bill problem, which is why it goes unnoticed.",
  },
  {
    icon: "ri-sun-line",
    title: "An outdoor spigot or hose bib",
    body: "A bib that weeps after a freeze, a hose left running behind a bush, or a split in the hose itself. Outside water is billed the same as inside water, and a bib on the far side of the house is easy to forget about entirely.",
  },
  {
    icon: "ri-temp-hot-line",
    title: "The water heater",
    body: "A leak at a fitting, the drain valve or the relief valve keeps water moving, and a weeping tank sends it to the floor or into the pan. Either way it is water you paid for, and it is usually found by looking rather than listening.",
  },
];

const undergroundSigns = [
  "A soft or spongy patch in the lawn that does not dry out after the rest of the yard does",
  "A strip of grass that stays greener than everything around it, or a patch that will not grow at all",
  "Water surfacing near the foundation, in a low spot, or along the line where the service enters the house",
  "The sound of running water when every fixture in the house is closed",
  "A warm area on a slab floor, which can point at a hot line losing water underneath it",
  "A meter that keeps moving after the house main has been closed",
];

export default function ArticleBody() {
  return (
    <div className="space-y-7">
      <p className="text-[17px] md:text-lg leading-[1.72] text-ink font-medium">
        A sudden jump in the bill almost always comes from water leaving the house where you cannot see it: a toilet that
        never stops refilling, a dripping fixture, a supply line weeping under a cabinet, or a line losing water under
        the slab or out in the yard. If you are asking why is my water bill so high, the fastest honest answer is a
        meter reading taken with everything shut off. Close every fixture and appliance that uses water, then watch the
        meter — if it is still moving, water is going somewhere it should not. Five minutes, no tools, and one whole
        category of causes gets settled.
      </p>

      <p className={P}>
        What the meter cannot tell you is where. That is the rest of the job, and it is mostly a process of elimination
        rather than guesswork: toilets first because they are the most common, then the fixtures you can see, then the
        water that never enters the house at all, and last the lines you cannot see. The order matters, because the
        cheap and obvious causes are also the frequent ones — and a plumber who starts with the slab has skipped about
        four steps.
      </p>

      <h2 id="meter" className={H2}>
        The short answer: watch the meter with everything off
      </h2>

      <p className={P}>
        A water meter measures volume, not pressure, so it is a genuinely useful diagnostic tool: it only turns when
        water passes through it. If nothing in the house is drawing water and the meter is still turning, the system is
        losing water — full stop. What follows is the sequence that produces a usable answer rather than a suspicion.
      </p>

      <ol className="border border-line divide-y divide-line">
        {meterSteps.map((step, i) => (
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

      <p className={P}>
        Two safety notes that belong with this: do not open a meter pit you cannot lift cleanly, and do not put your
        hands into one — pits collect water, and an outdoor lid is heavier and more awkward than it looks. If the meter
        is not somewhere you can get to comfortably, stop and describe the situation on the phone instead. Watching a
        meter is not worth an injury.
      </p>

      <div className="border-l-4 border-brand bg-mist px-5 py-5 md:px-6">
        <div className="text-[10px] uppercase tracking-[0.22em] text-brand font-bold mb-3">
          Two kinds of loss, and why the distinction matters
        </div>
        <p className="text-[15px] text-ink leading-relaxed">
          A <strong>continuous</strong> loss runs around the clock — a failed flapper, a weeping supply line, a line
          losing water underground. It shows on a static meter test every time. A{" "}
          <strong>use-only</strong> loss happens while water is actually moving: a drain joint that weeps only when water
          flows past it, an appliance that leaks during its fill cycle, a fixture that only misbehaves under use. Those
          will not show up with everything closed. So a clean meter test narrows the search, and it does not close it —
          the two find different things, and knowing which one you have is half the answer.
        </p>
      </div>

      <h2 id="toilet" className={H2}>
        Start with the toilet
      </h2>

      <p className={P}>
        If you only check one thing, check the toilets — there is usually more than one in a house, and a failed flapper
        is the single most common quiet leak there is. The reason it hides so well is that it loses nothing visible: the
        water passes from the tank straight into the bowl and down the drain, with no puddle, no damp floor and often no
        sound you would notice from the next room. What you may hear is the tank refilling itself a few minutes after a
        flush, or in the middle of the night.
      </p>

      <div className="border border-line bg-white p-5 md:p-6">
        <div className="flex items-start gap-3">
          <span className="w-10 h-10 flex items-center justify-center bg-mist text-brand shrink-0">
            <i className="ri-test-tube-line text-base"></i>
          </span>
          <div>
            <div className="font-display font-bold text-base md:text-lg text-ink leading-snug">
              The dye test, in one minute
            </div>
            <p className="mt-2 text-[15px] text-body leading-relaxed">
              Put a few drops of food colouring in the tank and leave it — do not flush. Come back after a while. Colour
              in the bowl means water is passing the flapper or the seat it lands on. No colour means that fixture is
              not the leak, and you can move on to the next one with a clear conscience.
            </p>
          </div>
        </div>
      </div>

      <p className={P}>
        If the dye shows up, the repair itself is usually a small one, and{" "}
        <Link to="/blog/running-toilet-repair-anne-arundel" className={LINK}>
          the four parts that make a toilet run
        </Link>{" "}
        covers which one it is likely to be and how to confirm it. The bill matters here in a way the fixture does not:
        a running toilet is charged for every hour it runs, whether or not anyone is home.
      </p>

      <h2 id="fixtures" className={H2}>
        Check the fixtures and the leaks that are easy to miss
      </h2>

      <p className={P}>
        Work through these with a torch, starting in the rooms where water is used most. None of it requires tools — this
        is a look-and-feel pass, and anything that turns into opening something up is a job for someone who does it for a
        living.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-line border border-line">
        {fixtureChecks.map((item) => (
          <article key={item.title} className="h-full bg-white p-6">
            <span className="w-10 h-10 flex items-center justify-center bg-mist text-brand">
              <i className={`${item.icon} text-base`}></i>
            </span>
            <h3 className="mt-4 font-display font-bold text-base md:text-lg text-ink leading-snug">{item.title}</h3>
            <p className="mt-2 text-[15px] text-body leading-relaxed">{item.body}</p>
          </article>
        ))}
      </div>

      <p className={P}>
        One thing worth knowing while you look: a leak that is on the drain side of a fixture behaves differently from
        one on the supply side. A drain leak only shows when water flows past it, so it may look intermittent and appear
        to come and go. A supply leak is under pressure all the time, so it tends to be steady and to leave evidence —
        crust, staining, a damp base under the cabinet. That distinction is the same one that separates a continuous loss
        from a use-only loss on the meter.
      </p>

      <h2 id="outdoors" className={H2}>
        Rule out outdoor water before you blame the pipes
      </h2>

      <p className={P}>
        This is the one most people skip, and it is not always a fault at all. A hose left running behind a shrub, a
        sprinkler that was left on a timer, a pool being topped up after a hot week, a hot tub refilled, a car washed
        twice — outdoor water is metered exactly the same as indoor water, and it does not have to be a leak to show up
        on the bill. If the summer bill jumped, this is the first place to look, before anything gets taken apart.
      </p>

      <p className={P}>
        An irrigation system is a separate trade, usually looked after by whoever installed and services it — but what
        matters for this question is simpler than who repairs it: is the water going outside the house or inside it? If
        turning the irrigation off for a cycle brings the reading back down, that answers it. If it does not, the search
        moves inside.
      </p>

      <p className={P}>
        There is one more outdoor possibility worth knowing about, and it is the reason the house-main check in the meter
        sequence earns its place: the run of pipe between the meter and the house. If the meter keeps moving with the
        house main closed, the loss is on that run and not inside the walls — which is a different job, on different
        ground, and much better to know before anyone starts opening cabinets.
      </p>

      <h2 id="underground" className={H2}>
        When the meter says the loss is under the slab or in the yard
      </h2>

      <p className={P}>
        A line losing water underground does not necessarily show at the surface. Water follows the path of least
        resistance — gravel, a sand layer, an old trench — so it can travel some distance before it appears, and in some
        soils it never appears at all. That is why &ldquo;there is no puddle&rdquo; is not evidence of anything. What you
        are looking for is a pattern:
      </p>

      <ul className="border border-line divide-y divide-line">
        {undergroundSigns.map((sign) => (
          <li key={sign} className="flex items-start gap-3 px-5 py-3.5 bg-white">
            <i className="ri-check-line text-brand mt-0.5 shrink-0"></i>
            <span className="text-[15px] text-body leading-relaxed">{sign}</span>
          </li>
        ))}
      </ul>

      <p className={P}>
        At this point the honest answer is that the line needs to be located and assessed rather than guessed at. That is
        the same starting point for a supply line under a slab and for a sewer line in the yard: find out what has
        actually failed, then quote from that. The reasoning behind the assessment is set out in{" "}
        <Link to="/blog/sewer-line-warning-signs" className={LINK}>
          the signs a sewer line is failing
        </Link>{" "}
        — a different pipe with a different set of symptoms, but the same order of work, and the same reason for not
        quoting a repair before anyone has looked.
      </p>

      <h2 id="heater" className={H2}>
        A water heater can look like a water bill problem
      </h2>

      <p className={P}>
        A leaking water heater is straightforward: water is going somewhere, and it is being metered. The leak is often
        not the tank but a fitting on top, the drain valve at the base, or the relief valve — and because water runs down
        the jacket and arrives at the floor, where it started is not always where it looks like it started.
      </p>

      <p className={P}>
        Worth being precise about one thing, though, because it changes what you are looking at: a heater that never
        seems to stop reheating is an energy problem, not a water problem. It shows on the gas or electric bill. A heater
        that is losing water shows on the water bill. If both moved at once, you may have two things going on, and{" "}
        <Link to="/blog/water-heater-repair-or-replace" className={LINK}>
          separating a failed part from a failed tank
        </Link>{" "}
        is where that gets decided.
      </p>

      <h2 id="guessing" className={H2}>
        Why guessing gets expensive
      </h2>

      <p className={P}>
        A high bill gives you a symptom, not a cause, and symptoms in plumbing rarely live where they appear. Water that
        shows up at the base of a wall may be coming from a fitting three feet away. A toilet that sounds like it is
        refilling may be a flapper, a fill valve set too high, or a valve that is simply worn — and the fix for each is
        different.
      </p>

      <p className={P}>
        The expensive version of this is a part replaced because it was the likeliest thing rather than the confirmed
        thing. Change a flapper on a toilet whose fill valve is set above the overflow tube and the running continues,
        the bill continues, and the only thing that changed is that a part was spent. That is what{" "}
        {business.shortName} means by finding the real cause instead of guessing at the symptom in front of you — and it
        is the difference between a bill that comes down and a bill that comes back next quarter.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-line border border-line">
        <article className="h-full bg-white p-6">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-brand font-bold">
            <i className="ri-focus-3-line"></i>
            What a proper look does
          </div>
          <ul className="mt-4 space-y-2.5">
            {[
              "Reads the meter before and after to confirm the loss is real",
              "Checks the toilets and the fixtures before going near a wall or a slab",
              "Separates an ongoing loss from one that only happens under use",
              "Tells you whether the water is being lost inside the house or outside it",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-[14px] text-body leading-relaxed">
                <i className="ri-check-line text-brand mt-0.5 shrink-0"></i>
                {item}
              </li>
            ))}
          </ul>
        </article>

        <article className="h-full bg-ink text-white p-6 relative overflow-hidden">
          <div className="absolute inset-0 blueprint-grid-dark opacity-60 pointer-events-none"></div>
          <div className="relative">
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-accent font-bold">
              <i className="ri-close-line"></i>
              What it avoids
            </div>
            <ul className="mt-4 space-y-2.5">
              {[
                "Replacing a part because it was the usual suspect",
                "Opening a wall or a floor before the line has been located",
                "A repair that fixes the puddle and not the source",
                "The same increase turning up again next billing period",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-[14px] text-white/75 leading-relaxed">
                  <i className="ri-arrow-right-line text-accent mt-0.5 shrink-0"></i>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>

      <p className={P}>
        The same principle runs through the rest of the work: repair what is worth repairing, and rebuild what is not,
        so the problem stops being a recurring one. On a water bill that looks different from a repipe decision, but the
        logic is identical — a patch applied to a symptom becomes a subscription.
      </p>

      <h2 id="notplumbing" className={H2}>
        Before you assume it is the plumbing
      </h2>

      <p className={P}>
        Not every high bill is a pipe. Household use changes: guests staying, a new appliance that uses more water, more
        laundry in the house, a season of watering, a pool fill, a bathroom added to the daily routine. Rates and fees
        change too, and a statement will show that. A read can also be a catch-up: if a previous period was estimated
        rather than read, the next real reading can arrive with months of difference folded into it and look like a
        spike when nothing in the house changed at all.
      </p>

      <p className={P}>
        The practical order is to rule out the plumbing first, because that is the part you can actually settle, and
        because a plumbing cause is the one that keeps costing money every day it is left. Once the meter test and the
        fixture pass are clean, the statement itself and the utility office are the other half of the question — rate
        changes, read history and how your own bill is structured are theirs to explain, and they will have the dates.
      </p>

      <h3 className={H3}>On a rental property or a commercial building</h3>

      <p className={P}>
        Waiting for the bill to reveal a problem means the water has usually been running for a full billing cycle before
        anyone knows — which is a whole period of loss that a routine look would have caught. That is the real argument
        for maintenance on a building someone else is using: the tenant is the one who notices a dripping tap last, and
        the owner is the one who pays for it.
      </p>

      <p className={P}>
        {business.shortName} runs the same team across homes, rental properties and commercial buildings, so a house call
        and a building check are the same standard of work. On a commercial job the sequence has to fit around tenants
        and access windows rather than run straight through, which is a scheduling question more than a technical one —
        and it is why the scope goes in writing before anything starts.
      </p>

      <BillFaq />

      <h2 id="call" className={H2}>
        When to call
      </h2>

      <p className={P}>
        Call when the meter keeps moving with everything off, when a leak cannot be found after the fixtures have been
        checked, when water is surfacing in the yard or near the foundation, or when a repair has already been attempted
        and the bill climbed again. Call sooner if a fixture will not stop, if water is somewhere it should not be, or if
        you are not comfortable being the one to look.
      </p>

      <p className={P}>
        {business.name} is a father and son owned and operated company, and the practical difference is that you speak to
        the people who do the work rather than a call centre — you describe the bill and what you have already checked,
        and it gets looked at by the person who will handle it. On site the cause gets found rather than guessed at; then
        a clear scope and a straight price go in writing, in plain language, before anything is opened up. Estimates are
        free and there is no obligation to book on the spot.
      </p>

      <p className={P}>
        Work runs across {business.region} — homes, rental properties and commercial buildings, from a single fixture to
        a whole-system rebuild. The{" "}
        <Link to="/services" className={LINK}>
          five areas of work
        </Link>{" "}
        cover supply, drain and fixture systems, repipes and rebuilds, drains and sewer lines, and ongoing maintenance.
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
        If the meter is turning and you would rather not spend another evening with a torch, call{" "}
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
        . Tell them what the meter did, what you have already checked, and roughly when the bill changed — that is
        usually enough to know where to look first.
      </p>
    </div>
  );
}