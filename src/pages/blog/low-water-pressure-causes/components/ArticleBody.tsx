import { Link } from "react-router-dom";
import { business } from "@/mocks/business";

const P = "text-[15px] md:text-base leading-[1.78] text-body";
const H2 = "font-display font-extrabold text-2xl md:text-[32px] leading-[1.15] tracking-tight text-ink scroll-mt-28";
const H3 = "font-display font-bold text-lg md:text-xl leading-snug text-ink scroll-mt-28";
const LINK =
  "text-brand font-semibold hover:text-brand-dark underline decoration-line underline-offset-4 transition-colors";

const fixtureChecks = [
  {
    icon: "ri-filter-3-line",
    title: "A clogged aerator or shower head",
    body: "Mineral scale and sediment collect in the little screen at the tip of the tap and in the holes of the shower head. The line behind it can be perfect and the stream still weakens. Unscrew the aerator or head, rinse the screen, and see whether the flow comes back. If the same screen clogs again within weeks, that is worth mentioning when you call — sediment arriving at a screen came from somewhere upstream.",
  },
  {
    icon: "ri-water-percent-line",
    title: "A supply valve that is not fully open",
    body: "Every fixture has a shutoff valve under the sink or behind the toilet, and angle stops are often left partway open after a repair. A quarter turn is the difference between a weak stream and full flow. Open it fully, then close it and open it again to clear anything sitting on the seat.",
  },
  {
    icon: "ri-settings-3-line",
    title: "A failing cartridge or valve",
    body: "A single-handle faucet mixes hot and cold through a cartridge, and a cartridge that is wearing can restrict flow on one side or make the temperature wander while the pressure drops. Shower valves behave the same way. If the pressure is fine at the neighbouring tap on the same sink supply, the fixture itself is the suspect.",
  },
  {
    icon: "ri-link-unlink",
    title: "A kinked or pinched supply line",
    body: "Under a sink, a braided supply line can be bent against a cabinet wall or trapped behind a drawer. A hard kink throttles the flow to that one fixture. Look at the line's whole run, not just the ends. If the line is brittle, swollen or weeping at a fitting, leave it alone and get it replaced rather than straightening it.",
  },
];

const lineCauses = [
  {
    icon: "ri-contrast-drop-line",
    title: "Corrosion and build-up in older lines",
    body: "Galvanised steel and older steel supply lines narrow from the inside as they corrode. The pipe keeps its outside diameter while the passage for water shrinks, so pressure drops slowly over years rather than all at once. That is why the decline often feels normal until a fixture is replaced and the difference shows. On systems like this, failures tend to arrive in patterns — pressure drops, repeat leaks, patch on top of patch.",
  },
  {
    icon: "ri-drop-line",
    title: "A hidden leak",
    body: "Water leaving through a failed joint, a split pipe or a fitting in a wall is water that never reaches the tap. A pressure drop with no obvious cause, a meter that keeps turning with everything shut off, a damp patch, or a musty smell in one area are the usual tells. A leak inside a wall or under a slab is not something to go looking for with a hammer.",
  },
  {
    icon: "ri-git-branch-line",
    title: "A pressure-regulating valve that is failing",
    body: "Many homes have a regulator where the supply enters, holding the incoming pressure down to something the house can take. When that valve fails it can fail closed, and pressure falls across the whole property at once. It can also fail the other way and send too much pressure through, which shows up as hammering, dripping relief valves and fixtures that wear out early. Either direction needs to be measured, not guessed at.",
  },
  {
    icon: "ri-node-tree",
    title: "Pressure that drops only when something else runs",
    body: "A shower that sags when the washing machine fills, or a kitchen tap that dies when the irrigation comes on, is describing distribution rather than total supply. The volume coming in is being split between too many draws, or a length of pipe between the entry point and the fixtures is too restricted to keep up with two things at once. The fix is usually in the pipe sizing and the runs, not in the fixture complaining about it.",
  },
];

