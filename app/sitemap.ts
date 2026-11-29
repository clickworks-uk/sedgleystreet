import type { MetadataRoute } from "next";
import { navLinks } from "@/components/nav";

/** TODO: replace with the live domain once it is known. */
const BASE_URL = "https://example.org";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return navLinks.map(({ href }) => ({
    url: new URL(href, BASE_URL).toString(),
    lastModified: now,
    changeFrequency: href === "/events" ? "weekly" : "monthly",
    priority: href === "/" ? 1 : 0.7,
  }));
}
