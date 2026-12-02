import type { FeedKind } from "@/types/feed";
import type { FeedSortValue } from "../types/feedFilters";
import { toFeedItem } from "../../server/lib/toFeedItem";

interface UseFeedOptions {
  limit?: number;
}

export function useFeed(options?: UseFeedOptions) {
  const route = useRoute();
  const router = useRouter();
  const { locale } = useI18n();

  const limit = options?.limit ?? 10;
  // offset = ref<number>(0);

  /* ======
      Pagination synchronisée avec l'URL (?page=2)
    ====== */
  const page = computed<number>({
    get: () => {
      const p = Number(route.query.page);
      return Number.isInteger(p) && p >= 1 ? p : 1;
    },
    set: (newPage: number) => {
      router.push({
        query: {
          ...route.query,
          page: newPage > 1 ? String(newPage) : undefined,
        },
      });
    },
  });

  const offset = computed(() => (page.value - 1) * limit);

  /* ======
      Récupérer les filtres depuis l'URL
    ====== */
  const selectedTags = computed<string[]>(() => {
    const tags = route.query.tags;
    if (!tags) return [];

    if (typeof tags === "string") {
      return tags.split(",").filter((tag) => tag.trim() !== "");
    }

    if (Array.isArray(tags)) {
      return tags
        .filter((tag): tag is string => typeof tag === "string")
        .filter((tag) => tag.trim() !== "");
    }

    return [];
  });

  // Kinds sélectionnés depuis l'URL (?kinds=project,experiment)
  const VALID_KINDS: FeedKind[] = [
    "project",
    "experiment",
    "about",
    "pinned",
    "client",
    "note",
    "read",
    "talk",
    "job",
    "article"
  ];
  const selectedKinds = computed<FeedKind[]>(() => {
    const kinds = route.query.kinds;
    const raw =
      typeof kinds === "string"
        ? kinds.split(",")
        : Array.isArray(kinds)
          ? kinds.filter((k): k is string => typeof k === "string")
          : [];
    return raw
      .map((k) => k.trim())
      .filter((k): k is FeedKind => VALID_KINDS.includes(k as FeedKind));
  });

  const sortBy = computed<FeedSortValue>(() => {
    const sort = route.query.sort;
    const sortStr = typeof sort === "string" ? sort : undefined;
    if (
      sortStr &&
      ["recent", "oldest", "alpha", "alpha-desc"].includes(sortStr)
    ) {
      return sortStr as FeedSortValue;
    }
    return "recent";
  });

  /**
   * Récupération des contenus
   */

  const feedKey = computed(
    () =>
      `feed-${locale.value}:${limit}-${selectedTags.value.join(",")}-${selectedKinds.value.join(",")}-${sortBy.value}`,
  ); // -${offset.value} après locale.value

  const { data, status, error, refresh } = useAsyncData(
    feedKey,
    async () => {
      const [projects, experiments, about, clients, articles] = await Promise.all([
        useLocalizedCollection("projects").where("locale", "=", locale.value).all(),
        useLocalizedCollection("experiments").where("locale", "=", locale.value).all(),
        useLocalizedCollection("about").where("locale", "=", locale.value).all(),
        useLocalizedCollection("clients").where("locale", "=", locale.value).all(),
        useLocalizedCollection("articles").where("locale", "=", locale.value).all(),
      ]);

      let feed = [
        ...projects.map((p: any) =>
          toFeedItem({ ...p, kind: "project" as const }),
        ),
        ...experiments.map((u: any) =>
          toFeedItem({ ...u, kind: "experiment" as const }),
        ),
        ...about.map((a: any) => toFeedItem({ ...a, kind: "about" as const })),
        ...clients.map((c: any) =>
          toFeedItem({ ...c, kind: "client" as const }),
        ),
        ...articles.map((a: any) =>
          toFeedItem({ ...a, kind: "article" as const })
        )
      ];

      console.log({
        projects: projects.length,
        experiments: experiments.length,
        about: about.length,
        clients: clients.length,
        articles: articles.length,
      });

      return feed;
    },
    {
      watch: [locale],
    },
  );

  /**
   * Filtrage des contenus
   */
  const filteredItems = computed(() => {
    let items = [...(data.value ?? [])];

    if (selectedKinds.value.length) {
      items = items.filter((item) => selectedKinds.value.includes(item.kind));
    }

    if (selectedTags.value.length) {
      items = items.filter((item) =>
        selectedTags.value.every((tag) => item.tags?.includes(tag)),
      );
    }

    items.sort((a, b) => {
      if (a.kind === "pinned" && b.kind !== "pinned") return -1;
      if (a.kind !== "pinned" && b.kind === "pinned") return 1;

      // Tri
      switch (sortBy.value) {
        case "oldest":
          return new Date(a.created_at).getTime() -
            new Date(b.created_at).getTime();
        case "alpha":
          return (a.title ?? "").localeCompare(b.title ?? "");
        case "alpha-desc":
          return (b.title ?? "").localeCompare(a.title ?? "");
        default:
          return new Date(b.created_at).getTime() -
            new Date(a.created_at).getTime();
      }
    });

    return items;
  });

  /**
   * Pagination
   */
  const paginatedItems = computed(() =>
    filteredItems.value.slice(offset.value, offset.value + limit),
  );

  const total = computed(() => filteredItems.value.length);
  const totalPages = computed(() => Math.max(1, Math.ceil(total.value / limit)));
  /* const hasMore = computed(
    () => paginatedItems.value.length < filteredItems.value.length,
  ); */
  const availableTags = computed(() => {
    const tags = new Set<string>();

    data.value?.forEach((item) => {
      item.tags?.forEach((tag) => tags.add(tag));
    });

    return [...tags].sort();
  });

  /* ======
    Actions pour modifier les filtres (persiste en URL)
    Les posts épinglés sont extraits en amont (avant filtrage et tri) et apparaissent toujours en position 0.
    ====== */
  const toggleTag = (tag: string) => {
    const newTags = selectedTags.value.includes(tag)
      ? selectedTags.value.filter((t: string) => t !== tag)
      : [...selectedTags.value, tag];

    router.push({
      query: {
        ...route.query,
        tags: newTags.length > 0 ? newTags.join(",") : undefined,
        page: undefined
      },
    });
  };

  const toggleKind = (kind: FeedKind) => {
    const newKinds = selectedKinds.value.includes(kind)
      ? selectedKinds.value.filter((k: FeedKind) => k !== kind)
      : [...selectedKinds.value, kind];

    router.push({
      query: {
        ...route.query,
        kinds: newKinds.length > 0 ? newKinds.join(",") : undefined,
        page: undefined
      },
    });
  };

  const setSortBy = (sort: FeedSortValue) => {
    router.push({
      query: {
        ...route.query,
        sort: sort !== "recent" ? sort : undefined,
        page: undefined
      },
    });
  };

  // Réinitialiser tous les filtres
  const resetFilters = () => {
    router.push({
      query: {},
    });
  };

  return {
    items: paginatedItems,
    total,
    limit,
    page,
    totalPages,
    availableTags,
    status,
    error,

    selectedKinds,
    selectedTags,
    sortBy,

    toggleTag,
    toggleKind,
    setSortBy,
    resetFilters,
    refresh,
  };
}
