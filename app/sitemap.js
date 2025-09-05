// app/sitemap.js
import { site } from "@/lib/site";

// If you have dynamic routes later, fetch/build them here too.
export default function sitemap() {
  const base = site.portfolioURL?.replace(/\/$/, "");

  const routes = [
    { path: "/" },
    { path: "/#about" },
    { path: "/#skills" },
    { path: "/#experience" },
    { path: "/#projects" },
    { path: "/#education" },
    { path: "/#contact" },
    { path: "/#faq" },
  ];

  const now = new Date();

  return routes.map(({ path }, i) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: i === 0 ? "weekly" : "monthly",
    priority: i === 0 ? 1.0 : 0.6,
  }));
}
