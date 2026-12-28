import { Link } from "react-router-dom";
import { business } from "@/mocks/business";
import FrozenFaq from "./FrozenFaq";

const P = "text-[15px] md:text-base leading-[1.78] text-body";
const H2 = "font-display font-extrabold text-2xl md:text-[32px] leading-[1.15] tracking-tight text-ink scroll-mt-28";
const H3 = "font-display font-bold text-lg md:text-xl leading-snug text-ink scroll-mt-28";
const LINK =
  "text-brand font-semibold hover:text-brand-dark underline decoration-line underline-offset-4 transition-colors";

const freezeSpots = [
  {
    icon: "ri-layout-left-line",
    title: "The run against an exterior wall, behind a cabinet",
    body: "A kitchen or bathroom sink on an outside wall puts supply lines in the coldest few inches of the house, then boxes them in behind a cabinet door that stays shut. Room air never reaches them, so the pipe sits much closer to the outdoor temperature than to the room's. This is the most common freeze in a house with the heat running all winter.",
  },
  {
    icon: "ri-home-4-line",
    title: "Crawlspaces and the rim joist",
    body: "The band where the floor frame meets the foundation leaks air in most older houses. A supply line that runs along or near it in a vented crawlspace is exposed to every cold snap, and nobody is standing in the crawlspace in January noticing.",
  },
  {
    icon: "ri-add-box-line",
    title: "Additions, converted porches and old exterior walls",
    body: "In the older neighborhoods around Annapolis, Glen Burnie and Pasadena, a bathroom, laundry or half-bath was often added into what used to be a porch or a piece of exterior wall. The supply lines were run through space that was never designed to be heated. It works for years and then shows up on the coldest night of one winter.",
  },
  {
    icon: "ri-building-4-line",
    title: "Garage walls and unheated utility rooms",
    body: "A line inside the wall shared with an attached garage sits on the cold side of that wall. Same for a utility room, a basement shop or a mudroom that got closed off from the heated envelope. The pipe is indoors, but it is not inside the warm part.",
  },
  {
    icon: "ri-water-flash-line",
    title: "Hose bibs and irrigation lines",
    body: "A hose left connected holds water against the bib and stops it draining, which is exactly how a sillcock splits. Irrigation and sprinkler lines hold water out in the yard where nobody sees the failure until spring startup.",
  },
  {
    icon: "ri-stack-line",
    title: "Attic runs and anything above the insulation",
    body: "Some houses cross the attic with a supply line to reach a second floor or a converted space. Insulation belongs under that pipe, against the ceiling \u2014 insulation laid over the top of it does nothing except hide the problem. It is a mistake that gets made and is never found until it freezes.",
  },
];

const prepSteps = [
  {
    title: "Find the main shutoff, and check that it actually closes.",
    body: "It is usually where the service enters the building: a basement wall, a crawlspace, a utility closet near the water heater, or a meter pit at the property line. Turn it and turn it back while nothing is at stake. A gate valve that has not moved in twenty years can be frozen in place, and that is a job to sort out in October rather than at eleven at night in February with water coming through a ceiling.",
  },
  {
    title: "Take the hoses off every bib.",
    body: "A hose holds water against the faucet and defeats the drain-down a frost-free sillcock is designed to do. Coil the hoses and put them away, then open and close each bib once so it drains.",
  },
  {
    title: "Shut off and drain the irrigation.",
    body: "If the system has its own backflow and stop, close it and drain what the manufacturer says to drain. A yard line that splits over the winter is a spring repair with a mud pit attached.",
  },
  {
    title: "Seal the air path before you add insulation.",
    body: "Cold air moving past a pipe cools it faster than still air, so the gaps around penetrations at the rim joist and sill plate matter more than another wrap of foam. Caulk or foam the openings, then sleeve the exposed runs in the crawlspace, attic and garage wall. Heat cable is a real option for a run that has frozen before, but only a listed product installed the way its instructions say \u2014 if that is unfamiliar ground, have it done rather than improvised.",
  },
  {
    title: "Close the crawlspace vents for the season.",
    body: "If the crawlspace is vented, the vents that keep it dry in July are the ones feeding it cold air in January. Close them when the cold sets in and reopen them in spring.",
  },
  {
    title: "Leave the cabinet doors open on the coldest nights.",
    body: "Under a sink on an exterior wall, an open door lets room air get to the pipe. It looks odd for a week and it is the cheapest fix on this list.",
  },
  {
    title: "Hold the thermostat instead of setting it back.",
    body: "A deep overnight setback is fine most of the year. During a hard cold snap it is what drops an exterior-wall run below freezing, because the wall cools faster than the room recovers. Keep one steady setting until the cold breaks.",
  },
  {
    title: "Let the most exposed tap drip.",
    body: "A thin stream, not a blast \u2014 the cold side is usually enough, and if a run has frozen before, drip both hot and cold so neither side sits still.",
  },
  {
    title: "Show everyone in the building where the shutoff is.",
    body: "The person who is home when it happens is not always the person who read this. A tag on the valve and thirty seconds of explanation is worth more than anything else on the list.",
  },
];

