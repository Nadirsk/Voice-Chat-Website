import type { MetadataRoute } from "next";
import { otherLocales } from "@/i18n/dict";
import { homeLanguages } from "@/lib/seo";
import { site } from "@/lib/site";

export const dynamic = "force-static";

const routes = [
  ["", 1, "weekly"],
  ["hosts/", 0.8, "monthly"],
  ["coins/", 0.7, "monthly"],
  ["safety/", 0.6, "monthly"],
  ["about/", 0.6, "yearly"],
  ["contact/", 0.6, "yearly"],
  ["privacy/", 0.4, "yearly"],
  ["terms/", 0.4, "yearly"],
  ["refund-policy/", 0.4, "yearly"],
  ["community-guidelines/", 0.4, "yearly"],
  ["child-safety/", 0.4, "yearly"],
  ["delete-account/", 0.4, "yearly"],
] as const;

const abs = (path: string) => `${site.url}${path}`;
/** Every home page version lists all the others (hreflang), as Google asks. */
const homeAlternates = { languages: Object.fromEntries(Object.entries(homeLanguages).map(([l, p]) => [l, abs(p)])) };

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    ...routes.map(([path, priority, changeFrequency]) => ({
      url: abs(`/${path}`),
      lastModified,
      changeFrequency,
      priority,
      ...(path === "" ? { alternates: homeAlternates } : {}),
    })),
    ...otherLocales.map((l) => ({
      url: abs(`/${l}/`),
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.9,
      alternates: homeAlternates,
    })),
  ];
}
