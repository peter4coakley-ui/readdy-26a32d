import { Link } from "react-router-dom";
import { business, towns } from "@/mocks/business";
import FlushFaq from "./FlushFaq";

const P = "text-[15px] md:text-base leading-[1.78] text-body";
const H2 = "font-display font-extrabold text-2xl md:text-[32px] leading-[1.15] tracking-tight text-ink scroll-mt-28";
const LINK =
  "text-brand font-semibold hover:text-brand-dark underline decoration-line underline-offset-4 transition-colors";

const neverDown = [
  {
    icon: "ri-drop-line",
    title: "Grease, oil and pan drippings",
    body: "Hot fat pours like a liquid and sets like wax once it cools, which is exactly what happens a few feet into the pipe. It coats the wall of the line instead of travelling, and anything passing afterwards — soap, hair, food particles — sticks to the coating and builds on it.",
  },
  {
    icon: "ri-file-shield-2-line",
    title: "Wipes, even the \u201cflushable\u201d ones",
    body: "They clear the bowl, which is all that word describes. A wipe is a fabric, made to stay strong while it is being used, so it can hold together all the way to a joint shoulder or a root intrusion and catch there.",
  },
  {
    icon: "ri-file-text-line",
    title: "Paper towels and tissues",
    body: "Paper towel is engineered to stay intact when wet — that is the point of it. It swells in the water and binds. Toilet paper is made to break apart, which is why it is the only paper product that belongs in the bowl.",
  },
  {
    icon: "ri-heart-3-line",
    title: "Feminine products",
    body: "These are designed to absorb water and expand, and that is what they do inside a line. They tend to come to rest at a bend or a low spot and stay there, catching whatever follows.",
  },
  {
    icon: "ri-scissors-line",
    title: "Dental floss and cotton swabs",
    body: "Floss does not break down in water and wraps itself around whatever is already in the pipe, hair included. A swab is a stick that floats and finds a joint. Neither belongs anywhere but the bin.",
  },
  {
    icon: "ri-blur-off-line",
    title: "Hair",
    body: "Hair on its own will eventually move; hair plus soap scum does not. It is the reason a tub or shower strainer is worth having, because it catches the one thing that binds everything else together.",
  },
  {
    icon: "ri-restaurant-2-line",
    title: "Food scraps and coffee grounds",
    body: "Grounds behave like silt and settle at the low point of a run, and starchy scraps paste themselves to the pipe wall. A disposal makes the pieces smaller, not harmless — the material still has to travel the whole line.",
  },
  {
    icon: "ri-flask-line",
    title: "Chemical drain cleaners",
    body: "A caustic product cannot remove a body of wipes or a root. What it does is sit in the trap working on the fittings and seals around it, and leave the actual cause in place for the next slow drain.",
  },
  {
    icon: "ri-error-warning-line",
    title: "Paint, solvents, fuel and pesticides",
    body: "These are not a drain problem, they are household hazardous waste, and putting them into a line puts them into the system everything else drains into. Read the container, not the sink.",
  },
];

const slowDrainReads = [
  {
    finding: "One fixture is slow, everything else is fine",
    meaning:
      "The blockage is almost certainly in that fixture's own trap or the short branch behind it. That is a fixture problem, and it is usually the cheapest thing on this page to sort out.",
  },
  {
    finding: "Two or more fixtures slow down at the same time",
    meaning:
      "When separate fixtures on different sides of the building slow together, the only thing they share is the line they join. That points downstream of the junction rather than at any one drain.",
  },
  {
    finding: "One drain gurgles while another drains",
    meaning:
      "Gurgling is air being pulled the wrong way through a trap because water is moving where it should be free-flowing. It is a common early sign that a line is partly restricted or that a vent has an issue.",
  },
  {
    finding: "Water rises in the tub or shower when the toilet flushes",
    meaning:
      "Those fixtures join before the main. Water appearing in one because the other was used means the restriction is past that join, not at the toilet.",
  },
  {
    finding: "Water comes back at the lowest fixture in the building",
    meaning:
      "The lowest drain is where a main-line blockage shows first, because that is where the water finds its level. A floor drain backing up in a basement is the classic version of this.",
  },
  {
    finding: "A sewer smell comes back after it seemed to clear",
    meaning:
      "A smell that keeps returning from more than one drain is worth taking seriously. It can mean material is sitting in the line rather than moving through it.",
  },
];

const preventionSteps = [
  {
    icon: "ri-filter-3-line",
    title: "Put a strainer in every tub and shower",
    body: "The cheapest thing on this page. It catches hair before it becomes the core of a blockage, and emptying it takes a second.",
  },
  {
    icon: "ri-cup-line",
    title: "Keep a grease container on the counter",
    body: "Pour the pan into it while it is still warm, then wipe the pan into the bin rather than rinsing it down the sink. Fat in a can is a small chore; fat in a line is a repair.",
  },
  {
    icon: "ri-delete-bin-6-line",
    title: "Keep the bin next to the toilet",
    body: "Most of this article is one habit: if it is not the three Ps or toilet paper, it goes in the bin rather than the bowl. A bin within reach is what makes that habit stick.",
  },
  {
    icon: "ri-calendar-check-line",
    title: "Have the line looked at before it fails",
    body: "A drain that is slower than it used to be is information. Periodic service keeps a small restriction from becoming the day the building backs up.",
  },
];

