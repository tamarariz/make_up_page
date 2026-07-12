import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

import { BeforeAfterSlider } from "@/components/media/BeforeAfterSlider";
import { VideoFeature } from "@/components/media/VideoFeature";
import { FAQAccordion } from "@/components/faq/FAQAccordion";
import { BookingForm } from "@/components/forms/BookingForm";
import { TestimonialCard } from "@/components/reviews/TestimonialCard";
import { ClientLogoList } from "@/components/sections/ClientLogoList";
import { SocialGallery } from "@/components/sections/SocialGallery";
import { ServicePreview } from "@/components/services/ServicePreview";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type {
  BeforeAfterItem,
  ClientLogo,
  FAQItem,
  PortfolioImage,
  PortfolioProject,
  Publication,
  Service,
  SiteSettings,
  SocialPost,
  Testimonial,
  TrainingService,
  VideoFeature as VideoFeatureType
} from "@/types/content";

type HomePageProps = {
  settings: SiteSettings;
  featuredImages: PortfolioImage[];
  projects: PortfolioProject[];
  services: Service[];
  testimonials: Testimonial[];
  faqItems: FAQItem[];
  video: VideoFeatureType;
  beforeAfter: BeforeAfterItem[];
  clients: ClientLogo[];
  publications: Publication[];
  socialPosts: SocialPost[];
  lessons: TrainingService[];
};

