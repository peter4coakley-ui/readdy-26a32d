import { Link } from "react-router-dom";
import { business, towns } from "@/mocks/business";
import ToiletFaq from "./ToiletFaq";

const P = "text-[15px] md:text-base leading-[1.78] text-body";
const H2 = "font-display font-extrabold text-2xl md:text-[32px] leading-[1.15] tracking-tight text-ink scroll-mt-28";
const H3 = "font-display font-bold text-lg md:text-xl leading-snug text-ink scroll-mt-28";
const LINK =
  "text-brand font-semibold hover:text-brand-dark underline decoration-line underline-offset-4 transition-colors";

const parts = [
  {
    tag: "Most common",
    icon: "ri-shield-cross-line",
    title: "The flapper",
    what: "The rubber seal that drops onto the outlet at the bottom of the tank after a flush, and is supposed to sit flat and close.",
    behaves:
      "When it stops sealing — hardened rubber, a warped edge, grit or mineral scale on the seat — water leaks quietly down into the bowl all day. The tank level falls, the fill valve tops it back up, and that cycle is the running you hear.",
  },
  {
    tag: "Second most common",
    icon: "ri-water-flash-line",
    title: "The fill valve",
    what: "The mechanism that refills the tank after a flush and shuts itself off once the water reaches its set level.",
    behaves:
      "A worn diaphragm or a float that no longer rises correctly leaves it passing water, either into the tank until it spills down the overflow tube, or with a hiss that keeps going long after the tank is full.",
  },
  {
    tag: "Mechanical",
    icon: "ri-link",
    title: "The chain or the flush handle",
    what: "The handle, the lever arm behind it, and the chain or strap that lifts the flapper when you press.",
    behaves:
      "A chain set too long can drop under the flapper and hold it off its seat. Too short, or hooked on a corner, and it holds the flapper open. A handle that sticks on its way back — or a lever arm that has slipped — leaves the flapper hovering instead of closing.",
  },
  {
    tag: "Position, not a broken part",
    icon: "ri-contrast-drop-line",
    title: "The tank-to-bowl seal and the overflow tube",
    what: "The gasket between the tank and the bowl, and the open-ended tube inside the tank that gives water somewhere to go if the level gets too high.",
    behaves:
      "Water that sits above the top of the overflow tube spills into the bowl continuously and looks exactly like a failed flapper. A worn tank-to-bowl gasket can also weep between the two. The difference matters: one is an adjustment, the other is a part.",
  },
];

const diagnosticSteps = [
  {
    title: "Shut the water off and watch the level",
    body: "Close the stop valve on the wall behind the toilet — the one feeding the tank — then mark the water line in the tank with a pencil or a thumbnail. Wait a while without touching anything. If the level drops, water is escaping downward into the bowl, which points at the flapper or the seat it lands on. If the level holds but the running continues when the water is back on, the water is going out through the overflow tube, which is a fill valve setting or a fill valve fault.",
    note: "If that stop valve will not close, or weeps when you touch it, stop there and leave it. A seized stop is its own repair.",
  },
  {
    title: "Run the dye test",
    body: "Put a few drops of food colouring in the tank and leave it — do not flush. If colour shows up in the bowl after a while, the flapper or its seat is passing water. It is the clearest test there is, it uses nothing special, and it separates the flapper from everything else.",
  },
  {
    title: "Listen a minute or two after the flush finishes",
    body: "Let the tank fill, then stand still and listen. Silence, then a hiss that starts again on its own, means the tank is refilling itself — which only happens if water is leaving. A hiss that never stops while the tank is already at level means the fill valve is the thing passing water.",
  },
  {
    title: "Look at the chain and work the handle by hand",
    body: "Lift the lid and watch what happens when the handle returns. The flapper should settle flat on its seat with slack in the chain — a little loose, not tugging. Check for a kink, a chain that has dropped under the flapper, or a handle that stays partly down after you let go. Press the handle slowly and watch whether it comes back on its own.",
  },
  {
    title: "Compare the water level to the overflow tube",
    body: "The water in a correctly set tank sits below the top of the overflow tube, at the level the valve manufacturer specifies. If it is at the top or running over, the fill valve is set too high or has drifted, and the water is going down the tube into the bowl rather than out through a failed flapper.",
  },
];

