import { defineField, defineType } from "sanity";

export const packageType = defineType({
  name: "package",
  title: "Pilgrimage Packages",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Package Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "type",
      title: "Package Type",
      type: "string",
      options: {
        list: [
          { title: "Umrah", value: "Umrah" },
          { title: "Hajj", value: "Hajj" },
        ],
        layout: "radio",
      },
      initialValue: "Umrah",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "duration",
      title: "Duration (e.g. 10 Days)",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "departure",
      title: "Departure Date / Period",
      type: "string",
      description: "e.g. September 1st Week or June 2027",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "price",
      title: "Starting Price (Optional)",
      type: "string",
      description: "Leave empty to show 'Contact for Price'",
    }),
    defineField({
      name: "image",
      title: "Package Image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "includedServices",
      title: "Included Services",
      type: "array",
      of: [{ type: "string" }],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "featured",
      title: "Show on Homepage",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "displayOrder",
      title: "Display Order",
      type: "number",
      initialValue: 1,
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "duration",
      media: "image",
    },
  },
});