import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/seo/JsonLd";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPortfolioProjects, getProjectBySlug, getSiteSettings } from "@/lib/content";
import { breadcrumbJsonLd, createMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const projects = await getPortfolioProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const [settings, project] = await Promise.all([getSiteSettings(), getProjectBySlug(slug)]);
  if (!project) {
    return {};
  }
  return createMetadata({
    title: project.title,
    description: project.description,
    path: `/portfolio/${project.slug}`,
    image: project.coverImage.src,
    settings
  });
}

export default async function PortfolioProjectPage({ params }: Props) {
  const { slug } = await params;
  const [settings, projects] = await Promise.all([getSiteSettings(), getPortfolioProjects()]);
  const index = projects.findIndex((project) => project.slug === slug);
  const project = projects[index];

  if (!project) {
    notFound();
  }

  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const related = projects.filter((item) => item.slug !== project.slug && item.category === project.category).slice(0, 3);

  return (
    <>
      <article className="pt-[var(--header-height)]">
        <header className="container-page grid gap-10 py-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="eyebrow">{project.category}</p>
            <h1 className="section-heading mt-4">{project.title}</h1>
            <p className="subheading mt-5">{project.description}</p>
          </div>
          <dl className="grid gap-4 border-y border-charcoal/10 py-5 text-sm md:grid-cols-2">
            {[
              ["Year", project.year],
              ["Client", project.client],
              ["Photographer", project.photographer],
              ["Hair stylist", project.hairStylist],
              ["Publication", project.publication]
            ].map(([label, value]) =>
              value ? (
                <div key={label}>
                  <dt className="font-bold uppercase tracking-[0.12em] text-ink-soft">{label}</dt>
                  <dd className="mt-1">{value}</dd>
                </div>
              ) : null
            )}
          </dl>
        </header>

        <div className="container-page grid gap-3 pb-20 md:grid-cols-6">
          {project.images.map((image, imageIndex) => (
            <div key={image.id} className={`image-frame ${imageIndex % 5 === 0 ? "md:col-span-4" : imageIndex % 3 === 0 ? "md:col-span-3" : "md:col-span-2"}`}>
              <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(min-width: 1024px) 50vw, 100vw" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>

        <nav className="container-page grid gap-4 border-y border-charcoal/10 py-8 md:grid-cols-2" aria-label="Project navigation">
          <Link href={`/portfolio/${previous.slug}`} className="focus-ring grid gap-2">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-ink-soft">Previous project</span>
            <span className="font-serif text-3xl">{previous.title}</span>
          </Link>
          <Link href={`/portfolio/${next.slug}`} className="focus-ring grid gap-2 md:text-right">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-ink-soft">Next project</span>
            <span className="font-serif text-3xl">{next.title}</span>
          </Link>
        </nav>

        <section className="section-pad">
          <div className="container-page grid gap-10">
            <SectionHeading eyebrow="Related" title="More from this direction." />
            <div className="grid gap-6 md:grid-cols-3">
              {(related.length ? related : projects.filter((item) => item.slug !== project.slug).slice(0, 3)).map((item) => (
                <Link key={item.slug} href={`/portfolio/${item.slug}`} className="group focus-ring">
                  <span className="image-frame block aspect-[4/5]">
                    <Image src={item.coverImage.src} alt={item.coverImage.alt} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
                  </span>
                  <span className="mt-3 block font-serif text-3xl">{item.title}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-charcoal py-16 text-warm-white">
          <div className="container-narrow text-center">
            <h2 className="font-serif text-5xl">Want a look built around your occasion?</h2>
            <Link href="/contact" className="button-base mt-8 bg-warm-white px-5 text-charcoal hover:bg-taupe focus-ring">
              Book an Appointment
            </Link>
          </div>
        </section>
      </article>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: settings.brandName, path: "/" },
          { name: "Portfolio", path: "/portfolio" },
          { name: project.title, path: `/portfolio/${project.slug}` }
        ])}
      />
    </>
  );
}
