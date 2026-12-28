import type { MetadataRoute } from "next";

export const dynamic = "force-static";

// Sample design: keep it out of search results.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", disallow: "/" } };
}
