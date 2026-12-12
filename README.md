# Furniture Street — concept website

Concept site for Furniture Street, a furniture showroom in Manali, Chennai.
Built by Sameer as a pitch. Not the shop's official website: every page is `noindex`
(metadata, `X-Robots-Tag` header and `robots.txt`) until the owner approves it.

Stack: Next.js (App Router, TypeScript), Tailwind CSS v4, Motion.

```bash
npm install
npm run dev
```

Before launch:
- Replace the Unsplash stock photos (`lib/shop.ts`, `photos`) with the shop's own product photos.
- Confirm phone, hours and services in `lib/shop.ts` with the owner.
- Remove the noindex settings (`app/layout.tsx`, `next.config.ts`, `app/robots.ts`) and the concept note in the footer.
