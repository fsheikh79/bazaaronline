/**
 * Every business detail lives here. Change it once, it changes everywhere.
 * Anything in [SQUARE BRACKETS] is a placeholder: replace it with the real value.
 */
export const site = {
  name: "Bazaar Online",
  tagline: "Order-ahead websites for local shops",
  city: "Bhavnagar",
  state: "Gujarat",
  domain: "[bazaaronline.in]",
  phone: "[+91 XXXXX XXXXX]",
  /** Digits only, with 91 in front. Used for every WhatsApp button. */
  whatsapp: "[91XXXXXXXXXX]",
  email: "[hello@bazaaronline.in]",
  hours: "[Mon–Sat, 10 AM – 7 PM]",
  readyInDays: 7,
  /** The made-up shop used in every demo. Always shown with a "Sample website" label. */
  demoShop: {
    name: "Rajwadi Sweets & Farsan",
    nameGu: "રાજવાડી સ્વીટ્સ એન્ડ ફરસાણ",
    domain: "rajwadisweets.in",
    area: "Sample shop, Bhavnagar",
  },
};

export function isPlaceholder(value: string) {
  return value.includes("[");
}

export const defaultWhatsappText =
  "Hi Bazaar Online, I saw your website. I want a website for my shop. Shop name: …, Area: …";

/** Full site address, e.g. "https://bazaaronline.in" (QR code). Until the domain is real, the bracketed name is used without brackets. */
export const siteUrl = `https://${site.domain.replace(/[[\]]/g, "")}`;

/** Where the sample shop lives. */
export const demoShopPath = "/demo/sweets/";

export type Package = {
  id: "basic" | "standard" | "premium";
  name: string;
  price: number;
  popular?: boolean;
  /** Short line under the price. */
  forWho: string;
  /** What is new in this package (the ones above include everything below them). */
  features: string[];
};

/** Prices are one-time, for the website. Domain and yearly care are separate (below). */
export const packages: Package[] = [
  {
    id: "basic",
    name: "Basic",
    price: 5999,
    forWho: "A small shop getting online for the first time",
    features: ["Up to 30 products", "WhatsApp + call ordering", "UPI QR payment", "10 product photos"],
  },
  {
    id: "standard",
    name: "Standard",
    price: 7999,
    popular: true,
    forWho: "Most sweet and farsan shops",
    features: ["Up to 80 products", "Gujarati + English", "25 product photos", "Google Maps listing help", "1 festival banner"],
  },
  {
    id: "premium",
    name: "Premium",
    price: 9999,
    forWho: "Bigger shops with gift boxes and bulk orders",
    features: ["Unlimited products", "Full photo shoot at your shop", "1 Instagram reel", "Gift box and bulk order section", "3 months of priority changes"],
  },
];

export const yearlyCare = { min: 1500, max: 2000, includes: ["Price changes", "New photos", "Festival banners", "Domain renewal"] };
/** About this much a year, paid by the shop, registered in the shop owner's name. */
export const domainCostPerYear = 550;

export const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export type Owner = {
  name: string;
  /** Photo file: public/team/<firstName>.jpg (lower case). Without it, initials are shown. */
  firstName: string;
  role: string;
  bio: string;
  /** Full LinkedIn or Instagram profile link; the button shows only when this is filled in. */
  profile?: string;
};

/** The three owners. Replace the [PLACEHOLDERS] with real names and one-line bios. */
export const owners: Owner[] = [
  { name: "[NAME 1]", firstName: "[name1]", role: "[Founder, websites and technology]", bio: "[One-line bio]" },
  { name: "[NAME 2]", firstName: "[name2]", role: "[Co-founder, sales and clients]", bio: "[One-line bio]" },
  { name: "[NAME 3]", firstName: "[name3]", role: "[Co-founder, design, photos and video]", bio: "[One-line bio]" },
];
