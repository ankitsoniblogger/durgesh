import { Inter_Tight } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

export const metadata = {
  title: `${site.name} — ${site.role}`,
  description:
    "Backend Engineer portfolio — Java, Spring Boot, Microservices, Kafka, Redis, Docker, Kubernetes, AWS, Next.js.",
  keywords: [
    "Java Backend Developer",
    "Spring Boot",
    "Microservices",
    "System Design",
    "Portfolio",
    "Durgesh Soni",
  ],
  authors: [{ name: site.name, url: site.portfolioURL }],
  creator: site.name,
  publisher: site.name,
  alternates: { canonical: site.portfolioURL },
  openGraph: {
    title: `${site.name} — ${site.role}`,
    description: site.description,
    url: site.portfolioURL,
    type: "website",
    images: [
      {
        url: "/og-image.jpg", // 👈 place this image in /public
        width: 1200,
        height: 630,
        alt: `${site.name} Portfolio Preview`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: site.portfolioURL,
    creator: `@${site.name}`,
    title: `${site.name} — ${site.role}`,
    description: site.description,
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.svg" }, // fallback
      { url: "/favicon.svg", sizes: "32x32", type: "image/png" },
      { url: "/favicon.svg", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/favicon.svg", sizes: "180x180" }],
    other: [{ rel: "mask-icon", url: "/favicon.svg", color: "#ff0000" }],
  },
  themeColor: "#ffffff",
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Google Fonts Inter Tight */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;600;700;800&display=swap"
          rel="stylesheet"
        />
        {/* Person JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: site.name,
              jobTitle: "Software Engineer",
              url: site.portfolioURL,
              email: site.email,
              sameAs: [site.github, site.linkedin],
            }),
          }}
        />
        {/* Viewport (mobile SEO) */}
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="google-site-verification"
          content="JosOGt_Un29hmcmyOYjWyoPGIT-FsnPmIC02AgYO7-U"
        />
      </head>
      <body className="bg-white text-neutral-900 antialiased font-[Inter_Tight]">
        {/* subtle brand background */}
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_1px_1px,theme(colors.red.500)_1px,transparent_1px)] [background-size:18px_18px] opacity-10"
        />
        {children}
      </body>
    </html>
  );
}