const signList = [
  {
    icon: "ri-drop-line",
    title: "No water, or a trickle, at one fixture while the rest is fine",
    body: "A single dead tap points at the branch feeding it rather than the service. That branch is the one to look along \u2014 usually the cold side, usually in the coldest wall it passes through.",
  },
  {
    icon: "ri-snowy-line",
    title: "Frost on the pipe, or a pipe that looks swollen",
    body: "White frost on a copper or PEX line in a crawlspace is a pipe that is already at or below freezing. A bulge in the pipe, or paint cracking along a straight run, means ice has expanded the pipe \u2014 that is the point to stop warming and shut the water off, because the split has likely already happened.",
  },
  {
    icon: "ri-bubble-chart-line",
    title: "Sputtering, banging or gurgling when a tap opens",
    body: "Air being pushed through a partly frozen line makes a tap cough and spit before it settles. It can also be the first sign that a section has thawed and left a split behind it, so watch the pipe while it runs.",
  },
  {
    icon: "ri-water-percent-line",
    title: "Water appearing where it was dry",
    body: "Water stains, a damp patch of ceiling, or a wet floor near an exterior wall a day or two after a cold night is meltwater leaving through a split. It usually shows up after the thaw, not during the freeze.",
  },
];

const burstSteps = [
  {
    title: "Shut the water off at the main.",
    body: "Not the fixture stop \u2014 the main. Every minute the supply stays on is more water inside the wall, and pressure behind the split keeps forcing it out.",
  },
  {
    title: "Open the lowest taps in the building.",
    body: "That drains what is still in the pipes and takes the pressure off the split while you work. Open a laundry sink or a basement tap first.",
  },
  {
    title: "Cut power to any area where water is near electrical.",
    body: "If water is running near outlets, a fixture or the panel, kill that circuit from a dry location. If reaching the panel means walking through water, do not \u2014 leave the building and call.",
  },
  {
    title: "Get what matters off the floor and out of the water.",
    body: "Then soak up what you can. The repair is the plumbing; the damage is what the water does in the hours before anyone gets there.",
  },
  {
    title: "Call.",
    body: "A burst repair starts with what failed and why. If a run split because it sits in a space that was never heated, replacing that section and leaving the rest of the run exactly as cold as it was is how the same break happens again next winter.",
  },
];

