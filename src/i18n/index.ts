import { site } from "@/config/site";
import { en, type Dict } from "./en";
import { gu } from "./gu";

export type Lang = "en" | "gu";
export type { Dict };
export const langs: Lang[] = ["en", "gu"];

export const getDict = (lang: Lang): Dict => (lang === "gu" ? gu : en);

/** "/pricing/" → "/gu/pricing/" for Gujarati. */
export const localePath = (lang: Lang, path: string) => (lang === "gu" ? `/gu${path}` : path);

/** The same page in the other language, from the current pathname. */
export function otherLangPath(pathname: string): { lang: Lang; href: string } {
  if (pathname === "/gu" || pathname.startsWith("/gu/")) return { lang: "en", href: pathname.slice(3) || "/" };
  return { lang: "gu", href: `/gu${pathname}` };
}

/** Fills {name}-style markers. Unknown markers are left as they are. */
export const fill = (text: string, vars: Record<string, string | number> = {}) =>
  text.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));

/** Markers most wording uses: company name, city, state and days. */
export const baseVars = (lang: Lang) => {
  const c = getDict(lang).common;
  return { name: site.name, city: c.city, state: c.state, days: site.readyInDays };
};

/** fill() with the base markers already set. */
export const tr = (lang: Lang, text: string, vars: Record<string, string | number> = {}) =>
  fill(text, { ...baseVars(lang), ...vars });
