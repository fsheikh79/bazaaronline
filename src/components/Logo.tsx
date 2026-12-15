import Link from "next/link";
import { site } from "@/config/site";
import { fill, getDict, localePath, type Lang } from "@/i18n";
import { ShopIcon } from "./icons";

export function Logo({ lang, dark = false }: { lang: Lang; dark?: boolean }) {
  const c = getDict(lang).common;
  return (
    <Link href={localePath(lang, "/")} className="flex items-center gap-3" aria-label={fill(c.homeAria, { name: site.name })}>
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[10px] bg-maroon text-white md:h-12 md:w-12">
        <ShopIcon className="h-6 w-6" />
      </span>
      <span className="leading-none">
        <span className={`brand-name block font-serif text-[1.45rem] font-bold tracking-tight whitespace-nowrap sm:text-[1.6rem] md:text-[1.85rem] ${dark ? "text-white" : "text-maroon"}`}>
          {site.name}
        </span>
        <span className={`logo-line mt-1 block text-[10px] font-semibold tracking-[0.18em] whitespace-nowrap uppercase sm:text-[11px] ${dark ? "text-white/70" : "text-muted"}`}>
          {c.logoLine}
        </span>
      </span>
    </Link>
  );
}
