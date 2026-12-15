# Bazaar Online

Website for **Bazaar Online**, which makes order-ahead websites for local shops in Bhavnagar, Gujarat
(sweet and farsan shops, snack counters, bakeries, dairies). Customers see products and prices, order
on WhatsApp or by phone, pay by UPI and pick up a packed order.

This is a separate project from the Sheikh Tech company site (`shop-websites-site`). Do not mix them.

## Tech
- Next.js (App Router) + TypeScript + Tailwind CSS v4, static export (`output: "export"`, trailing slashes)
  for Vercel (or Cloudflare Pages). No server code, no database.
- Fonts (next/font): Playfair Display (headings), Inter (body), Noto Sans Gujarati (Gujarati).
- Mobile-first: most visitors are shop owners on Android phones, often on slow 4G.

## Pages
- Bazaar Online is a sample/showcase site shown to clients. It has NO prices and no pricing page:
  prices live only on the TriTech Web company site. Never add prices, packages or a pricing page here.
- Built: `/` home, `/demo/` live demo, `/about/` (story, promises, the three owners, how we work) and `/contact/` (form that opens WhatsApp, contact cards).
- Owners are `owners` in `site.ts`; photos go in `public/team/<firstName>.jpg`, initials until then.
- Payment terms (advance or full) are not decided for Bazaar Online: do not state any until the owner does.
- `/demo/sweets/` is the sample shop (`src/components/demo/DemoShop.tsx`, products in `src/config/demoShop.ts`).
  It has its own root layout in `src/app/(demo)/`; the main site is in `src/app/(site)/` and `src/app/(gu)/`; the 404 page is
  `src/app/global-not-found.tsx`. It is always labelled "Sample website", WhatsApp orders go to OUR number
  (`site.whatsapp`) marked "SAMPLE ORDER", and the UPI QR is a drawn, non-scannable picture marked "DEMO".

## Two languages
- English at `/`, `/demo/`, `/about/`, `/contact/`; Gujarati at the same paths under `/gu/`.
- All wording is in `src/i18n/en.ts` and `src/i18n/gu.ts` (same keys; TypeScript checks this). `{name}`-style
  markers are filled by `tr()` / `fill()` in `src/i18n/index.ts`. Bilingual business data (owners,
  hours) is `{ en, gu }` in `site.ts`.
- Each page is one view in `src/views/` that takes `lang`; `src/app/(site)/` (English) and `src/app/(gu)/gu/`
  (Gujarati, `<html lang="gu" class="gu">`) are thin wrappers. Add a page in both, and to `src/config/nav.ts`.
- Every page has a canonical link and an en/gu hreflang pair (`src/i18n/meta.ts`).
- The demo shop opens in Gujarati with `/demo/sweets/?lang=gu`; the Gujarati pages link there.
- Tech words stay in English letters (website, WhatsApp, UPI, QR, domain, online). Doubtful lines for a
  native speaker to check: `GUJARATI-CHECK.md`.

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
