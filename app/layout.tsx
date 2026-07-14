import type { Metadata, Viewport } from "next";
import { Inter_Tight, Manrope } from "next/font/google";

import { MobileQuoteBar } from "@/components/layout/mobile-quote-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { siteConfig } from "@/content/site";
import { absoluteUrl } from "@/lib/utils";

import "./globals.css";

const display = Inter_Tight({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: siteConfig.seo.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.seo.description,
  keywords: siteConfig.seo.keywords,
  applicationName: siteConfig.name,
  category: "Automotive",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: siteConfig.name,
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    images: [
      {
        url: "/media/gallery/rolls-spectre-rear.jpg",
        width: 1080,
        height: 1350,
        alt: "Rolls-Royce Spectre after a DR Detailing maintenance clean",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    images: ["/media/gallery/rolls-spectre-rear.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#080806",
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "AutomotiveBusiness"],
  name: siteConfig.name,
  description: siteConfig.description,
  url: absoluteUrl(),
  image: absoluteUrl("/media/brand/dr-detailing-avatar.jpg"),
  logo: absoluteUrl("/media/brand/dr-detailing-avatar.jpg"),
  areaServed: {
    "@type": "City",
    name: siteConfig.areaServed[0],
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: siteConfig.location,
    addressCountry: "GB",
  },
  sameAs: [
    siteConfig.instagram,
    siteConfig.tiktok,
    siteConfig.facebook,
    siteConfig.youtube,
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={`${display.variable} ${body.variable}`}>
      <body>
        <a className="sr-skip" href="#main-content">
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
        <MobileQuoteBar />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </body>
    </html>
  );
}
