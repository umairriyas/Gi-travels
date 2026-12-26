import { defineField, defineType } from "sanity";

export const banner = defineType({
  name: "banner",
  title: "Banner",
  type: "document",
  fields: [
    defineField({ name: "isActive", title: "Is Active", type: "boolean", initialValue: true }),
    defineField({ name: "displayOrder", title: "Display Order", type: "number", initialValue: 1 }),
    defineField({ name: "subtitle", title: "Subtitle / Departure Date", type: "string" }),
    defineField({ name: "title", title: "Title", type: "string" }),
    defineField({ name: "description", title: "Description", type: "text", rows: 3 }),
    defineField({ name: "buttonText", title: "Button Text", type: "string" }),
    defineField({ name: "buttonLink", title: "Button Link", type: "string" }),
    defineField({
      name: "backgroundColor",
      title: "Background Color Class",
      type: "string",
      description: "e.g. bg-emerald-900, bg-slate-900",
      initialValue: "bg-emerald-900",
    }),
    defineField({
      name: "textColor",
      title: "Text Color Class",
      type: "string",
      description: "e.g. text-white",
      initialValue: "text-white",
    }),
    defineField({ name: "backgroundImage", title: "Background Image", type: "image", options: { hotspot: true } }),
    defineField({ name: "productImage", title: "Main Featured Image", type: "image", options: { hotspot: true } }),
    defineField({ name: "decorativeImage", title: "Decorative Badge / Emblem", type: "image" }),
  ],
});