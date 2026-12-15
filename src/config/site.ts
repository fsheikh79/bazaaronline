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
