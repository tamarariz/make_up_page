import type { Metadata } from "next";
import Link from "next/link";

import { TestimonialCard } from "@/components/reviews/TestimonialCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPortfolioImages, getSiteSettings, getTestimonials, getTrainingServices } from "@/lib/content";
import { breadcrumbJsonLd, createMetadata, serviceJsonLd } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return createMetadata({
    title: "Makeup Lessons",
    description: "One-to-one makeup lessons, makeup-bag review, product recommendations and guided practice.",
    path: "/makeup-lessons",
    settings
  });
}

export default async function MakeupLessonsPage() {
  const [settings, lessons, images, testimonials] = await Promise.all([getSiteSettings(), getTrainingServices(), getPortfolioImages(), getTestimonials()]);
  const lessonTestimonials = testimonials.filter((testimonial) => testimonial.category === "lesson");

  return (
    <>
      <section className="container-page grid gap-10 pt-32 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="eyebrow">Makeup Lessons</p>
          <h1 className="section-heading mt-4">Practical technique for your own face and daily rhythm.</h1>
          <p className="subheading mt-5">Lessons can cover product selection, makeup-bag editing, skin prep, everyday makeup, evening upgrades, brush selection, brush care and guided practice.</p>
          <Link href="/contact?service=Personal%20Makeup%20Lesson" className="button-base button-dark focus-ring mt-8">Book a Lesson</Link>
        </div>
        <EditorialImage image={lessons[0].image} className="aspect-[4/5]" sizes="(min-width: 1024px) 50vw, 100vw" priority />
      </section>

      <section className="section-pad">
        <div className="container-page grid gap-10 md:grid-cols-2">
          {lessons.map((lesson) => (
            <article key={lesson.id} className="grid gap-5 border-t border-charcoal/10 pt-5">
              <h2 className="font-serif text-5xl">{lesson.title}</h2>
              <p className="subheading">{lesson.summary}</p>
              <p className="text-sm font-extrabold uppercase tracking-[0.12em]">{lesson.duration} - {lesson.startingPrice} - {lesson.location}</p>
              <ul className="grid gap-3 text-ink-soft">
                {lesson.covers.map((item) => (
                  <li key={item} className="border-b border-charcoal/10 pb-3">{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section-pad bg-ivory">
        <div className="container-page grid gap-10">
          <SectionHeading eyebrow="Gallery" title="A lesson can be calm, useful and visually precise." />
          <div className="grid gap-3 md:grid-cols-4">
            {images.slice(10, 18).map((image) => (
              <EditorialImage key={image.id} image={image} className="aspect-[4/5]" sizes="(min-width: 1024px) 25vw, 50vw" />
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid gap-10">
          <SectionHeading eyebrow="Lesson reviews" title="Techniques that make sense after the appointment." />
          <div className="grid gap-8 md:grid-cols-3">
            {lessonTestimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      <JsonLd data={breadcrumbJsonLd([{ name: settings.brandName, path: "/" }, { name: "Makeup Lessons", path: "/makeup-lessons" }])} />
      <JsonLd data={serviceJsonLd(settings, "Personal Makeup Lesson", "Private makeup lesson covering product selection, everyday technique and guided practice.")} />
    </>
  );
}
