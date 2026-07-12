import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({ name: "artistName", title: "Artist name", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "brandName", title: "Brand name", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "city", title: "City", type: "string" }),
    defineField({ name: "serviceArea", title: "Service area", type: "string" }),
    defineField({ name: "phone", title: "Phone", type: "string" }),
    defineField({ name: "email", title: "Email", type: "string" }),
    defineField({ name: "instagram", title: "Instagram URL", type: "url" }),
    defineField({ name: "instagramHandle", title: "Instagram handle", type: "string" }),
    defineField({ name: "tiktok", title: "TikTok URL", type: "url" }),
    defineField({ name: "whatsapp", title: "WhatsApp URL", type: "url" }),
    defineField({ name: "telegram", title: "Telegram URL", type: "url" }),
    defineField({ name: "currency", title: "Currency", type: "string" }),
    defineField({ name: "bookingResponseTime", title: "Booking response time", type: "string" }),
    defineField({ name: "studioAddress", title: "Studio address", type: "string" }),
    defineField({ name: "businessHours", title: "Business hours", type: "string" }),
    defineField({ name: "websiteCredit", title: "Website credit", type: "string" }),
    defineField({ name: "socialLinks", title: "Social links", type: "array", of: [{ type: "socialLink" }] }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "object",
      fields: [
        defineField({ name: "title", title: "Title", type: "string" }),
        defineField({ name: "description", title: "Description", type: "text" }),
        defineField({ name: "keywords", title: "Keywords", type: "array", of: [{ type: "string" }] })
      ]
    }),
    defineField({
      name: "hero",
      title: "Hero",
      type: "object",
      fields: [
        defineField({ name: "statement", title: "Statement", type: "string" }),
        defineField({ name: "subline", title: "Subline", type: "string" }),
        defineField({ name: "image", title: "Hero image", type: "portfolioImage" }),
        defineField({ name: "videoSrc", title: "Optional hero video URL", type: "url" }),
        defineField({ name: "poster", title: "Video poster", type: "portfolioImage" })
      ]
    }),
    defineField({ name: "bookingImage", title: "Booking image", type: "portfolioImage" }),
    defineField({ name: "artistPortrait", title: "Artist portrait", type: "portfolioImage" }),
    defineField({ name: "consentNotice", title: "Before/after consent notice", type: "text" })
  ],
  preview: {
    select: { title: "brandName", subtitle: "artistName" }
  }
});

export const portfolioCategory = defineType({
  name: "portfolioCategory",
  title: "Portfolio Category",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title" }, validation: (Rule) => Rule.required() }),
    defineField({ name: "description", title: "Description", type: "text" })
  ]
});

export const portfolioProject = defineType({
  name: "portfolioProject",
  title: "Portfolio Project",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title" }, validation: (Rule) => Rule.required() }),
    defineField({ name: "category", title: "Category", type: "reference", to: [{ type: "portfolioCategory" }] }),
    defineField({ name: "year", title: "Date or year", type: "string" }),
    defineField({ name: "client", title: "Client", type: "string" }),
    defineField({ name: "photographer", title: "Photographer", type: "string" }),
    defineField({ name: "hairStylist", title: "Hair stylist", type: "string" }),
    defineField({ name: "publication", title: "Publication", type: "string" }),
    defineField({ name: "description", title: "Description", type: "text" }),
    defineField({ name: "coverImage", title: "Cover image", type: "portfolioImage" }),
    defineField({ name: "images", title: "Images", type: "array", of: [{ type: "portfolioImage" }] }),
    defineField({ name: "featured", title: "Featured", type: "boolean", initialValue: false })
  ]
});

export const service = defineType({
  name: "service",
  title: "Service",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Name", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "name" }, validation: (Rule) => Rule.required() }),
    defineField({ name: "summary", title: "Summary", type: "text" }),
    defineField({ name: "description", title: "Description", type: "text" }),
    defineField({ name: "startingPrice", title: "Starting price", type: "string" }),
    defineField({ name: "duration", title: "Duration", type: "string" }),
    defineField({ name: "location", title: "Location", type: "string" }),
    defineField({ name: "includes", title: "What is included", type: "array", of: [{ type: "string" }] }),
    defineField({
      name: "addOns",
      title: "Add-ons",
      type: "array",
      of: [{ type: "object", fields: [defineField({ name: "name", type: "string" }), defineField({ name: "price", type: "string" })] }]
    }),
    defineField({ name: "preparation", title: "Preparation instructions", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "travelInfo", title: "Travel information", type: "text" }),
    defineField({ name: "image", title: "Service image", type: "portfolioImage" }),
    defineField({ name: "relatedPortfolioSlugs", title: "Related portfolio slugs", type: "array", of: [{ type: "string" }] })
  ]
});

export const testimonial = defineType({
  name: "testimonial",
  title: "Testimonial",
  type: "document",
  fields: [
    defineField({ name: "clientName", title: "Client name", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "serviceType", title: "Service type", type: "string" }),
    defineField({ name: "eventDate", title: "Event date", type: "string" }),
    defineField({ name: "projectType", title: "Project type", type: "string" }),
    defineField({ name: "quote", title: "Quote", type: "text", validation: (Rule) => Rule.required() }),
    defineField({ name: "image", title: "Client image", type: "portfolioImage" }),
    defineField({ name: "sourceUrl", title: "External review URL", type: "url" }),
    defineField({ name: "category", title: "Category", type: "string", options: { list: ["bridal", "event", "lesson", "editorial"] } }),
    defineField({ name: "featured", title: "Featured", type: "boolean", initialValue: false })
  ]
});

export const faqItem = defineType({
  name: "faqItem",
  title: "FAQ Item",
  type: "document",
  fields: [
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: ["Booking", "Bridal", "Services", "Travel", "Hygiene", "Payments", "Photography Permission", "Makeup Lessons"]
      }
    }),
    defineField({ name: "question", title: "Question", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "answer", title: "Answer", type: "text", validation: (Rule) => Rule.required() })
  ]
});

export const videoFeature = defineType({
  name: "videoFeature",
  title: "Video Feature",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "description", title: "Description", type: "text" }),
    defineField({ name: "videoUrl", title: "Video URL", type: "url" }),
    defineField({ name: "poster", title: "Poster image", type: "portfolioImage" }),
    defineField({ name: "captionsUrl", title: "Captions URL", type: "url" })
  ]
});

export const clientLogo = defineType({
  name: "clientLogo",
  title: "Client, Brand, or Collaborator",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Name", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "logo", title: "Logo", type: "portfolioImage" }),
    defineField({ name: "type", title: "Type", type: "string", options: { list: ["client", "brand", "production", "photographer"] } }),
    defineField({ name: "placeholder", title: "Placeholder/demo content", type: "boolean", initialValue: true })
  ]
});

export const publication = defineType({
  name: "publication",
  title: "Publication",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "url", title: "URL", type: "url" }),
    defineField({ name: "placeholder", title: "Placeholder/demo content", type: "boolean", initialValue: true })
  ]
});

export const trainingService = defineType({
  name: "trainingService",
  title: "Training Service",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title" }, validation: (Rule) => Rule.required() }),
    defineField({ name: "summary", title: "Summary", type: "text" }),
    defineField({ name: "duration", title: "Duration", type: "string" }),
    defineField({ name: "startingPrice", title: "Starting price", type: "string" }),
    defineField({ name: "location", title: "Location", type: "string" }),
    defineField({ name: "covers", title: "Lesson covers", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "image", title: "Image", type: "portfolioImage" })
  ]
});