export default function ArticleBody() {
  return (
    <div className="space-y-7">
      <p className="text-[17px] md:text-lg leading-[1.72] text-ink font-medium">
        Most frozen-pipe damage in Anne Arundel County happens to a pipe nobody looks at: the run against an exterior
        wall behind a kitchen cabinet, the line in a vented crawlspace, the hose bib with a hose still screwed to it.
        The steps that prevent frozen pipes are unglamorous \u2014 know where the main shutoff is and that it closes,
        take the hoses off, seal the cold air out of the crawlspace and rim joist, hold the thermostat instead of
        setting it back, and let the most exposed tap drip on the coldest nights. What follows is where the risk
        actually sits in a Maryland house, the signs a line has already frozen, and the order to work in when one
        bursts.
      </p>

      <h2 id="where" className={H2}>
        Where pipes freeze in a Maryland house
      </h2>

      <p className={P}>
        A pipe freezes where cold air can reach it and warm room air cannot. In this part of the state that comes down
        to a handful of places, and almost none of them are where the water comes out of the wall.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-line border border-line">
        {freezeSpots.map((spot) => (
          <article key={spot.title} className="h-full bg-white p-6">
            <div className="flex items-center justify-between gap-4">
              <span className="text-[10px] uppercase tracking-[0.22em] text-muted font-bold">Exposure</span>
              <span className="w-10 h-10 flex items-center justify-center bg-mist text-brand">
                <i className={`${spot.icon} text-base`}></i>
              </span>
            </div>
            <h3 className="mt-5 font-display font-bold text-lg md:text-xl text-ink leading-snug">{spot.title}</h3>
            <p className="mt-3 text-[15px] text-body leading-relaxed">{spot.body}</p>
          </article>
        ))}
      </div>

      <p className={P}>
        The pattern underneath all six is the same: a line was run through space that is not heated, and it worked
        because no winter got cold in exactly the wrong place. That is why the call after a freeze so often starts with
        &ldquo;it has never done this before.&rdquo;
      </p>

      <h2 id="before" className={H2}>
        Before the first hard freeze
      </h2>

      <p className={P}>
        This is an afternoon&rsquo;s work, and doing it in November is worth more than anything you can do in February
        once the temperature has already dropped. Work down the list in order.
      </p>

      <ol className="border border-line divide-y divide-line">
        {prepSteps.map((step, i) => (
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

      <h2 id="why" className={H2}>
        Why the drip and the open cabinet door work
      </h2>

      <p className={P}>
        Moving water resists freezing longer than still water sitting in a line, and a tap left open gives the
        expanding ice somewhere to go instead of pushing against the pipe wall. It is the reason a dripping tap often
        keeps a marginal run alive through a single cold night. It is a mitigation, not a repair.
      </p>

      <p className={P}>
        An open cabinet door does something simpler: it lets the room share its heat with the coldest few inches of the
        house. Neither trick changes the fact that the pipe is in a bad place. If a line froze last winter with the heat
        running, the run is exposed to air it should not be exposed to, and it will freeze again \u2014 probably on a
        colder night, probably with a worse outcome. That is the point where sealing the air path or moving the run is
        the real answer, and it is worth having someone look while it is still a small job.
      </p>

      <div className="border-l-4 border-brand bg-mist px-5 py-5 md:px-6">
        <div className="text-[10px] uppercase tracking-[0.22em] text-brand font-bold mb-3">What not to do</div>
        <ul className="space-y-2 text-[15px] text-ink leading-relaxed">
          <li className="flex gap-2.5">
            <i className="ri-close-line text-brand mt-0.5"></i>
            No open flame, no torch, no charcoal or propane heater indoors. A pipe is not worth a fire or carbon
            monoxide.
          </li>
          <li className="flex gap-2.5">
            <i className="ri-close-line text-brand mt-0.5"></i>
            No boiling water on a cold line. Thermal shock cracks fittings, and a frozen pipe becomes a wet one.
          </li>
          <li className="flex gap-2.5">
            <i className="ri-close-line text-brand mt-0.5"></i>
            Do not trust a drip to protect a building with the heat off. That is not mitigation, it is a delay.
          </li>
        </ul>
      </div>

      <h2 id="signs" className={H2}>
        The signs a pipe has already frozen
      </h2>

      <p className={P}>
        Freezing is usually quiet. There is no bang and nothing to see, which is why the first symptom is often a tap
        that does not run. These four are the ones worth acting on.
      </p>

      <div className="border border-line divide-y divide-line">
        {signList.map((sign) => (
          <div key={sign.title} className="flex flex-col sm:flex-row gap-4 p-5 md:p-6 bg-white">
            <span className="w-10 h-10 flex items-center justify-center bg-mist text-brand shrink-0">
              <i className={`${sign.icon} text-base`}></i>
            </span>
            <div>
              <h3 className="font-display font-bold text-base md:text-lg text-ink leading-snug">{sign.title}</h3>
              <p className="mt-2 text-[15px] text-body leading-relaxed">{sign.body}</p>
            </div>
          </div>
        ))}
      </div>

      <h2 id="frozen" className={H2}>
        If a pipe freezes: the order to work in
      </h2>

      <p className={P}>
        Thawing is where a frozen pipe either becomes a repaired pipe or a flood. The order matters more than the
        technique.
      </p>

      <div className="space-y-5 border-t border-line pt-6">
        <div className="flex gap-4">
          <span className="font-display font-extrabold text-lg text-line shrink-0 pt-0.5">01</span>
          <div>
            <div className={H3}>Open the tap it feeds, and leave it open.</div>
            <p className={`${P} mt-2`}>
              Meltwater needs somewhere to go, and an open tap tells you the moment the line clears. If nothing comes
              through once it should have, the blockage may be further back than you think.
            </p>
          </div>
        </div>
        <div className="flex gap-4">
          <span className="font-display font-extrabold text-lg text-line shrink-0 pt-0.5">02</span>
          <div>
            <div className={H3}>Find the run before you heat anything.</div>
            <p className={`${P} mt-2`}>
              Trace the line back from the fixture through the coldest place it passes \u2014 the exterior wall, the
              crawlspace, the garage wall. Feel along it for the section that is noticeably colder or frosted. If the
              run disappears into a wall or under a floor and you cannot reach it, that is already the point to call
              rather than guess.
            </p>
          </div>
        </div>
        <div className="flex gap-4">
          <span className="font-display font-extrabold text-lg text-line shrink-0 pt-0.5">03</span>
          <div>
            <div className={H3}>Warm from the tap end back toward the ice.</div>
            <p className={`${P} mt-2`}>
              A hair dryer on a moving setting, or an indoor-rated space heater kept clear of everything, worked along
              the pipe from the open faucet toward the frozen section. Warm the whole run rather than one spot, and keep
              the heat moving so nothing gets hot enough to damage a fitting or a nearby surface.
            </p>
          </div>
        </div>
        <div className="flex gap-4">
          <span className="font-display font-extrabold text-lg text-line shrink-0 pt-0.5">04</span>
          <div>
            <div className={H3}>Stop if a joint starts weeping.</div>
            <p className={`${P} mt-2`}>
              Water appearing at a fitting while the ice is still melting means the pipe has already given. Shut the
              water off at the main and treat it as a burst \u2014 continuing to warm it just adds water to the same
              wall.
            </p>
          </div>
        </div>
        <div className="flex gap-4">
          <span className="font-display font-extrabold text-lg text-line shrink-0 pt-0.5">05</span>
          <div>
            <div className={H3}>If it does not clear, stop and call.</div>
            <p className={`${P} mt-2`}>
              A line that will not thaw with gentle heat has either frozen somewhere you cannot see or is holding
              pressure behind a closed valve. Both are cheaper to diagnose than to keep working on, and neither gets
              better by adding more heat to one end of it.
            </p>
          </div>
        </div>
      </div>

      <h2 id="burst" className={H2}>
        If a pipe bursts
      </h2>

      <p className={P}>Order of operations, and the first step is the only one that has to be instant.</p>

      <ol className="border border-line divide-y divide-line">
        {burstSteps.map((step, i) => (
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

      <h2 id="commercial" className={H2}>
        Vacant units, rentals and commercial buildings
      </h2>

      <p className={P}>
        An empty building does not complain about a cold night. That is the whole risk: a vacant unit, a house between
        tenants, a property being prepped for sale, or a commercial space closed over a holiday weekend will sit
        through a freeze and say nothing until someone walks in.
      </p>

      <p className={P}>
        The useful move is to decide which kind of building it is going to be for the winter. Either it stays heated and
        gets checked through cold snaps, or it is properly winterized \u2014 water off, lines drained, traps and
        fixtures handled the way that building&rsquo;s setup requires. Half of one and half of the other is where most
        vacant-building damage comes from.
      </p>

      <p className={P}>
        On commercial work the sequence matters as much as the work. Access windows, inspections and the other trades on
        site all have to line up, so the plumbing gets worked around the building rather than run straight through it,
        and the doors stay open while it happens. The same crew that handles a house call handles that, working with
        property managers, builders and business owners on the same basis: find out what is actually there, explain it
        plain, price it in writing.
      </p>

      <h2 id="call" className={H2}>
        When it is worth calling rather than waiting
      </h2>

      <p className={P}>
        Some of this is a homeowner with a hair dryer and an afternoon. Some of it is not, and knowing which is which
        saves a ceiling. These are the situations worth a call:
      </p>

      <ul className="space-y-3">
        <li className="flex gap-3">
          <i className="ri-arrow-right-s-line text-brand mt-1"></i>
          <p className={P}>The main shutoff will not close, or you cannot find it at all.</p>
        </li>
        <li className="flex gap-3">
          <i className="ri-arrow-right-s-line text-brand mt-1"></i>
          <p className={P}>
            A pipe has frozen in the same place before. That is a pattern, and it means the run is exposed to cold air
            it should not be reaching.
          </p>
        </li>
        <li className="flex gap-3">
          <i className="ri-arrow-right-s-line text-brand mt-1"></i>
          <p className={P}>
            You can see a bulge, a split, or frost on a line you cannot reach \u2014 anything that suggests the pipe has
            already given.
          </p>
        </li>
        <li className="flex gap-3">
          <i className="ri-arrow-right-s-line text-brand mt-1"></i>
          <p className={P}>
            The frozen run is inside a wall, under a floor, or somewhere you would have to open something up to warm.
          </p>
        </li>
        <li className="flex gap-3">
          <i className="ri-arrow-right-s-line text-brand mt-1"></i>
          <p className={P}>
            The building will be empty for more than a few days during a cold stretch, or the heat is already off.
          </p>
        </li>
        <li className="flex gap-3">
          <i className="ri-arrow-right-s-line text-brand mt-1"></i>
          <p className={P}>
            It is a commercial property with tenants in it, where a shutoff and a repair have to be scheduled around
            people using the building.
          </p>
        </li>
      </ul>

      <p className={P}>
        None of these are things to sit on, and none of them require you to guess at a price first. The estimate is
        free, it is in writing, and it comes after someone has looked at the run and found the cause \u2014 not from a
        symptom description over the phone.
      </p>

      <FrozenFaq />

      <h2 id="area" className={H2}>
        Serving Anne Arundel County
      </h2>

      <p className={P}>
        {business.name} is a father and son owned and operated plumbing company based in {business.region}, and the same
        crew that answers a house call handles commercial infrastructure work. Residential scope covers service, repair
        and replacement of supply, drain and fixture systems; the same team also does repipes and system rebuilds,{" "}
        <Link to="/drains-and-sewer-lines" className={LINK}>
          drain and sewer line work
        </Link>{" "}
        and ongoing maintenance \u2014 so a frozen line, the reason it froze, and anything else found in the same visit
        can be dealt with together.
      </p>

      <p className={P}>
        Work runs across the county, including Annapolis, Glen Burnie, Pasadena, Severna Park, Arnold, Millersville,
        Odenton, Crofton, Edgewater, Davidsonville, Hanover and Brooklyn Park, plus rental properties and commercial
        buildings throughout. If a cold snap is coming and something in the building has frozen before, that is the
        right week to have it looked at. Call{" "}
        <a href={business.phoneHref} className="text-ink font-bold hover:text-brand transition-colors whitespace-nowrap">
          {business.phoneDisplay}
        </a>{" "}
        or send the details through the{" "}
        <Link to="/contact" className={LINK}>
          free estimate request
        </Link>
        . If you are still working out whether the problem is the pipe or the pressure behind it,{" "}
        <Link to="/blog/low-water-pressure-causes" className={LINK}>
          this note on low water pressure
        </Link>{" "}
        covers that test, and the full{" "}
        <Link to="/services" className={LINK}>
          scope of work
        </Link>{" "}
        sits on the services page.
      </p>
    </div>
  );
}