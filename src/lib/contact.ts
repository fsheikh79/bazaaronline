import { isPlaceholder, site } from "@/config/site";
import { getDict, tr, type Lang } from "@/i18n";

export const digitsOnly = (v: string) => v.replace(/\D/g, "");

/** https://wa.me/<number>?text=<message>. Without a real number, WhatsApp lets the visitor pick a chat. */
export function whatsappLink(text: string) {
  const number = isPlaceholder(site.whatsapp) ? "" : digitsOnly(site.whatsapp);
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

/** The general "I want a website" WhatsApp link, in the page's language. */
export const defaultWhatsappLink = (lang: Lang) => whatsappLink(tr(lang, getDict(lang).common.waDefault));

export const phoneLink = () => `tel:+${digitsOnly(site.phone)}`;
export const emailLink = () => `mailto:${site.email.replace(/[[\]]/g, "")}`;
