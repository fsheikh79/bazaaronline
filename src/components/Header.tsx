"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { mainNav } from "@/config/nav";
import { getDict, localePath, otherLangPath, type Lang } from "@/i18n";
import { defaultWhatsappLink, phoneLink } from "@/lib/contact";
import { ArrowIcon, CloseIcon, MenuIcon, PhoneIcon, WhatsappIcon } from "./icons";
import { Logo } from "./Logo";

function LangSwitch({ lang, pathname, className = "" }: { lang: Lang; pathname: string; className?: string }) {
  const other = otherLangPath(pathname);
  const label = getDict(lang).common.langLabel;
  return (
    <p className={`text-[15px] ${className}`} aria-label={label}>
      {lang === "en" ? (
        <>
          <span className="font-semibold" aria-current="true">EN</span>
          <span className="mx-2 text-line" aria-hidden>|</span>
          <Link href={other.href} hrefLang="gu" lang="gu" className="font-gu text-muted hover:text-maroon">ગુજરાતી</Link>
        </>
      ) : (
        <>
          <Link href={other.href} hrefLang="en" lang="en" className="font-sans text-muted hover:text-maroon">EN</Link>
          <span className="mx-2 text-line" aria-hidden>|</span>
          <span className="font-semibold" aria-current="true">ગુજરાતી</span>
        </>
      )}
    </p>
  );
}

export function Header({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const c = t.common;
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => {
    const full = localePath(lang, href);
    return href === "/" ? pathname === full : pathname.startsWith(full);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream/95 backdrop-blur">
      <div className="container-site flex h-[72px] items-center justify-between gap-6 md:h-[78px]">
        <Logo lang={lang} />

        <nav aria-label={c.mainNav} className="hidden lg:block">
          <ul className="flex items-center gap-8 text-[17px]">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={localePath(lang, item.href)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`whitespace-nowrap ${isActive(item.href) ? "font-semibold text-ink" : "text-muted hover:text-ink"}`}
                >
                  {t.nav[item.key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-5">
          <LangSwitch lang={lang} pathname={pathname} className="hidden xl:block" />
          <a href={defaultWhatsappLink(lang)} target="_blank" rel="noopener" className="btn btn-gold hidden whitespace-nowrap sm:inline-flex">
            {c.getDemo} <ArrowIcon />
          </a>
          <button
            type="button"
            className="grid h-12 w-12 place-items-center rounded-lg text-maroon hover:bg-sand lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? c.closeMenu : c.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon className="h-7 w-7" /> : <MenuIcon className="h-7 w-7" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="absolute inset-x-0 top-full h-[calc(100dvh-72px)] overflow-y-auto bg-cream lg:hidden">
          <div className="container-site py-4">
            <nav aria-label={c.mainNav}>
              <ul className="divide-y divide-line">
                {mainNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={localePath(lang, item.href)}
                      onClick={() => setOpen(false)}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={`flex min-h-14 items-center text-xl ${isActive(item.href) ? "font-semibold text-maroon" : "text-ink"}`}
                    >
                      {t.nav[item.key]}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <LangSwitch lang={lang} pathname={pathname} className="mt-5 text-lg" />
            <div className="mt-6 grid gap-3">
              <a href={defaultWhatsappLink(lang)} target="_blank" rel="noopener" className="btn btn-gold w-full">
                <WhatsappIcon className="h-5 w-5" /> {c.getDemo}
              </a>
              <a href={phoneLink()} className="btn btn-outline w-full">
                <PhoneIcon className="h-5 w-5" /> {c.callUs}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
