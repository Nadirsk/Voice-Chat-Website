/**
 * Every business detail the site prints lives here. Values marked TODO are placeholders:
 * replace them before going live (Google Play and payment gateways check that these are real
 * and match the Play Console / KYC details).
 */
export const site = {
  name: "Mehfil",
  tagline: "Live voice rooms. Talk, gift and make friends.",
  description:
    "Mehfil is a live voice chat app. Join voice rooms, talk on the mic, send animated gifts, climb the rankings, find your CP and build friendships in your language.",

  /** TODO: the domain the site will be served from (no trailing slash). */
  url: "https://www.example.com",
  /** TODO: Play Store listing link, once the app is published. */
  playStoreUrl: "https://play.google.com/store/apps/details?id=com.mehfil.app",
  packageName: "com.mehfil.app",

  /** TODO: legal owner of the app, exactly as on the Play Console developer account. */
  company: "[Company / developer name]",
  /** TODO: registered or business address. */
  address: "[Street, City, State, PIN, India]",
  /** TODO: real mailboxes. Support must be monitored; Google and gateways test it. */
  supportEmail: "support@example.com",
  privacyEmail: "privacy@example.com",
  /** Child-safety point of contact required by Google Play's Child Safety Standards policy. */
  safetyEmail: "safety@example.com",
  safetyContactName: "[Name of child-safety officer]",
  /** TODO: optional support phone / WhatsApp, or leave empty to hide. */
  phone: "",

  /** Minimum age to use the app. */
  minAge: 18,
  /** Date shown on the legal pages. Update whenever their text changes. */
  legalUpdated: "10 December 2026",
  /** Courts named in the terms. */
  jurisdiction: "India",
} as const;

/**
 * Store proof, shown in the hero and in the app's structured data only once it is real.
 * Copy the numbers from the Play Console after launch; never estimate them.
 */
export const proof: { rating: number | null; reviews: number | null; downloads: string | null } = {
  rating: null, // e.g. 4.6
  reviews: null, // e.g. 12840
  downloads: null, // e.g. "100K+"
};

export const nav = [
  { href: "/#room", label: "Rooms" },
  { href: "/hosts/", label: "Hosts" },
  { href: "/coins/", label: "Coins" },
  { href: "/safety/", label: "Safety" },
  { href: "/contact/", label: "Contact" },
] as const;

export const legalLinks = [
  { href: "/privacy/", label: "Privacy Policy" },
  { href: "/terms/", label: "Terms of Service" },
  { href: "/refund-policy/", label: "Refund & Cancellation" },
  { href: "/community-guidelines/", label: "Community Guidelines" },
  { href: "/child-safety/", label: "Child Safety Standards" },
  { href: "/delete-account/", label: "Delete Account" },
] as const;

/**
 * Coin packs from the backend seed (EconomySeeder). The admin panel can change them, so keep
 * this list in step with what the app actually sells.
 */
export const coinPacks = [
  { name: "Starter", coins: 100, bonus: 0, price: 99 },
  { name: "Popular", coins: 500, bonus: 50, price: 449, badge: "Best value" },
  { name: "Pro", coins: 1200, bonus: 200, price: 999 },
  { name: "Mega", coins: 5000, bonus: 1200, price: 3999, badge: "Most coins" },
] as const;

export const firstRecharge = { coins: 300, bonus: 300, price: 199 } as const;
