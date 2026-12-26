import { site } from "@/lib/site";

// Only real pages belong here: search engines ignore "#section" links.
export default function sitemap() {
  return [{ url: site.portfolioURL, changeFrequency: "monthly", priority: 1 }];
}
