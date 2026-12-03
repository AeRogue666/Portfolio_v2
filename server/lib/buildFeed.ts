import { Locale } from "~/types/i18n";
import { toFeedItem } from "./toFeedItem";

export async function buildFeed(event: any, locale: Locale) {
  const [projects, experiments, about, clients, articles] = await Promise.all([
    queryCollection(event, `projects_${locale}`).all(),
    queryCollection(event, `experiments_${locale}`).all(),
    queryCollection(event, `about_${locale}`).all(),
    queryCollection(event, `clients_${locale}`).all(),
    queryCollection(event, `articles_${locale}`).all(),
  ]);

  let feed = [
    ...projects.map((p: any) => toFeedItem({ ...p, kind: "project" as const })),
    ...experiments.map((u: any) =>
      toFeedItem({ ...u, kind: "experiment" as const }),
    ),
    ...about.map((a: any) => toFeedItem({ ...a, kind: "about" as const })),
    ...clients.map((c: any) => toFeedItem({ ...c, kind: "client" as const })),
    ...articles.map((a: any) => toFeedItem({ ...a, kind: "article" as const })),
  ];

  return feed;
}
