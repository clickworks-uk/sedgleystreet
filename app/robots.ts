import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    // TODO: point at the live domain, matching app/sitemap.ts.
    sitemap: "https://example.org/sitemap.xml",
  };
}
