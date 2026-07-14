# DR Detailing website

A production-oriented Next.js website for DR Detailing, a mobile detailing business in Stoke-on-Trent. The build uses approved social-media exports, an editable TypeScript content layer, responsive local media, accessible motion fallbacks and a server-side quote relay.

## Stack

- Next.js 16 with the App Router
- React 19 and TypeScript
- Tailwind CSS 4
- Framer Motion
- Local images and MP4 video; no live Instagram or TikTok scraping at runtime

## Local setup

Use Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local
npm run dev
```

On PowerShell, copy the environment file with:

```powershell
Copy-Item .env.example .env.local
```

Open [http://localhost:3000](http://localhost:3000). The development server uses localhost as the metadata base until `NEXT_PUBLIC_SITE_URL` is set.

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Production | The deployed origin, for example `https://www.example.com`. It drives canonical URLs, Open Graph metadata, the sitemap, robots output and structured data. Replace the placeholder before deployment. |
| `QUOTE_FORM_ENDPOINT` | For live enquiries | A private, server-side HTTP endpoint that accepts the quote payload as JSON. Do not expose this value with a `NEXT_PUBLIC_` prefix. |

Restart the development server after changing `.env.local`.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server. |
| `npm run build` | Create an optimised production build. |
| `npm run start` | Run the previously built production server. |
| `npm run lint` | Run ESLint across the project. |
| `npm run typecheck` | Run TypeScript without emitting files. |

Before deployment, run:

```bash
npm run lint
npm run typecheck
npm run build
```

## Editing site content

Business copy and data are centralised under `content/`:

- `content/site.ts` — business description, location, navigation, social profiles and base SEO copy.
- `content/services.ts` — service landing-page content, outcomes, inclusions, process steps, related services and service FAQs.
- `content/gallery.ts` — curated gallery entries, alt text, source links and case studies.
- `content/faqs.ts` — homepage FAQs and the service FAQ map.
- `content/testimonials.ts` — approved customer testimonials. This intentionally remains empty until real reviews are supplied and approved.

Do not add prices, coating brands, warranties, accreditations, contact details, claims or coverage areas unless DR Detailing has confirmed them. Keep British English and preserve source URLs when changing portfolio items.

## Replacing media

The production UI uses only curated assets:

- `public/media/gallery/` — website-ready gallery images.
- `public/media/video/` — the hero loop and four local social-video exports.
- `public/media/social-posters/` — poster frames for the social-video wall.
- `public/media/brand/` — the temporary profile-image logo asset.
- `public/media/hero-rolls-royce.jpg` — hero poster and reduced-motion fallback.
- `public/media/manifest.json` — the production asset-to-source record.

When replacing an asset, either keep the existing filename or update every reference in `content/`, `app/`, `components/` and `public/media/manifest.json`. Preserve suitable dimensions and aspect ratios, compress images to WebP/AVIF-friendly source quality, and keep video files short enough for mobile delivery. The site reserves media space and relies on stable aspect ratios to avoid layout shift.

The ignored `public/media/raw/` and `public/media/video-raw/` paths may be used as local working archives, but they are not part of the production handover. Runtime content and the production manifest must not reference them.

The current brand image is a profile export, not a master logo. Replace it with the approved transparent SVG when supplied, then update `BrandMark`, manifest metadata, structured-data image references and the web-app manifest icons as needed.

## Quote endpoint

The browser submits JSON to `POST /api/quote`. The route:

1. validates required fields, email shape, field lengths and a 32 KB request limit;
2. silently accepts the hidden `website` honeypot field;
3. returns `503` with an Instagram fallback when `QUOTE_FORM_ENDPOINT` is missing;
4. forwards only allow-listed fields to `QUOTE_FORM_ENDPOINT` with `Content-Type: application/json` and a 10-second timeout;
5. treats an unavailable or non-2xx upstream response as a `502` error.

The external endpoint should accept fields such as `name`, `phone`, `email`, `area`, `vehicle`, `service`, `preferredDate` and `message`, and should return a successful 2xx response after safely storing or delivering the enquiry. Add spam controls, rate limiting and notification handling at that destination.

The visible photo picker is currently a launch placeholder: selected files are removed from the JSON payload and are not uploaded. Connect approved object storage or a form provider before promising photo delivery.

## Deployment and site URL

The app can be deployed to Vercel or any Node.js host that supports the Next.js server runtime. `POST /api/quote` requires a server deployment; a static export alone is not sufficient.

No production domain is configured in the repository. Before launch:

1. set `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin;
2. set `QUOTE_FORM_ENDPOINT` as a private deployment secret;
3. run the lint, typecheck and production-build commands;
4. verify `/sitemap.xml`, `/robots.txt`, `/contact` and one real end-to-end quote submission;
5. check the final domain in Google Search Console after deployment.

## Known launch TODOs

- Replace the temporary profile image with the approved transparent SVG logo and final icon exports.
- Add the real business phone number and email address after approval.
- Replace the example site URL with the final production domain.
- Connect and test the production quote-form endpoint, including spam protection and notifications.
- Connect photo-upload storage or remove the placeholder picker.
- Confirm the production form/hosting processor details, international-transfer position and retention practice, then review the privacy page with the business before launch.
- Add only approved, sourceable customer testimonials; never fabricate reviews.
- Confirm any final service radius, prices, coating products, warranties and aftercare claims before publishing them.

## Verified social sources and provenance

DR Detailing authorised use of its social-media images and videos for this website. Local copies are served to avoid runtime dependence on platform embeds; the original source links remain recorded in `public/media/manifest.json`.

Official profiles:

- [Instagram — @dr_detailing__](https://www.instagram.com/dr_detailing__/)
- [TikTok — @drdetailing_](https://www.tiktok.com/@drdetailing_)
- [Facebook — DrDetailingStoke](https://www.facebook.com/DrDetailingStoke)
- [YouTube — @DrDetailing__](https://www.youtube.com/@DrDetailing__)
- [Official Linktree](https://linktr.ee/DrDetailingStoke)

Curated Instagram source posts:

- [Rolls-Royce Spectre maintenance clean](https://www.instagram.com/p/DYef775jejy/)
- [Defender 110 deep clean](https://www.instagram.com/p/DYy9QGNjauf/)
- [Aston Martin maintenance](https://www.instagram.com/p/C14f4-0okpn/)
- [BMW X6M deep clean, decontamination and wax](https://www.instagram.com/p/DAb1rj-ohhJ/)
- [Audi RS3 deep clean and ceramic coating](https://www.instagram.com/p/DESYQSusVi3/)
- [Lamborghini Urus clean](https://www.instagram.com/p/C2plYaJoFRc/)
- [Mercedes G63 maintenance clean](https://www.instagram.com/reel/C_k60g_ILB3/)
- [BMW deep clean, machine polish and ceramic coat](https://www.instagram.com/p/DNHMUfVMPPB/)

Curated TikTok video sources:

- [Rolls-Royce Spectre](https://www.tiktok.com/@drdetailing_/video/7641172284048379138)
- [Defender 110](https://www.tiktok.com/@drdetailing_/video/7644122487638330626)
- [Mercedes G-Wagon](https://www.tiktok.com/@drdetailing_/video/7656751117375720726)
- [Audi Q8](https://www.tiktok.com/@drdetailing_/video/7661405189231955222)

Permission to use an asset does not justify changing what the source proves. Do not invent a package, result, certification, warranty or testimonial when repurposing this media.
