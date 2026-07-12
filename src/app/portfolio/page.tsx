import type { Metadata } from "next";
import { Suspense } from "react";

import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { JsonLd } from "@/components/seo/JsonLd";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPortfolioCategories, getPortfolioImages, getSiteSettings } from "@/lib/content";
import { breadcrumbJsonLd, createMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return createMetadata({
    title: "Portfolio",
    description: "Explore bridal, beauty, editorial, event and natural makeup portfolio images.",
    path: "/portfolio",
    settings
  });
}

export default async function PortfolioPage() {
  const [settings, images, categories] = await Promise.all([getSiteSettings(), getPortfolioImages(), getPortfolioCategories()]);

  return (
    <>
      <section className="bg-ivory pt-32">
        <div className="container-page section-pad pb-12">
          <SectionHeading
            eyebrow="Portfolio"
            title="A large, filterable archive of faces, light and finish."
            intro="Browse by category, open images in an accessible lightbox, and use the project pages for credits and full stories."
          />
        </div>
      </section>
      <section className="pb-24">
        <div className="container-page">
          <Suspense fallback={<p>Loading portfolio...</p>}>
            <PortfolioGrid images={images} categories={categories} />
          </Suspense>
        </div>
      </section>
      <JsonLd data={breadcrumbJsonLd([{ name: settings.brandName, path: "/" }, { name: "Portfolio", path: "/portfolio" }])} />
    </>
  );
}
