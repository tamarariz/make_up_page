import type { Metadata } from "next";

import { FAQAccordion } from "@/components/faq/FAQAccordion";
import { JsonLd } from "@/components/seo/JsonLd";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getFAQItems, getSiteSettings } from "@/lib/content";
import { breadcrumbJsonLd, createMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return createMetadata({
    title: "FAQ",
    description: "Booking, bridal, services, travel, hygiene, payments, photography permission and makeup lessons FAQ.",
    path: "/faq",
    settings
  });
}

export default async function FAQPage() {
  const [settings, items] = await Promise.all([getSiteSettings(), getFAQItems()]);
  const categories = Array.from(new Set(items.map((item) => item.category)));

  return (
    <>
      <section className="bg-ivory pt-32">
        <div className="container-narrow section-pad">
          <SectionHeading eyebrow="FAQ" title="Everything that should feel clear before booking." />
        </div>
      </section>
      <section className="section-pad">
        <div className="container-narrow grid gap-14">
          {categories.map((category) => (
            <div key={category} className="grid gap-5">
              <h2 className="font-serif text-5xl">{category}</h2>
              <FAQAccordion items={items.filter((item) => item.category === category)} />
            </div>
          ))}
        </div>
      </section>
      <JsonLd data={breadcrumbJsonLd([{ name: settings.brandName, path: "/" }, { name: "FAQ", path: "/faq" }])} />
    </>
  );
}
