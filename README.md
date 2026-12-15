# Bazaar Online

Order-ahead websites for local shops in Bhavnagar.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out, ready for Vercel or Cloudflare Pages
```

Change contact details, the domain and the demo shop name in `src/config/site.ts`.

## Owner photos (About page)

Square photos, at least 600 × 600, face in the centre, saved as `.jpg`. Name each file with the
owner's `firstName` from `src/config/site.ts` in lower case (for example `ravi.jpg`) and put it in
`public/team/`. Build again and the photo replaces the initials.

## Putting it online (Vercel, free)

1. Sign in at vercel.com with GitHub (allow Vercel to see the private `bazaaronline` repository).
2. **Add New… → Project**, pick `bazaaronline`, then **Import**.
3. Framework: **Next.js** (found by itself). Leave the build settings as they are and press **Deploy**.
   Node version comes from `.node-version` (22).
4. You get a free address like `bazaaronline.vercel.app`. Every push to `main` deploys again by itself.
5. Later, add your own domain under **Settings → Domains**, then set `site.domain` in `src/config/site.ts`
   (the QR code and search links use it).

Cloudflare Pages also works: framework preset **None**, build command `npm run build`, output directory `out`.
