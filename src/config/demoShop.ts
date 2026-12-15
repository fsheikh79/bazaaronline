/**
 * Products of the SAMPLE shop at /demo/sweets/. Made-up shop, made-up prices: demo content only.
 * Shop name: site.demoShop in src/config/site.ts.
 */
export type Category = "sweets" | "farsan" | "gifts";
/** How a product is drawn (src/components/demo/ProductArt.tsx). */
export type Art = "katli" | "ladoo" | "barfi" | "penda" | "jalebi" | "khaman" | "gathiya" | "fafda" | "samosa" | "chavanu" | "box" | "dryfruit";

export type Product = {
  id: string;
  name: { en: string; gu: string };
  category: Category;
  /** Price in rupees for one kg, one piece or one box. */
  price: number;
  /** "kg": sold by weight (250 g, 500 g, 1 kg). "pc" / "box": sold by count. */
  unit: "kg" | "pc" | "box";
  art: Art;
  note?: { en: string; gu: string };
};

export const products: Product[] = [
  { id: "kaju-katli", name: { en: "Kaju Katli", gu: "કાજુ કતરી" }, category: "sweets", price: 1000, unit: "kg", art: "katli", note: { en: "With silver varakh", gu: "ચાંદીના વરખ સાથે" } },
  { id: "motichoor", name: { en: "Motichoor Ladoo", gu: "મોતીચૂર લાડુ" }, category: "sweets", price: 480, unit: "kg", art: "ladoo" },
  { id: "mohanthal", name: { en: "Mohanthal", gu: "મોહનથાળ" }, category: "sweets", price: 560, unit: "kg", art: "barfi" },
  { id: "kesar-penda", name: { en: "Kesar Penda", gu: "કેસર પેંડા" }, category: "sweets", price: 600, unit: "kg", art: "penda" },
  { id: "jalebi", name: { en: "Jalebi", gu: "જલેબી" }, category: "sweets", price: 360, unit: "kg", art: "jalebi", note: { en: "Fresh every evening", gu: "રોજ સાંજે તાજી" } },
  { id: "khaman", name: { en: "Khaman", gu: "ખમણ" }, category: "farsan", price: 240, unit: "kg", art: "khaman" },
  { id: "gathiya", name: { en: "Bhavnagari Gathiya", gu: "ભાવનગરી ગાંઠિયા" }, category: "farsan", price: 380, unit: "kg", art: "gathiya" },
  { id: "fafda", name: { en: "Fafda", gu: "ફાફડા" }, category: "farsan", price: 400, unit: "kg", art: "fafda", note: { en: "With chutney and papaya sambharo", gu: "ચટણી અને પપૈયાના સંભારા સાથે" } },
  { id: "samosa", name: { en: "Samosa", gu: "સમોસા" }, category: "farsan", price: 20, unit: "pc", art: "samosa" },
  { id: "chavanu", name: { en: "Chavanu", gu: "ચવાણું" }, category: "farsan", price: 320, unit: "kg", art: "chavanu" },
  { id: "festival-box", name: { en: "Festival sweet box (500 g)", gu: "તહેવાર સ્વીટ બોક્સ (500 ગ્રામ)" }, category: "gifts", price: 450, unit: "box", art: "box", note: { en: "Four mixed sweets", gu: "ચાર મિક્સ મીઠાઈ" } },
  { id: "dryfruit-box", name: { en: "Dry fruit gift box", gu: "ડ્રાય ફ્રૂટ ગિફ્ટ બોક્સ" }, category: "gifts", price: 850, unit: "box", art: "dryfruit" },
];

/** Weights offered for products sold by the kg, in grams. */
export const weights = [250, 500, 1000];

/** Pickup times shown in the order form. */
export const pickupSlots = [
  "8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "4:00 PM",
  "5:00 PM", "6:00 PM", "6:30 PM", "7:00 PM", "8:00 PM", "9:00 PM",
];