const replaceCases = [
  {
    title: "The tank or bowl is cracked",
    body: "A crack in porcelain does not seal, and it does not stay the same size. Once a tank or bowl has cracked — including a hairline that has already been sealed once — the fixture is the failure, and no part inside it changes that.",
  },
  {
    title: "The same part keeps failing in the same fixture",
    body: "One flapper is normal wear. A second one is bad luck. A third, or a valve replaced on top of it, is the fixture telling you something the part cannot — the seat has scaled or pitted, or the flush geometry has worn to the point where the parts will not sit properly anymore.",
  },
  {
    title: "The seat is rough and cannot be cleaned up",
    body: "The flapper seals against a machined surface. When that surface has scaled or pitted to the point where a new flapper still weeps, cleaning it is sometimes enough — and sometimes the whole flush valve assembly is the answer rather than another flapper on a bad seat.",
  },
  {
    title: "It has been patched, re-seated or repaired more than once",
    body: "Repeated repairs around the same fixture, a bowl that rocks on a failing flange, a tank that has been sealed at a seam — at that point the honest comparison is a rebuild against another patch. The same rule applies here as anywhere else in the house.",
  },
];

const callSteps = [
  {
    title: "You call and reach the people doing the work.",
    body: "No call centre and no rotating crew. Describe what you are hearing — a hiss, a trickle, a refill in the night — and whether the toilet flushes normally otherwise.",
  },
  {
    title: "We come out and find the real cause.",
    body: "The lid comes off, the level is watched, the flapper and seat are looked at, and the stop and supply are checked. The cause gets found on site instead of being guessed at from the symptom over the phone.",
  },
  {
    title: "You get the scope and a straight price in writing.",
    body: "In plain language, before anything is opened up. The estimate is free and there is no obligation to book on the spot.",
  },
  {
    title: "The work is done clean and finished properly.",
    body: "The fixture is tested more than once before the job is called done — a repair that has not been watched through a full cycle and a refill is not finished.",
  },
];