export function HomePage({
  settings,
  featuredImages,
  projects,
  services,
  testimonials,
  faqItems,
  video,
  beforeAfter,
  clients,
  publications,
  socialPosts,
  lessons
}: HomePageProps) {
  const hero = settings.hero.image;

  return (
    <>
      <section className="relative min-h-svh overflow-hidden bg-charcoal text-warm-white">
        <Image src={hero.src} alt={hero.alt} fill priority sizes="100vw" className="object-cover opacity-82" style={{ objectPosition: hero.focalPoint ? `${hero.focalPoint.x}% ${hero.focalPoint.y}%` : "50% 35%" }} />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/78 via-charcoal/20 to-charcoal/35" />
        <div className="container-page relative z-10 flex min-h-svh flex-col justify-end pb-20 pt-32">
          <div className="max-w-5xl">
            <p className="eyebrow text-taupe">{settings.serviceArea}</p>
            <h1 className="display-heading mt-5 text-balance">{settings.artistName}</h1>
            <p className="mt-6 max-w-2xl text-xl leading-8 text-warm-white/82">{settings.hero.statement}</p>
            <p className="mt-2 text-warm-white/72">{settings.hero.subline}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/portfolio" className="button-base bg-warm-white px-5 text-charcoal hover:bg-taupe focus-ring">
                View Portfolio
              </Link>
              <Link href="/contact" className="button-base border border-warm-white/60 px-5 text-warm-white hover:bg-warm-white hover:text-charcoal focus-ring">
                Book an Appointment
              </Link>
            </div>
          </div>
          <a href="#featured-work" className="focus-ring absolute bottom-8 right-6 hidden text-xs font-bold uppercase tracking-[0.16em] text-warm-white/75 md:block">
            Scroll
          </a>
        </div>
      </section>

      <section id="featured-work" className="section-pad">
        <div className="container-page grid gap-10">
          <SectionHeading eyebrow="Portfolio" title="A visual language of skin, light and restraint." intro="Featured work is arranged as an editorial mosaic so visitors can move through a large body of images without feeling boxed into repetitive cards." href="/portfolio" linkLabel="View full portfolio" />
          <div className="grid auto-rows-[minmax(220px,auto)] gap-3 md:grid-cols-6">
            {featuredImages.slice(0, 12).map((image, index) => (
              <Link
                key={image.id}
                href={`/portfolio/${image.projectSlug || projects[0]?.slug || ""}`}
                className={`group focus-ring relative block overflow-hidden bg-linen ${
                  index % 7 === 0 ? "md:col-span-3 md:row-span-2" : index % 5 === 0 ? "md:col-span-3" : "md:col-span-2"
                }`}
              >
                <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.035]" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/72 to-transparent p-4 text-warm-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="block font-serif text-3xl">{image.projectTitle || image.title}</span>
                  <span className="block text-xs uppercase tracking-[0.14em]">{image.category}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-ivory">
        <div className="container-page grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
          <EditorialImage image={settings.artistPortrait} className="aspect-[4/5]" sizes="(min-width: 1024px) 42vw, 100vw" />
          <div className="max-w-2xl">
            <p className="eyebrow">Artist</p>
            <h2 className="section-heading mt-4">Thoughtful makeup designed around the person in the chair.</h2>
            <p className="subheading mt-6">
              {settings.artistName} creates beauty looks for weddings, events, shoots and lessons with an emphasis on modern skin, balanced detail and a calm appointment experience.
            </p>
            <div className="mt-8 grid gap-4 border-y border-charcoal/10 py-6 sm:grid-cols-3">
              {["Experience placeholder", "Bridal focus", "Editorial sensibility"].map((item) => (
                <p key={item} className="font-serif text-2xl leading-tight">{item}</p>
              ))}
            </div>
            <Link href="/about" className="button-base button-outline focus-ring mt-8">
              About the Artist
            </Link>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid gap-10">
          <SectionHeading eyebrow="Services" title="Appointments shaped for real occasions." intro="Core services include bridal, events, editorials, VIP appearances, grooming and personal lessons." href="/services" linkLabel="Explore services" />
          <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-3">
            {services.slice(0, 6).map((service) => (
              <ServicePreview key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-charcoal py-3 text-warm-white">
        <div className="grid gap-3">
          {projects.slice(0, 4).map((project, index) => (
            <div key={project.id} className={`grid gap-3 ${index % 2 === 0 ? "lg:grid-cols-[1.4fr_0.8fr]" : "lg:grid-cols-[0.8fr_1.4fr]"}`}>
              <EditorialImage image={project.coverImage} className="min-h-[56vh]" sizes="(min-width: 1024px) 60vw, 100vw" />
              <div className="flex min-h-[40vh] flex-col justify-end p-6 lg:p-10">
                <p className="eyebrow text-taupe">{project.category}</p>
                <h2 className="mt-3 font-serif text-[clamp(3rem,6vw,7rem)] leading-none">{project.title}</h2>
                <p className="mt-4 max-w-md text-warm-white/70">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad bg-ivory">
        <div className="container-page grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <EditorialImage image={services[0].image} className="aspect-[5/4]" sizes="(min-width: 1024px) 58vw, 100vw" />
          <div>
            <p className="eyebrow">Bridal</p>
            <h2 className="section-heading mt-4">A calm wedding morning and makeup that photographs beautifully.</h2>
            <p className="subheading mt-5">Packages begin at {services[0].startingPrice}. Trials and travel are available and fully editable in the CMS.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/bridal" className="button-base button-dark focus-ring">View Bridal</Link>
              <Link href="/bridal#date-request" className="button-base button-outline focus-ring">Request the Date</Link>
            </div>
          </div>
        </div>
      </section>

      <VideoFeature video={video} />

      <section className="section-pad">
        <div className="container-page grid gap-10">
          <SectionHeading eyebrow="Before and after" title="Documented transformations, used only with permission." intro={settings.consentNotice} />
          <div className="grid gap-8 md:grid-cols-2">
            {beforeAfter.map((item) => (
              <BeforeAfterSlider key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-ivory">
        <div className="container-page grid gap-10">
          <SectionHeading eyebrow="Reviews" title="Calm, polished and personal." href="/reviews" linkLabel="Read more reviews" />
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {testimonials.slice(0, 6).map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      <ClientLogoList clients={clients} publications={publications} />

      <section className="section-pad">
        <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading eyebrow="Makeup lessons" title="Learn your own face, bag and brushes." intro="One-to-one lessons can include a makeup-bag review, product recommendations, everyday technique, evening upgrades and brush care." href="/makeup-lessons" linkLabel="View lesson details" />
          <div className="grid gap-6">
            {lessons.map((lesson) => (
              <article key={lesson.id} className="grid gap-5 border-t border-charcoal/10 pt-5 md:grid-cols-[160px_1fr]">
                <EditorialImage image={lesson.image} className="aspect-square" sizes="160px" />
                <div>
                  <h3 className="font-serif text-3xl">{lesson.title}</h3>
                  <p className="mt-2 text-ink-soft">{lesson.summary}</p>
                  <p className="mt-3 text-sm font-bold uppercase tracking-[0.12em]">{lesson.duration} - {lesson.startingPrice}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-ivory">
        <div className="container-narrow grid gap-8">
          <SectionHeading eyebrow="FAQ" title="Questions before booking." href="/faq" linkLabel="Full FAQ" />
          <FAQAccordion items={faqItems.slice(0, 5)} />
        </div>
      </section>

      <SocialGallery posts={socialPosts} settings={settings} />

      <section className="section-pad bg-charcoal text-warm-white">
        <div className="container-page grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <EditorialImage image={settings.bookingImage} className="aspect-[4/5]" sizes="(min-width: 1024px) 40vw, 100vw" />
            <h2 className="section-heading mt-8">Ready to talk through the date?</h2>
            <p className="mt-5 text-warm-white/72">{settings.bookingResponseTime}</p>
          </div>
          <div className="bg-warm-white p-5 text-charcoal md:p-8">
            <Suspense fallback={<p>Loading form...</p>}>
              <BookingForm settings={settings} services={services} />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
