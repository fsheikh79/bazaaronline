"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { mainNav } from "@/config/nav";
import { defaultWhatsappText } from "@/config/site";
import { whatsappLink, phoneLink } from "@/lib/contact";
import { ArrowIcon, CloseIcon, MenuIcon, PhoneIcon, WhatsappIcon } from "./icons";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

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
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-[17px]">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={isActive(item.href) ? "font-semibold text-ink" : "text-muted hover:text-ink"}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-5">
          {/* Gujarati pages come in a later step. */}
          <p className="hidden text-[15px] xl:block" title="Gujarati version coming soon">
            <span className="font-semibold">EN</span>
            <span className="mx-2 text-line">|</span>
            <span lang="gu" className="font-gu text-muted">ગુજરાતી</span>
          </p>
          <a href={whatsappLink(defaultWhatsappText)} target="_blank" rel="noopener" className="btn btn-gold hidden sm:inline-flex">
            Get a free demo <ArrowIcon />
          </a>
          <button
            type="button"
            className="grid h-12 w-12 place-items-center rounded-lg text-maroon hover:bg-sand lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon className="h-7 w-7" /> : <MenuIcon className="h-7 w-7" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="absolute inset-x-0 top-full h-[calc(100dvh-72px)] overflow-y-auto bg-cream lg:hidden">
          <div className="container-site py-4">
            <nav aria-label="Main">
              <ul className="divide-y divide-line">
                {mainNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={`flex min-h-14 items-center text-xl ${isActive(item.href) ? "font-semibold text-maroon" : "text-ink"}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-6 grid gap-3">
              <a href={whatsappLink(defaultWhatsappText)} target="_blank" rel="noopener" className="btn btn-gold w-full">
                <WhatsappIcon className="h-5 w-5" /> Get a free demo
              </a>
              <a href={phoneLink()} className="btn btn-outline w-full">
                <PhoneIcon className="h-5 w-5" /> Call us
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
