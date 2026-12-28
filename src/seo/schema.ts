import { business, towns } from "@/mocks/business";
import { services } from "@/mocks/services";
import {
  posts,
  sewerPost,
  lowPressurePost,
  frozenPipesPost,
  shutoffValvePost,
  waterHeaterPost,
  runningToiletPost,
  commercialMaintenancePost,
  waterBillPost,
  whatNotToFlushPost,
} from "@/mocks/blog";
import { sewerFaqs } from "@/mocks/sewer";
import { homeFaqs } from "@/mocks/homeFaq";

export type SchemaKind =
  | "home"
  | "services"
  | "gallery"
  | "contact"
  | "blog"
  | "postRepipe"
  | "postSewer"
  | "postPressure"
  | "postFrozen"
  | "postShutoff"
  | "postWaterHeater"
  | "postToilet"
  | "postCommercial"
  | "postWaterBill"
  | "postFlush"
  | "drainsSewers";

export type JsonLdObject = Record<string, unknown>;

const AREA_SERVED = {
  "@type": "AdministrativeArea",
  name: "Anne Arundel County, Maryland",
};

function postalAddress(): JsonLdObject {
  return {
    "@type": "PostalAddress",
    addressLocality: "Anne Arundel County",
    addressRegion: "MD",
    addressCountry: "US",
  };
}

export function buildPlumberSchema(origin: string): JsonLdObject {
  const profile: JsonLdObject = {
    "@context": "https://schema.org",
    "@type": "Plumber",
    "@id": origin ? `${origin}/#business` : undefined,
    name: business.name,
    legalName: business.legalName,
    alternateName: business.shortName,
    telephone: "+1-410-694-1841",
    description:
      "Father and son owned and operated plumbing company serving Anne Arundel County, Maryland. Residential plumbing through commercial infrastructure work, including repairs, repipes and system rebuilds.",
    areaServed: AREA_SERVED,
    address: postalAddress(),
    image: business.logoBadge,
    logo: business.logoBadge,
    sameAs: [business.facebook],
  };
  if (origin) profile.url = `${origin}/`;
  return profile;
}

function buildWebSiteSchema(origin: string): JsonLdObject {
  const site: JsonLdObject = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: business.name,
    inLanguage: "en-US",
    publisher: { "@type": "Plumber", name: business.legalName, telephone: "+1-410-694-1841" },
  };
  if (origin) site.url = `${origin}/`;
  return site;
}

export function buildServicesSchema(origin: string): JsonLdObject {
  const orgRef = origin ? { "@id": `${origin}/#business` } : { "@type": "Plumber", name: business.legalName };

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Plumbing services — Jackowski Plumbing Infrastructure",
    description:
      "Residential, commercial, repipe, drain and sewer plumbing services offered across Anne Arundel County, Maryland.",
    numberOfItems: services.length,
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.name,
        description: service.short,
        serviceType: service.name,
        areaServed: AREA_SERVED,
        provider: orgRef,
      },
    })),
  };
}

export function buildGallerySchema(origin: string): JsonLdObject {
  const imageGallery: JsonLdObject = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Our Work — Jackowski Plumbing Infrastructure",
    description:
      "Field footage and job scopes from plumbing work across Anne Arundel County, Maryland: commercial system rebuilds, whole-home repipes, sewer line replacement, fixture upgrades and property service checks.",
    inLanguage: "en-US",
    about: { "@type": "Plumber", name: business.legalName },
    primaryImageOfPage: { "@type": "ImageObject", url: business.logoBadge },
  };
  if (origin) imageGallery.url = `${origin}/gallery`;
  return imageGallery;
}

export function buildContactSchema(origin: string): JsonLdObject {
  const areaServedList = towns.map((town) => ({ "@type": "City", name: `${town}, Maryland` }));

  const contactPage: JsonLdObject = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Free plumbing estimate — Jackowski Plumbing Infrastructure",
    description:
      "Request a free written plumbing estimate for residential or commercial work anywhere in Anne Arundel County, Maryland.",
    inLanguage: "en-US",
    mainEntity: {
      "@type": "Plumber",
      name: business.legalName,
      telephone: "+1-410-694-1841",
      address: postalAddress(),
      areaServed: [AREA_SERVED, ...areaServedList],
      sameAs: [business.facebook],
    },
  };
  if (origin) {
    contactPage.url = `${origin}/contact`;
    (contactPage.mainEntity as JsonLdObject).url = `${origin}/`;
  }
  return contactPage;
}

