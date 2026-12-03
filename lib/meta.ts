import type { Metadata } from "next";
import { SITE, route, type Lang, type Project } from "./site";
import { CONTENT } from "./content";
import { READY_CONTENT } from "./content-ready";

export function pageMeta(lang: Lang, project: Project): Metadata {
  const m = project === "v5" ? CONTENT[lang].meta : READY_CONTENT[lang].meta;
  const img = project === "v5" ? "/images/v5-offices-smart-village.webp" : "/images/northside-facade.webp";
  return {
    metadataBase: new URL(SITE.url),
    title: m.title,
    description: m.description,
    keywords: m.keywords,
    alternates: {
      canonical: route(lang, project),
      languages: { ar: route("ar", project), en: route("en", project), "x-default": route("ar", project) },
    },
    openGraph: {
      type: "website",
      locale: lang === "ar" ? "ar_EG" : "en_US",
      url: route(lang, project),
      title: m.title,
      description: m.description,
      images: [{ url: img, width: 1080, height: 480, alt: m.title }],
    },
    robots: { index: true, follow: true },
  };
}
