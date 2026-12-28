import { business } from "@/mocks/business";

export type RouteSeo = {
  title: string;
  description: string;
  keywords: string;
  path: string;
  ogType?: string;
  noindex?: boolean;
};

const OG_IMAGE = business.logoBadge;

export const ogImage = OG_IMAGE;

export function resolveOrigin(): string {
  const envUrl = (import.meta.env.VITE_SITE_URL as string | undefined) ?? "";
  const runtimeUrl = typeof window !== "undefined" ? window.location.origin : "";
  const raw = (envUrl || runtimeUrl || "").trim();
  if (!raw) return "";
  const withProtocol = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  return withProtocol.replace(/\/+$/, "");
}

export function absoluteUrl(path: string): string {
  const origin = resolveOrigin();
  if (!origin) return path;
  const normalized = path === "/" ? "/" : `/${path.replace(/^\/+/, "")}`;
  return `${origin}${normalized}`;
}

export const homeSeo: RouteSeo = {
  path: "/",
  title: "Jackowski Plumbing Infrastructure | Anne Arundel Plumber",
  description:
    "Father and son owned plumbing in Anne Arundel County, Maryland. Residential and commercial repair, repipes and system rebuilds. Free written estimates.",
  keywords:
    "plumber Anne Arundel County, Jackowski Plumbing Infrastructure, residential plumbing Maryland, commercial plumbing, repipe, sewer line repair",
  ogType: "website",
};

