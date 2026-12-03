import { toFeedItem } from "../lib/toFeedItem";

export default defineEventHandler(async (event) => {
  const { locale } = getQuery(event) as { locale: string };
  const activeLocale = locale === "en" ? "en" : "fr";
  const prefix = activeLocale === "en" ? "/en" : "";

  const [projects, experiments, about, clients, articles] = await Promise.all([
    queryCollection(event, `projects_${activeLocale}`).all(),
    queryCollection(event, `experiments_${activeLocale}`).all(),
    queryCollection(event, `about_${activeLocale}`).all(),
    queryCollection(event, `clients_${activeLocale}`).all(),
    queryCollection(event, `articles_${activeLocale}`).all(),
  ]);

  const feed = [
    ...projects.map((p: any) => toFeedItem({ ...p, kind: "project" as const })),
    ...experiments.map((u: any) =>
      toFeedItem({ ...u, kind: "experiment" as const }),
    ),
    ...about.map((a: any) => toFeedItem({ ...a, kind: "about" as const })),
    ...clients.map((c: any) => toFeedItem({ ...c, kind: "client" as const })),
    ...articles.map((a: any) => toFeedItem({ ...a, kind: "article" as const })),
  ];

  const excludedKinds = ["about", "pinned"];

  return feed.map((post) => {
    const kind = post.kindFallback ?? post.kind;

    return {
      id: post.id,
      label: post.feed_title ?? post.title,
      suffix: post.slug,
      to: post.slug
        ? !excludedKinds.includes(kind)
          ? `${prefix}/${kind}s/${post.slug}`
          : `${prefix}/${post.slug}`
        : undefined,
    };
  });

  /* feed.map((post) => ({
      id: post.id,
      label: post.feed_title ?? post.title,
      suffix: post.slug,
      to: post.slug
        ? post.kind === "project" || post.kindFallback === "project"
          ? `/projects/${post.slug}`
          : post.kind === "experiment" || post.kindFallback === "experiment"
            ? `/updates/${post.slug}`
            : `/${post.slug}`
        : undefined,
    })) ?? [] */
});
