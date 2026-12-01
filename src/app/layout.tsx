import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import ActionBar from "@/components/ActionBar";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { seo } from "@/data/copy";
import { site } from "@/data/site";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const sans = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: seo.defaultTitle, template: seo.titleTemplate },
  description: seo.description,
  keywords: seo.keywords,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    title: seo.defaultTitle,
    description: seo.description,
    images: [{ url: "/images/cobbles/fan-pattern-courtyard.webp", alt: "Granite cobblestone courtyard by Thaha Enterprises" }],
  },
  twitter: { card: "summary_large_image", title: seo.defaultTitle, description: seo.description },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = {
  themeColor: "#010f2e",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: site.name,
  description: seo.description,
  url: site.url,
  telephone: site.phone,
  sameAs: [site.instagram],
  email: site.email,
  foundingDate: String(site.since),
  image: `${site.url}/images/cobbles/fan-pattern-courtyard.webp`,
  logo: `${site.url}/images/brand/logo-mark.png`,
  address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressRegion: "Karnataka", addressCountry: "IN" },
  areaServed: [{ "@type": "City", name: "Bengaluru" }, { "@type": "Country", name: "India" }],
  priceRange: "₹₹",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${display.variable} ${sans.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-gold-500 focus:px-5 focus:py-3 focus:font-semibold focus:text-ink">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <ActionBar />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
