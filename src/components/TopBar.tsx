import { site } from "@/config/site";
import { getDict, type Lang } from "@/i18n";
import { emailLink, phoneLink } from "@/lib/contact";
import { MailIcon, PhoneIcon, PinIcon } from "./icons";

export function TopBar({ lang }: { lang: Lang }) {
  const c = getDict(lang).common;
  return (
    <div className="hidden bg-maroon-dark text-[14px] text-white/90 md:block">
      <div className="container-site flex h-10 items-center justify-between gap-6">
        <div className="flex items-center gap-7">
          <a href={emailLink()} className="flex items-center gap-2 hover:text-white">
            <MailIcon className="h-4 w-4" /> {site.email}
          </a>
          <a href={phoneLink()} className="flex items-center gap-2 hover:text-white">
            <PhoneIcon className="h-4 w-4" /> {site.phone}
          </a>
          <span className="flex items-center gap-2">
            <PinIcon className="h-4 w-4" /> {c.city}, {c.state}
          </span>
        </div>
        <p className="hidden lg:block">{c.topRight}</p>
      </div>
    </div>
  );
}
