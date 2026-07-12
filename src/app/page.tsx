import { HomePage } from "@/components/home/HomePage";
import {
  getBeforeAfterItems,
  getClientLogos,
  getFAQItems,
  getPortfolioImages,
  getPortfolioProjects,
  getPublications,
  getServices,
  getSiteSettings,
  getSocialPosts,
  getTestimonials,
  getTrainingServices,
  getVideoFeatures
} from "@/lib/content";

export default async function Page() {
  const [settings, images, projects, services, testimonials, faqItems, videos, beforeAfter, clients, publications, socialPosts, lessons] =
    await Promise.all([
      getSiteSettings(),
      getPortfolioImages(),
      getPortfolioProjects(),
      getServices(),
      getTestimonials(),
      getFAQItems(),
      getVideoFeatures(),
      getBeforeAfterItems(),
      getClientLogos(),
      getPublications(),
      getSocialPosts(),
      getTrainingServices()
    ]);

  return (
    <HomePage
      settings={settings}
      featuredImages={images.filter((image) => image.featured).slice(0, 12)}
      projects={projects}
      services={services}
      testimonials={testimonials}
      faqItems={faqItems}
      video={videos[0]}
      beforeAfter={beforeAfter}
      clients={clients}
      publications={publications}
      socialPosts={socialPosts}
      lessons={lessons}
    />
  );
}
