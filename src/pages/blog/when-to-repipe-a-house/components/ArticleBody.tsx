import { Link } from "react-router-dom";
import { business } from "@/mocks/business";

const P = "text-[15px] md:text-base leading-[1.78] text-body";
const H2 = "font-display font-extrabold text-2xl md:text-[32px] leading-[1.15] tracking-tight text-ink scroll-mt-28";
const H3 = "font-display font-bold text-lg md:text-xl leading-snug text-ink scroll-mt-28";
const LINK = "text-brand font-semibold hover:text-brand-dark underline decoration-line underline-offset-4 transition-colors";

export default function ArticleBody() {
  return (
    <div className="space-y-7">
      <p className="text-[17px] md:text-lg leading-[1.72] text-ink font-medium">
        Short answer: when the same plumbing failures keep coming back, or the water itself is telling you the pipe is
        corroding from the inside, a repair is only buying time. A repair fixes one localized failure — a joint, a
        fitting, a short run of line. A repipe replaces the lines themselves, which is a different job with a different
        answer.
      </p>

      <p className={P}>
        So the question that separates the two isn&rsquo;t how bad this leak is. It&rsquo;s whether the problem lives in
        one spot, or in the material the whole system is made of.
      </p>

      <h2 id="the-question" className={H2}>
        Repipe or repair: the one question that decides it
      </h2>

      <p className={P}>
        A repair fixes a failure. A repipe replaces the material that keeps producing failures. That is the whole
        distinction, and it settles most of the calls we get.
      </p>

      <p className={P}>
        A repair is the right move when the line around the break is still sound — when the pipe failed because
        something stressed it, shifted it or worked a fitting loose, not because the pipe itself is worn out. You cut
        out the bad section, join new to good, and the rest of the system keeps doing its job.
      </p>

      <p className={P}>
        A repipe is the right move when the line has stopped being reliable. If the same run of pipe has been opened up
        more than once, or if the water moving through it is carrying rust, then the failure isn&rsquo;t really the leak
        you&rsquo;re looking at. It&rsquo;s the pipe.
      </p>

      <p className={P}>
        That&rsquo;s the frame {business.name} works from. The company describes its approach in three words —{" "}
        <strong className="font-semibold text-ink">rebuild, not patch</strong>: repair what is worth repairing, rebuild
        what isn&rsquo;t, so the system stops being a recurring problem. The honest half of that sentence is the second
        one. Not every problem is worth rebuilding.
      </p>

      <h2 id="signs" className={H2}>
        Signs you need to repipe your house
      </h2>

      <p className={P}>
        The signs that matter are patterns, not single events. Any plumbing system can have one bad week. A system that
        keeps producing the same bad week is telling you something different.
      </p>

      <h3 className={H3}>The same leak keeps coming back</h3>
      <p className={P}>
        One pinhole leak in a copper line is an event. A third leak in the same wall, on the same run of pipe, is a
        pattern. Each repair seals one hole and leaves the metal around it exactly as thin as it was. If you are calling
        about the same stretch of pipe every year or two, you are no longer paying for repairs — you are paying
        instalments on a repipe.
      </p>

      <h3 className={H3}>The water is discolored or tastes metallic</h3>
      <p className={P}>
        Rust-colored water at the tap — especially the first water out of a fixture that hasn&rsquo;t run overnight —
        usually means the water has been sitting against corroding metal before it reaches you. If it clears after a
        minute of running, the source is most likely your own supply lines rather than the water entering the house. A
        metallic taste is the same story with one less sense involved.
      </p>

      <h3 className={H3}>Pressure drops, recovers after a fix, then drops again</h3>
      <p className={P}>
        A clogged aerator or a tired pressure regulator is a fixture problem, and a fixture problem is a repair. Pressure
        that sags across the whole house, improves briefly after attention, then sags again points at buildup or
        corrosion inside the lines themselves. Cleaning a screen does not widen a pipe that is closing up from the
        inside.
      </p>

      <h3 className={H3}>Original galvanized steel or polybutylene lines are still in the walls</h3>
      <p className={P}>
        Galvanized steel supply lines rust from the inside out. By the time rust shows up at a fixture, the inside of the
        pipe has been narrowing for years. Polybutylene — used in some homes built from the late 1970s into the mid
        1990s — has a long history of failing at its fittings. Neither material is an emergency on its own. But if
        either one is still carrying your water and you are already chasing leaks, a repair is a patch applied to a
        material decision that was made long before you moved in.
      </p>

      <div className="border-l-4 border-brand bg-mist px-5 py-5 md:px-6">
        <div className="text-[10px] uppercase tracking-[0.22em] text-brand font-bold mb-3">The pattern test</div>
        <p className="text-[15px] text-ink leading-relaxed">
          Count how many separate repairs that system has needed in the last few years. If the number is climbing and
          the failures are landing on the same material, you are maintaining a system that is already past its service
          life — not fixing one unlucky break.
        </p>
      </div>

      <h2 id="repair" className={H2}>
        When a repair is the right call
      </h2>

      <p className={P}>
        Plenty of plumbing problems are genuinely local, and rebuilding a system to solve one of them would be
        overspending. A single leak in an otherwise sound copper or PEX line. A failed fixture, cartridge, shutoff valve
        or supply connection. A drain that is blocked rather than broken. Those are repairs.
      </p>

      <p className={P}>
        The trade-off is simple enough. A repair costs less and gets the water back on today, but it only makes sense if
        the surrounding pipe has real life left in it. A repipe costs more and disrupts more, but it resets the clock on
        the whole system. What you don&rsquo;t want is a repair that assumes the rest of the line is fine without anyone
        checking whether that is true.
      </p>

      <p className={P}>
        Which brings up a useful test. If whoever is quoting the work can&rsquo;t tell you why the pipe failed, the repair
        is a guess with a warranty attached. Finding the cause comes before choosing the fix — that is the second step
        of how this company runs a job, and it exists precisely because the symptom is rarely the whole story.
      </p>

      <h2 id="what-it-involves" className={H2}>
        What a repipe actually involves
      </h2>

      <p className={P}>
        A repipe isn&rsquo;t a bigger version of a repair. It is a planned replacement of the supply lines, the drain
        lines, or both, including the connections at every fixture those lines serve. That means the job has a
        sequence — and the sequence is what decides how the week goes.
      </p>

      <ol className="space-y-5 border-t border-line pt-6">
        <li className="flex gap-4">
          <span className="font-display font-extrabold text-lg text-line shrink-0 pt-0.5">01</span>
          <div>
            <div className={H3}>You call</div>
            <p className={`${P} mt-2`}>
              It starts with a conversation about what you are actually seeing: when it happens, which fixtures, whether
              it is hot, cold or both.
            </p>
          </div>
        </li>
        <li className="flex gap-4">
          <span className="font-display font-extrabold text-lg text-line shrink-0 pt-0.5">02</span>
          <div>
            <div className={H3}>We look</div>
            <p className={`${P} mt-2`}>
              On site, the goal is to find the real cause instead of guessing at the symptom — where the lines run, what
              material they are, and where they can actually be reached.
            </p>
          </div>
        </li>
        <li className="flex gap-4">
          <span className="font-display font-extrabold text-lg text-line shrink-0 pt-0.5">03</span>
          <div>
            <div className={H3}>You get it in writing</div>
            <p className={`${P} mt-2`}>
              A clear scope and a straight price, explained in plain language before anything is opened up.
            </p>
          </div>
        </li>
        <li className="flex gap-4">
          <span className="font-display font-extrabold text-lg text-line shrink-0 pt-0.5">04</span>
          <div>
            <div className={H3}>We do the work</div>
            <p className={`${P} mt-2`}>
              Clean, sequenced and finished properly. Repair where it makes sense, rebuild where it doesn&rsquo;t.
            </p>
          </div>
        </li>
      </ol>

      <h3 className={H3}>What changes the cost</h3>
      <p className={P}>
        No two repipes are the same job, and the range between them is wide. What moves it: the size of the house, how
        many fixtures the new lines have to serve, and how hard the existing lines are to reach — behind finished walls,
        under a slab, through a crawlspace, or in a basement where everything is already exposed. Access, more than
        anything else, is what separates a straightforward repipe from a slow one.
      </p>
      <p className={P}>
        That is also why a number given over the phone, before anyone has looked at the house, isn&rsquo;t a price. It is
        a guess. Estimates here are free and in writing, and they are written after someone has stood in the basement
        and looked at what you actually have.
      </p>

      <h2 id="rebuild" className={H2}>
        Why &ldquo;rebuild, not patch&rdquo; matters
      </h2>

      <p className={P}>
        Recurring plumbing problems are usually a system problem wearing a symptom&rsquo;s clothes. The leak is the
        notice; the pipe is the reason. Patch the notice and it will be back, in the same wall or the one next to it,
        and you will pay for the same visit again.
      </p>

      <p className={P}>
        Rebuilding is the more expensive answer up front and the cheaper one over a decade — but only when the pattern
        is genuinely there. That is the judgment being made during the look, and it is why the person quoting the work
        should be the person who will be doing it.
      </p>

      <p className={P}>
        {business.name} is a father and son operation, so that is how it works here: you talk to the people who will
        actually be in your house, not a call center and not a rotating crew. The same team handles a house call and a
        commercial rebuild. You can see the kind of work that involves on{" "}
        <Link to="/gallery" className={LINK}>
          the Our Work page
        </Link>{" "}
        and the full scope of the{" "}
        <Link to="/services#repipes-rebuilds" className={LINK}>
          Repipes &amp; Rebuilds service
        </Link>
        .
      </p>

      <h2 id="pricing" className={H2}>
        Getting it priced in Anne Arundel County
      </h2>

      <p className={P}>
        {business.name} works throughout {business.region}, including Annapolis, Glen Burnie, Pasadena, Severna Park,
        Arnold, Millersville, Odenton, Crofton, Edgewater, Davidsonville, Hanover and Brooklyn Park. Residential and
        commercial work comes off the same five areas of service, and free written estimates cover both.
      </p>

      <p className={P}>
        If you are trying to work out whether you are looking at a repair or a rebuild, that is exactly the conversation
        to have before anything gets opened up. Call{" "}
        <a href={business.phoneHref} className="text-ink font-bold hover:text-brand transition-colors whitespace-nowrap">
          {business.phoneDisplay}
        </a>{" "}
        or send the details through the{" "}
        <Link to="/contact" className={LINK}>
          free estimate form
        </Link>
        . Either way, you get a written scope and a straight price — not a range designed to be revised once the wall is
        open.
      </p>
    </div>
  );
}