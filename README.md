# Bazaar Online

Order-ahead websites for local shops in Bhavnagar.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out, ready for Cloudflare Pages
```

Change contact details, the domain and the demo shop name in `src/config/site.ts`.

## Owner photos (About page)

Square photos, at least 600 × 600, face in the centre, saved as `.jpg`. Name each file with the
owner's `firstName` from `src/config/site.ts` in lower case (for example `ravi.jpg`) and put it in
`public/team/`. Build again and the photo replaces the initials.

## Putting it online (Cloudflare Pages)

1. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → pick `bazaaronline`.
2. Build settings: framework preset **None**, build command `npm run build`, output directory `out`.
   Node version comes from `.node-version` (22).
3. Save and Deploy. Every push to `main` deploys again by itself.
4. Later, add your own domain under Custom domains, then set `site.domain` in `src/config/site.ts`
   (the QR code and search links use it).
