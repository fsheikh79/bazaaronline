import { getDict, type Lang } from "@/i18n";
import { defaultWhatsappLink } from "@/lib/contact";
import { WhatsappIcon } from "./icons";

export function FloatingWhatsapp({ lang }: { lang: Lang }) {
  return (
    <a
      href={defaultWhatsappLink(lang)}
      target="_blank"
      rel="noopener"
      aria-label={getDict(lang).common.waFloat}
      className="fixed right-4 bottom-4 z-30 grid h-14 w-14 place-items-center rounded-full bg-wa text-white shadow-lg hover:brightness-110 md:right-6 md:bottom-6 md:h-16 md:w-16"
    >
      <WhatsappIcon className="h-8 w-8" />
    </a>
  );
}
