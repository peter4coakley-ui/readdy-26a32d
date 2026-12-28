import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { absoluteUrl, getRouteSeo, ogImage, resolveOrigin } from "./site";

type MetaTarget = "name" | "property";

function upsertMeta(target: MetaTarget, key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${target}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(target, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function removeMeta(target: MetaTarget, key: string): void {
  document.head.querySelectorAll(`meta[${target}="${key}"]`).forEach((el) => el.remove());
}

function upsertLink(rel: string, href: string): void {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function pruneDuplicateMeta(): void {
  const seen = new Set<string>();
  document.head.querySelectorAll("meta[name], meta[property]").forEach((el) => {
    const key = el.getAttribute("property") ? `p:${el.getAttribute("property")}` : `n:${el.getAttribute("name")}`;
    if (seen.has(key)) {
      el.remove();
    } else {
      seen.add(key);
    }
  });
}

export default function SeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = getRouteSeo(pathname);
    const canonical = absoluteUrl(seo.path);
    const origin = resolveOrigin();

    document.title = seo.title;

    upsertMeta("name", "description", seo.description);
    upsertMeta("name", "keywords", seo.keywords);
    if (seo.noindex) {
      upsertMeta("name", "robots", "noindex, follow");
    } else {
      upsertMeta("name", "robots", "index, follow");
    }

    if (canonical) upsertLink("canonical", canonical);

    upsertMeta("property", "og:type", seo.ogType ?? "website");
    upsertMeta("property", "og:title", seo.title);
    upsertMeta("property", "og:description", seo.description);
    if (canonical) upsertMeta("property", "og:url", canonical);
    upsertMeta("property", "og:site_name", "Jackowski Plumbing Infrastructure");
    upsertMeta("property", "og:image", ogImage);
    upsertMeta("property", "og:image:alt", "Jackowski Plumbing Infrastructure logo");
    upsertMeta("property", "og:locale", "en_US");

    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", seo.title);
    upsertMeta("name", "twitter:description", seo.description);
    upsertMeta("name", "twitter:image", ogImage);
    upsertMeta("name", "twitter:image:alt", "Jackowski Plumbing Infrastructure logo");

    if (!origin) {
      removeMeta("property", "og:url");
    }

    pruneDuplicateMeta();
  }, [pathname]);

  return null;
}