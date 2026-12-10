import type { MetadataRoute } from "next";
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

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(([path, priority, changeFrequency]) => ({
    url: `${site.url}/${path}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  }));
}
