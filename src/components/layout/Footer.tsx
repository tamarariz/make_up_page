import Link from "next/link";

import type { SiteSettings } from "@/types/content";

const footerLinks = [
  ["Portfolio", "/portfolio"],
  ["Services", "/services"],
  ["Bridal", "/bridal"],
  ["About", "/about"],
  ["Reviews", "/reviews"],
  ["Makeup Lessons", "/makeup-lessons"],
  ["FAQ", "/faq"],
  ["Contact", "/contact"],
  ["Privacy", "/privacy"]
] as const;

export function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="border-t border-charcoal/10 bg-ivory pb-24 pt-14 md:pb-12">
      <div className="container-page grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-xl">
          <Link href="/" className="font-serif text-4xl font-medium">
            {settings.brandName}
          </Link>
          <p className="subheading mt-5">{settings.hero.statement}</p>
          <p className="mt-8 text-sm uppercase tracking-[0.14em] text-ink-soft">{settings.serviceArea}</p>
        </div>

        <nav className="grid grid-cols-2 gap-3 text-sm font-bold uppercase tracking-[0.11em]" aria-label="Footer navigation">
          {footerLinks.map(([label, href]) => (
            <Link key={href} href={href} className="editorial-link w-fit">
              {label}
            </Link>
          ))}
        </nav>

        <div className="grid content-start gap-4 text-sm text-ink-soft">
          <a className="editorial-link w-fit" href={`mailto:${settings.email}`}>
            {settings.email}
          </a>
          <a className="editorial-link w-fit" href={`tel:${settings.phone}`}>
            {settings.phone}
          </a>
          <p>{settings.bookingResponseTime}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            {settings.socialLinks.map((link) => (
              <a key={link.label} href={link.href} className="editorial-link font-bold text-charcoal">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="container-page mt-12 flex flex-col gap-3 border-t border-charcoal/10 pt-6 text-xs uppercase tracking-[0.12em] text-ink-soft md:flex-row md:items-center md:justify-between">
        <p>Copyright {new Date().getFullYear()} {settings.brandName}</p>
        <p>{settings.websiteCredit}</p>
      </div>
    </footer>
  );
}
