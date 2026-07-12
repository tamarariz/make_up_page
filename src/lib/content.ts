import {
  beforeAfterItems,
  clientLogos,
  faqItems,
  portfolioCategories,
  portfolioImages,
  portfolioProjects,
  publications,
  services,
  siteSettings,
  socialPosts,
  testimonials,
  trainingServices,
  videoFeatures
} from "@/data";
import { sanityClient } from "@/sanity/client";
import {
  clientLogosQuery,
  faqItemsQuery,
  portfolioCategoriesQuery,
  portfolioProjectsQuery,
  publicationsQuery,
  servicesQuery,
  siteSettingsQuery,
  testimonialsQuery,
  trainingServicesQuery,
  videoFeaturesQuery
} from "@/sanity/queries";
import type {
  ClientLogo,
  FAQItem,
  PortfolioCategory,
  PortfolioImage,
  PortfolioProject,
  Publication,
  Service,
  SiteSettings,
  Testimonial,
  TrainingService,
  VideoFeature
} from "@/types/content";

async function fetchOrFallback<T>(query: string, fallback: T): Promise<T> {
  if (!sanityClient) {
    return fallback;
  }

  try {
    const value = await sanityClient.fetch<T | null>(query, {}, { next: { revalidate: 60 } });
    if (!value || (Array.isArray(value) && value.length === 0)) {
      return fallback;
    }
    return value;
  } catch {
    return fallback;
  }
}

export async function getSiteSettings(): Promise<SiteSettings> {
  return fetchOrFallback<SiteSettings>(siteSettingsQuery, siteSettings);
}

export async function getPortfolioCategories(): Promise<PortfolioCategory[]> {
  return fetchOrFallback<PortfolioCategory[]>(portfolioCategoriesQuery, portfolioCategories);
}

export async function getPortfolioProjects(): Promise<PortfolioProject[]> {
  return fetchOrFallback<PortfolioProject[]>(portfolioProjectsQuery, portfolioProjects);
}

export async function getPortfolioImages(): Promise<PortfolioImage[]> {
  const projects = await getPortfolioProjects();
  return projects.length ? projects.flatMap((project) => project.images) : portfolioImages;
}

export async function getServices(): Promise<Service[]> {
  return fetchOrFallback<Service[]>(servicesQuery, services);
}

export async function getTrainingServices(): Promise<TrainingService[]> {
  return fetchOrFallback<TrainingService[]>(trainingServicesQuery, trainingServices);
}

export async function getTestimonials(): Promise<Testimonial[]> {
  return fetchOrFallback<Testimonial[]>(testimonialsQuery, testimonials);
}

export async function getFAQItems(): Promise<FAQItem[]> {
  return fetchOrFallback<FAQItem[]>(faqItemsQuery, faqItems);
}

export async function getVideoFeatures(): Promise<VideoFeature[]> {
  return fetchOrFallback<VideoFeature[]>(videoFeaturesQuery, videoFeatures);
}

export async function getClientLogos(): Promise<ClientLogo[]> {
  return fetchOrFallback<ClientLogo[]>(clientLogosQuery, clientLogos);
}

export async function getPublications(): Promise<Publication[]> {
  return fetchOrFallback<Publication[]>(publicationsQuery, publications);
}

export async function getSocialPosts() {
  return socialPosts;
}

export async function getBeforeAfterItems() {
  return beforeAfterItems;
}

export async function getProjectBySlug(slug: string) {
  const projects = await getPortfolioProjects();
  return projects.find((project) => project.slug === slug);
}

export async function getServiceBySlug(slug: string) {
  const allServices = await getServices();
  return allServices.find((service) => service.slug === slug);
}
