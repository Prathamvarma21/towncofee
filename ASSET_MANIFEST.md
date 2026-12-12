# Town Coffee Jaipur — Asset & Content Verification Manifest

This manifest catalogs every visual, video, graphic, animation sequence, and content item integrated into the Town Coffee Gourmet Espresso Bar website (`/Users/mac/Town`), alongside items explicitly flagged for final client confirmation or replacement prior to public production launch.

---

## 1. Client-Supplied Brand & Café Assets (Ready & Optimized)

| Asset Path | Source | Purpose | Status |
|---|---|---|---|
| `/public/brand/logo-espresso.png`, `.webp` | Client original `media_1797055719732_18e6d841.png` | Light background header, preloader & dark-ink branding (`#251A14`) | Verified · Alpha extracted |
| `/public/brand/logo-vanilla.png`, `.webp` | Client original `media_1797055719732_18e6d841.png` | Dark background header & footer branding (`#F5EBDD`) | Verified · Alpha extracted |
| `/public/images/outlets/town-interior-01.webp` | Client photo `...2fb55faa.jpg` | Brand Intro, Malviya Nagar lounge, Gallery | Verified · Optimized WebP |
| `/public/images/outlets/town-interior-02.webp` | Client photo `...1ae8df77.jpg` | Malviya Nagar main hall & patio | Verified · Optimized WebP |
| `/public/images/outlets/town-interior-03.webp` | Client photo `...253e8ee4.jpg` | Vaishali Nagar seating & shelves | Verified · Optimized WebP |
| `/public/images/outlets/town-interior-04.webp` | Client photo `...dc9f4560.jpg` | Khatipura Road & Vaishali marble tables | Verified · Optimized WebP |
| `/public/images/outlets/town-interior-05.webp` | Client photo `...d3e8451f.jpg` | Espresso bar counter & pastry case | Verified · Optimized WebP |
| `/public/images/outlets/town-interior-06.webp` | Client photo `...859f6535.jpg` | Bais Godam sunlit steel-window dining | Verified · Optimized WebP |
| `/public/sequences/iced-latte/frame-001.webp` … `frame-135.webp` | Client sequence video `...a8d2af48.mp4` | Section 02 pinned 135-frame Canvas scroll sequence | Verified · 960×540 `#251A14` matched |
| `/public/videos/town-cafe-film.mp4` | Client café video `...4f4e54e0.mp4` | Section 07 edge-to-edge muted looping café film | Verified · Clean 1280×720 H.264 |
| `/public/videos/town-cafe-poster.webp` | Still frame from `town-cafe-film.mp4` | Video poster fallback | Verified · WebP |
| `/public/images/lifestyle/still-*.webp` | Stills from `town-cafe-film.mp4` | Our Story craft shots, Gallery & Croissant table | Verified · WebP |

---

## 2. Bespoke Generated Product & Character Assets (Alpha Cutouts)

| Asset Path | Purpose | Status |
|---|---|---|
| `/public/images/hero/cup-yellow.webp`, `cup-red.webp`, `cup-green.webp`, `cups-trio.webp` | Section 01 Hero cups & Section 02 intro cup | Ready · Exact client logo applied on matte paper cups |
| `/public/images/graphics/mascot-cup.webp` | Section 03 walking mascot, mobile menu & Footer mascot | Ready · 1970s rubber-hose illustration cutout |
| `/public/images/beans/bean-01.webp` … `bean-12.webp` | Hero & Section 02 floating macro coffee beans | Ready · 12 individual alpha-isolated beans |
| `/public/images/drinks/iced-caramel-latte.webp` | Section 04 & 05 Signature Drinks | Ready · Alpha cutout |
| `/public/images/drinks/vietnamese-coffee.webp` | Section 05 Signature Drinks | Ready · Alpha cutout |
| `/public/images/drinks/iced-biscoff-latte.webp` | Section 04 & 05 Signature Drinks | Ready · Alpha cutout |
| `/public/images/drinks/cappuccino.webp` | Section 04 & 05 Signature Drinks | Ready · Alpha cutout |
| `/public/images/drinks/cold-brew.webp` | Section 04 & 05 Signature Drinks | Ready · Alpha cutout |
| `/public/images/food/breakfast-plate.webp` | Section 04 Breakfast & Section 06 Food Editorial | Ready · Alpha cutout |
| `/public/images/food/artisan-pasta.webp` | Section 04 Pizza & Pasta & Section 06 Food Editorial | Ready · Alpha cutout |
| `/public/images/food/cheesecake.webp` | Section 04 Desserts & Section 06 Food Editorial | Ready · Alpha cutout |

---

## 3. Custom Handcrafted SVG Vector Systems

| Component | Purpose |
|---|---|
| `src/components/graphics/BrandStickers.tsx` | All 12 retro screen-print style graphic marks (`smiling-cup`, `espresso-machine`, `bean-character`, `croissant`, `takeaway-cup`, `starburst`, `lightning-bolt`, `heart`, `coffee-splash`, `sun`, `curved-arrow`, `coffee-pot`) + `PreloaderCupVector` |
| `src/components/graphics/JaipurEditorialMap.tsx` | Decorative Jaipur illustrated city map with Hawa Mahal motifs, heritage arches, city trees, and 4 interactive outlet coffee-cup markers |

---

## 4. Items Flagged for Client Confirmation / Optional Shoot Replacement

1. **Per-Outlet Exterior Photographs & Outlet-Specific Interior Tagging**:
   - Currently all four outlets use the 6 authentic client-supplied interior photographs. Once the client supplies outlet-specific exterior facade shots, swap them directly in Sanity CMS (`outlet.exteriorImage`).
2. **Additional Isolated Food Cutouts (Burgers, Frappes, Croissant Cutout, Lifestyle Group Photo)**:
   - Image generation quota exhausted after generating the hero cups, mascot, 12 beans, 5 signature beverages, breakfast plate, pasta bowl, and cheesecake.
   - Currently *Sandwiches & Burgers* and *Croissants & Sourdough* showcase crisp authentic stills from the client café film (`still-cafe-table.webp` & `town-interior-05.webp`). Upload dedicated isolated burger/frappe studio cutouts or a café lifestyle group shoot via Sanity CMS when ready.
3. **Menu INR Tariff & Dietary Sign-Off**:
   - Items whose INR prices were verified from public Swiggy/Justdial/Magicpin menus display exact INR pricing (`₹235`–`₹595`). Items without a single confirmed public price display `"Confirm in CMS"` (`priceVerified: false`) until finalized in Sanity.
4. **Outlet Direct Phone Lines, Hours & Official Menu PDF**:
   - Currently uses publicly listed branch helpline `+91 91459 52212` and standard `9:00 AM – 11:00 PM Daily` hours (flagged for final per-outlet confirmation in Sanity).
   - Connect `SITE_CONFIG.menuPdfUrl` / Sanity `siteSettings.menuPdfUrl` to activate the downloadable PDF menu link.
5. **Story Brand History & Founder Credits**:
   - No founding dates, founder names, sourcing claims, or awards were fabricated. Optional client-approved history fields are available in Sanity `siteSettings`.
6. **Production Environment Secrets (`.env.local` / Vercel)**:
   - Configure `NEXT_PUBLIC_SANITY_PROJECT_ID`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `NEXT_PUBLIC_GA_MEASUREMENT_ID`, and `NEXT_PUBLIC_GSC_VERIFICATION` prior to production launch.
