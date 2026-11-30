import type { MetadataRoute } from "next";
import { SITE } from "@/lib/config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // The agent endpoint is a POST-only public API; there is nothing to index
        // and crawling it would burn budget.
        // /cv/print is the PDF generator's source page, not for visitors.
        disallow: ["/api/", "/cv/print"],
      },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
