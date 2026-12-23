import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/navbar";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://gitravels.lk"),
  // Keep under ~60 chars for Google SERP display.
  title: "G.I. Travels | Hajj & Umrah Packages in Sri Lanka",
  description:
    "Trusted Hajj and Umrah travel partner in Sri Lanka. Complete packages with visa processing, flights, accommodation near Haram Shariff, Ziyarat tours and religious guidance.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  alternates: { canonical: "/" },
  openGraph: {
    title: "G.I. Travels | Hajj & Umrah Packages in Sri Lanka",
    description:
      "Experience comfortable and quality worship with G.I. Travels. Reliable Hajj and Umrah packages with complete facilities and caring guidance from start to finish.",
    url: "https://gitravels.lk",
    siteName: "G.I. Travels",
    images: [
      {
        url: "https://gitravels.lk/og-hajj-umrah.jpg",
        width: 1200,
        height: 630,
        alt: "G.I. Travels Hajj and Umrah packages",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "G.I. Travels | Hajj & Umrah Packages in Sri Lanka",
    description:
      "Reliable Hajj and Umrah packages from Sri Lanka with visa, flights, accommodation and guidance.",
    images: ["https://gitravels.lk/twitter-hajj-umrah.jpg"],
  },
  // CONFIRM the Google Search Console verification token for gitravels.lk.
  // The token below belongs to riyasgems.com and must NOT be reused.
  // verification: { google: "" },
  category: "travel",
};

// Organization only, sitewide. It is true on every page and carries no
// location claims. The TravelAgency/LocalBusiness entity moves to the
// homepage, where it belongs.
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://gitravels.lk/#organization",
  name: "G.I. Travels",
  url: "https://gitravels.lk",
  logo: "https://gitravels.lk/logo.png",
  description:
    "G.I. Travels is a Hajj and Umrah travel partner in Sri Lanka, offering complete pilgrimage packages with visa processing, flights, accommodation, Ziyarat tours and religious guidance.",
  // CONFIRM telephone and email with the client before restoring.
  // Neither appears in the scraped site content.
  // telephone: "",
  // email: "",
  // sameAs removed until the profiles are confirmed to exist.
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
