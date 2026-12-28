import { Link } from "react-router-dom";
import { business } from "@/mocks/business";
import ValveFaq from "./ValveFaq";

const P = "text-[15px] md:text-base leading-[1.78] text-body";
const H2 = "font-display font-extrabold text-2xl md:text-[32px] leading-[1.15] tracking-tight text-ink scroll-mt-28";
const LINK =
  "text-brand font-semibold hover:text-brand-dark underline decoration-line underline-offset-4 transition-colors";

const spots = [
  {
    icon: "ri-door-open-line",
    title: "Where the service line comes through the foundation",
    body: "Start on the street side of the house, in the lowest level. The service pipe comes through the wall or the floor slab and usually runs a short distance before it branches to the water heater and the rest of the house. The valve is normally on that incoming pipe, and it is the only valve in the house that sits on a line with nothing feeding it but the street.",
  },
  {
    icon: "ri-speed-up-line",
    title: "Beside the water meter",
    body: "If the meter is inside \u2014 a basement, a utility room, a closet off the hall \u2014 the main valve is usually within arm's reach of it, sometimes bolted to the same bracket. If the meter sits in a pit or vault out at the property line, the valve you want is still the one inside the building, on the pipe leaving that wall.",
  },
  {
    icon: "ri-water-flash-line",
    title: "The utility closet or mechanical space",
    body: "Builders group things. A closet holding the water heater, the furnace or the well equipment often carries the shutoff on the same wall, sometimes labelled, sometimes not. Look low, near the floor, where the supply pipe comes up and turns.",
  },
  {
    icon: "ri-home-4-line",
    title: "A crawlspace under the front of the house",
    body: "In a house on a crawlspace, the service often enters through the front foundation wall and the shutoff sits just inside it, hanging on the joist or on the pipe itself. That is the least visited part of the building, which is exactly why it pays to find it before you need it.",
  },
  {
    icon: "ri-building-4-line",
    title: "The wall of an attached garage",
    body: "When the service enters through an attached garage slab or wall, the valve can be mounted there on the way into the house. It is also the spot most likely to be buried behind stored boxes, so pull that area apart once and look properly.",
  },
  {
    icon: "ri-archive-line",
    title: "Behind an access panel or under a basement stair",
    body: "Some houses put the valve into a framed alcove and close it up with a small panel or a screwed-on cover. If the incoming line disappears into a wall with no valve in sight, trace the pipe and look for an access point rather than assuming there is not one.",
  },
];

const kinds = [
  {
    tag: "Lever",
    title: "Quarter-turn lever (ball valve)",
    body: "A flat handle that swings a quarter turn and stops against a lug. When the handle runs in line with the pipe, the valve is open. Turned across the pipe, it is shut. The handle position tells you the state of the valve from across the room, and it takes one firm movement to close.",
    note: "Turn it to the stop and no further. A ball valve that will not reach its stop is not asking for more force.",
  },
  {
    tag: "Wheel",
    title: "Round wheel (gate valve)",
    body: "A circular handwheel on a stem, and several full turns between open and shut \u2014 more turns than most people expect the first time. The wheel gives no visual clue about how far closed it is, so it is easy to leave one part-way and believe the water is off.",
    note: "Count the turns on a calm day so you know what fully closed feels like when the clock is running.",
  },
];

const testSteps = [
  {
    title: "Pick a quiet half hour.",
    body: "No laundry running, no dishwasher, nobody in the shower. A tap that keeps flowing while you are testing makes the result ambiguous.",
  },
  {
    title: "Close the valve all the way.",
    body: "Lever: a quarter turn until it stops. Wheel: turn it until it seats, firmly but without forcing past the point of resistance.",
  },
  {
    title: "Open a cold tap nearby, low in the building.",
    body: "A laundry sink, a basement tap or an outdoor bib. Water already sitting in the pipes will run out first \u2014 that part is normal.",
  },
  {
    title: "Watch whether the flow actually dies.",
    body: "It should taper and stop in a short time. If it keeps running at full pressure, the valve is passing water even though the handle is shut.",
  },
  {
    title: "Open it back up and confirm the flow returns.",
    body: "Open it fully rather than leaving it cracked. Then write the location on a tag, and show the second person in the house where it is.",
  },
];

