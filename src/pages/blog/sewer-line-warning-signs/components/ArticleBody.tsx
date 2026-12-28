import { Link } from "react-router-dom";
import { business } from "@/mocks/business";

const P = "text-[15px] md:text-base leading-[1.78] text-body";
const H2 = "font-display font-extrabold text-2xl md:text-[32px] leading-[1.15] tracking-tight text-ink scroll-mt-28";
const H3 = "font-display font-bold text-lg md:text-xl leading-snug text-ink scroll-mt-28";
const LINK =
  "text-brand font-semibold hover:text-brand-dark underline decoration-line underline-offset-4 transition-colors";

const paths = [
  {
    icon: "ri-tools-line",
    label: "Path one",
    title: "A repair",
    body: "A single blockage cleared and the line left in service. A failed fitting replaced. One damaged section of pipe cut out and joined to sound pipe on either side of it. These are repairs, and they are the right answer when the surrounding line is genuinely sound.",
    tradeoff: "The trade-off: it only holds if the rest of the run is in the condition you think it is.",
  },
  {
    icon: "ri-route-line",
    label: "Path two",
    title: "A replacement",
    body: "The line keeps failing in the same place, stoppages and repairs repeat, or the pipe has deteriorated along its run rather than at one point. Patching it again buys time, but the same call comes back — usually at a worse moment.",
    tradeoff: "That is the rebuild, not patch position: repair what is worth repairing, replace what is not.",
  },
];

