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
