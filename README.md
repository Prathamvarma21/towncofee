# Town Coffee — Gourmet Espresso Bar, Jaipur

Custom interactive Next.js App Router website built with a strict two-colour editorial design system (`#F5EBDD` Warm Vanilla & `#251A14` Dark Espresso), GSAP + ScrollTrigger scroll choreography, a 135-frame HTML5 Canvas coffee sequence, Lenis smooth scrolling, Framer Motion transitions, and Sanity CMS integration.

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to preview the site, and [http://localhost:3000/studio](http://localhost:3000/studio) for Sanity Studio once `NEXT_PUBLIC_SANITY_PROJECT_ID` is configured.

## Key Commands

- `npm run typecheck` — TypeScript strict verification
- `npm run lint` — ESLint checks
- `npm run build` — Production Next.js build verification

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repository in Vercel.
3. Configure environment variables listed in `.env.example` (`NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_GSC_VERIFICATION`, `NEXT_PUBLIC_SITE_URL`).
4. Review `ASSET_MANIFEST.md` for final client data & asset sign-offs in Sanity CMS.
