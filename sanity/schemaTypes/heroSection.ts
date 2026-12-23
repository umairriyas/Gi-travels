import { defineField, defineType } from "sanity";

export const heroSection = defineType({
  name: "heroSection",
  title: "Hero Section",
  type: "document",
  fields: [
    defineField({
      name: "slides",
      title: "Slides",
      type: "array",
      description: "Up to 3 slides. Each slide shows a full-bleed image with centered text.",
      of: [
        {
          type: "object",
          name: "heroSlide",
          title: "Hero Slide",
          fields: [
            defineField({
              name: "image",
              title: "Background Image",
              type: "image",
              options: { hotspot: true },
              validation: (Rule) => Rule.required(),
              fields: [
                defineField({
                  name: "alt",
                  title: "Alt Text",
                  type: "string",
                  description: "Describe the image for screen readers and SEO.",
                  validation: (Rule) => Rule.required(),
                }),
              ],
            }),
            defineField({
              name: "eyebrow",
              title: "Eyebrow Text",
              type: "string",
              description: "Small text above the headline, e.g. 'Trusted Hajj & Umrah Partner'.",
            }),
            defineField({
              name: "headline",
              title: "Headline",
              type: "string",
              validation: (Rule) => Rule.required().max(80),
            }),
            defineField({
              name: "subheadline",
              title: "Subheadline",
              type: "text",
              rows: 3,
              validation: (Rule) => Rule.max(240),
            }),
            defineField({
              name: "ctaText",
              title: "CTA Button Text",
              type: "string",
              description: "e.g. 'View Packages'. Leave empty to hide the button.",
            }),
            defineField({
              name: "ctaLink",
              title: "CTA Button Link",
              type: "string",
              description: "e.g. '/packages' or '/umrah'.",
            }),
          ],
          preview: {
            select: {
              title: "headline",
              subtitle: "eyebrow",
              media: "image",
            },
          },
        },
      ],
      validation: (Rule) => Rule.min(1).max(3),
    }),
  ],
  preview: {
    select: { title: "slides.0.headline" },
    prepare({ title }) {
      return { title: title || "Hero Section" };
    },
  },
});