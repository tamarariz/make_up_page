import type { Metadata } from "next";
import { Suspense } from "react";

import { BookingForm } from "@/components/forms/BookingForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContactButtons } from "@/components/ui/ContactButtons";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getServices, getSiteSettings } from "@/lib/content";
import { breadcrumbJsonLd, createMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return createMetadata({
    title: "Contact and Booking",
    description: "Send a booking inquiry, request direct contact, or message the makeup artist by WhatsApp, Telegram, email or Instagram.",
    path: "/contact",
    settings
  });
}

export default async function ContactPage() {
  const [settings, services] = await Promise.all([getSiteSettings(), getServices()]);

  return (
    <>
      <section className="container-page grid gap-10 pt-32 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
        <div className="lg:sticky lg:top-28">
          <p className="eyebrow">Contact</p>
          <h1 className="section-heading mt-4">Tell us about the date, setting and look.</h1>
          <p className="subheading mt-5">{settings.bookingResponseTime}</p>
          <div className="mt-8">
            <ContactButtons settings={settings} />
          </div>
          <dl className="mt-10 grid gap-4 border-y border-charcoal/10 py-6 text-sm">
            <div>
              <dt className="font-bold uppercase tracking-[0.12em] text-ink-soft">Service area</dt>
              <dd className="mt-1">{settings.serviceArea}</dd>
            </div>
            <div>
              <dt className="font-bold uppercase tracking-[0.12em] text-ink-soft">Studio</dt>
              <dd className="mt-1">{settings.studioAddress}</dd>
            </div>
            <div>
              <dt className="font-bold uppercase tracking-[0.12em] text-ink-soft">Hours</dt>
              <dd className="mt-1">{settings.businessHours}</dd>
            </div>
          </dl>
        </div>
        <div className="bg-ivory p-5 md:p-8">
          <Suspense fallback={<p>Loading form...</p>}>
            <BookingForm settings={settings} services={services} />
          </Suspense>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <EditorialImage image={settings.bookingImage} className="aspect-[5/4]" sizes="(min-width: 1024px) 58vw, 100vw" />
          <div>
            <SectionHeading eyebrow="Visit" title="Map and location placeholder." intro="Add a real studio address only when you want it public. Until then, use the service-area text and direct message links." />
            <div className="mt-8 aspect-[5/3] border border-charcoal/10 bg-linen p-6 text-sm uppercase tracking-[0.12em] text-ink-soft">
              Map placeholder
            </div>
          </div>
        </div>
      </section>
      <JsonLd data={breadcrumbJsonLd([{ name: settings.brandName, path: "/" }, { name: "Contact", path: "/contact" }])} />
    </>
  );
}
