import type { Metadata, Viewport } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const SITE_URL = "https://alteneiji.ae";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "AL TENEIJI COMPUTER TRADING LLC | Enterprise Technology Solutions in the UAE",
    template: "%s | AL TENEIJI COMPUTER TRADING",
  },
  description:
    "Premium supplier of computers, laptops, servers, networking equipment, printers, storage, and business IT infrastructure for organizations across Dubai and the UAE.",
  keywords: [
    "computer trading Dubai",
    "enterprise IT solutions UAE",
    "business laptops Dubai",
    "servers UAE",
    "networking solutions",
    "CCTV solutions Dubai",
    "IT infrastructure UAE",
    "AL TENEIJI COMPUTER TRADING",
  ],
  authors: [{ name: "AL TENEIJI COMPUTER TRADING LLC" }],
  creator: "AL TENEIJI COMPUTER TRADING LLC",
  openGraph: {
    type: "website",
    locale: "en_AE",
    url: SITE_URL,
    siteName: "AL TENEIJI COMPUTER TRADING LLC",
    title: "AL TENEIJI COMPUTER TRADING LLC | Enterprise Technology Solutions",
    description:
      "Powering modern businesses with premium computers, servers, networking, and IT infrastructure across the UAE.",
    images: [
      {
        url: "/images/og-image.svg",
        width: 1200,
        height: 630,
        alt: "AL TENEIJI COMPUTER TRADING LLC",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AL TENEIJI COMPUTER TRADING LLC",
    description:
      "Enterprise technology solutions for businesses across the UAE.",
    images: ["/images/og-image.svg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: SITE_URL,
  },
};

export const viewport: Viewport = {
  themeColor: "#0F172A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "AL TENEIJI COMPUTER TRADING LLC",
    url: SITE_URL,
    description:
      "Supplier of computers, laptops, servers, networking equipment, printers, and business IT infrastructure across the UAE.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dubai",
      addressCountry: "AE",
    },
    areaServed: "AE",
    knowsAbout: [
      "Enterprise Servers",
      "Networking Solutions",
      "Business Laptops",
      "IT Infrastructure",
      "CCTV Solutions",
    ],
  };

  return (
    <html lang="en" className={spaceGrotesk.variable} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
