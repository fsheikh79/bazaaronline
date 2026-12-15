import type { Dict } from "@/i18n";

/** Main menu. Paths are English; localePath() adds /gu for Gujarati. */
export const mainNav: { href: string; key: keyof Dict["nav"] }[] = [
  { href: "/", key: "home" },
  { href: "/demo/", key: "demo" },
  { href: "/pricing/", key: "pricing" },
  { href: "/about/", key: "about" },
  { href: "/contact/", key: "contact" },
];
