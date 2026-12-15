import type { Metadata } from "next";
import { site, siteUrl } from "@/config/site";
import { getDict, tr, type Lang } from "./index";

export const layoutMeta = (lang: Lang): Metadata => {
  const h = getDict(lang).home;
  return {
    metadataBase: new URL(siteUrl),
    title: { default: tr(lang, h.metaTitle), template: `%s | ${site.name}` },
    description: tr(lang, h.metaDescription),
  };
};
