import type { Metadata } from "next";
import { siteUrl } from "@/config/site";
import { localePath, type Lang } from "./index";

/** Title, description, canonical and the hreflang pair for a page. path is the English path, like "/pricing/". */
export function pageMeta(lang: Lang, path: string, title: string, description: string, absoluteTitle = false): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: localePath(lang, path),
      languages: { en: path, gu: localePath("gu", path), "x-default": path },
    },
    openGraph: {
      title,
      description,
      url: siteUrl + localePath(lang, path),
      locale: lang === "gu" ? "gu_IN" : "en_IN",
      type: "website",
    },
  };
}
