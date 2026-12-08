import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Inter, Manrope } from "next/font/google";
import { ContactDock } from "@/components/contact-dock";
import { EnquiryProvider } from "@/components/enquiry";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { JsonLd } from "@/components/ui";
import { site } from "@/content/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Balu Auto Components | Precision Turned Components & CNC Machining, Tamil Nadu",
    template: "%s | Balu Auto Components",
  },
  description: site.description,
  applicationName: site.shortName,
  keywords: [
    "precision turned components",
    "CNC machining",
    "multi-spindle turned parts",
    "hydraulic adaptors",
    "BSPP fittings",
    "turned parts manufacturer India",
    "Kanchipuram",
    "Tamil Nadu",
  ],
  openGraph: {
    type: "website",
    siteName: site.shortName,
    locale: "en_IN",
    url: site.url,
    title: "Balu Auto Components | Precision Turned Components & CNC Machining",
    description: site.description,
    images: [{ url: "/images/brand/catalogue-cover.jpg", width: 952, height: 1347, alt: "Balu Auto Components hydraulic fittings" }],
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a1a2f",
  width: "device-width",
  initialScale: 1,
};

const organization = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  "@id": `${site.url}/#organization`,
  name: site.name,
  alternateName: site.shortName,
  url: site.url,
  logo: `${site.url}/images/brand/balu-logo.png`,
  image: `${site.url}/images/brand/catalogue-cover.jpg`,
  description: site.description,
  email: site.email,
  telephone: site.phones[0].tel,
  taxID: site.gstin,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address.line1}, ${site.address.line2}`,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    postalCode: "631605",
    addressCountry: "IN",
  },
  contactPoint: site.phones.map((p) => ({
    "@type": "ContactPoint",
    telephone: p.tel,
    contactType: "sales",
    email: site.email,
    availableLanguage: ["English"],
  })),
  knowsAbout: ["Precision turned components", "CNC machining", "Multi-spindle machining", "Hydraulic adaptors", "Grinding", "Thread rolling"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable} ${plexMono.variable}`}>
      <body className="min-h-dvh antialiased">
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <EnquiryProvider>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
          <ContactDock />
        </EnquiryProvider>
        <JsonLd data={organization} />
      </body>
    </html>
  );
}
