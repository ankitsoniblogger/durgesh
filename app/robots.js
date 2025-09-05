// app/robots.js
import { site } from "@/lib/site";

export default function robots() {
  const host = site.portfolioURL?.replace(/\/$/, "");
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Disallow noisy endpoints (adjust as needed)
        disallow: ["/api/*", "/drafts", "/private"],
      },
    ],
    sitemap: `${host}/sitemap.xml`,
    host,
  };
}
