import type { MetadataRoute } from "next";
import { SITE, SITE_LIVE } from "@/data/site";

// Blocks all crawling until go-live is approved (SITE_LIVE=true).
export default function robots(): MetadataRoute.Robots {
  if (!SITE_LIVE) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
