import { Link } from "react-router-dom";
import { business, towns } from "@/mocks/business";
import MaintenanceFaq from "./MaintenanceFaq";

const P = "text-[15px] md:text-base leading-[1.78] text-body";
const H2 = "font-display font-extrabold text-2xl md:text-[32px] leading-[1.15] tracking-tight text-ink scroll-mt-28";
const H3 = "font-display font-bold text-lg md:text-xl leading-snug text-ink scroll-mt-28";
const LINK =
  "text-brand font-semibold hover:text-brand-dark underline decoration-line underline-offset-4 transition-colors";

const differences = [
  {
    icon: "ri-building-line",
    tag: "Volume",
    title: "More water, more often",
    body: "A restroom in an office building runs more flushes before lunch than a house does in a day, and a commercial kitchen runs its sinks and its dishwasher on top of that. Every joint, valve and drain sees that load continuously rather than occasionally, so wear that a home would take years to reach shows up in a working building sooner.",
  },
  {
    icon: "ri-node-tree",
    tag: "Shared",
    title: "Lines serving several spaces",
    body: "In a house, a blocked drain is one family's problem in one bathroom. In a commercial building, a stack or a branch line often serves several tenants or several units. One failed section shows up as complaints from three suites that have nothing else in common — and it is why the failure has to be located rather than assumed from the nearest wet ceiling tile.",
  },
  {
    icon: "ri-pulse-line",
    tag: "Load",
    title: "Fixtures under constant use",
    body: "Flush valves, faucet cartridges and supply stops in a public restroom are worked all day and rarely looked at. A seat that weeps or a valve that drips between flushes is invisible in a house. In a commercial building it is running continuously, and it is the kind of thing a scheduled walk finds long before the water bill or a complaint does.",
  },
  {
    icon: "ri-message-3-line",
    tag: "Discovery",
    title: "Problems arrive as complaints",
    body: "A homeowner notices a drip under the sink on a Saturday. A property manager hears about a slow drain when a tenant is already annoyed, or finds water in a corridor after the fact. That lag between failure and discovery is the main reason a scheduled look at the building is worth more than waiting for the phone to ring.",
  },
];

const visitItems = [
  {
    icon: "ri-water-flash-line",
    title: "Supply lines and visible leaks",
    body: "What can be seen of the supply side: joints, stops, supply connectors under fixtures and in mechanical spaces, and the damp corners that never quite dry. Anything actively leaking gets dealt with; anything on its way gets written down with its location.",
  },
  {
    icon: "ri-drop-line",
    title: "Drain flow and slow drains",
    body: "Not just the drain that has already backed up — the ones draining slowly. A drain that has lost its speed is carrying something it should not, and that is a much cheaper conversation now than after it stops moving water at all.",
  },
  {
    icon: "ri-home-4-line",
    title: "Fixtures and flush performance",
    body: "Flush valves, toilet seats and seals, faucet aerators and cartridges, and the supply stops feeding them. Public fixtures fail in the run position more often than in the closed position, so a fixture that will not fully shut off is a running cost as well as a nuisance.",
  },
  {
    icon: "ri-shut-down-line",
    title: "Main shut-off valves and access",
    body: "Whether the isolation valves in the building still work, whether they are reachable, and whether the people who manage the property know where they are. A valve nobody can turn is not isolation — it is a plan that fails at the worst moment.",
  },
  {
    icon: "ri-speed-up-line",
    title: "Pressure",
    body: "Pressure that is too high wears out valves, supply stops and fixtures across the building at once; pressure that sags under load makes every fixture feel wrong. Worth reading at more than one point rather than assuming the supply is fine.",
  },
  {
    icon: "ri-road-map-line",
    title: "Sewer line condition, where there is reason to look",
    body: "A line gets assessed when there is a reason — a repeat stoppage, an odour, water where it should not be. Locating and assessing it first is what turns a guess about the yard or the slab into a scope you can actually plan against.",
  },
];