export function buildBlogSchema(origin: string): JsonLdObject {
  const blog: JsonLdObject = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Field Notes — Jackowski Plumbing Infrastructure",
    description:
      "Plain-language notes on plumbing decisions from a father and son plumbing company serving Anne Arundel County, Maryland.",
    inLanguage: "en-US",
    publisher: { "@type": "Plumber", name: business.legalName, telephone: "+1-410-694-1841" },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      datePublished: post.date,
      url: origin ? `${origin}/blog/${post.slug}` : `/blog/${post.slug}`,
      author: { "@type": "Organization", name: business.legalName },
    })),
  };
  if (origin) blog.url = `${origin}/blog`;
  return blog;
}

export function buildRepipePostSchema(origin: string): JsonLdObject {
  const post = posts.find((p) => p.slug === "when-to-repipe-a-house") ?? posts[posts.length - 1];
  const article: JsonLdObject = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: "When to Repipe Your House: Signs It's Time vs. When a Repair Is Enough",
    description:
      "Frequent leaks, rusty water and low pressure mean your pipes need a rebuild, not a patch. A father-and-son Anne Arundel plumber on repipe vs. repair.",
    datePublished: "2026-10-21",
    inLanguage: "en-US",
    articleSection: "Repipes & Rebuilds",
    keywords:
      "when to repipe a house, repipe vs repair, signs you need to repipe your house, repipe your home, should I repipe my house",
    author: {
      "@type": "Organization",
      name: business.legalName,
      telephone: "+1-410-694-1841",
    },
    publisher: {
      "@type": "Organization",
      name: business.legalName,
      logo: { "@type": "ImageObject", url: business.logoBadge },
    },
    isPartOf: { "@type": "Blog", name: "Field Notes — Jackowski Plumbing Infrastructure" },
    about: { "@type": "Thing", name: "Plumbing repipes and repairs" },
  };
  if (origin) {
    article.mainEntityOfPage = { "@type": "WebPage", "@id": `${origin}/blog/${post.slug}` };
    article.url = `${origin}/blog/${post.slug}`;
    (article.author as JsonLdObject).url = `${origin}/`;
  }
  return article;
}

export function buildSewerPostSchema(_origin: string): JsonLdObject {
  const SITE_BASE = "https://jackowskiplumbing.com";
  const url = `${SITE_BASE}/blog/${sewerPost.slug}`;

  const article: JsonLdObject = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: "Sewer Line Warning Signs: When to Repair or Replace",
    description:
      "A backed-up floor drain, a wet patch in the yard or a sewer smell that keeps coming back can point at the line itself. What to check before you call.",
    datePublished: "2026-10-29",
    inLanguage: "en-US",
    articleSection: "Drains & Sewer Lines",
    keywords:
      "signs of a broken sewer line, sewer line repair Anne Arundel County, failed sewer line, repair or replace sewer line",
    author: {
      "@type": "Organization",
      name: business.legalName,
      telephone: "+1-410-694-1841",
      url: `${SITE_BASE}/`,
    },
    publisher: {
      "@type": "Organization",
      name: business.legalName,
      logo: { "@type": "ImageObject", url: business.logoBadge },
    },
    isPartOf: { "@type": "Blog", name: "Field Notes — Jackowski Plumbing Infrastructure", url: `${SITE_BASE}/blog` },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    about: { "@type": "Thing", name: "Sewer line failure, repair and replacement" },
    image: business.logoBadge,
    url,
  };
  return article;
}

