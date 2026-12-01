import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/clinic";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, alternates: { languages: { en: `${SITE_URL}/`, ar: `${SITE_URL}/ar/` } } },
    { url: `${SITE_URL}/ar/`, alternates: { languages: { en: `${SITE_URL}/`, ar: `${SITE_URL}/ar/` } } },
  ];
}
