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

export type Package = {
  id: "basic" | "standard" | "premium";
  name: Bilingual;
  price: number;
  popular?: boolean;
  /** Short line under the price. */
  forWho: Bilingual;
  /** What is new in this package (the ones above include everything below them). */
  features: Bilingual[];
};

/** Prices are one-time, for the website. Domain and yearly care are separate (below). */
export const packages: Package[] = [
  {
    id: "basic",
    name: { en: "Basic", gu: "બેઝિક" },
    price: 5999,
    forWho: { en: "A small shop getting online for the first time", gu: "પહેલી વાર online આવતી નાની દુકાન માટે" },
    features: [
      { en: "Up to 30 products", gu: "30 પ્રોડક્ટ સુધી" },
      { en: "WhatsApp + call ordering", gu: "WhatsApp અને કૉલથી ઓર્ડર" },
      { en: "UPI QR payment", gu: "UPI QRથી પેમેન્ટ" },
      { en: "10 product photos", gu: "10 પ્રોડક્ટ ફોટા" },
    ],
  },
  {
    id: "standard",
    name: { en: "Standard", gu: "સ્ટાન્ડર્ડ" },
    price: 7999,
    popular: true,
    forWho: { en: "Most sweet and farsan shops", gu: "મોટાભાગની મીઠાઈ અને ફરસાણની દુકાનો માટે" },
    features: [
      { en: "Up to 80 products", gu: "80 પ્રોડક્ટ સુધી" },
      { en: "Gujarati + English", gu: "ગુજરાતી અને English" },
      { en: "25 product photos", gu: "25 પ્રોડક્ટ ફોટા" },
      { en: "Google Maps listing help", gu: "Google Maps પર દુકાન મૂકવામાં મદદ" },
      { en: "1 festival banner", gu: "1 તહેવારનું બેનર" },
    ],
  },
  {
    id: "premium",
    name: { en: "Premium", gu: "પ્રીમિયમ" },
    price: 9999,
    forWho: { en: "Bigger shops with gift boxes and bulk orders", gu: "ગિફ્ટ બોક્સ અને જથ્થાબંધ ઓર્ડરવાળી મોટી દુકાનો માટે" },
    features: [
      { en: "Unlimited products", gu: "અમર્યાદિત પ્રોડક્ટ" },
      { en: "Full photo shoot at your shop", gu: "તમારી દુકાને આખું ફોટો શૂટ" },
      { en: "1 Instagram reel", gu: "1 Instagram reel" },
      { en: "Gift box and bulk order section", gu: "ગિફ્ટ બોક્સ અને જથ્થાબંધ ઓર્ડરનો વિભાગ" },
      { en: "3 months of priority changes", gu: "3 મહિના સુધી ફેરફાર પ્રાથમિકતાથી" },
    ],
  },
];

export const yearlyCare = {
  min: 1500,
  max: 2000,
  includes: [
    { en: "Price changes", gu: "ભાવમાં ફેરફાર" },
    { en: "New photos", gu: "નવા ફોટા" },
    { en: "Festival banners", gu: "તહેવારના બેનર" },
    { en: "Domain renewal", gu: "Domain રિન્યૂ" },
  ] satisfies Bilingual[],
};
/** About this much a year, paid by the shop, registered in the shop owner's name. */
export const domainCostPerYear = 550;

export const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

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
