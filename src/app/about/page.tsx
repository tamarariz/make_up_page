import type { Metadata } from "next";
import Link from "next/link";

import { ClientLogoList } from "@/components/sections/ClientLogoList";
import { JsonLd } from "@/components/seo/JsonLd";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { getClientLogos, getPortfolioImages, getPublications, getSiteSettings } from "@/lib/content";
import { breadcrumbJsonLd, createMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return createMetadata({
    title: "About",
    description: "Artist story, makeup philosophy, experience placeholders, clients and behind-the-scenes imagery.",
    path: "/about",
    settings
  });
}

export default async function AboutPage() {
  const [settings, clients, publications, images] = await Promise.all([getSiteSettings(), getClientLogos(), getPublications(), getPortfolioImages()]);

  return (
    <>
      <section className="container-page grid gap-10 pt-32 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <EditorialImage image={settings.artistPortrait} className="aspect-[4/5]" sizes="(min-width: 1024px) 42vw, 100vw" priority />
        <div>
          <p className="eyebrow">About</p>
          <h1 className="section-heading mt-4">Makeup as a conversation between skin, style and occasion.</h1>
          <p className="subheading mt-6">
            {settings.artistName} is the editable artist profile for this site. Replace this sample story with real training, experience, collaborators and the personal details clients should know before booking.
          </p>
          <blockquote className="mt-8 border-l border-rosewood pl-5 font-serif text-3xl leading-tight">
            &ldquo;The goal is never to cover someone up. It is to make the finish feel intentional, balanced and personal.&rdquo;
          </blockquote>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/portfolio" className="button-base button-dark focus-ring">View Portfolio</Link>
            <Link href="/contact" className="button-base button-outline focus-ring">Book</Link>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid gap-10 lg:grid-cols-3">
          {[
            ["Philosophy", "Thoughtful makeup designed around the client's features, wardrobe, setting and comfort level."],
            ["Experience", "Use this editable area for real professional experience, education and certifications."],
            ["Collaboration", "Add selected photographers, production teams, bridal planners or publications when credentials are verified."]
          ].map(([title, text]) => (
            <article key={title} className="border-t border-charcoal/10 pt-5">
              <h2 className="font-serif text-4xl">{title}</h2>
              <p className="mt-4 leading-7 text-ink-soft">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="pb-8">
        <div className="container-page grid gap-3 md:grid-cols-5">
          {images.slice(8, 13).map((image, index) => (
            <EditorialImage key={image.id} image={image} className={index === 1 ? "aspect-[5/4] md:col-span-2" : "aspect-[4/5]"} sizes="(min-width: 1024px) 25vw, 100vw" />
          ))}
        </div>
      </section>

      <ClientLogoList clients={clients} publications={publications} />
      <JsonLd data={breadcrumbJsonLd([{ name: settings.brandName, path: "/" }, { name: "About", path: "/about" }])} />
    </>
  );
}
