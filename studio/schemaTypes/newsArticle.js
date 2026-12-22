import { defineField, defineType } from "sanity";
import reservedSlugs from "./reservedSlugs.js";

const textHelp = "Separate paragraphs with a blank line. Use **bold**, *italic*, or [link text](https://example.com).";
const localizedCopy = (name, title, required = false) => defineField({
  name, title, type: "object",
  validation: required ? (Rule) => Rule.required() : undefined,
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: required ? (Rule) => Rule.required() : undefined }),
    defineField({ name: "summary", title: "Summary", description: "Shown on the homepage card and at the top of the article.", type: "text", rows: 3, validation: required ? (Rule) => Rule.required().max(600) : (Rule) => Rule.max(600) }),
    defineField({ name: "category", title: "Category", type: "string" }),
    defineField({ name: "imageAlt", title: "Cover image description", type: "string", validation: required ? (Rule) => Rule.required() : undefined }),
  ],
});

const sectionCopy = (name, title) => defineField({
  name, title, type: "object",
  fields: [
    defineField({ name: "heading", title: "Section heading", type: "string" }),
    defineField({ name: "body", title: "Text", type: "text", rows: 8, description: textHelp }),
    defineField({ name: "imageAlt", title: "Image description", type: "string" }),
    defineField({ name: "caption", title: "Image caption", type: "string" }),
    defineField({ name: "quote", title: "Quote", type: "text", rows: 3 }),
    defineField({ name: "bullets", title: "Bullet points", type: "array", of: [{ type: "string" }] }),
  ],
});

export const newsArticle = defineType({
  name: "newsArticle", title: "News articles", type: "document",
  description: "Publish a news article to add its homepage card and full article page automatically.",
  fields: [
    localizedCopy("en", "English", true),
    localizedCopy("ja", "Japanese (optional — English is used when untranslated)"),
    defineField({
      name: "slug", title: "Article URL", type: "slug",
      description: "Click Generate after entering the English title. Keep this unchanged after publishing so shared links continue working.",
      options: { source: "en.title", maxLength: 96 },
      validation: (Rule) => Rule.required().custom((value) => {
        if (!value?.current) return true;
        if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value.current)) return "Use lowercase letters, numbers and hyphens.";
        return reservedSlugs.includes(value.current) ? "This URL belongs to an existing website article. Choose a new URL." : true;
      }),
    }),
    defineField({ name: "publishedAt", title: "Publication date", type: "datetime", description: "Use the current or a past date. Future dates remain hidden until a subsequent website visit after that time; this is not the paid scheduled-publishing feature.", initialValue: () => new Date().toISOString(), validation: (Rule) => Rule.required() }),
    defineField({ name: "coverImage", title: "Cover image", type: "image", options: { hotspot: false }, validation: (Rule) => Rule.required().assetRequired() }),
    defineField({ name: "imageFit", title: "Cover image layout", type: "string", initialValue: "cover", options: { list: [{ title: "Fill image area (photos)", value: "cover" }, { title: "Show entire image (posters / logos)", value: "contain" }], layout: "radio" } }),
    defineField({
      name: "sections", title: "Article sections", type: "array",
      description: "Add and reorder sections. Each can contain text, one image, a quote and bullet points. Add another section for another image.",
      validation: (Rule) => Rule.required().min(1),
      of: [{
        type: "object", name: "newsSection", title: "Section",
        fields: [
          sectionCopy("en", "English"), sectionCopy("ja", "Japanese (optional)"),
          defineField({ name: "image", title: "Section image", type: "image" }),
        ],
        validation: (Rule) => Rule.custom((section) => {
          if (!section) return true;
          if (!section.en?.body?.trim() && !section.image?.asset && !section.en?.quote?.trim() && !section.en?.bullets?.length) return "Add English text, an image, a quote or bullet points.";
          if (section.image?.asset && !section.en?.imageAlt?.trim()) return "Add an English image description for accessibility.";
          return true;
        }),
        preview: { select: { title: "en.heading", subtitle: "en.body", media: "image" }, prepare: ({ title, subtitle, media }) => ({ title: title || "Article section", subtitle, media }) },
      }],
    }),
    defineField({ name: "video", title: "Optional video", type: "file", options: { accept: "video/mp4,video/webm" }, description: "Displayed after the summary. Compress large videos before uploading to conserve the Free plan storage and bandwidth." }),
    defineField({ name: "sourceUrl", title: "Original source link (optional)", type: "url", validation: (Rule) => Rule.uri({ scheme: ["https"] }) }),
  ],
  orderings: [{ title: "Publication date, newest first", name: "dateDesc", by: [{ field: "publishedAt", direction: "desc" }] }],
  preview: { select: { title: "en.title", subtitle: "publishedAt", media: "coverImage" } },
});
