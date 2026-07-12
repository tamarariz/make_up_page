import type { Metadata } from "next";
import Link from "next/link";

import { TestimonialCard } from "@/components/reviews/TestimonialCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getSiteSettings, getTestimonials } from "@/lib/content";
import { breadcrumbJsonLd, createMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return createMetadata({
    title: "Reviews",
    description: "Bridal, event and lesson testimonials with editable CMS-backed review content.",
    path: "/reviews",
    settings
  });
}

export default async function ReviewsPage() {
  const [settings, testimonials] = await Promise.all([getSiteSettings(), getTestimonials()]);
  const groups = ["bridal", "event", "lesson", "editorial"] as const;

  return (
    <>
      <section className="bg-ivory pt-32">
        <div className="container-page section-pad">
          <SectionHeading eyebrow="Reviews" title="What clients remember after the appointment." intro="Testimonials can include service type, client photographs where permitted, review screenshots and source links in the CMS." />
        </div>
      </section>
      <section className="section-pad">
        <div className="container-page grid gap-16">
          {groups.map((group) => {
            const items = testimonials.filter((testimonial) => testimonial.category === group);
            if (!items.length) {
              return null;
            }
            return (
              <div key={group} className="grid gap-8">
                <h2 className="font-serif text-5xl capitalize">{group} reviews</h2>
                <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                  {items.map((testimonial) => (
                    <TestimonialCard key={testimonial.id} testimonial={testimonial} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
      <section className="bg-charcoal py-16 text-warm-white">
        <div className="container-narrow flex flex-col gap-5 text-center">
          <h2 className="font-serif text-5xl">Share a review or start a booking inquiry.</h2>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href={`mailto:${settings.email}?subject=Review for ${settings.brandName}`} className="button-base bg-warm-white px-5 text-charcoal hover:bg-taupe focus-ring">Submit a Review</Link>
            <Link href="/contact" className="button-base border border-warm-white/60 px-5 hover:bg-warm-white hover:text-charcoal focus-ring">Book</Link>
          </div>
        </div>
      </section>
      <JsonLd data={breadcrumbJsonLd([{ name: settings.brandName, path: "/" }, { name: "Reviews", path: "/reviews" }])} />
    </>
  );
}
