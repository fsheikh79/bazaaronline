import Link from "next/link";
import { mainNav } from "@/config/nav";
import { site } from "@/config/site";
import { emailLink, phoneLink } from "@/lib/contact";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-maroon-dark text-white/80">
      <div className="container-site grid gap-10 py-14 md:grid-cols-3">
        <div>
          <Logo dark />
          <p className="mt-4 max-w-xs">{site.tagline}, made in {site.city}.</p>
        </div>
        <nav aria-label="Footer">
          <p className="text-sm font-semibold tracking-[0.14em] text-gold uppercase">Quick links</p>
          <ul className="mt-4 grid gap-2.5">
            {mainNav.map((i) => (
              <li key={i.href}>
                <Link href={i.href} className="hover:text-white">
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-sm font-semibold tracking-[0.14em] text-gold uppercase">Contact</p>
          <ul className="mt-4 grid gap-2.5">
            <li><a href={phoneLink()} className="hover:text-white">{site.phone}</a></li>
            <li><a href={emailLink()} className="hover:text-white">{site.email}</a></li>
            <li>{site.city}, {site.state}</li>
            <li>{site.hours}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="container-site py-5 text-sm text-white/60">
          © {new Date().getFullYear()} {site.name}. {site.city}, {site.state}.
        </p>
      </div>
    </footer>
  );
}
