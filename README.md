# Digital World by T — final site

Next.js (App Router), React 19, TypeScript, Tailwind CSS 4, Motion and react-icons.

## Run

    npm install
    npm run dev          # http://localhost:3000
    npm run build && npm start

## Routes

- `/` — home page, sections in the reference order: Header, Hero, About Us, Our Clients, Our Services, Benefits of choosing Digital World by T, Our Work, Top Dermatology reels, Sprig & Sky case study, What we do, Awards & Press, Our Clients (wordmarks), Footer.
- `/services/[slug]` — one page per service: `brand-identity`, `brand-activation`, `website-development`, `brand-strategy`, `video-production`, `integrated-marketing`, `sustainable-sourcing`. Any other slug returns 404.

Service content lives in `src/lib/services.ts`.

## Popup and intro

- The splash screen (`IntroLoader`) and starfield are unchanged.
- The contact popup opens automatically 5 seconds after the page loads (`ContactProvider` in `src/components/ContactModal.tsx`).
- The "Work with us" buttons open the same popup.
- The cursor dot, the floating buttons on the right and bottom left, and the scroll progress bar are unchanged.

## Images

All images are WebP in `public/images/`:

- `clients/` — logos with the background removed (transparent WebP).
- `brand/logo.webp` — the Digital World logo, background removed.
- `services/`, `work/`, `awards/`, `case/`, `about/`, `illustrations/` — photos and graphics, converted to WebP.

To add or replace an image, convert it to WebP and drop it in the matching folder.

## Placeholders to replace

- Phone, email and social links: `src/lib/site.ts`.
- Dermatology reels: the three Instagram links are in `src/components/sections/Dermatology.tsx`. Add thumbnails when you have them.
- Awards titles marked "Add title of article here": `src/components/sections/Awards.tsx`.
- Service descriptions and process steps: `src/lib/services.ts`.
- The Image Clinic logo is in `public/images/clients/image-clinic.webp`.

## Colour palette

Sampled from the reference design (`digital_world_canva_file.png`) and set in `src/app/globals.css`:

- Pink (accent): `#ff65c3` (`pink-brand`)
- Ink (text, dark sections, cursor dot): `#191919` (`ink`)
- White (page background): `#ffffff` (`paper`)
- Light grey (lines, placeholders): `#d8d8d8` (`mist`)

Neutral `zinc-*` utilities are remapped to this palette, so every grey in the site comes from the same set.

## Cursor

A plain ink dot (`#191919`) that follows the mouse with a spring, bobs gently, and grows over links and buttons. The starfield has been removed.

## Performance and motion (latest version)

- Fonts (Playfair Display, Poppins) are bundled in `src/fonts/` and loaded by Next.js, so no request goes to Google at page load.
- Images are served as AVIF or WebP at their full native quality. Work and feature screenshots keep their original proportions (no cropping or stretching).
- Instagram reel embeds load only when they scroll near the screen.
- Every section and card fades or scales in on scroll (`src/components/motion/Reveal.tsx`). Motion is turned off for visitors who prefer reduced motion.
- The unused `/branding` route and its components were removed because they did not compile.
