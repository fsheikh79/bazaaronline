# Bazaar Online

Website for **Bazaar Online**, which makes order-ahead websites for local shops in Bhavnagar, Gujarat
(sweet and farsan shops, snack counters, bakeries, dairies). Customers see products and prices, order
on WhatsApp or by phone, pay by UPI and pick up a packed order.

This is a separate project from the Sheikh Tech company site (`shop-websites-site`). Do not mix them.

## Tech
- Next.js (App Router) + TypeScript + Tailwind CSS v4, static export (`output: "export"`, trailing slashes)
  for Cloudflare Pages. No server code, no database.
- Fonts (next/font): Playfair Display (headings), Inter (body), Noto Sans Gujarati (Gujarati).
- Mobile-first: most visitors are shop owners on Android phones, often on slow 4G.

## Pages
- Built: `/` home, `/demo/` live demo, `/pricing/` (packages, yearly care and domain cost from `site.ts`),
  `/about/` (story, promises, the three owners, how we work) and `/contact/` (form that opens WhatsApp, contact cards).
- Owners are `owners` in `site.ts`; photos go in `public/team/<firstName>.jpg`, initials until then.
- Payment terms (advance or full) are not decided for Bazaar Online: do not state any until the owner does.
- `/demo/sweets/` is the sample shop (`src/components/demo/DemoShop.tsx`, products in `src/config/demoShop.ts`).
  It has its own root layout in `src/app/(demo)/`; the main site is in `src/app/(site)/`; the 404 page is
  `src/app/global-not-found.tsx`. It is always labelled "Sample website", WhatsApp orders go to OUR number
  (`site.whatsapp`) marked "SAMPLE ORDER", and the UPI QR is a drawn, non-scannable picture marked "DEMO".
- The Gujarati version is a later step; the header shows "EN | ગુજરાતી" but Gujarati is not a link yet.

## Permanent rules
1. Never invent testimonials, client names, logos, reviews, ratings, client counts, numbers or awards.
   Use clearly marked placeholders until real ones are given.
2. Any demo shop is labelled "Sample website" / "Sample order" and uses a made-up name
   (`site.demoShop`, now "Rajwadi Sweets & Farsan") and no real address or phone number.
3. Only our own photos or simple drawn SVG illustrations. No stock or copied photos (not Unsplash either).
4. All contact details come from `src/config/site.ts`. Values in [BRACKETS] are placeholders.
5. Keep pages fast: no heavy animation libraries, home page under about 1 MB.
6. No "#" links; every button goes somewhere real.

## Design
See `STYLE-GUIDE.md`. Maroon, gold and warm cream, serif headings.
