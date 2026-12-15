import Link from "next/link";
import { ShopIcon } from "./icons";
import { site } from "@/config/site";

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label={`${site.name}, home`}>
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[10px] bg-maroon text-white md:h-12 md:w-12">
        <ShopIcon className="h-6 w-6" />
      </span>
      <span className="leading-none">
        <span className={`block font-serif text-[1.45rem] whitespace-nowrap sm:text-[1.6rem] font-bold tracking-tight md:text-[1.85rem] ${dark ? "text-white" : "text-maroon"}`}>
          {site.name}
        </span>
        <span className={`mt-1 block text-[10px] whitespace-nowrap sm:text-[11px] font-semibold tracking-[0.18em] uppercase ${dark ? "text-white/70" : "text-muted"}`}>
          Trusted local websites
        </span>
      </span>
    </Link>
  );
}