const questions = [
  {
    q: "Who actually shows up?",
    a: "Ask it plainly, because it changes the work. Here it is the same team that handles a house call and a commercial rebuild — father and son owned and operated, so you talk to the people doing the work rather than a call centre or a rotating crew that has never seen the building.",
  },
  {
    q: "How is the scope and the price put in writing?",
    a: "A clear scope and a straight price in writing, in plain language, before anything is opened up. The estimate is free and there is no obligation. If a contractor will not put the scope in writing before disturbing the building, that is the answer you need about how the rest of the job will run.",
  },
  {
    q: "How do you handle tenant disruption?",
    a: "Commercial work gets sequenced around tenant hours so the doors stay open. Ask specifically about access arrangements, which restrooms or drains stay usable while the work runs, who coordinates with the property manager, and what condition the space is handed back in.",
  },
  {
    q: "How do you decide repair versus rebuild?",
    a: "Repair what is worth repairing and rebuild what is not, decided on site after finding the real cause — not from the symptom alone. A contractor with a position on this is easier to audit than one who will always find a reason to replace the most expensive thing in the room.",
  },
  {
    q: "Which towns do you cover?",
    a: "Anne Arundel County across the board, including Annapolis, Glen Burnie, Pasadena, Severna Park, Arnold, Millersville, Odenton, Crofton, Edgewater, Davidsonville, Hanover and Brooklyn Park.",
  },
  {
    q: "How do you report back afterwards?",
    a: "Ask before the work starts. A written scope up front is worth less without a plain account of what was found, what was done and what should be watched — that record is what a property manager budgets from.",
  },
];

