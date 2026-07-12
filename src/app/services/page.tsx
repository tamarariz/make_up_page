import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/JsonLd";
import { ServicePreview } from "@/components/services/ServicePreview";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getServices, getSiteSettings } from "@/lib/content";
import { breadcrumbJsonLd, createMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return createMetadata({
    title: "Services",
    description: "Bridal, event, editorial, VIP, grooming and personal makeup lesson services.",
    path: "/services",
    settings
  });
}

export default async function ServicesPage() {
  const [settings, services] = await Promise.all([getSiteSettings(), getServices()]);

  return (
    <>
      <section className="bg-ivory pt-32">
        <div className="container-page section-pad">
          <SectionHeading
            eyebrow="Services"
            title="Clear service details with an editorial point of view."
            intro="Each appointment type includes pricing placeholders, duration, location, preparation guidance, travel notes and a booking action."
          />
        </div>
      </section>
      <section className="section-pad">
        <div className="container-page grid gap-12 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <ServicePreview key={service.id} service={service} />
          ))}
        </div>
      </section>
      <JsonLd data={breadcrumbJsonLd([{ name: settings.brandName, path: "/" }, { name: "Services", path: "/services" }])} />
    </>
  );
}
