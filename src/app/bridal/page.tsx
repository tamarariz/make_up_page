import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { BridalDateForm } from "@/components/forms/BridalDateForm";
import { FAQAccordion } from "@/components/faq/FAQAccordion";
import { TestimonialCard } from "@/components/reviews/TestimonialCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getFAQItems, getPortfolioProjects, getServices, getSiteSettings, getTestimonials } from "@/lib/content";
import { breadcrumbJsonLd, createMetadata, serviceJsonLd } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return createMetadata({
    title: "Bridal Makeup",
    description: "Bridal makeup, trial appointments, wedding-day timelines, travel and date request form.",
    path: "/bridal",
    settings
  });
}

export default async function BridalPage() {
  const [settings, services, projects, testimonials, faqItems] = await Promise.all([
    getSiteSettings(),
    getServices(),
    getPortfolioProjects(),
    getTestimonials(),
    getFAQItems()
  ]);
  const bridalService = services.find((service) => service.slug.includes("bridal")) || services[0];
  const bridalProjects = projects.filter((project) => project.category === "bridal").slice(0, 4);
  const bridalFaq = faqItems.filter((item) => item.category === "Bridal" || item.category === "Booking").slice(0, 6);

  return (
    <>
      <section className="relative min-h-[86svh] overflow-hidden bg-charcoal pt-[var(--header-height)] text-warm-white">
        <EditorialImage image={bridalService.image} className="absolute inset-0 h-full opacity-75" sizes="100vw" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/25 to-charcoal/35" />
        <div className="container-page relative z-10 flex min-h-[86svh] flex-col justify-end pb-16">
          <p className="eyebrow text-taupe">Bridal</p>
          <h1 className="display-heading mt-4 max-w-5xl">Wedding beauty that feels calm, personal and camera-ready.</h1>
          <p className="mt-6 max-w-2xl text-xl text-warm-white/78">Availability is confirmed personally after the date request is reviewed.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="#date-request" className="button-base bg-warm-white px-5 text-charcoal hover:bg-taupe focus-ring">Request the Date</Link>
            <Link href="/portfolio?category=bridal" className="button-base border border-warm-white/60 px-5 hover:bg-warm-white hover:text-charcoal focus-ring">Bridal Portfolio</Link>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid gap-10">
          <SectionHeading eyebrow="Bridal portfolio" title="Soft structure, luminous skin and details that last." />
          <div className="grid gap-3 md:grid-cols-4">
            {bridalProjects.flatMap((project) => project.images.slice(0, 2)).slice(0, 8).map((image) => (
              <EditorialImage key={image.id} image={image} className="aspect-[4/5]" sizes="(min-width: 1024px) 25vw, 50vw" />
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-ivory">
        <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading eyebrow="Experience" title="A wedding morning planned around timing, light and ease." intro={bridalService.description} />
          <div className="grid gap-6 md:grid-cols-2">
            {[
              ["Package options", bridalService.startingPrice],
              ["Bridal trial", "Available by request"],
              ["Travel", bridalService.travelInfo || "Travel details are confirmed personally."],
              ["Party makeup", "Bridesmaids and family services can be added."]
            ].map(([title, body]) => (
              <div key={title} className="border-t border-charcoal/10 pt-5">
                <h2 className="font-serif text-3xl">{title}</h2>
                <p className="mt-3 text-ink-soft">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Wedding-day timeline</p>
            <h2 className="section-heading mt-4">A clear rhythm for the morning.</h2>
          </div>
          <ol className="grid gap-5">
            {["Final schedule confirmation", "Bride skin prep and makeup", "Bridesmaids and family", "Final touchups before dressing", "Photo-ready handoff"].map((item, index) => (
              <li key={item} className="grid grid-cols-[48px_1fr] gap-4 border-t border-charcoal/10 pt-5">
                <span className="font-serif text-4xl text-rosewood">{index + 1}</span>
                <p className="text-lg">{item}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-pad bg-ivory">
        <div className="container-page grid gap-10">
          <SectionHeading eyebrow="Bridal reviews" title="Notes from wedding mornings." />
          <div className="grid gap-8 md:grid-cols-3">
            {testimonials.filter((testimonial) => testimonial.category === "bridal").slice(0, 3).map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-narrow grid gap-8">
          <SectionHeading eyebrow="Bridal FAQ" title="Before you request the date." />
          <FAQAccordion items={bridalFaq} />
        </div>
      </section>

      <section id="date-request" className="section-pad bg-charcoal text-warm-white">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow text-taupe">Date request</p>
            <h2 className="section-heading mt-4">Send the wedding details.</h2>
            <p className="mt-5 text-warm-white/72">This form does not show fake availability. Your date will be confirmed personally after review.</p>
          </div>
          <div className="bg-warm-white p-5 text-charcoal md:p-8">
            <Suspense fallback={<p>Loading form...</p>}>
              <BridalDateForm settings={settings} />
            </Suspense>
          </div>
        </div>
      </section>

      <JsonLd data={breadcrumbJsonLd([{ name: settings.brandName, path: "/" }, { name: "Bridal", path: "/bridal" }])} />
      <JsonLd data={serviceJsonLd(settings, "Bridal Makeup", bridalService.summary)} />
    </>
  );
}
