import { defineSitemapEventHandler } from "#sitemap/server";
import { Collections } from "@nuxt/content";

/**
 * Récupère toutes les entrées des collections Nuxt Content pour les importer dans la sitemap automatiquement (évite de tout rentrer à la main)
 */
const frCollections: (keyof Collections)[] = [
  "content_fr",
  "projects_fr",
  "experiments_fr",
  "about_fr",
  "clients_fr",
  "services_fr",
  "landing_fr",
  "articles_fr",
];

const enCollections: (keyof Collections)[] = [
  "content_en",
  "projects_en",
  "experiments_en",
  "about_en",
  "clients_en",
  "services_en",
  "landing_en",
  "articles_en",
];

export default defineSitemapEventHandler(async (event) => {
  const [frDocs, enDocs] = await Promise.all([
    Promise.all(frCollections.map((name) => queryCollection(event, name).all())),
    Promise.all(enCollections.map((name) => queryCollection(event, name).all()))
  ]);

  const frUrls = frDocs
    .flat()
    .filter((doc) => doc.path && !doc.path.startsWith("/en"))
    .map((doc) => ({
      loc: doc.path.replace(/^\/fr(\/|$)/, "/"),
      lastmod: (doc as any).updated_at || new Date().toISOString(),
    }));

  const enUrls = enDocs
    .flat()
    .filter((doc) => doc.path && !doc.path.startsWith("/fr"))
    .map((doc) => ({
      loc: doc.path.startsWith("/en") ? doc.path : `/en${doc.path}`,
      lastmod: (doc as any).updated_at || new Date().toISOString(),
    }));

  return [...frUrls, ...enUrls];
});
