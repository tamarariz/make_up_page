import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/seo/JsonLd";
import { ServiceDetails } from "@/components/services/ServiceDetails";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { getPortfolioProjects, getServiceBySlug, getServices, getSiteSettings } from "@/lib/content";
import { breadcrumbJsonLd, createMetadata, serviceJsonLd } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const [settings, service] = await Promise.all([getSiteSettings(), getServiceBySlug(slug)]);
  if (!service) {
    return {};
  }

  return createMetadata({
    title: service.name,
    description: service.summary,
    path: `/services/${service.slug}`,
    image: service.image.src,
    settings
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const [settings, service, projects] = await Promise.all([getSiteSettings(), getServiceBySlug(slug), getPortfolioProjects()]);

  if (!service) {
    notFound();
  }

  const related = projects.filter((project) => service.relatedPortfolioSlugs.includes(project.slug));

  return (
    <>
      <section className="container-page pt-32">
        <ServiceDetails service={service} />
      </section>
      <section className="section-pad">
        <div className="container-page grid gap-10">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">Related work</p>
              <h2 className="section-heading mt-4">See the service in context.</h2>
            </div>
            <Link href="/portfolio" className="button-base button-outline focus-ring">
              Full Portfolio
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {related.map((project) => (
              <Link key={project.slug} href={`/portfolio/${project.slug}`} className="group focus-ring">
                <EditorialImage image={project.coverImage} className="aspect-[4/5]" sizes="(min-width: 1024px) 33vw, 100vw" />
                <h3 className="mt-3 font-serif text-3xl">{project.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: settings.brandName, path: "/" },
          { name: "Services", path: "/services" },
          { name: service.name, path: `/services/${service.slug}` }
        ])}
      />
      <JsonLd data={serviceJsonLd(settings, service.name, service.summary)} />
    </>
  );
}