const stuckSteps = [
  {
    title: "Close what you can still close.",
    body: "If the leak is at one fixture, the supply stop under that sink or behind that toilet will stop it without touching the main. Use it while you work out the bigger problem.",
  },
  {
    title: "Do not fight a seized valve.",
    body: "Hanging a pipe wrench on a handwheel, or adding a bar for leverage, is how a stuck valve becomes a broken stem or a split body with the water still on. If it will not move by hand, that is a call, not a contest.",
  },
  {
    title: "Kill the power if water is near electrical.",
    body: "Water running around outlets, a fixture or the panel is a different order of problem. Kill that circuit from a dry location. If reaching the panel means walking through water, get out and call instead.",
  },
  {
    title: "Move what is on the floor.",
    body: "Then soak up what you can. The plumbing is the repair; the damage is whatever the water reaches in the time before someone arrives.",
  },
];

export default function ArticleBody() {
  return (
    <div className="space-y-7">
      <p className="text-[17px] md:text-lg leading-[1.72] text-ink font-medium">
        The main water shut-off valve is the one valve that stops all the water entering the building. In most houses
        around Anne Arundel County it sits where the service line comes through the foundation or within a couple of
        feet of the meter \u2014 a basement wall, a utility closet next to the water heater, a crawlspace, or the wall
        of an attached garage. The job is simple and almost nobody has done it: find the valve now, tag it so anyone
        can find it again, and turn it closed and open once while nothing is leaking, so you know it moves on the night
        it has to.
      </p>

      <p className={P}>
        What follows is where to look, how the two common valve types behave, what a valve that will not close is
        telling you, and how the same thinking works in a commercial building. None of it is a substitute for having
        someone look at a valve that has stopped doing its job \u2014 but finding it and testing it once is an hour you
        will be glad you spent.
      </p>

      <h2 id="where" className={H2}>
        Where to look first
      </h2>

      <p className={P}>
        Work backwards from where the water gets in. The service line comes through an exterior foundation wall or up
        through a slab, and the shutoff is mounted on that pipe close to where it enters \u2014 before the line splits
        off to the water heater, the fixtures or the outdoor bibs. If you find a valve only after the pipe has already
        branched in three directions, you have found something else.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-line border border-line">
        {spots.map((spot) => (
          <article key={spot.title} className="h-full bg-white p-6">
            <div className="flex items-center justify-between gap-4">
              <span className="text-[10px] uppercase tracking-[0.22em] text-muted font-bold">Look here</span>
              <span className="w-10 h-10 flex items-center justify-center bg-mist text-brand">
                <i className={`${spot.icon} text-base`}></i>
              </span>
            </div>
            <h3 className="mt-5 font-display font-bold text-lg md:text-xl text-ink leading-snug">{spot.title}</h3>
            <p className="mt-3 text-[15px] text-body leading-relaxed">{spot.body}</p>
          </article>
        ))}
      </div>

      <div className="border-l-4 border-brand bg-mist px-5 py-5 md:px-6">
        <div className="text-[10px] uppercase tracking-[0.22em] text-brand font-bold mb-3">What it looks like</div>
        <p className="text-[15px] text-ink leading-relaxed">
          Brass or bronze, mounted on the incoming line, with either a flat lever handle or a round wheel about the size
          of a saucer. It usually sits low, within a foot or two of the floor, where the pipe comes in. Some carry a
          tag, a paint mark or a small drain valve beside them; plenty carry nothing at all. If you are staring at a
          small oval handle on a flexible line under a sink, that is a fixture stop, not the main.
        </p>
      </div>

      <h2 id="kinds" className={H2}>
        Two kinds of valve, and why it matters
      </h2>

      <p className={P}>
        Most houses have one of two. Which one you have changes how you close it and how hard it is to tell, at a
        glance, whether it is actually shut.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-line border border-line">
        {kinds.map((k) => (
          <article key={k.tag} className="h-full bg-white p-6">
            <div className="text-[10px] uppercase tracking-[0.22em] text-brand font-bold">{k.tag}</div>
            <h3 className="mt-3 font-display font-bold text-lg md:text-xl text-ink leading-snug">{k.title}</h3>
            <p className="mt-3 text-[15px] text-body leading-relaxed">{k.body}</p>
            <p className="mt-4 text-[13px] text-muted leading-relaxed border-t border-line pt-3">{k.note}</p>
          </article>
        ))}
      </div>

      <p className={P}>
        Go and look at yours before you read any further. Note whether it is a lever or a wheel, and note which way the
        handle sits when the valve is open. That one detail is the difference between closing it in two seconds and
        standing in front of it guessing while water spreads.
      </p>

      <h2 id="test" className={H2}>
        Test it before you need it
      </h2>

      <p className={P}>
        A valve that has not moved in years is a valve nobody knows the condition of. Testing it is five steps, it costs
        nothing, and it takes less time than reading this section.
      </p>

      <ol className="border border-line divide-y divide-line">
        {testSteps.map((step, i) => (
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

      <h3 className="font-display font-bold text-lg md:text-xl leading-snug text-ink scroll-mt-28">
        What the test tells you
      </h3>

      <div className="border border-line divide-y divide-line">
        <div className="flex flex-col sm:flex-row gap-4 p-5 md:p-6 bg-white">
          <span className="w-10 h-10 flex items-center justify-center bg-mist text-brand shrink-0">
            <i className="ri-lock-line text-base"></i>
          </span>
          <div>
            <div className="font-display font-bold text-base md:text-lg text-ink leading-snug">
              It will not turn at all
            </div>
            <p className="mt-2 text-[15px] text-body leading-relaxed">
              Usually a gate valve whose stem has sat still long enough to seize, or a ball valve that was never
              exercised. It is not a defect you can talk your way past \u2014 a main that will not close is the same as
              having no main. This is worth sorting out on a weekday afternoon rather than discovering it with water
              coming through a ceiling.
            </p>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 p-5 md:p-6 bg-white">
          <span className="w-10 h-10 flex items-center justify-center bg-mist text-brand shrink-0">
            <i className="ri-drop-line text-base"></i>
          </span>
          <div>
            <div className="font-display font-bold text-base md:text-lg text-ink leading-snug">
              It turns, but the water keeps running
            </div>
            <p className="mt-2 text-[15px] text-body leading-relaxed">
              The valve is passing water with the handle shut \u2014 a worn seat, a damaged gate or a washer that has
              given up. From the outside it looks like a closed valve, which is the dangerous part. If a tap below it
              keeps running at full pressure, treat the valve as not working.
            </p>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 p-5 md:p-6 bg-white">
          <span className="w-10 h-10 flex items-center justify-center bg-mist text-brand shrink-0">
            <i className="ri-check-line text-base"></i>
          </span>
          <div>
            <div className="font-display font-bold text-base md:text-lg text-ink leading-snug">
              It closes, holds, and reopens
            </div>
            <p className="mt-2 text-[15px] text-body leading-relaxed">
              Then you have what most houses do not: a main you can trust. Tag it, photograph it with your phone, and
              open and close it once a year so it stays that way. Do the same for the fixture stops under the sinks
              while you are at it.
            </p>
          </div>
        </div>
      </div>

      <h2 id="well" className={H2}>
        If your house has a well
      </h2>

      <p className={P}>
        A well system does not have a meter or a street service, so the &ldquo;main&rdquo; looks different. There is a
        pump, usually a pressure tank and a pressure switch, and often a control box on the wall of the same mechanical
        space. The shutoff you want is the valve on the line leaving the pressure tank toward the house \u2014 that is
        the point where everything downstream can be isolated in one move.
      </p>

      <p className={P}>
        Two things are worth knowing before you test anything. The tank holds water already under pressure, so taps will
        still run for a short while after the supply is closed \u2014 that is stored water draining, not a valve that
        failed. And the pump has its own breaker, which is not the same thing as a shutoff: killing the breaker stops
        the pump, but the tank and the lines still hold what is in them. Setups vary between systems, so if the layout
        is not obvious, ask whoever services the well before you start turning things. Find the valve, tag it, and leave
        the pump controls to the people who know that equipment.
      </p>

      <h2 id="fixture" className={H2}>
        When it is a fixture, not the main
      </h2>

      <p className={P}>
        There are two levels of shutoff in a house, and knowing both saves you from draining the whole building over one
        dripping faucet. The small oval or lever handle on the flexible line under a sink, behind a toilet or behind the
        washing machine is a fixture stop. It isolates that one fixture and nothing else.
      </p>

      <p className={P}>
        Those stops seize too \u2014 often worse than the main, because they are smaller and rarely touched. Test them
        gently, one at a time, with a tap open so you can see the flow stop. A fixture stop that will not close is a
        small repair now and a much bigger one when a supply line under a cabinet decides to let go.
      </p>

      <h2 id="stuck" className={H2}>
        If a valve will not close, or a leak has already started
      </h2>

      <p className={P}>
        This is the moment the whole article is about, so the order matters more than the technique.
      </p>

      <ol className="border border-line divide-y divide-line">
        {stuckSteps.map((step, i) => (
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
        Once the water is contained, the question stops being &ldquo;how do I force this valve&rdquo; and becomes
        &ldquo;why did it stop working.&rdquo; A seized stem, a valve that no longer seats and a line that has been
        patched around a bad valve are three different jobs. {business.name} comes out and finds the actual cause
        instead of guessing at the symptom, and you get a clear scope and a straight price in writing before anything
        is opened up \u2014 repair what is worth repairing, rebuild what is not.
      </p>

      <h2 id="commercial" className={H2}>
        Commercial buildings
      </h2>

      <p className={P}>
        A commercial property usually has a main shutoff in a mechanical room, and often isolation valves on the risers
        or per floor. The main should be known to whoever manages the building \u2014 not memorised by one person who
        might be on vacation. Label it, walk the property manager and the on-site staff to it, and write the location
        into whatever the building already uses for service notes.
      </p>

      <p className={P}>
        One caution that matters more in commercial work than anywhere else: fire sprinkler control valves are not a
        maintenance shutoff. Closing one takes the building&rsquo;s fire protection offline. Leave those to the fire
        protection professionals and the authority that governs them, and isolate plumbing work at the domestic main
        instead.
      </p>

      <p className={P}>
        When a valve does need replacing in an occupied building, the work gets sequenced around access windows, tenant
        hours and the other trades on site, so the doors stay open and nobody is standing around waiting. The same crew
        that handles a house call handles that, working with property managers, builders and business owners on the same
        basis.
      </p>

      <h2 id="winter" className={H2}>
        Why this matters before winter
      </h2>

      <p className={P}>
        A frozen line is the moment you need a main that closes in one movement. When a pipe splits, the difference
        between a wet wall and a flooded floor is usually whether someone could shut the water off in the first minute
        \u2014 and that is not the moment to be looking for a valve behind stored boxes in a crawlspace.
      </p>

      <p className={P}>
        The rest of the cold-weather preparation \u2014 which pipes are exposed in a Maryland house, how to seal the air
        path, the order to work in if a line has already frozen \u2014 is covered in{" "}
        <Link to="/blog/prevent-frozen-pipes" className={LINK}>
          the frozen-pipe note
        </Link>
        . Find the valve first. Everything else on that list is easier once you know where it is.
      </p>

      <ValveFaq />

      <h2 id="area" className={H2}>
        Serving Anne Arundel County
      </h2>

      <p className={P}>
        {business.name} is a father and son owned and operated plumbing company based in {business.region}. The same
        crew handles a house call and commercial infrastructure work, and the residential scope covers supply, drain and
        fixture systems \u2014 so a valve that will not close, the reason behind it and anything else found in the same
        visit can be dealt with together. The full{" "}
        <Link to="/services" className={LINK}>
          scope of work
        </Link>{" "}
        sits on the services page.
      </p>

      <p className={P}>
        Work runs across the county, including Annapolis, Glen Burnie, Pasadena, Severna Park, Arnold, Millersville,
        Odenton, Crofton, Edgewater, Davidsonville, Hanover and Brooklyn Park. If your main will not close, or you would
        rather have someone check it than find out the hard way, call{" "}
        <a href={business.phoneHref} className="text-ink font-bold hover:text-brand transition-colors whitespace-nowrap">
          {business.phoneDisplay}
        </a>{" "}
        or send the details through the{" "}
        <Link to="/contact" className={LINK}>
          free estimate request
        </Link>
        . The estimate is free and it is in writing.
      </p>
    </div>
  );
}