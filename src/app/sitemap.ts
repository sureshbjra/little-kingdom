import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

const pages = ["", "/about/", "/montessori/", "/admission/", "/time-table/", "/events/", "/gallery/", "/contact/"];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((p, i) => ({ url: `${SITE_URL}${p || "/"}`, changeFrequency: i < 4 ? "monthly" : "weekly", priority: p === "" ? 1 : p === "/admission/" ? 0.9 : 0.7 }));
}
