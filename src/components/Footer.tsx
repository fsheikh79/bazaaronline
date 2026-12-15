import Link from "next/link";
import { mainNav } from "@/config/nav";
import { site } from "@/config/site";
import { getDict, localePath, tr, type Lang } from "@/i18n";
import { emailLink, phoneLink } from "@/lib/contact";
import { Logo } from "./Logo";

export function Footer({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const c = t.common;
  return (
    <footer className="bg-maroon-dark text-white/80">
      <div className="container-site grid gap-10 py-14 md:grid-cols-3">
        <div>
          <Logo lang={lang} dark />
          <p className="mt-4 max-w-xs">{tr(lang, c.footerLine, { tagline: c.tagline })}</p>
        </div>
        <nav aria-label={c.quickLinks}>
          <p className="text-sm font-semibold tracking-[0.14em] text-gold uppercase">{c.quickLinks}</p>
          <ul className="mt-4 grid gap-2.5">
            {mainNav.map((i) => (
              <li key={i.href}>
                <Link href={localePath(lang, i.href)} className="hover:text-white">
                  {t.nav[i.key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-sm font-semibold tracking-[0.14em] text-gold uppercase">{c.contact}</p>
          <ul className="mt-4 grid gap-2.5">
            <li><a href={phoneLink()} className="hover:text-white">{site.phone}</a></li>
            <li><a href={emailLink()} className="hover:text-white">{site.email}</a></li>
            <li>{c.city}, {c.state}</li>
            <li>{site.hours[lang]}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="container-site py-5 text-sm text-white/60">{tr(lang, c.rights, { year: new Date().getFullYear() })}</p>
      </div>
    </footer>
  );
}