export function buildPressurePostSchema(_origin: string): JsonLdObject {
  const SITE_BASE = "https://jackowskiplumbing.com";
  const url = `${SITE_BASE}/blog/${lowPressurePost.slug}`;

  const article: JsonLdObject = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: "Low Water Pressure: Causes and When to Call a Plumber",
    description:
      "Why your water pressure dropped, how to tell a fixture problem from a line problem, and when low pressure means a repair or a repipe.",
    datePublished: "2026-11-05",
    dateModified: "2026-11-05",
    inLanguage: "en-US",
    articleSection: "Residential Plumbing",
    keywords: "low water pressure causes, low water pressure at home, pressure regulating valve, repipe pressure problems",
    author: {
      "@type": "Organization",
      name: business.legalName,
      telephone: "+1-410-694-1841",
      url: `${SITE_BASE}/`,
    },
    publisher: {
      "@type": "Organization",
      name: business.legalName,
      logo: { "@type": "ImageObject", url: business.logoBadge },
    },
    isPartOf: { "@type": "Blog", name: "Field Notes — Jackowski Plumbing Infrastructure", url: `${SITE_BASE}/blog` },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    about: { "@type": "Thing", name: "Low water pressure causes in residential plumbing" },
    image: business.logoBadge,
    url,
  };
  return article;
}

export function buildFrozenPipesPostSchema(_origin: string): JsonLdObject {
  const SITE_BASE = "https://jackowskiplumbing.com";
  const url = `${SITE_BASE}/blog/${frozenPipesPost.slug}`;

  const article: JsonLdObject = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: "How to Keep Pipes From Freezing in Anne Arundel County",
    description:
      "What to do before a Maryland freeze, the warning signs of a frozen pipe, and when to shut off the water and call a plumber in Anne Arundel County.",
    datePublished: "2026-11-12",
    inLanguage: "en-US",
    articleSection: "Residential Plumbing",
    keywords:
      "prevent frozen pipes, frozen pipe warning signs, frozen pipes Anne Arundel County, how to thaw a frozen pipe, burst pipe shut off water",
    author: {
      "@type": "Organization",
      name: business.legalName,
      telephone: "+1-410-694-1841",
      url: `${SITE_BASE}/`,
    },
    publisher: {
      "@type": "Organization",
      name: business.legalName,
      logo: { "@type": "ImageObject", url: business.logoBadge },
    },
    isPartOf: {
      "@type": "Blog",
      name: "Field Notes \u2014 Jackowski Plumbing Infrastructure",
      url: `${SITE_BASE}/blog`,
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    about: { "@type": "Thing", name: "Preventing and thawing frozen water pipes in a home" },
    image: business.logoBadge,
    url,
  };
  return article;
}

export function buildShutoffValvePostSchema(_origin: string): JsonLdObject {
  const SITE_BASE = "https://jackowskiplumbing.com";
  const url = `${SITE_BASE}/blog/${shutoffValvePost.slug}`;

  const article: JsonLdObject = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: "Finding Your Main Water Shut-Off Valve: A Guide for Anne Arundel County Homeowners",
    description:
      "Where your main water shut-off valve is, how to test it before you need it, and what to do when a valve won't close \u2014 for Anne Arundel County homes.",
    datePublished: "2026-11-19",
    dateModified: "2026-11-19",
    inLanguage: "en-US",
    articleSection: "Maintenance & Service",
    keywords:
      "main water shut off valve, water shut off valve location, how to test main water valve, gate valve vs ball valve, water shut off valve Anne Arundel County",
    author: {
      "@type": "Organization",
      name: business.legalName,
      telephone: "+1-410-694-1841",
      url: `${SITE_BASE}/`,
    },
    publisher: {
      "@type": "Organization",
      name: business.legalName,
      logo: { "@type": "ImageObject", url: business.logoBadge },
    },
    isPartOf: { "@type": "Blog", name: "Field Notes \u2014 Jackowski Plumbing Infrastructure", url: `${SITE_BASE}/blog` },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    about: { "@type": "Thing", name: "Locating and testing a home's main water shut-off valve" },
    image: business.logoBadge,
    url,
  };
  return article;
}

export function buildWaterHeaterPostSchema(_origin: string): JsonLdObject {
  const SITE_BASE = "https://jackowskiplumbing.com";
  const url = `${SITE_BASE}/blog/${waterHeaterPost.slug}`;

  const article: JsonLdObject = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: "Water Heater Repair or Replace: How to Decide in Anne Arundel County",
    description:
      "Leaking, lukewarm or failing water heater? How Anne Arundel homeowners can tell whether to repair or replace - and what gets checked before anyone quotes.",
    datePublished: "2026-11-26",
    inLanguage: "en-US",
    articleSection: "Residential Plumbing",
    keywords:
      "water heater repair or replace, leaking water heater, water heater not producing hot water, repair or replace water heater Anne Arundel County, water heater diagnosis",
    author: {
      "@type": "Organization",
      name: business.legalName,
      telephone: "+1-410-694-1841",
      url: `${SITE_BASE}/`,
    },
    publisher: {
      "@type": "Organization",
      name: business.legalName,
      logo: { "@type": "ImageObject", url: business.logoBadge },
    },
    isPartOf: {
      "@type": "Blog",
      name: "Field Notes \u2014 Jackowski Plumbing Infrastructure",
      url: `${SITE_BASE}/blog`,
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    about: { "@type": "Thing", name: "Diagnosing water heater failures and deciding between repair and replacement" },
    image: business.logoBadge,
    url,
  };
  return article;
}