export default function ArticleBody() {
  return (
    <div className="space-y-7">
      <p className="text-[17px] md:text-lg leading-[1.72] text-ink font-medium">
        Low water pressure causes fall into three groups. A <strong className="font-semibold">fixture problem</strong> is a
        clogged aerator or shower head, or a valve that is not opening properly. A{" "}
        <strong className="font-semibold">supply-line problem</strong> is corroded or narrowed pipe, a hidden leak, or a
        valve that is partly shut. A <strong className="font-semibold">supply-side problem</strong> is the pressure
        arriving at the property, or the regulator that controls it. Turning on one tap and then several tells you which
        of the three you are dealing with before anyone touches a pipe.
      </p>

      <p className={P}>
        What follows is how to run that test, what is safe to check yourself, what should not be opened up without a
        plumber, and how the repair-or-rebuild decision gets made once the cause is actually known.
      </p>

      <h2 id="where" className={H2}>
        First, work out where the pressure drops
      </h2>

      <p className={P}>
        One test answers most of it. Turn on a cold tap at the kitchen sink and let it run for a few seconds. Then, with
        that tap still running, open a second cold tap somewhere else — a bathroom sink on the same floor, then one
        further away — and watch what the first one does.
      </p>

      <p className={P}>
        If the pressure is weak at one fixture and normal everywhere else, the restriction is at or just behind that
        fixture. Start with the aerator, the shower head and the shutoff valve. If every tap in the building is weak at
        once, the cause is upstream of all of them: the incoming supply, the regulator, or the main run inside the
        property. If the pressure is fine until a second fixture opens, the supply is arriving but the distribution
        cannot carry two draws at once.
      </p>

      <p className={P}>
        Two more things to note while you are doing it. Whether it is hot, cold or both — a drop on the hot side only
        points at the water heater and its connections rather than the cold main. And whether it changed suddenly or has
        been fading for months. Sudden means something failed. Gradual usually means something narrowed.
      </p>

      <div className="border-l-4 border-brand bg-mist px-5 py-5 md:px-6">
        <div className="text-[10px] uppercase tracking-[0.22em] text-brand font-bold mb-3">The short version</div>
        <ul className="space-y-2 text-[15px] text-ink leading-relaxed">
          <li className="flex gap-2.5">
            <i className="ri-check-line text-brand mt-0.5"></i>
            One fixture weak, the rest fine — fixture problem.
          </li>
          <li className="flex gap-2.5">
            <i className="ri-check-line text-brand mt-0.5"></i>
            Everything weak at once — supply line, regulator or incoming supply.
          </li>
          <li className="flex gap-2.5">
            <i className="ri-check-line text-brand mt-0.5"></i>
            Fine until something else runs — distribution or pipe sizing.
          </li>
        </ul>
      </div>

      <h2 id="fixture" className={H2}>
        Fixture-level causes you can check yourself
      </h2>

      <p className={P}>
        These are the ones worth ruling out before you call anyone. None of them requires opening a wall, and all four
        take minutes. Stop at the point where a fitting does not want to move, or where you would be working on something
        that is actively leaking.
      </p>

      <div className="border border-line divide-y divide-line">
        {fixtureChecks.map((item) => (
          <div key={item.title} className="flex flex-col sm:flex-row gap-4 p-5 md:p-6 bg-white">
            <span className="w-10 h-10 flex items-center justify-center bg-mist text-brand shrink-0">
              <i className={`${item.icon} text-base`}></i>
            </span>
            <div>
              <h3 className="font-display font-bold text-base md:text-lg text-ink leading-snug">{item.title}</h3>
              <p className="mt-2 text-[15px] text-body leading-relaxed">{item.body}</p>
            </div>
          </div>
        ))}
      </div>

      <p className={P}>
        Where to stop: if a shutoff valve will not turn, do not force it — a seized valve that gives way under
        persuasion turns a pressure complaint into a leak. If a supply line is wet, corroded at the nut, or looks
        swollen, leave it to a plumber. The same applies to anything behind a wall or under a slab. That boundary is not
        caution for its own sake; those are the places where a small mistake stops being small.
      </p>

      <h2 id="line" className={H2}>
        Line and system causes
      </h2>

      <p className={P}>
        Once the fixtures are ruled out, the pressure story is about pipe. Four causes account for most of it, and they
        look different from each other once you know what to watch for.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-line border border-line">
        {lineCauses.map((item) => (
          <article key={item.title} className="h-full bg-white p-6">
            <div className="flex items-center justify-between gap-4">
              <span className="text-[10px] uppercase tracking-[0.22em] text-muted font-bold">Cause</span>
              <span className="w-10 h-10 flex items-center justify-center bg-mist text-brand">
                <i className={`${item.icon} text-base`}></i>
              </span>
            </div>
            <h3 className="mt-5 font-display font-bold text-lg md:text-xl text-ink leading-snug">{item.title}</h3>
            <p className="mt-3 text-[15px] text-body leading-relaxed">{item.body}</p>
          </article>
        ))}
      </div>

      <p className={P}>
        One thing to keep straight: on older systems the low pressure is often the first symptom of a system with several
        problems in it, not a single fault. That is why the same addresses come back with pressure complaints, then
        leaks, then another pressure complaint — each repair solving the spot it touched and leaving the rest of the run
        as it was. Mapping what is actually there and replacing what is failing is a different job from chasing each
        symptom as it appears.
      </p>

      <h2 id="property" className={H2}>
        When it is a pressure problem for the whole property
      </h2>

      <p className={P}>
        Telling a supply-side issue apart from an internal one takes measurement, not judgement. A plumber will read
        pressure at more than one point — at an outside hose bibb or a test port near where the supply enters, and again
        at fixtures inside the building — and compare the two readings. If the pressure is low before it enters the
        property, the problem is upstream of anything the owner controls. If it enters at a healthy pressure and drops
        inside, the restriction is in the property.
      </p>

      <p className={P}>
        Measuring also shows whether the pressure is too high. A system running above what it should be can be as much
        of a problem as a weak one; it hammers, wears out fixtures and valves early, and shortens the life of everything
        downstream of it. None of this is reliably diagnosed by feel at a tap.
      </p>

      <p className={P}>
        This is deliberately not a walkthrough. Testing at the main, adjusting or replacing a regulator, or opening
        anything to reach a line is work for a licensed plumber, and what is correct depends on the property's own setup
        and on what local requirements apply. That has to be confirmed on site, not assumed from an article.
      </p>

      <h2 id="decision" className={H2}>
        Repair, rebuild, or leave it alone
      </h2>

      <p className={P}>
        Three honest outcomes, and which one applies depends on what the assessment finds — not on the age of the house
        and not on how irritating the shower has become.
      </p>

      <div className="space-y-5 border-t border-line pt-6">
        <div className="flex gap-4">
          <span className="font-display font-extrabold text-lg text-line shrink-0 pt-0.5">01</span>
          <div>
            <div className={H3}>Repair the fixture and stop there</div>
            <p className={`${P} mt-2`}>
              A clogged aerator, a shower head full of scale, a valve that was never opened all the way, a cartridge at
              the end of its life. If the test showed one weak fixture and everything else is fine, fixing that fixture
              is the whole job. Replacing lines to solve a clogged screen would be spending money on the wrong thing.
            </p>
          </div>
        </div>
        <div className="flex gap-4">
          <span className="font-display font-extrabold text-lg text-line shrink-0 pt-0.5">02</span>
          <div>
            <div className={H3}>Replace the section that is failing</div>
            <p className={`${P} mt-2`}>
              One run of pipe narrowed by corrosion, one length that has leaked twice, a regulator that has failed, a
              fixture group fed by a line that cannot keep up. A partial line replacement solves the problem at its
              actual location and leaves sound pipe alone. It is the middle path, and it is often the right one.
            </p>
          </div>
        </div>
        <div className="flex gap-4">
          <span className="font-display font-extrabold text-lg text-line shrink-0 pt-0.5">03</span>
          <div>
            <div className={H3}>Rebuild the system</div>
            <p className={`${P} mt-2`}>
              Pressure problems that repeat, leaks that keep arriving in new places, and pipe that has been patched so
              many times the repairs are the record of the problem. That is the point where the system, not the symptom,
              is what needs work — a whole-home repipe, or a rebuild of the runs that matter, including pressure and
              flow corrections.{" "}
              <Link to="/blog/when-to-repipe-a-house" className={LINK}>
                When to repipe your house
              </Link>{" "}
              covers that decision in full, and the repipe and rebuild scope sits on the{" "}
              <Link to="/services" className={LINK}>
                services page
              </Link>
              .
            </p>
          </div>
        </div>
      </div>

      <p className={P}>
        The position this company works from is repair what is worth repairing and rebuild what is not — and that call
        gets made after finding the real cause, not from the symptom. It is also why the estimate is free and in writing
        before anything is opened up: you see what was found and what each path costs, and the choice stays with you. On
        occupied homes the working arrangement is part of that — floors covered, the work explained before it starts, and
        the water back on when the crew leaves.
      </p>

      <h2 id="tell-us" className={H2}>
        What to tell a plumber when you call
      </h2>

      <p className={P}>
        The description you give on the phone decides how fast the right person arrives with the right parts. Five
        details are worth having ready before you dial:
      </p>

      <ul className="border border-line divide-y divide-line">
        <li className="flex gap-3.5 p-5 bg-white">
          <i className="ri-map-pin-2-line text-brand text-lg mt-0.5"></i>
          <p className="text-[15px] text-body leading-relaxed">
            <strong className="text-ink font-semibold">Which taps are affected.</strong> One fixture, one bathroom, one
            floor, or the whole building. This is the single most useful thing you can tell them.
          </p>
        </li>
        <li className="flex gap-3.5 p-5 bg-white">
          <i className="ri-time-line text-brand text-lg mt-0.5"></i>
          <p className="text-[15px] text-body leading-relaxed">
            <strong className="text-ink font-semibold">When it started, and how.</strong> Overnight, after a repair, after
            work on the street, or slowly over the last year. Sudden and gradual point in different directions.
          </p>
        </li>
        <li className="flex gap-3.5 p-5 bg-white">
          <i className="ri-temp-hot-line text-brand text-lg mt-0.5"></i>
          <p className="text-[15px] text-body leading-relaxed">
            <strong className="text-ink font-semibold">Hot, cold or both.</strong> Hot-only narrows it to the water
            heater and its connections. Both sides means the cold supply feeding the property.
          </p>
        </li>
        <li className="flex gap-3.5 p-5 bg-white">
          <i className="ri-loop-right-line text-brand text-lg mt-0.5"></i>
          <p className="text-[15px] text-body leading-relaxed">
            <strong className="text-ink font-semibold">Whether anything else is running.</strong> The washing machine, the
            irrigation, a second shower. Pressure that sags under a second draw tells them it is distribution.
          </p>
        </li>
        <li className="flex gap-3.5 p-5 bg-white">
          <i className="ri-question-answer-line text-brand text-lg mt-0.5"></i>
          <p className="text-[15px] text-body leading-relaxed">
            <strong className="text-ink font-semibold">What you have already tried.</strong> Aerators cleaned, valves
            checked, a cartridge swapped. It saves time and stops the same steps being repeated on site.
          </p>
        </li>
      </ul>

      <p className={P}>
        If there is a photo of the setup — the regulator, the water heater connections, the pipe where it is wet — send
        it with the request. It does not replace looking at the system, but it shortens the search.
      </p>

      <p className={P}>
        {business.name} is a father and son owned and operated plumbing company based in {business.region}, working
        across the county including Annapolis, Glen Burnie, Pasadena, Severna Park, Arnold, Millersville, Odenton,
        Crofton, Edgewater, Davidsonville, Hanover and Brooklyn Park. Residential supply, drain and fixture work sits
        alongside commercial plumbing,{" "}
        <Link to="/drains-and-sewer-lines" className={LINK}>
          drain and sewer line work
        </Link>
        , and ongoing maintenance, so a pressure problem and whatever else turns up in the same visit can be handled by
        the same crew. Every estimate is free and in writing, and you can reach the people who will do the work on{" "}
        <a href={business.phoneHref} className="text-ink font-bold hover:text-brand transition-colors whitespace-nowrap">
          {business.phoneDisplay}
        </a>{" "}
        or through the{" "}
        <Link to="/contact" className={LINK}>
          estimate request
        </Link>
        .
      </p>
    </div>
  );
}