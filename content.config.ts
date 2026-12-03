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

type subCollectionName = (typeof subCollections)[number];

type CollectionSchema = Parameters<typeof defineCollection>[0]["schema"];

function buildPageCollection(
  include: string,
  prefix: string,
  schema: CollectionSchema,
) {
  return defineCollection({
    type: "page",
    source: { include, prefix },
    schema,
  });
}

function createLocalizedPair<K extends subCollectionName>(name: K) {
  const schema = contentRegistry[name].schema;

  return [
    [
      `${name}_fr`,
      buildPageCollection(`fr/${name}/**/*.md`, `/${name}`, schema),
    ],
    [
      `${name}_en`,
      buildPageCollection(`en/${name}/**/*.md`, `/en/${name}`, schema),
    ],
  ] as const;
}

const localizedSubCollections = Object.fromEntries(
  subCollections.flatMap((name) => createLocalizedPair(name)),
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
