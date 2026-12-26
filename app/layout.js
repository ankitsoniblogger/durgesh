import { Inter_Tight } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

const interTight = Inter_Tight({ subsets: ["latin"], display: "swap" });

const title = `${site.name} | ${site.role}`;

export const metadata = {
  metadataBase: new URL(site.portfolioURL),
  title,
  description: site.description,
  authors: [{ name: site.name, url: site.portfolioURL }],
  creator: site.name,
  publisher: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description: site.description,
    url: "/",
    siteName: site.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: site.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
    images: ["/og-image.jpg"],
  },
  icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }] },
  robots: {
    index: true,
    follow: true,
    googleBot: { "max-image-preview": "large", "max-snippet": -1 },
  },
  verification: { google: "JosOGt_Un29hmcmyOYjWyoPGIT-FsnPmIC02AgYO7-U" },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }) {
  return (
    // Browser extensions (e.g. Google Tag Assistant) add attributes to <html>
    // before React loads; this ignores mismatches on this one element only.
    <html lang="en" className={interTight.className} suppressHydrationWarning>
      <body className="bg-white text-neutral-900 antialiased">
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
