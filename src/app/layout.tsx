import type { Metadata } from "next";
import { Geist, Inter_Tight } from "next/font/google";
import "./globals.css";
import "./electrician.css";
import { Header } from "@/components/electrician/layout/Header";
import { Footer } from "@/components/electrician/layout/Footer";
import { JsonLd } from "@/components/electrician/ui/JsonLd";
import { BUSINESS } from "@/lib/electrician/business";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: `${BUSINESS.name} | Licensed Electrician Orlando FL`,
    template: `%s | ${BUSINESS.name}`,
  },
  description: BUSINESS.description,
  metadataBase: new URL(BUSINESS.siteUrl),
  openGraph: {
    siteName: BUSINESS.name,
    locale: "en_US",
    type: "website",
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": ["Electrician", "HomeAndConstructionBusiness", "LocalBusiness"],
  name: BUSINESS.name,
  description: BUSINESS.description,
  url: BUSINESS.siteUrl,
  telephone: BUSINESS.phone,
  email: BUSINESS.email,
  foundingDate: String(BUSINESS.founded),
  hasCredential: BUSINESS.license,
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.address.street,
    addressLocality: BUSINESS.address.city,
    addressRegion: BUSINESS.address.state,
    postalCode: BUSINESS.address.zip,
    addressCountry: "US",
  },
  areaServed: {
    "@type": "GeoCircle",
    geoMidpoint: {
      "@type": "GeoCoordinates",
      latitude: 28.4947,
      longitude: -81.5279,
    },
    geoRadius: "80000",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday"],
      opens: "08:00",
      closes: "16:00",
    },
  ],
  priceRange: "$$",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div
          data-theme="electrician"
          className={`${geistSans.variable} ${interTight.variable} min-h-screen flex flex-col`}
        >
          <JsonLd data={schema} />
          <Header />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