export default function ArticleBody() {
  return (
    <div className="space-y-7">
      <p className="text-[17px] md:text-lg leading-[1.72] text-ink font-medium">
        A toilet that keeps running is almost always one of four parts: the <strong>flapper</strong> that should be
        sealing the tank outlet, the <strong>fill valve</strong> that should be shutting off, the{" "}
        <strong>chain or flush handle</strong> that should be releasing cleanly, or the{" "}
        <strong>tank-to-bowl seal and overflow tube</strong> that should be keeping water where it belongs. That makes it
        a small, definite repair rather than a mystery — one part, identified in a few minutes. What it is not is
        something to live with, because the toilet is moving water through the house around the clock until it is fixed.
      </p>

      <p className={P}>
        If you are searching for running toilet repair in Anne Arundel County, the diagnostic sequence below is the
        shortest path to the answer. It is the same order of checks a plumber runs when the lid comes off, and it needs
        nothing more than a torch and a few minutes. Read the four parts first, though — the fix is different for each
        one, and the symptom that sounds identical from the next room narrows it down further than most people expect.
      </p>

      <h2 id="sound" className={H2}>
        What &ldquo;running&rdquo; actually sounds and looks like
      </h2>

      <p className={P}>
        &ldquo;Running&rdquo; covers four different behaviours, and each one is a shortcut to a different part. It is
        worth standing in the doorway for a minute and deciding which of these it is before touching anything.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-line border border-line">
        {[
          {
            icon: "ri-water-percent-line",
            title: "The tank refilling when nobody flushed",
            body: "You hear the fill valve start up out of nowhere — often a few minutes after the last flush, or in the middle of the night. Water is leaving the tank and the valve is replacing it. That is a leak past the flapper, wearing a refill as a disguise.",
          },
          {
            icon: "ri-drop-line",
            title: "Water trickling down the bowl",
            body: "A thin stream running down the back or side of the bowl, sometimes with a faint ripple at the waterline. This is water passing the flapper and running into the bowl without ever leaving the fixture, which is why it can run for weeks without a puddle on the floor.",
          },
          {
            icon: "ri-volume-up-line",
            title: "A hiss that stops and starts",
            body: "Continuous sound from inside the tank is water moving. A hiss that cycles — on, off, on — is the fill valve opening and closing as the level sags and recovers. A hiss that never stops while the tank is full points at the valve itself.",
          },
          {
            icon: "ri-moon-line",
            title: "The phantom flush in the night",
            body: "A short flush that happens on its own, hours after anyone used the bathroom. The tank has drained slowly enough to trigger a refill, and the refill is what wakes the house up. By morning the evidence is a toilet that sounds fine.",
          },
        ].map((s) => (
          <article key={s.title} className="h-full bg-white p-6">
            <span className="w-10 h-10 flex items-center justify-center bg-mist text-brand">
              <i className={`${s.icon} text-base`}></i>
            </span>
            <h3 className="mt-4 font-display font-bold text-base md:text-lg text-ink leading-snug">{s.title}</h3>
            <p className="mt-2 text-[15px] text-body leading-relaxed">{s.body}</p>
          </article>
        ))}
      </div>

      <div className="border-l-4 border-brand bg-mist px-5 py-5 md:px-6">
        <div className="text-[10px] uppercase tracking-[0.22em] text-brand font-bold mb-3">Why the sound narrows it</div>
        <p className="text-[15px] text-ink leading-relaxed">
          A running toilet has only two ways to lose water: down into the bowl past the flapper and seat, or down the
          overflow tube inside the tank. Everything you can hear falls into one of those two paths. If the water is
          visibly trickling into the bowl, it is the first path. If the tank keeps topping itself up with nothing
          visible in the bowl, it is the second — or the flapper is passing so slowly you cannot see it.
        </p>
      </div>

      <h2 id="parts" className={H2}>
        The four parts that cause it
      </h2>

      <p className={P}>
        These are the components inside a standard gravity-flush toilet. A one-piece or pressure-assisted fixture has
        variations on the same ideas, so the reasoning holds even if the shape of the parts does not.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-line border border-line">
        {parts.map((part) => (
          <article key={part.title} className="h-full bg-white p-6 flex flex-col">
            <div className="flex items-center justify-between gap-4">
              <span className="text-[10px] uppercase tracking-[0.22em] text-muted font-bold">{part.tag}</span>
              <span className="w-10 h-10 flex items-center justify-center bg-mist text-brand">
                <i className={`${part.icon} text-base`}></i>
              </span>
            </div>
            <h3 className="mt-5 font-display font-bold text-lg md:text-xl text-ink leading-snug">{part.title}</h3>
            <p className="mt-3 text-[14px] text-muted leading-relaxed">{part.what}</p>
            <div className="mt-4 pt-4 border-t border-line">
              <div className="text-[10px] uppercase tracking-[0.2em] text-brand font-bold mb-2">How it behaves</div>
              <p className="text-[14px] text-body leading-relaxed">{part.behaves}</p>
            </div>
          </article>
        ))}
      </div>

      <p className={P}>
        The fourth one is the reason people replace a flapper that was never the problem. If the water level in the tank
        is set at or above the top of the overflow tube, water pours straight down into the bowl no matter how new the
        flapper is — and the fixture will keep &ldquo;running&rdquo; until someone adjusts the level rather than the
        part.
      </p>

      <h2 id="diagnose" className={H2}>
        How to tell which one without guessing
      </h2>

      <p className={P}>
        Five checks, in this order. Each one rules something out, so by the last one there is generally only one answer
        left — and none of them involve dismantling anything.
      </p>

      <ol className="border border-line divide-y divide-line">
        {diagnosticSteps.map((step, i) => (
          <li key={step.title} className="flex gap-4 p-5 md:p-6 bg-white">
            <span className="font-display font-extrabold text-lg text-line shrink-0 pt-0.5">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <div className="font-display font-bold text-base md:text-lg text-ink leading-snug">{step.title}</div>
              <p className="mt-2 text-[15px] text-body leading-relaxed">{step.body}</p>
              {step.note && (
                <p className="mt-3 flex items-start gap-2 text-[13px] text-muted leading-relaxed border-l-2 border-line pl-3">
                  <i className="ri-error-warning-line text-brand mt-0.5 shrink-0"></i>
                  {step.note}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>

      <p className={P}>
        One caution that belongs in this list even though it is not a diagnostic step: lid down and hands out while
        anything is being tested, and never reach into a tank that is still filling. Porcelain chips, and a tank full of
        water is heavy. If the stop valve behind the toilet will not close, the checks stop being a five-minute job and
        become a call — the same way pressure problems stop being a guess when the supply itself is suspect, which is
        the reasoning behind{" "}
        <Link to="/blog/low-water-pressure-causes" className={LINK}>
          how low water pressure is diagnosed
        </Link>
        .
      </p>

      <h2 id="repair-replace" className={H2}>
        Repair it or replace the toilet?
      </h2>

      <p className={P}>
        Most running toilets are a part, and a part is a repair. The honest position is that replacement gets suggested
        far more often than it is needed — but there are findings that genuinely end the conversation, and they are
        about the fixture rather than the symptom.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-line border border-line">
        <article className="h-full bg-white p-6">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-brand font-bold">
            <i className="ri-tools-line"></i>
            Usually a repair
          </div>
          <h3 className="mt-3 font-display font-bold text-lg md:text-xl text-ink leading-snug">
            One part, on a sound fixture
          </h3>
          <ul className="mt-4 space-y-2.5">
            {[
              "A flapper that has hardened, warped or lost its seal",
              "A fill valve that will not shut off at the set level",
              "A chain that is too long, kinked or caught under the flapper",
              "A flush handle that does not return on its own",
              "A water level set too high above the overflow tube",
              "A tank-to-bowl gasket that is weeping between the two",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-[14px] text-body leading-relaxed">
                <i className="ri-check-line text-brand mt-0.5 shrink-0"></i>
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[13px] text-muted leading-relaxed border-t border-line pt-3">
            Each of these is a component bolted into a fixture whose porcelain, bowl and drain path are still sound.
            That is a repair by any reading.
          </p>
        </article>

        <article className="h-full bg-ink text-white p-6 relative overflow-hidden">
          <div className="absolute inset-0 blueprint-grid-dark opacity-60 pointer-events-none"></div>
          <div className="relative">
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-accent font-bold">
              <i className="ri-alert-line"></i>
              Replacement territory
            </div>
            <h3 className="mt-3 font-display font-bold text-lg md:text-xl leading-snug">
              The fixture itself is the failure
            </h3>
            <ul className="mt-4 space-y-2.5">
              {[
                "A crack in the tank or the bowl",
                "A flush seat that is pitted past cleaning up",
                "The same component failing for the third time",
                "A bowl that rocks on a failing flange",
                "A tank already sealed once at a seam",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-[14px] text-white/75 leading-relaxed">
                  <i className="ri-close-line text-accent mt-0.5 shrink-0"></i>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[13px] text-white/50 leading-relaxed border-t border-white/15 pt-3">
              A cracked tank is a pressure vessel that has failed. There is nothing inside it, and no seal on the
              outside of it, that puts the porcelain back together.
            </p>
          </div>
        </article>
      </div>

      <h3 className={H3}>The parts question nobody mentions</h3>

      <p className={P}>
        Availability decides some of these jobs before anything else does. An older fixture may take a flapper or a fill
        valve that is no longer the one on the shelf, and a colour-matched or discontinued model can make the difference
        between a part and a fixture. That gets checked before a price is given, not after — being told halfway through
        that the part is not made anymore is the worst possible time to find out.
      </p>

      <h3 className={H3}>When patching only postpones the next repair</h3>

      <p className={P}>
        The test is simple: is this the first time, or is this the fixture&rsquo;s pattern? A single failure on a
        fixture that has otherwise been quiet is a part. The same failing seat, the same weeping tank-to-bowl joint, the
        same handle mechanism giving out again — that is a fixture that will keep producing the same job, and another
        part buys a season rather than a solution.
      </p>

      <p className={P}>
        It is the same reasoning {business.shortName} applies to pipework: repair what is worth repairing and rebuild
        what is not, so the problem stops being a recurring one rather than moving around. The difference on a toilet is
        that a rebuild is a fixture swap, which is a smaller decision than a repipe — but the logic is identical, and it
        still gets made after someone has looked at the fixture rather than from the symptom on the phone.
      </p>

      <h2 id="how" className={H2}>
        What happens when you call
      </h2>

      <p className={P}>
        {business.name} is a father and son owned and operated company, and the practical effect of that on a job like
        this is simple: the person who diagnoses the toilet is the person who fixes it. There is no call centre in
        between, and no rotating crew at the door.
      </p>

      <ol className="border border-line divide-y divide-line">
        {callSteps.map((step, i) => (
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
        A running toilet usually sits inside residential work — the supply, drain and fixture systems in a house, an
        apartment or a rental unit. The full{" "}
        <Link to="/services" className={LINK}>
          scope of work
        </Link>{" "}
        runs from that house call through repipes, drains and sewer lines, commercial infrastructure and ongoing
        maintenance. If you want a sense of how the work looks on site, the{" "}
        <Link to="/gallery" className={LINK}>
          field footage and job scopes
        </Link>{" "}
        are worth a look before you call.
      </p>

      <ToiletFaq />

      <h2 id="area" className={H2}>
        Serving Anne Arundel County
      </h2>

      <p className={P}>
        Work runs across {business.region} — homes, rental properties and commercial buildings, from a house call to a
        larger rebuild. Same team, same standard, whether it is one fixture or a whole system.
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
        If the toilet is running and you would rather not spend an evening with a torch, call{" "}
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
        . Someone will look at the fixture, tell you which part has actually failed, and put the repair — or the case
        for a replacement — in writing, with no pressure to decide on the spot.
      </p>
    </div>
  );
}