export const routeSeo: Record<string, RouteSeo> = {
  "/": homeSeo,
  "/services": {
    path: "/services",
    title: "Plumbing Services in Anne Arundel County | Jackowski",
    description:
      "Residential, commercial, repipe, drain and sewer work across Anne Arundel County, Maryland. Father and son plumbers, free written estimates on every job.",
    keywords:
      "plumbing services Anne Arundel County, commercial plumber Maryland, repipe service, sewer line repair, residential plumbing repairs",
    ogType: "website",
  },
  "/gallery": {
    path: "/gallery",
    title: "Our Work & Field Reel | Jackowski Plumbing",
    description:
      "Field footage and job scopes from Jackowski Plumbing Infrastructure — commercial rebuilds, whole-home repipes, sewer line replacement and service checks.",
    keywords:
      "plumbing work gallery Maryland, plumbing repipe project, sewer line replacement Anne Arundel, commercial plumbing projects",
    ogType: "website",
  },
  "/drains-and-sewer-lines": {
    path: "/drains-and-sewer-lines",
    title: "Drain & Sewer Line Repair in Anne Arundel County, MD | Jackowski Plumbing",
    description:
      "Drain clearing, sewer line repair and line replacement across Anne Arundel County, MD. We locate and assess the line first, then give you the repair-versus-replace call in writing. Free estimate: (410) 694-1841.",
    keywords:
      "sewer line repair Anne Arundel County, drain repair Anne Arundel County MD, sewer line replacement Maryland, drain clearing Annapolis, sewer line repair near me Anne Arundel",
    ogType: "website",
  },
  "/contact": {
    path: "/contact",
    title: "Free Plumbing Estimate | Jackowski Plumbing",
    description:
      "Request a free written plumbing estimate in Anne Arundel County, Maryland. Call (410) 694-1841 or send the details of your job and we'll take a look.",
    keywords:
      "free plumbing estimate Anne Arundel County, plumbing quote Maryland, call a plumber Annapolis, commercial plumbing estimate",
    ogType: "website",
  },
  "/blog": {
    path: "/blog",
    title: "Plumbing Field Notes | Jackowski Plumbing Blog",
    description:
      "Plain-language notes on repipes, drain lines and plumbing decisions from Jackowski Plumbing Infrastructure, a father and son company in Anne Arundel County.",
    keywords:
      "plumbing blog Anne Arundel County, repipe advice Maryland, plumbing repair or replace, Jackowski Plumbing Infrastructure",
    ogType: "website",
  },
  "/blog/when-to-repipe-a-house": {
    path: "/blog/when-to-repipe-a-house",
    title: "When to Repipe Your House: Signs It's Time vs. a Repair",
    description:
      "Frequent leaks, rusty water and low pressure mean your pipes need a rebuild, not a patch. A father-and-son Anne Arundel plumber on repipe vs. repair.",
    keywords:
      "when to repipe a house, repipe vs repair, signs you need to repipe your house, repipe your home, should I repipe my house",
    ogType: "article",
  },
  "/blog/sewer-line-warning-signs": {
    path: "/blog/sewer-line-warning-signs",
    title: "Sewer Line Warning Signs: When to Repair or Replace",
    description:
      "A backed-up floor drain, a wet patch in the yard or a sewer smell that keeps coming back can point at the line itself. What to check before you call.",
    keywords:
      "signs of a broken sewer line, sewer line repair Anne Arundel County, failed sewer line, repair or replace sewer line",
    ogType: "article",
  },
  "/blog/low-water-pressure-causes": {
    path: "/blog/low-water-pressure-causes",
    title: "Low Water Pressure: Causes and When to Call a Plumber",
    description:
      "Why your water pressure dropped, how to tell a fixture problem from a line problem, and when low pressure means a repair or a repipe.",
    keywords:
      "low water pressure causes, low water pressure at home, water pressure drop Maryland, pressure regulating valve, repipe pressure problems",
    ogType: "article",
  },
  "/blog/main-water-shut-off-valve": {
    path: "/blog/main-water-shut-off-valve",
    title: "Main Water Shut-Off Valve: Anne Arundel Homeowner Guide",
    description:
      "Where your main water shut-off valve is, how to test it before you need it, and what to do when a valve won't close \u2014 for Anne Arundel County homes.",
    keywords:
      "main water shut off valve, water shut off valve location, how to test main water valve, gate valve vs ball valve, water shut off valve Anne Arundel County",
    ogType: "article",
  },
  "/blog/water-heater-repair-or-replace": {
    path: "/blog/water-heater-repair-or-replace",
    title: "Water Heater Repair or Replace: How to Decide",
    description:
      "Leaking, lukewarm or failing water heater? How Anne Arundel homeowners can tell whether to repair or replace - and what gets checked before anyone quotes.",
    keywords:
      "water heater repair or replace, leaking water heater repair, water heater not producing hot water, water heater diagnosis Anne Arundel County",
    ogType: "article",
  },
  "/blog/commercial-plumbing-maintenance-anne-arundel": {
    path: "/blog/commercial-plumbing-maintenance-anne-arundel",
    title: "Commercial Plumbing Maintenance in Anne Arundel County",
    description:
      "What commercial plumbing maintenance covers in Anne Arundel County, how work is sequenced around tenants, and when repair stops making sense.",
    keywords:
      "commercial plumbing maintenance Anne Arundel County, commercial plumber Maryland, property manager plumbing, drain maintenance commercial building, commercial plumbing service",
    ogType: "article",
  },
  "/blog/running-toilet-repair-anne-arundel": {
    path: "/blog/running-toilet-repair-anne-arundel",
    title: "Why Your Toilet Keeps Running in Anne Arundel County",
    description:
      "A running toilet is usually one of four parts. How to tell which one is failing, when a repair is enough, and when it's time to replace the fixture.",
    keywords:
      "running toilet repair Anne Arundel County, toilet keeps running, flapper replacement, fill valve replacement, toilet repair or replace",
    ogType: "article",
  },
  "/blog/why-is-my-water-bill-high-anne-arundel-county": {
    path: "/blog/why-is-my-water-bill-high-anne-arundel-county",
    title: "Why Is My Water Bill So High? What to Check First",
    description:
      "A sudden jump in water use usually means a leak you can't see. What to check first, and when to call a plumber in Anne Arundel County.",
    keywords:
      "why is my water bill so high, sudden high water bill, water leak detection Anne Arundel County, running toilet water bill, water bill jumped, plumber Anne Arundel County",
    ogType: "article",
  },
  "/blog/what-not-to-flush-down-the-drain": {
    path: "/blog/what-not-to-flush-down-the-drain",
    title: "What Not to Flush Down the Drain in Anne Arundel County",
    description:
      "What clogs drains and main lines in Anne Arundel County, why \"flushable\" wipes still bind up a sewer, and when a slow drain is really a failing line.",
    keywords:
      "what not to flush down the drain, flushable wipes clog drain, what not to put down the drain, slow drain or main line, drain and sewer cleaning Anne Arundel County",
    ogType: "article",
  },
  "/blog/prevent-frozen-pipes": {
    path: "/blog/prevent-frozen-pipes",
    title: "Frozen Pipes in Anne Arundel: How to Prevent Them",
    description:
      "What to do before a Maryland freeze, the warning signs of a frozen pipe, and when to shut off the water and call a plumber in Anne Arundel County.",
    keywords:
      "prevent frozen pipes, frozen pipe warning signs, frozen pipes Anne Arundel County, how to thaw a frozen pipe, burst pipe shut off water",
    ogType: "article",
  },
};

export const notFoundSeo: RouteSeo = {
  path: "/404",
  title: "Page Not Found | Jackowski Plumbing Infrastructure",
  description: "The page you were looking for isn't on this site.",
  keywords: "Jackowski Plumbing Infrastructure",
  noindex: true,
};

export function getRouteSeo(pathname: string): RouteSeo {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return routeSeo[normalized] ?? notFoundSeo;
}