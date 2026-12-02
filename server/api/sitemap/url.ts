import { Collections } from "@nuxt/content";

/**
 * Récupère toutes les entrées des collections Nuxt Content pour les importer dans la sitemap automatiquement (évite de tout rentrer à la main)
 */
const collectionNames: (keyof Collections)[] = [
  "content_fr", "content_en",
  "projects_fr", "projects_en",
  "experiments_fr", "experiments_en",
  "about_fr", "about_en",
  "clients_fr", "clients_en",
  "services_fr", "services_en",
  "landing_fr", "landing_en",
  "articles_fr", "articles_en",
];

export default defineSitemapEventHandler(async (event) => {
  const docs = await Promise.all(
    collectionNames.map((name) => queryCollection(event, name).all()),
  );

  return docs.flat().map((doc) => ({
    loc: doc.path,
    lastmod: (doc as any).updated_at || new Date().toISOString(),
  }));
});
