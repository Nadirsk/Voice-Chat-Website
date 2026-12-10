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

The legal pages are drafts. Have them reviewed before publishing.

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
