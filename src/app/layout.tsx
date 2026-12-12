import type { Metadata } from "next";
import Script from "next/script";
import {
  Space_Grotesk,
  Playfair_Display,
  Manrope,
  Space_Mono,
} from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { Preloader } from "@/components/ui/Preloader";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/layout/PageTransition";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["italic"],
  variable: "--font-playfair-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://towncoffee.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Town Coffee — Gourmet Espresso Bar | Jaipur, India",
    template: "%s | Town Coffee Jaipur",
  },
  description:
    "Specialty coffee, gourmet espresso bar, and all-day café dining across Malviya Nagar, Bais Godam, Vaishali Nagar, and Khatipura Road in Jaipur.",
  keywords: [
    "Town Coffee Jaipur",
    "specialty coffee Jaipur",
    "café in Malviya Nagar",
    "café in Vaishali Nagar",
    "coffee in C-Scheme",
    "breakfast café Jaipur",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Town Coffee — Gourmet Espresso Bar",
    title: "Town Coffee — Gourmet Espresso Bar | Jaipur",
    description:
      "Your everyday escape, one cup at a time. Specialty coffee and all-day dining across four Jaipur neighbourhoods.",
    images: [
      {
        url: "/images/outlets/town-interior-01.webp",
        width: 1024,
        height: 682,
        alt: "Town Coffee Gourmet Espresso Bar lounge interior in Jaipur",
      },
    ],
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || undefined,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${playfairDisplay.variable} ${manrope.variable} ${spaceMono.variable}`}
    >
      <body className="bg-[#F5EBDD] text-[#251A14] antialiased">
        {gaId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}');`}
            </Script>
          </>
        ) : null}

        <SmoothScrollProvider>
          <Preloader />
          <Navbar />
          <main id="main-content">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
