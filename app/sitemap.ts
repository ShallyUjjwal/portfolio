import type { MetadataRoute } from "next";
import { CASE_STUDIES } from "@/lib/case-studies";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // A sitemap needs full addresses, so there is none until the site has one.
  if (!SITE_URL) return [];
  const pages = CASE_STUDIES.flatMap((c) => [c.page, c.prd ? `/prd/${c.id}` : undefined]).filter((p) => p !== undefined);
  return ["", "/about", "/work", "/resume", "/contact", ...pages].map((p) => ({ url: `${SITE_URL}${p}` }));
}
