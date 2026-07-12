export const siteSettingsQuery = `*[_type == "siteSettings"][0]`;

export const portfolioCategoriesQuery = `*[_type == "portfolioCategory"] | order(title asc) {
  _id,
  title,
  "slug": slug.current,
  description
}`;

export const portfolioProjectsQuery = `*[_type == "portfolioProject"] | order(featured desc, year desc, title asc) {
  _id,
  title,
  "slug": slug.current,
  "category": category->slug.current,
  year,
  client,
  photographer,
  hairStylist,
  publication,
  description,
  featured,
  "coverImage": coverImage{
    "id": _key,
    alt,
    "src": asset->url,
    "width": asset->metadata.dimensions.width,
    "height": asset->metadata.dimensions.height,
    photographerCredit,
    focalPoint,
    featured
  },
  "images": images[]{
    "id": _key,
    title,
    alt,
    "src": asset->url,
    "width": asset->metadata.dimensions.width,
    "height": asset->metadata.dimensions.height,
    photographerCredit,
    credit,
    focalPoint,
    featured
  }
}`;

export const servicesQuery = `*[_type == "service"] | order(orderRank asc, name asc)`;
export const trainingServicesQuery = `*[_type == "trainingService"] | order(orderRank asc, title asc)`;
export const testimonialsQuery = `*[_type == "testimonial"] | order(featured desc, _createdAt desc)`;
export const faqItemsQuery = `*[_type == "faqItem"] | order(category asc, _createdAt asc)`;
export const videoFeaturesQuery = `*[_type == "videoFeature"] | order(_createdAt desc)`;
export const clientLogosQuery = `*[_type == "clientLogo"] | order(type asc, name asc)`;
export const publicationsQuery = `*[_type == "publication"] | order(title asc)`;
