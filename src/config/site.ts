/**
 * Every business detail lives here. Change it once, it changes everywhere (English and Gujarati).
 * Anything in [SQUARE BRACKETS] is a placeholder: replace it with the real value.
 * Page wording lives in src/i18n/en.ts and src/i18n/gu.ts.
 */
export type Bilingual = { en: string; gu: string };

export const site = {
  name: "Bazaar Online",
  domain: "[bazaaronline.in]",
  phone: "[+91 XXXXX XXXXX]",
  /** Digits only, with 91 in front. Used for every WhatsApp button. */
  whatsapp: "[91XXXXXXXXXX]",
  email: "[hello@bazaaronline.in]",
  hours: { en: "[Mon–Sat, 10 AM – 7 PM]", gu: "[સોમ–શનિ, સવારે 10 થી સાંજે 7]" } satisfies Bilingual,
  readyInDays: 7,
  /** The made-up shop used in every demo. Always shown with a "Sample website" label. */
  demoShop: {
    name: "Rajwadi Sweets & Farsan",
    nameGu: "રાજવાડી સ્વીટ્સ એન્ડ ફરસાણ",
    domain: "rajwadisweets.in",
  },
};

export function isPlaceholder(value: string) {
  return value.includes("[");
}

/** Full site address, e.g. "https://bazaaronline.in" (QR code, SEO). Until the domain is real, the bracketed name is used without brackets. */
export const siteUrl = `https://${site.domain.replace(/[[\]]/g, "")}`;

/** Where the sample shop lives. Add ?lang=gu to open it in Gujarati. */
export const demoShopPath = "/demo/sweets/";

export type Owner = {
  name: string;
  /** Photo file: public/team/<firstName>.jpg (lower case). Without it, initials are shown. */
  firstName: string;
  role: Bilingual;
  bio: Bilingual;
  /** Full LinkedIn or Instagram profile link; the button shows only when this is filled in. */
  profile?: string;
};

/** The three owners. Replace the [PLACEHOLDERS] with real names and one-line bios. */
export const owners: Owner[] = [
  {
    name: "[NAME 1]",
    firstName: "[name1]",
    role: { en: "[Founder, websites and technology]", gu: "[સ્થાપક, website અને ટેક્નોલોજી]" },
    bio: { en: "[One-line bio]", gu: "[એક લીટીમાં પરિચય]" },
  },
  {
    name: "[NAME 2]",
    firstName: "[name2]",
    role: { en: "[Co-founder, sales and clients]", gu: "[સહ-સ્થાપક, વેચાણ અને ગ્રાહકો]" },
    bio: { en: "[One-line bio]", gu: "[એક લીટીમાં પરિચય]" },
  },
  {
    name: "[NAME 3]",
    firstName: "[name3]",
    role: { en: "[Co-founder, design, photos and video]", gu: "[સહ-સ્થાપક, ડિઝાઇન, ફોટા અને વીડિયો]" },
    bio: { en: "[One-line bio]", gu: "[એક લીટીમાં પરિચય]" },
  },
];