export default function ArticleBody() {
  return (
    <div className="space-y-7">
      <p className="text-[17px] md:text-lg leading-[1.72] text-ink font-medium">
        The short answer to what not to flush down the drain is the three Ps and nothing else: pee, poop and toilet
        paper. Grease and cooking oil, &ldquo;flushable&rdquo; wipes, paper towels and tissues, feminine products, cotton
        swabs and dental floss, hair, food scraps and harsh chemical cleaners all belong in the bin. Each one either
        congeals, refuses to disperse, or catches on the inside of a line that was never glassy smooth to begin with. Most
        main-line blockages start as something that should have gone in the trash — and the cost of that habit lands on
        the line, not on the fixture it was flushed from.
      </p>

      <p className={P}>
        A drain is a tube with bends, joints and low spots in it, and the only thing it was designed to carry in volume
        is water and whatever disperses in water. Everything else travels until it cannot, and then it waits there. The
        reason this matters more than a slow sink: by the time a blockage reaches the main line, it is no longer a
        fixture problem, and the fix is a different size of job.
      </p>

      <h2 id="list" className={H2}>
        The short list of what never goes down
      </h2>

      <p className={P}>
        Nine things that cause more trouble than they are worth, and the plain reason for each. This is not a list of
        hazards — none of these will hurt you in the kitchen. They simply do not belong in a pipe.
      </p>

      <ul className="border border-line divide-y divide-line">
        {neverDown.map((item) => (
          <li key={item.title} className="flex items-start gap-4 bg-white px-5 py-5 md:px-6">
            <span className="w-10 h-10 flex items-center justify-center bg-mist text-brand shrink-0">
              <i className={`${item.icon} text-base`}></i>
            </span>
            <div className="min-w-0">
              <div className="font-display font-bold text-[15px] md:text-base text-ink leading-snug">{item.title}</div>
              <p className="mt-1.5 text-[14px] md:text-[15px] text-body leading-relaxed">{item.body}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="border-l-4 border-brand bg-mist px-5 py-5 md:px-6">
        <div className="text-[10px] uppercase tracking-[0.22em] text-brand font-bold mb-3">What does belong</div>
        <p className="text-[15px] text-ink leading-relaxed">
          Water, soapy water, and toilet paper. That is the whole list. If you would not want it sitting in a bucket in
          the yard for a week, it is not something to send through a line that the rest of the building shares.
        </p>
      </div>

      <h2 id="wipes" className={H2}>
        Why &ldquo;flushable&rdquo; wipes aren&rsquo;t
      </h2>

      <p className={P}>
        The word on the packet is doing a lot of quiet work. It describes how the product behaves in the bowl — it clears
        the water and goes down the flush — and it says nothing about what happens after that. Toilet paper is made to
        lose its strength in water; a wipe is made to keep its strength while being used, and it does not stop being a
        fabric once it leaves the bathroom.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-line border border-line">
        <article className="h-full bg-white p-6">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-brand font-bold">
            <i className="ri-check-line"></i>
            What the label describes
          </div>
          <ul className="mt-4 space-y-2.5">
            {[
              "It will clear the bowl in one flush",
              "It passes through the trap under the fixture",
              "It is safe to use on skin as directed",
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
              What it does not
            </div>
            <ul className="mt-4 space-y-2.5">
              {[
                "Break apart in the line after the building",
                "Stop being a sheet of fabric once wet",
                "Pass a joint shoulder, scale or a root without catching",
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
        In a line, a wipe is the material most likely to catch — at a joint, along a run of scale, or on a root that has
        found its way in. And once one has caught, it stops being one wipe: the next one stacks on it, then hair, then
        grease, until a trickle becomes a blockage. That is why a building can be fine for months and then back up
        suddenly, and why the habit is worth changing before anything has to be cleared.
      </p>

      <h2 id="slowsign" className={H2}>
        One slow drain, or the main line?
      </h2>

      <p className={P}>
        This is the most useful judgement a homeowner can make, because it decides whether the job is small or not. The
        test is not how slow the drain is — it is how many fixtures are involved, and what the other fixtures do while
        one of them drains.
      </p>

      <div className="border border-line divide-y divide-line">
        {slowDrainReads.map((row) => (
          <div key={row.finding} className="bg-white px-5 py-4 md:px-6 md:py-5">
            <div className="flex items-start gap-2.5">
              <i className="ri-focus-3-line text-brand mt-0.5 shrink-0"></i>
              <div className="font-display font-bold text-[15px] md:text-base text-ink leading-snug">{row.finding}</div>
            </div>
            <p className="mt-2 pl-7 text-[14px] md:text-[15px] text-body leading-relaxed">{row.meaning}</p>
          </div>
        ))}
      </div>

      <p className={P}>
        If the pattern is several fixtures, a gurgle, or water finding its level at the lowest drain, the line itself is
        the question — and that is a different piece of work from clearing a trap.{" "}
        <Link to="/blog/sewer-line-warning-signs" className={LINK}>
          The signs a sewer line is failing
        </Link>{" "}
        covers what points at the pipe rather than the drain, including the ones that show up outside the building.
      </p>

      <h2 id="grease" className={H2}>
        Grease, roots and older lines around Anne Arundel
      </h2>

      <p className={P}>
        Grease is the one that gets underestimated, because it never looks like a problem while it is hot. The habit that
        matters is small: pour the pan into a container while it is still liquid, wipe the pan into the bin, and wash it
        after. A household that does that never builds the coating in the first place, which is a different outcome from
        clearing one out later.
      </p>

      <p className={P}>
        Roots are the other recurring cause, and they behave predictably: a tree looking for water finds the damp seam of
        a joint easier to get into than solid ground, a fine root gets in, and it grows. What starts as a hair-like
        intrusion becomes a mat that catches everything passing. That is a line problem rather than a tree problem, and it
        is one of the reasons a blockage can keep returning to the same spot after being cleared.
      </p>

      <p className={P}>
        Houses across {business.county} were built in different decades with different materials, and a line that has
        been in the ground a long time has had longer to be affected by all of it. What is worth being careful about is
        drawing a conclusion from the age of a house: the year a home was built does not tell you what a particular run
        of pipe is made of, or what condition it is in. That gets settled by looking at the line, not by the year on the
        deed.
      </p>

      <h2 id="call" className={H2}>
        When to call a plumber
      </h2>

      <p className={P}>
        Call when the same drain has clogged more than once, when more than one fixture is affected, when water comes back
        up at the lowest drain, when a sewage smell returns after it seemed to clear, or when water is surfacing in the
        yard or near the foundation. Call sooner if a fixture is overflowing or you cannot stop water going down it.
      </p>

      <p className={P}>
        What should happen after that call is a look, not a guess. The line gets located and assessed, the cause gets
        found rather than assumed from the symptom in front of you, and you get a clear scope and a straight price in
        writing before anything is opened up. Then the work gets done — repair where it makes sense, and a rebuild or a
        replacement of the failed section where patching would only postpone the same blockage. That is what{" "}
        {business.shortName} means by rebuild, not patch, and a drain that keeps stopping is the clearest example of it
        there is.
      </p>

      <p className={P}>
        {business.legalName} is a father and son owned and operated company, so the person who assesses the line is one
        of the people who does the work — you are not routed through a call centre or a rotating crew. The same team
        handles a house call and a commercial building. The{" "}
        <Link to="/drains-and-sewer-lines" className={LINK}>
          drain and sewer line work
        </Link>{" "}
        covers clearing and repair, line replacement, and locating and assessment; the broader{" "}
        <Link to="/services" className={LINK}>
          five areas of work
        </Link>{" "}
        cover supply, fixtures, repipes and rebuilds, and ongoing maintenance.
      </p>

      <h2 id="prevent" className={H2}>
        A simple prevention routine
      </h2>

      <p className={P}>
        None of this is complicated, and all of it is cheaper than the repair it prevents. Four things, in the order they
        pay off.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-line border border-line">
        {preventionSteps.map((step) => (
          <article key={step.title} className="h-full bg-white p-6">
            <span className="w-10 h-10 flex items-center justify-center bg-mist text-brand">
              <i className={`${step.icon} text-base`}></i>
            </span>
            <h3 className="mt-4 font-display font-bold text-base md:text-lg text-ink leading-snug">{step.title}</h3>
            <p className="mt-2 text-[15px] text-body leading-relaxed">{step.body}</p>
          </article>
        ))}
      </div>

      <p className={P}>
        The routine also covers buildings someone else is using. In a rental property or a commercial building, the
        person who notices a slow drain last is usually the owner reading a repair invoice, so a periodic look is what
        keeps a small restriction from becoming an emergency on somebody else&rsquo;s schedule.
      </p>

      <FlushFaq />

      <h2 id="help" className={H2}>
        If it has already stopped draining
      </h2>

      <p className={P}>
        A line that has stopped moving is worth a call rather than another attempt. The cause could be a body of wipes at
        a joint, grease that has set at a low point, a root intrusion, or a section of pipe that has failed — and each of
        those needs a different piece of work. Finding out which one it is happens on site, and the price comes back in
        writing before anything is opened up.
      </p>

      <p className={P}>
        {business.name} works across {business.region} — homes, rental properties and commercial buildings. Estimates are
        free and there is no obligation to book on the spot.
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
        If a drain is slowing again and you would rather know why, call{" "}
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
        . Say which fixtures are affected and whether it has happened before — that is usually enough to know where to
        look first.
      </p>
    </div>
  );
}