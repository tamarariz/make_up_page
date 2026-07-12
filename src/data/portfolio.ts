import { makeRemoteImage } from "@/data/image-bank";
import type { PortfolioCategory, PortfolioImage, PortfolioProject } from "@/types/content";

export const portfolioCategories: PortfolioCategory[] = [
  { id: "all", title: "All", slug: "all" },
  { id: "bridal", title: "Bridal", slug: "bridal" },
  { id: "beauty", title: "Beauty", slug: "beauty" },
  { id: "editorial", title: "Editorial", slug: "editorial" },
  { id: "red-carpet", title: "Red Carpet", slug: "red-carpet" },
  { id: "events", title: "Events", slug: "events" },
  { id: "natural", title: "Natural Makeup", slug: "natural-makeup" },
  { id: "creative", title: "Creative Makeup", slug: "creative-makeup" },
  { id: "hair", title: "Hair", slug: "hair" },
  { id: "grooming", title: "Grooming", slug: "grooming" },
  { id: "before-after", title: "Before and After", slug: "before-and-after" }
];

const projectMeta = [
  ["quiet-radiance", "Quiet Radiance", "bridal"],
  ["studio-skin", "Studio Skin", "beauty"],
  ["soft-power", "Soft Power", "editorial"],
  ["evening-architecture", "Evening Architecture", "red-carpet"],
  ["garden-vows", "Garden Vows", "bridal"],
  ["clean-lines", "Clean Lines", "natural-makeup"],
  ["after-dark", "After Dark", "events"],
  ["chrome-and-rose", "Chrome and Rose", "creative-makeup"],
  ["polished-grooming", "Polished Grooming", "grooming"]
] as const;

const categoryTitle = (slug: string) =>
  portfolioCategories.find((category) => category.slug === slug)?.title || "Beauty";

const imageFor = (projectSlug: string, projectTitle: string, category: string, index: number): PortfolioImage => ({
  ...makeRemoteImage(
    `${projectSlug}-${index}`,
    index + projectMeta.findIndex(([slug]) => slug === projectSlug) * 4,
    `${projectTitle} makeup look ${index + 1}`,
    category,
    projectSlug
  ),
  title: `${projectTitle} ${index + 1}`,
  projectTitle,
  credit: "Demo image. Replace with commissioned photography credit."
});

export const portfolioProjects: PortfolioProject[] = projectMeta.map(([slug, title, category], projectIndex) => {
  const images = Array.from({ length: projectIndex % 3 === 0 ? 5 : 4 }, (_, imageIndex) =>
    imageFor(slug, title, category, imageIndex)
  );

  return {
    id: slug,
    title,
    slug,
    category,
    year: "20XX",
    client: "Client placeholder",
    photographer: "Photographer credit placeholder",
    hairStylist: projectIndex % 2 === 0 ? "Hair stylist placeholder" : undefined,
    publication: projectIndex % 3 === 0 ? "Publication placeholder" : undefined,
    description: `A sample ${categoryTitle(category).toLowerCase()} story showing how portfolio projects can combine mood, credits, and mixed image proportions without changing page components.`,
    coverImage: images[0],
    images,
    featured: projectIndex < 6
  };
});

export const portfolioImages: PortfolioImage[] = [
  ...portfolioProjects.flatMap((project) => project.images),
  ...Array.from({ length: 8 }, (_, index) => {
    const category = portfolioCategories[(index % (portfolioCategories.length - 1)) + 1].slug;
    return {
      ...makeRemoteImage(
        `archive-${index + 1}`,
        index + 27,
        `Archive portfolio makeup placeholder ${index + 1}`,
        category,
        "studio-skin"
      ),
      title: `Archive Study ${index + 1}`,
      projectTitle: "Archive Studies",
      credit: "Demo image. Replace with photographer credit."
    };
  })
];
