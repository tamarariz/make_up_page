import type { Metadata } from "next";

import type { SiteSettings } from "@/types/content";

const defaultUrl = "http://localhost:3000";

export function absoluteUrl(path = "") {
  const base = process.env.NEXT_PUBLIC_SITE_URL || defaultUrl;
  return new URL(path, base).toString();
}

type SeoInput = {
  title: string;
  description: string;
  path?: string;
  image?: string;
  settings: SiteSettings;
};

export function createMetadata({ title, description, path = "/", image, settings }: SeoInput): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = title.includes(settings.brandName) ? title : `${title} | ${settings.brandName}`;

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: url
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: settings.brandName,
      images: image ? [{ url: image, width: 1200, height: 630, alt: title }] : undefined,
      locale: "en_US",
      type: "website"
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: image ? [image] : undefined
    },
    keywords: settings.seo.keywords
  };
}

export function personJsonLd(settings: SiteSettings) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: settings.artistName,
    jobTitle: "Makeup Artist",
    url: absoluteUrl("/"),
    sameAs: settings.socialLinks.map((link) => link.href).filter((href) => href.startsWith("http"))
  };
}

export function businessJsonLd(settings: SiteSettings) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: settings.brandName,
    description: settings.seo.description,
    telephone: settings.phone,
    email: settings.email,
    areaServed: settings.serviceArea,
    address: settings.studioAddress,
    url: absoluteUrl("/"),
    openingHours: settings.businessHours,
    image: settings.hero.image.src
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path)
    }))
  };
}

export function serviceJsonLd(settings: SiteSettings, serviceName: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: serviceName,
    description,
    provider: {
      "@type": "ProfessionalService",
      name: settings.brandName,
      areaServed: settings.serviceArea
    }
  };
}
