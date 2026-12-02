import { defineContentConfig, defineCollection } from "@nuxt/content";
import { contentRegistry } from "./lib/schemas/registry";

const subCollections = [
  "projects",
  "experiments",
  "about",
  "clients",
  "services",
  "landing",
  "articles",
] as const;

const localizedSubCollections = Object.fromEntries(
  subCollections.flatMap((name) => [
    [
      `${name}_fr`,
      defineCollection({
        type: "page",
        source: {
          include: `fr/${name}/**/*.md`,
          prefix: `/${name}`, // génère /articles/mon-slug
        },
        schema: contentRegistry[name].schema,
      }),
    ],
    [
      `${name}_en`,
      defineCollection({
        type: "page",
        source: {
          include: `en/${name}/**/*.md`,
          prefix: `/${name}`, // génère /en/articles/mon-slug
        },
        schema: contentRegistry[name].schema,
      }),
    ],
  ]),
);

export default defineContentConfig({
  collections: {
    content_fr: defineCollection({
      type: "page",
      source: {
        include: "fr/**/*.md",
        exclude: subCollections.map((c) => `fr/${c}/**`),
        prefix: "", // Chaîne vide pour générer /legal-notices et les autres (évite //legal-notices)
      },
      schema: contentRegistry.content.schema,
    }),
    content_en: defineCollection({
      type: "page",
      source: {
        include: "en/**/*.md",
        exclude: subCollections.map((c) => `en/${c}/**`),
        prefix: "/en", // /en/legal-notices
      },
      schema: contentRegistry.content.schema,
    }),
    ...localizedSubCollections,
  },
});