export default function ArticleBody() {
  return (
    <div className="space-y-7">
      <p className="text-[17px] md:text-lg leading-[1.72] text-ink font-medium">
        Commercial plumbing maintenance is scheduled, preventive work on the supply lines, drains, fixtures and sewer
        lines of a building people are already using — finding and fixing the small failures before a restroom closes or
        a tenant gets shut down. In Anne Arundel County the practical difference is sequencing. The work is planned
        around tenant hours and access windows so the doors stay open while it runs, which matters more in an occupied
        building than any single repair on the list.
      </p>

      <p className={P}>
        This is written for the person holding the phone when something goes wrong: a property manager, a building
        owner, a builder handing over a finished project, or a business owner responsible for one address. It covers
        what a maintenance visit should actually look at, how work through an active building gets sequenced, and the
        one judgement that matters most over time — when repairing something stops making sense.
      </p>

      <h2 id="why-fails" className={H2}>
        Why commercial plumbing fails differently from a house
      </h2>

      <p className={P}>
        The parts are similar. The conditions are not, and those conditions decide what a maintenance programme should
        spend its time on.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-line border border-line">
        {differences.map((d) => (
          <article key={d.title} className="h-full bg-white p-6">
            <div className="flex items-center justify-between gap-4">
              <span className="text-[10px] uppercase tracking-[0.22em] text-muted font-bold">{d.tag}</span>
              <span className="w-10 h-10 flex items-center justify-center bg-mist text-brand">
                <i className={`${d.icon} text-base`}></i>
              </span>
            </div>
            <h3 className="mt-5 font-display font-bold text-lg md:text-xl text-ink leading-snug">{d.title}</h3>
            <p className="mt-3 text-[15px] text-body leading-relaxed">{d.body}</p>
          </article>
        ))}
      </div>

      <div className="border-l-4 border-brand bg-mist px-5 py-5 md:px-6">
        <div className="text-[10px] uppercase tracking-[0.22em] text-brand font-bold mb-3">The practical consequence</div>
        <p className="text-[15px] text-ink leading-relaxed">
          In a house, waiting usually costs money. In a working building, waiting costs money and interrupts somebody
          else&rsquo;s business. That is the whole argument for looking on a schedule instead of reacting to the next
          complaint — not that failures can be prevented, but that the ones already developing get found while they are
          still small.
        </p>
      </div>

      <h2 id="visit-covers" className={H2}>
        What a maintenance visit should actually cover
      </h2>

      <p className={P}>
        A walkthrough that never touches a shut-off valve or a slow drain is not maintenance — it is a look around. These
        are the things worth expecting on paper, and each one maps to work this company already does rather than to a
        generic checklist.
      </p>

      <div className="border border-line divide-y divide-line">
        {visitItems.map((item) => (
          <div key={item.title} className="flex flex-col sm:flex-row gap-4 p-5 md:p-6 bg-white">
            <span className="w-10 h-10 flex items-center justify-center bg-mist text-brand shrink-0">
              <i className={`${item.icon} text-base`}></i>
            </span>
            <div>
              <div className="font-display font-bold text-base md:text-lg text-ink leading-snug">{item.title}</div>
              <p className="mt-2 text-[15px] text-body leading-relaxed">{item.body}</p>
            </div>
          </div>
        ))}
      </div>

      <p className={P}>
        The value of the visit is not only what gets fixed on the day. It is the list that comes out of it: the valve
        that is stiff but still closing, the drain that has lost speed, the fixture that will be the next one to fail.
        That list is what turns plumbing from a series of emergencies into something that can be budgeted.
      </p>

      <h2 id="drains" className={H2}>
        Drains: stop treating every clog as an emergency
      </h2>

      <p className={P}>
        Reactive drain work is simple to describe. Something stops draining, somebody clears it, the invoice gets paid,
        everyone waits for the next time. It feels efficient because it is quick, and it is the most expensive way to
        run a drain. Clearing a blockage restores flow. It does not tell you why the line lost flow in the first place,
        and it does not tell you whether the next one is a fortnight away or a year.
      </p>

      <p className={P}>
        Maintenance on drains is the same work with the diagnosis kept. Locate and assess the line, find out what is
        actually restricting it — accumulated grease and soap in a kitchen run, scale and build-up in an older line, a
        joint that has moved, a section that has failed — then decide what the finding calls for. On a line that keeps
        stopping in the same place, that decision stops being &ldquo;clear it again&rdquo; and becomes repair or
        replacement, done end to end.
      </p>

      <p className={P}>
        The signal is repetition. The same drain clearing twice in a season is not bad luck, it is information: the
        condition of the pipe rather than the contents of it. That reasoning, and what the assessment looks like before
        a number is quoted, is set out on the{" "}
        <Link to="/drains-and-sewer-lines" className={LINK}>
          drain and sewer line work
        </Link>{" "}
        page. Patching a line that keeps failing buys time; it does not change the line.
      </p>

      <h2 id="sequencing" className={H2}>
        Sequencing around tenants
      </h2>

      <p className={P}>
        Supply and drain work can run through an active building — that is the stated practice here, and it is mostly a
        matter of order rather than of speed. What gets isolated first, which riser comes down before another goes back
        up, when a restroom has to come out of service versus when it can stay open, and what the other trades need
        finished before they can start. Get the sequence wrong and a two-day job closes a suite for a week.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-line border border-line">
        <article className="h-full bg-white p-6">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-brand font-bold">
            <i className="ri-calendar-schedule-line"></i>
            Before the work
          </div>
          <ul className="mt-4 space-y-2.5">
            {[
              "Tenant hours and access windows agreed in advance, suite by suite.",
              "Which restrooms and drains stay usable, and which come out of service.",
              "Who talks to tenants — the property manager, not the crew mid-job.",
              "What has to be isolated at the start, and what can be kept running.",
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
              <i className="ri-arrow-left-right-line"></i>
              During and after
            </div>
            <ul className="mt-4 space-y-2.5">
              {[
                "Work sequenced so the building keeps functioning around it.",
                "Access kept clear for other trades and for the people who work there.",
                "Protection down before anything is opened up.",
                "A clean handover — swept, tested and explained, not left to be discovered.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-[14px] text-white/75 leading-relaxed">
                  <i className="ri-arrow-right-s-line text-accent mt-0.5 shrink-0"></i>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[13px] text-white/50 leading-relaxed border-t border-white/15 pt-3">
              The point is not convenience. A tenant who loses a restroom without warning calls the property manager,
              and the property manager calls the plumber — usually mid-job.
            </p>
          </div>
        </article>
      </div>

      <h2 id="repair-rebuild" className={H2}>
        Repair or rebuild: the call good maintenance informs
      </h2>

      <p className={P}>
        This is where a maintenance programme earns its keep. The decision is not made in a crisis, with a bucket on
        the floor and a tenant waiting — it is made from a record of what has been failing and how often.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-line border border-line">
        <article className="h-full bg-white p-6">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-brand font-bold">
            <i className="ri-tools-line"></i>
            Repair is the right answer when
          </div>
          <ul className="mt-4 space-y-2.5">
            {[
              "The failure is isolated — one fitting, one section, one stop.",
              "The pipe either side of the problem is sound.",
              "The fixture itself is at end of life rather than the line feeding it.",
              "The fix addresses a cause that has been identified, not a symptom that has been quietened.",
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
              <i className="ri-stack-line"></i>
              Rebuild is the honest answer when
            </div>
            <ul className="mt-4 space-y-2.5">
              {[
                "The lines are aging and the failures are no longer isolated.",
                "The same problem keeps returning in the same place.",
                "Patching would only postpone the next failure, not prevent it.",
                "The pattern is the system, not the symptom — so the system gets replaced end to end.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-[14px] text-white/75 leading-relaxed">
                  <i className="ri-arrow-right-s-line text-accent mt-0.5 shrink-0"></i>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[13px] text-white/50 leading-relaxed border-t border-white/15 pt-3">
              Replacement done end to end is a plan. A rebuild that happens because a line finally failed at the worst
              possible moment is an emergency with a bigger invoice.
            </p>
          </div>
        </article>
      </div>

      <p className={P}>
        That is the honest version of &ldquo;repair what is worth repairing, rebuild what is not.&rdquo; It also answers
        a fair question: when is a rebuild <em>not</em> worth it yet? When the evidence says the line is holding, and
        the money is better spent on the parts that are actually failing. Routine maintenance is what produces that
        evidence, in writing, before a decision has to be made under pressure.
      </p>

      <h2 id="rhythm" className={H2}>
        A practical maintenance rhythm for a property manager
      </h2>

      <p className={P}>
        There is no universal schedule, and anyone quoting one without walking the building is selling a template. What
        follows is a starting point to adjust for the building — its age, its occupancy, how hard the fixtures are used,
        and what is already known to be aging.
      </p>

      <ol className="border border-line divide-y divide-line">
        {[
          {
            title: "Walk the building at the change of season, and once between.",
            body: "Two looks a year at the supply side, the slow drains, the flush valves and the isolation valves will surface most of what is developing. A building with heavy public use or a commercial kitchen warrants more attention than one with a handful of offices.",
          },
          {
            title: "Log every recurring issue by location and part, not just by date.",
            body: "\u201cDrain in the rear restroom, third time\u201d is the entry that justifies an assessment. \u201cPlumbing call, March\u201d is not. The log is what separates a pattern from a nuisance, and it is the record a rebuild gets planned from.",
          },
          {
            title: "Map the shut-offs and make sure they turn.",
            body: "Know where the main and riser isolation points are, label them, and have someone actually operate them. Tell tenants and staff where they are — a shut-off nobody can find is not a shut-off.",
          },
          {
            title: "Clear the problem drains before the busy period, not during it.",
            body: "Kitchen lines and restroom branches serving the heaviest use are worth attention ahead of the season or event that loads them hardest. Clearing a line on a quiet Tuesday is a scheduled cost.",
          },
          {
            title: "Budget for the lines you already know are aging.",
            body: "Maintenance findings give you a list of conditions, not just repairs. Carrying the known-aging lines as a planned item is how a rebuild becomes a capital decision rather than an emergency.",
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

      <p className={P}>
        If you want to see the kind of work this describes rather than read about it, the{" "}
        <Link to="/gallery" className={LINK}>
          field footage and job scopes
        </Link>{" "}
        cover commercial system rebuilds, sewer line replacement and property service checks.
      </p>

      <h2 id="ask" className={H2}>
        What to ask a commercial plumbing contractor
      </h2>

      <p className={P}>
        Six questions, and the answers this company gives to them. Use them on anyone you are considering — including
        here.
      </p>

      <div className="border border-line divide-y divide-line">
        {questions.map((item) => (
          <div key={item.q} className="p-5 md:p-6 bg-white">
            <div className="flex items-start gap-3">
              <i className="ri-question-line text-brand mt-0.5 shrink-0"></i>
              <div>
                <div className={H3}>{item.q}</div>
                <p className="mt-2 text-[15px] text-body leading-relaxed">{item.a}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <MaintenanceFaq />

      <h2 id="area" className={H2}>
        Serving Anne Arundel County
      </h2>

      <p className={P}>
        {business.name} is a father and son owned and operated company based in {business.region}, working residential
        through commercial — the same team on a house call and on a commercial rebuild. The full{" "}
        <Link to="/services" className={LINK}>
          five areas of work
        </Link>{" "}
        cover residential plumbing, commercial plumbing and infrastructure, repipes and system rebuilds, drains and
        sewer lines, and maintenance and service.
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
        For a building that needs looking at, call{" "}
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
        . The estimate is in writing, there is no obligation, and the scope is explained in plain language before
        anything is opened up.
      </p>
    </div>
  );
}