export function buildToiletPostSchema(_origin: string): JsonLdObject {
  const SITE_BASE = "https://jackowskiplumbing.com";
  const url = `${SITE_BASE}/blog/${runningToiletPost.slug}`;

  const article: JsonLdObject = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: "Why Your Toilet Keeps Running in Anne Arundel County \u2014 and How to Stop It",
    description:
      "A running toilet is usually one of four parts. How to tell which one is failing, when a repair is enough, and when it's time to replace the fixture.",
    datePublished: "2026-12-04",
    inLanguage: "en-US",
    articleSection: "Residential Plumbing",
    keywords:
      "running toilet repair Anne Arundel County, toilet keeps running, flapper replacement, fill valve replacement, toilet repair or replace",
    author: {
      "@type": "Organization",
      name: business.legalName,
      telephone: "+1-410-694-1841",
      url: `${SITE_BASE}/`,
    },
    publisher: {
      "@type": "Organization",
      name: business.legalName,
      logo: { "@type": "ImageObject", url: business.logoBadge },
    },
    isPartOf: {
      "@type": "Blog",
      name: "Field Notes \u2014 Jackowski Plumbing Infrastructure",
      url: `${SITE_BASE}/blog`,
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    about: { "@type": "Thing", name: "Diagnosing a running toilet and deciding between repair and replacement" },
    image: business.logoBadge,
    url,
  };
  return article;
}

export function buildCommercialMaintenancePostSchema(_origin: string): JsonLdObject {
  const SITE_BASE = "https://jackowskiplumbing.com";
  const url = `${SITE_BASE}/blog/${commercialMaintenancePost.slug}`;

  const article: JsonLdObject = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: "Commercial Plumbing Maintenance in Anne Arundel County",
    description:
      "What commercial plumbing maintenance covers in Anne Arundel County, how work is sequenced around tenants, and when repair stops making sense.",
    datePublished: "2026-12-11",
    dateModified: "2026-12-11",
    inLanguage: "en-US",
    articleSection: "Commercial Plumbing",
    keywords:
      "commercial plumbing maintenance Anne Arundel County, commercial plumbing service, property manager plumbing maintenance, drain maintenance commercial building, commercial plumbing contractor Maryland",
    author: {
      "@type": "Organization",
      name: business.legalName,
      telephone: "+1-410-694-1841",
      url: `${SITE_BASE}/`,
    },
    publisher: {
      "@type": "Organization",
      name: business.legalName,
      logo: { "@type": "ImageObject", url: business.logoBadge },
    },
    isPartOf: {
      "@type": "Blog",
      name: "Field Notes \u2014 Jackowski Plumbing Infrastructure",
      url: `${SITE_BASE}/blog`,
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    about: { "@type": "Thing", name: "Scheduled commercial plumbing maintenance in occupied buildings" },
    url,
  };
  return article;
}

export function buildWaterBillPostSchema(_origin: string): JsonLdObject {
  const SITE_BASE = "https://jackowskiplumbing.com";
  const url = `${SITE_BASE}/blog/${waterBillPost.slug}`;

  const article: JsonLdObject = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: "Why Is My Water Bill So High? What to Check Before You Call a Plumber",
    description:
      "A sudden jump in water use usually means a leak you can't see. What to check first, and when to call a plumber in Anne Arundel County.",
    datePublished: "2026-12-18",
    inLanguage: "en-US",
    articleSection: "Residential Plumbing",
    keywords:
      "why is my water bill so high, sudden high water bill, water leak Anne Arundel County, running toilet water bill, hidden water leak, plumber Anne Arundel County",
    author: {
      "@type": "Organization",
      name: business.legalName,
      telephone: "+1-410-694-1841",
      url: `${SITE_BASE}/`,
    },
    publisher: {
      "@type": "Organization",
      name: business.legalName,
      logo: { "@type": "ImageObject", url: business.logoBadge },
    },
    isPartOf: {
      "@type": "Blog",
      name: "Field Notes \u2014 Jackowski Plumbing Infrastructure",
      url: `${SITE_BASE}/blog`,
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    about: { "@type": "Thing", name: "Tracing a sudden increase in water use to a hidden plumbing leak" },
    url,
  };
  return article;
}

