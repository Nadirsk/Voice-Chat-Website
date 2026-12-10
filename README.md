# Mehfil website

Marketing site for the Mehfil app, plus the pages Google Play and the payment gateways need (privacy, terms, refund policy, child safety standards, account deletion, contact).

Built with Next.js (App Router) and Tailwind, exported as plain static HTML.

## Commands

```bash
npm run dev     # http://localhost:3000
npm run build   # static site in out/
npm run lint
```

## Before going live

Every business detail is in `src/lib/site.ts`. Replace the placeholders:

| Field | What to put |
| --- | --- |
| `url` | the real domain, e.g. `https://www.mehfil.app` |
| `playStoreUrl` | the Play listing link once the app is published |
| `company`, `address` | the legal name and address, exactly as on the Play Console / gateway KYC |
| `supportEmail`, `privacyEmail`, `safetyEmail` | real mailboxes that someone reads |
| `safetyContactName` | the child-safety point of contact (Play Console › Child safety standards) |
| `coinPacks`, `firstRecharge` | must match the packs the admin panel actually sells |

| `proof` | Play Store rating, review count and downloads. Leave `null` until the numbers are real; they appear in the hero and in the structured data only when filled |

The legal pages are drafts. Have them reviewed before publishing.

## Languages

The home page ships in English (`/`), Urdu (`/ur/`), Hindi (`/hi/`) and Arabic (`/ar/`). Policy pages are English only.
All home-page, header and footer text lives in `src/i18n/dict.ts`. The translations should be read once by a native speaker before launch.
Each version links to the others with hreflang tags, in the page head and in `sitemap.xml`.

## Animations

Gift animations in `public/lottie/` are the app's own Lottie files (LottieFiles community, Lottie Simple License; see `Voice-Chat/assets/lottie/CREDITS.md`).
They play through `lottie-web` (MIT). It loads only when an animation first scrolls into view.

## Android App Links (optional, after launch)

To have links to this site open in the app, create `public/.well-known/assetlinks.json` with the package name and the **SHA-256 fingerprint from Play Console › App integrity › App signing**.
Do not use the upload key. Serve it over HTTPS with no redirects. Google's generator is at https://developers.google.com/digital-asset-links/tools/generator.

## Hosting

`out/` is a plain folder of files. It can be uploaded to Cloudflare Pages, Netlify, GitHub Pages or any cPanel host. Point the domain at it and use HTTPS.

## URLs to give Google Play and the payment gateway

- Privacy policy: `/privacy/`
- Account deletion: `/delete-account/`
- Child safety standards: `/child-safety/`
- Terms: `/terms/`
- Refund and cancellation: `/refund-policy/`
- Contact: `/contact/`
- About: `/about/`
- Pricing: `/coins/`
