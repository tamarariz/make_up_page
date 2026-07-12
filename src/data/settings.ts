import { imageBank } from "@/data/image-bank";
import type { SiteSettings } from "@/types/content";

export const siteSettings: SiteSettings = {
  artistName: "[MAKEUP ARTIST NAME]",
  brandName: "[BRAND NAME]",
  city: "[CITY]",
  serviceArea: "[SERVICE AREA]",
  phone: "[PHONE NUMBER]",
  email: "[EMAIL ADDRESS]",
  instagram: "[INSTAGRAM URL]",
  instagramHandle: "@brand.handle",
  tiktok: "[TIKTOK URL]",
  whatsapp: "[WHATSAPP URL]",
  telegram: "[TELEGRAM URL]",
  currency: "[CURRENCY]",
  bookingResponseTime: "Response time placeholder: within one business day.",
  studioAddress: "Studio address placeholder. Add the public address only when ready.",
  businessHours: "By appointment.",
  websiteCredit: "Website by [DESIGN CREDIT]",
  socialLinks: [
    { label: "Instagram", href: "[INSTAGRAM URL]" },
    { label: "TikTok", href: "[TIKTOK URL]" },
    { label: "WhatsApp", href: "[WHATSAPP URL]" },
    { label: "Telegram", href: "[TELEGRAM URL]" }
  ],
  seo: {
    title: "[BRAND NAME] | Professional Makeup Artist in [CITY]",
    description:
      "Editorial, bridal, event and personal makeup services by [MAKEUP ARTIST NAME] in [CITY] and [SERVICE AREA].",
    keywords: ["makeup artist", "bridal makeup", "editorial makeup", "[CITY]"]
  },
  hero: {
    statement: "Modern makeup with skin that still looks like skin.",
    subline: "Bridal, event and editorial makeup in [CITY].",
    image: imageBank.hero,
    poster: imageBank.hero
  },
  bookingImage: imageBank.booking,
  artistPortrait: imageBank.artistPortrait,
  consentNotice:
    "Before-and-after images are displayed only when client permission has been documented. Replace these placeholders with approved photographs."
};