export default function ArticleBody() {
  return (
    <div className="space-y-7">
      <p className="text-[17px] md:text-lg leading-[1.72] text-ink font-medium">
        Short answer: the signs of a broken sewer line show up in more than one place, not at one fixture. Several drains
        backing up or draining slowly at the same time, a clog that returns in the same spot after being cleared, a soft
        patch in the yard, a sewer smell that will not clear, or gurgling after a flush — those point at the line
        carrying the waste rather than the drain it starts from. The line gets located and assessed before any number is
        quoted, because the symptom and the cause are usually not in the same place.
      </p>

      <p className={P}>
        What follows is how to read those signs, what the assessment is actually for, and how the repair-or-replace
        decision gets made once the pipe has been looked at — including the reasons not to replace a line.
      </p>

      <h2 id="signs" className={H2}>
        The signs that point at the line, not the drain
      </h2>

      <p className={P}>
        Every one of these can have a small explanation. The question worth asking is whether the explanation accounts
        for what you are seeing, or whether it only accounts for part of it.
      </p>

      <h3 className={H3}>More than one fixture backing up or draining slowly at the same time</h3>
      <p className={P}>
        One slow sink is usually about that sink — the trap, the arm behind it, or what has been put down it. Two or more
        fixtures on the same level draining slowly at once means the restriction sits downstream of both of them, in a
        branch line or the main. And when water sent down one fixture comes up in another, the line is not carrying what
        it is being given at all. That is a line problem wearing a fixture&rsquo;s clothes.
      </p>

      <h3 className={H3}>The same clog returning in the same spot after being cleared</h3>
      <p className={P}>
        Clearing a stoppage removes what was blocking it. It does not remove what keeps catching it. If the same drain
        stops again in the same place, the pipe at that point is doing something a cable passes straight through — a low
        spot where water and solids sit, a break, a joint that has opened, or roots getting in. Each clearing buys a
        stretch of normal running and ends the same way.
      </p>

      <h3 className={H3}>A wet or soft patch in the yard, or water where it should not be</h3>
      <p className={P}>
        What goes down the drain is supposed to leave the property inside a pipe. A line that has cracked, separated or
        collapsed sends it into the soil instead. The ground above goes soft, stays wet after everything else has dried
        out, or sinks into a depression; grass over it can look better watered than the rest. Water surfacing outdoors is
        the same failure, further along. If it is coming up inside the building, that is not a wait-and-see.
      </p>

      <h3 className={H3}>A sewer smell inside the building or outside over the line</h3>
      <p className={P}>
        A sewer smell is gas escaping somewhere it should be sealed — a cracked section, a failed joint, a loose
        connection, or a trap that has dried out because nothing has run through it. Occasional, and traceable to a floor
        drain in an unused basement, is one thing. A smell that keeps returning in the same place, or one you notice
        outside standing over the run of the line, is the pipe talking.
      </p>

      <h3 className={H3}>Gurgling after a flush or after an appliance runs</h3>
      <p className={P}>
        Gurgling is air being pulled through a trap because the line behind it is not draining or venting cleanly. A
        toilet that gurgles when the washing machine discharges, or a sink that gurgles a moment after a flush, means
        those two fixtures share a line that is partly restricted. It is a small sound attached to a larger diagnosis.
      </p>

      <h2 id="symptom" className={H2}>
        The symptom and the cause are rarely in the same place
      </h2>

      <p className={P}>
        Water shows up where it found an exit, not where the pipe failed. A break partway down the run can back up into
        the lowest fixture in the building. A stoppage under the slab can present itself in a floor drain on the far side
        of the basement. The wet spot is evidence that something is wrong — it is not the address of the problem.
      </p>

      <p className={P}>
        That is the reason this company assesses before quoting rather than quoting off a description. Locating and
        assessment is a listed scope of the drain and sewer work, and it comes first, not after: find what has actually
        failed, then decide what to do about it. A quote built on the symptom alone is a guess with a price attached to
        it.
      </p>

      <div className="border-l-4 border-brand bg-mist px-5 py-5 md:px-6">
        <div className="text-[10px] uppercase tracking-[0.22em] text-brand font-bold mb-3">What to have ready</div>
        <p className="text-[15px] text-ink leading-relaxed">
          Which fixtures are affected and whether they are on the same level. When it started. Whether anything was
          recently cleared. Where the water or the smell is showing up. None of that replaces looking at the line, but it
          shortens the search.
        </p>
      </div>

      <h2 id="before-quote" className={H2}>
        What happens before any number is quoted
      </h2>

      <p className={P}>
        The order matters more than the speed. Four steps, in this order.
      </p>

      <ol className="space-y-5 border-t border-line pt-6">
        <li className="flex gap-4">
          <span className="font-display font-extrabold text-lg text-line shrink-0 pt-0.5">01</span>
          <div>
            <div className={H3}>You call</div>
            <p className={`${P} mt-2`}>
              The phone is answered by the people who will be doing the work. {business.name} is father and son owned and
              operated, so there is no call centre in between and no crew you will not meet until the day.
            </p>
          </div>
        </li>
        <li className="flex gap-4">
          <span className="font-display font-extrabold text-lg text-line shrink-0 pt-0.5">02</span>
          <div>
            <div className={H3}>The line gets located and assessed</div>
            <p className={`${P} mt-2`}>
              On site, the job is to find the real cause instead of guessing at the symptom — where the line runs, what
              condition it is in, and which part of it is failing. Under the slab and out in the yard are both part of the
              search.
            </p>
          </div>
        </li>
        <li className="flex gap-4">
          <span className="font-display font-extrabold text-lg text-line shrink-0 pt-0.5">03</span>
          <div>
            <div className={H3}>You get it in writing</div>
            <p className={`${P} mt-2`}>
              A clear scope and a straight price, in plain language, before anything is opened up. Both paths get
              explained, and the estimate is free.
            </p>
          </div>
        </li>
        <li className="flex gap-4">
          <span className="font-display font-extrabold text-lg text-line shrink-0 pt-0.5">04</span>
          <div>
            <div className={H3}>The work gets done</div>
            <p className={`${P} mt-2`}>
              Clean and sequenced, finished properly. Repair where it makes sense, rebuild where it does not.
            </p>
          </div>
        </li>
      </ol>

      <h2 id="repair-replace" className={H2}>
        Repair or replace: how the call actually gets made
      </h2>

      <p className={P}>
        Neither path is the default. What decides it is the condition of the line between the two ends — the part nobody
        can see from the driveway. Two honest descriptions:
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-line border border-line">
        {paths.map((p) => (
          <article key={p.title} className="h-full bg-white p-6">
            <div className="flex items-center justify-between gap-4">
              <span className="text-[10px] uppercase tracking-[0.22em] text-muted font-bold">{p.label}</span>
              <span className="w-10 h-10 flex items-center justify-center bg-mist text-brand">
                <i className={`${p.icon} text-base`}></i>
              </span>
            </div>
            <h3 className="mt-5 font-display font-bold text-lg md:text-xl text-ink leading-snug">{p.title}</h3>
            <p className="mt-3 text-[15px] text-body leading-relaxed">{p.body}</p>
            <p className="mt-4 pt-4 border-t border-line text-sm text-muted leading-relaxed">{p.tradeoff}</p>
          </article>
        ))}
      </div>

      <p className={P}>
        The line between the two is a pattern, not a single event. One stoppage is a stoppage. The third at the same
        address, on the same run, is a line telling you what it is going to keep doing. A failed fitting on pipe that is
        otherwise sound is worth repairing, and replacing a whole run to solve one joint would be overspending. A line
        that has gone out of round along its length is the other case entirely.
      </p>

      <p className={P}>
        The assessment exists so that this is not guesswork. You see what was found, both paths are priced in writing,
        and the choice stays with you — the owner of the building decides, with the numbers in front of them. The same
        reasoning applies to supply lines; there is a longer version of it in{" "}
        <Link to="/blog/when-to-repipe-a-house" className={LINK}>
          when to repipe your house
        </Link>
        .
      </p>

      <h2 id="commercial" className={H2}>
        What changes on a commercial property
      </h2>

      <p className={P}>
        The diagnosis does not change. The starting point is the same as a house call: find out what has actually failed
        before anything is quoted. What changes is the sequence around it.
      </p>

      <p className={P}>
        On a commercial building, access windows, inspections and other trades all have to line up, so the work is
        planned around the building rather than run straight through it. That usually means the line is assessed first,
        the scope is agreed with whoever is coordinating the site, and the work is staged so the doors can stay open and
        nobody else is left standing and waiting.
      </p>

      <p className={P}>
        It is the same crew on both — {business.name} runs residential and commercial work off the same five areas of
        service — and the people who assess the line are the people who do the work. Property managers, builders and
        business owners all work through the{" "}
        <Link to="/services" className={LINK}>
          same service list
        </Link>
        .
      </p>

      <h2 id="when-to-call" className={H2}>
        When to call rather than wait
      </h2>

      <p className={P}>
        Most of what is on this page can be watched for a day or two. A few things cannot. Water coming back into the
        building, a stoppage that returns soon after it was cleared, a smell that will not clear no matter what runs
        through the traps, or water surfacing outdoors over the line — those are the point where the next step is a
        conversation rather than more patience.
      </p>

      <p className={P}>
        There is no cost to asking. The estimate is free and in writing, and the assessment tells you what you actually
        have instead of what it might be. If the answer is a small repair, that is what the estimate will say. If the
        line is failing, you will be looking at the reasons before you decide anything.
      </p>

      <h2 id="area" className={H2}>
        Serving Anne Arundel County
      </h2>

      <p className={P}>
        {business.name} is based in {business.region} and works across the county, including Annapolis, Glen Burnie,
        Pasadena, Severna Park, Arnold, Millersville, Odenton, Crofton, Edgewater, Davidsonville, Hanover and Brooklyn
        Park. Homes, rental properties and commercial buildings are all on the same list of work.
      </p>

      <p className={P}>
        For drain and sewer work specifically —{" "}
        <Link to="/drains-and-sewer-lines" className={LINK}>
          drain clearing and repair, sewer line repair, line replacement, locating and assessment
        </Link>{" "}
        — that is the page with the full scope, or call{" "}
        <a href={business.phoneHref} className="text-ink font-bold hover:text-brand transition-colors whitespace-nowrap">
          {business.phoneDisplay}
        </a>{" "}
        and describe what you are seeing.
      </p>
    </div>
  );
}