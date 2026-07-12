import type { Metadata, Viewport } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileBookingBar } from "@/components/layout/MobileBookingBar";
import { JsonLd } from "@/components/seo/JsonLd";
import { getSiteSettings } from "@/lib/content";
import { absoluteUrl, businessJsonLd, personJsonLd } from "@/lib/seo";

import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();

  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
    title: {
      default: settings.seo.title,
      template: `%s | ${settings.brandName}`
    },
    description: settings.seo.description,
    alternates: {
      canonical: absoluteUrl("/")
    },
    openGraph: {
      title: settings.seo.title,
      description: settings.seo.description,
      siteName: settings.brandName,
      url: absoluteUrl("/"),
      images: [
        {
          url: settings.hero.image.src,
          width: settings.hero.image.width,
          height: settings.hero.image.height,
          alt: settings.hero.image.alt
        }
      ],
      locale: "en_US",
      type: "website"
    },
    twitter: {
      card: "summary_large_image",
      title: settings.seo.title,
      description: settings.seo.description,
      images: [settings.hero.image.src]
    },
    keywords: settings.seo.keywords
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fffaf4"
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const settings = await getSiteSettings();

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Manrope:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Link href="#main-content" className="skip-link focus-ring">
          Skip to content
        </Link>
        <Header settings={settings} />
        <main id="main-content">{children}</main>
        <Footer settings={settings} />
        <MobileBookingBar phone={settings.phone} whatsapp={settings.whatsapp} />
        <JsonLd data={personJsonLd(settings)} />
        <JsonLd data={businessJsonLd(settings)} />
      </body>
    </html>
  );
}
