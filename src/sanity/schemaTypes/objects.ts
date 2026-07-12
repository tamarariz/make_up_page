import { defineField, defineType } from "sanity";

export const focalPoint = defineType({
  name: "focalPoint",
  title: "Focal Point",
  type: "object",
  fields: [
    defineField({ name: "x", title: "X percentage", type: "number", validation: (Rule) => Rule.min(0).max(100) }),
    defineField({ name: "y", title: "Y percentage", type: "number", validation: (Rule) => Rule.min(0).max(100) })
  ]
});

export const portfolioImage = defineType({
  name: "portfolioImage",
  title: "Portfolio Image",
  type: "image",
  options: {
    hotspot: true
  },
  fields: [
    defineField({ name: "title", title: "Title", type: "string" }),
    defineField({ name: "alt", title: "Alt text", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "photographerCredit", title: "Photographer credit", type: "string" }),
    defineField({ name: "credit", title: "Additional credit", type: "string" }),
    defineField({ name: "featured", title: "Featured image", type: "boolean", initialValue: false }),
    defineField({ name: "permissionDocumented", title: "Client permission documented", type: "boolean", initialValue: false }),
    defineField({ name: "focalPoint", title: "Manual focal point", type: "focalPoint" })
  ]
});

export const socialLink = defineType({
  name: "socialLink",
  title: "Social Link",
  type: "object",
  fields: [
    defineField({ name: "label", title: "Label", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "href", title: "URL", type: "url", validation: (Rule) => Rule.required() })
  ]
});