export function buildFlushPostSchema(_origin: string): JsonLdObject {
  const SITE_BASE = "https://jackowskiplumbing.com";
  const url = `${SITE_BASE}/blog/${whatNotToFlushPost.slug}`;

  const article: JsonLdObject = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: "What Not to Flush Down the Drain in Anne Arundel County",
    description:
      "What clogs drains and main lines in Anne Arundel County, why \"flushable\" wipes still bind up a sewer, and when a slow drain is really a failing line.",
    datePublished: "2026-12-25",
    inLanguage: "en-US",
    articleSection: "Drains & Sewer Lines",
    keywords:
      "what not to flush down the drain, flushable wipes clog drain, what not to put down the drain, slow drain or main line, drain cleaning Anne Arundel County",
    author: {
      "@type": "Organization",
      name: business.legalName,
      telephone: "+1-410-694-1841",
      url: `${SITE_BASE}/`,
    },
    publisher: {
      "@type": "Organization",
      name: business.legalName,
      logo: { "@type": "ImageObject", url: business.logoBadge },
    },
    isPartOf: {
      "@type": "Blog",
      name: "Field Notes \u2014 Jackowski Plumbing Infrastructure",
      url: `${SITE_BASE}/blog`,
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    about: { "@type": "Thing", name: "What should and should not go down a household drain and sewer line" },
    image: business.logoBadge,
    url,
  };
  return article;
}

export function buildDrainsSewersSchema(origin: string): JsonLdObject {
  const orgRef: JsonLdObject = {
    "@type": "Plumber",
    name: business.legalName,
    telephone: "+1-410-694-1841",
  };
  if (origin) orgRef.url = `${origin}/`;

  const service: JsonLdObject = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Drain & Sewer Line Repair",
    serviceType: "Drain and sewer line repair",
    description:
      "Drain clearing and repair, sewer line repair, line replacement, and line locating and assessment for homes and commercial buildings.",
    areaServed: AREA_SERVED,
    provider: orgRef,
  };
  if (origin) service.url = `${origin}/drains-and-sewer-lines`;
  return service;
}

export function buildDrainsSewersFaqSchema(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: "en-US",
    mainEntity: sewerFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

export function buildHomeFaqSchema(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: "en-US",
    mainEntity: homeFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

export function buildPageSchema(kind: SchemaKind, origin: string): JsonLdObject[] {
  switch (kind) {
    case "home":
      return [buildPlumberSchema(origin), buildWebSiteSchema(origin), buildHomeFaqSchema()];
    case "services":
      return [buildServicesSchema(origin)];
    case "gallery":
      return [buildGallerySchema(origin)];
    case "contact":
      return [buildContactSchema(origin)];
    case "blog":
      return [buildBlogSchema(origin)];
    case "postRepipe":
      return [buildRepipePostSchema(origin)];
    case "postSewer":
      return [buildSewerPostSchema(origin)];
    case "postPressure":
      return [buildPressurePostSchema(origin)];
    case "postFrozen":
      return [buildFrozenPipesPostSchema(origin)];
    case "postShutoff":
      return [buildShutoffValvePostSchema(origin)];
    case "postWaterHeater":
      return [buildWaterHeaterPostSchema(origin)];
    case "postToilet":
      return [buildToiletPostSchema(origin)];
    case "postCommercial":
      return [buildCommercialMaintenancePostSchema(origin)];
    case "postWaterBill":
      return [buildWaterBillPostSchema(origin)];
    case "postFlush":
      return [buildFlushPostSchema(origin)];
    case "drainsSewers":
      return [buildDrainsSewersSchema(origin), buildDrainsSewersFaqSchema()];
    default:
      return [];
  }
}