import type { MetadataRoute } from "next";
import { load } from "@/lib/content";

// No AI crawlers blocked on purpose: recruiters ask assistants about candidates.
export default function robots(): MetadataRoute.Robots {
  const { record } = load();
  return { rules: [{ userAgent: "*", allow: "/" }], sitemap: `${record.links.site}/sitemap.xml` };
}
