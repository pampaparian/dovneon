# DOVNEON

Portfolio for David Stenbeck: Creative Direction, Art Direction, 3D/CGI, neoclassical spatiality and commercial brand worlds. Served at https://dovneon.aurabernstein.com on Vercel. The root domain aurabernstein.com is reserved for Aura.

Next.js (App Router), static pages, no tracking, no CMS.

## Run

```sh
npm install
npm run dev        # http://localhost:3000
npm run build      # runs the copy check first
```

## Content

- `content/site.ts`: positioning statement, intro, disciplines, contact. `launched: false` shows draft works and blocks search engines.
- `content/works.ts`: one entry per work. Leave a field empty rather than guessing; empty fields are not shown.
- Collections, in page order: `new` (large-format plates, full-screen viewer), `editorial`, `commissions` (listed as text until renders arrive), `spatial`. A work without renders gets no page and no empty frame.
- `site.hero` in `content/site.ts` picks the work shown full screen at the top of the home page.
- `scripts/check-copy.mjs`: fails the build on freelance or entry-level framing (freelance, junior, for hire, open to work and similar).

## Adding renders

1. Put the files in `public/works/<slug>/`, for example `public/works/valentino/01.jpg`.
2. Export at 3200 px on the long edge, sRGB, JPEG quality 90 or higher. Next.js serves AVIF/WebP sizes from these.
3. Add them to the work in `content/works.ts`:

```ts
cover: { src: "/works/valentino/01.jpg", alt: "…", width: 3200, height: 4000 },
renders: [{ src: "/works/valentino/02.jpg", alt: "…", width: 3200, height: 1800 }],
credits: [{ role: "Agency", name: "…" }],
roles: ["Creative Direction", "3D / CGI"],
year: "2024",
draft: false,
```

4. Set `launched: true` in `content/site.ts` when the site is ready to be public. Drafts are then hidden.

## Deploy

1. Vercel: Add New → Project → import `pampaparian/dovneon`. Framework preset Next.js, default settings.
2. Vercel project → Settings → Domains → add `dovneon.aurabernstein.com`. Vercel shows a CNAME target.
3. Cloudflare → aurabernstein.com → DNS → add record: type CNAME, name `dovneon`, target the value Vercel showed, proxy status DNS only (grey cloud).
4. Vercel issues the certificate. Every push to `main` deploys.
