<script setup lang="ts">
const feedStore = useFeedStore(),
    { t, locales } = useI18n(),
    route = useRoute(),
    { formatDate } = useDate();

const {
    items,
    availableTags,
    selectedTags,
    selectedKinds,
    sortBy,
    status,
    error,
    toggleTag,
    toggleKind,
    setSortBy,
    resetFilters,
    total,
    page,
    limit,
    totalPages
} = useFeed({ limit: 10 });
const feedTopRef = ref<HTMLElement | null>(null);

const { polite, assertive } = useAnnouncer();

const getPageRoute = (p: number) => ({
    query: {
        ...route.query,
        page: p > 1 ? String(p) : undefined,
    },
});

// Mettre à jour le store avec les posts
watch(items, (newItems: any) => {
    try {
        feedStore.setPosts(newItems)
        polite('Feed reloaded successfully');
    } catch (err) {
        assertive('Error: Feed failed to reload');
    }
});

// Remonter en haut du feed quand le contenu change
watch(page, () => {
    if (import.meta.client) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        feedTopRef.value?.focus({ preventScroll: true });
    }
});

const hasActiveFilters = computed(() => selectedTags.value.length > 0 || selectedKinds.value.length > 0);

const articlePublishedTime = computed(() => formatDate(items.value[0]?.created_at)), // dayjs(items.value[0]?.created_at).locale(locale.value).format()
    articleModifiedTime = computed(() => formatDate(items.value[0]?.updated_at)); // dayjs(items.value[0]?.updated_at).locale(locale.value).format()

useSeoMeta({
    title: t('seo.feed.title'),
    ogTitle: t('seo.feed.title'),
    description: t('seo.feed.description'),
    ogDescription: t('seo.feed.description'),
    ogUrl: () => `https://codekorico.com${route.path}`,
    articleAuthor: ['CodeKorico', 'Aureldev'],
    articlePublishedTime: articlePublishedTime.value ?? "",
    articleModifiedTime: articleModifiedTime.value ?? "",
}),
    useHead({
        link: [
            {
                rel: 'canonical',
                href: `https://codekorico.com${route.path}`
            },
            ...locales.value.map((l: { code: string }) => ({
                rel: 'alternate',
                hreflang: l.code,
                href: `https://codekorico.com${route.path}`
            } as const))
        ]
    });

/* useHeadSafe(() => ({
    title: t('seo.feed.title'),
    meta: [
        // Meta names
        { name: 'description', content: t('seo.feed.description') },
        // Meta properties
        { property: 'og:title', content: t('seo.feed.title') },
        { property: 'og:description', content: t('seo.feed.description') },
        { property: 'og:type', content: 'website' },
        { property: 'article:author', content: 'Aureldev' },
        { property: 'article:published_time', content: articlePublishedTime.value ?? '' },
        { property: 'article:modified_time', content: articleModifiedTime.value ?? '' },
        { property: 'og:image', content: '/images/project/portfolio-v2/desktop.png' },
        { property: 'og:image:type', content: 'image/png' },
        { property: 'og:image:width', content: '1920' },
        { property: 'og:image:height', content: '1080' },
    ],
    link: [
        {
            rel: 'canonical',
            href: `https://codekorico.com${route.path}`
        },
        ...locales.value.map((l: { code: string }) => ({
            rel: 'alternate',
            hreflang: l.code,
            href: `https://codekorico.com${route.path}`
        } as const))
    ]
}));

useSeoMeta(({
    ogImageAlt: t('seo.feed.description'),
    twitterCard: 'summary_large_image',
})); */
</script>

<template>
    <UContainer>
        <!-- Filtres -->
        <div ref="feedTopRef" tabindex="-1" class="outline-none">
            <FeedFilters :available-tags="availableTags" :selected-tags="selectedTags" :selected-kinds="selectedKinds"
                :sort-by="sortBy" :has-active-filters="hasActiveFilters"
                :active-filters-count="selectedTags.length + selectedKinds.length" @toggle-tag="toggleTag"
                @toggle-kind="toggleKind" @set-sort="setSortBy" @reset-filters="resetFilters" />
        </div>

        <!-- Feed -->
        <Feed :items="items" :loading="status === 'pending'" :error="error?.message ?? null" />

        <!-- Message si aucun résultat après filtrage -->
        <div v-if="status === 'success' && items.length === 0 && hasActiveFilters" aria-live="polite"
            class="py-8 text-center text-(--text-2)">
            <p class="fs-body">{{ t('feed.no_results') }}</p>
            <button @click="resetFilters"
                class="mt-4 px-4 py-2 bg-(--bg-2) hover:bg-(--bg-3) text-(--text) rounded border border-(--border-subtle) transition-colors fs-body">
                {{ t('filters.reset') }}
            </button>
        </div>

        <div v-if="totalPages > 1" class="flex justify-center mt-8">
            <LazyUPagination :page="page" :items-per-page="limit" :total="total" :to="getPageRoute" :aria-label="t('pagination.label')" />
        </div>

        <!-- Annonce accessibilité pour lecteurs d'écran -->
        <div v-if="status === 'success' && items.length > 0" aria-live="polite" aria-atomic="true" class="sr-only">
            <span class="fs-small">
                {{ t('feed.page_announcement', {
                    page,
                    totalPages,
                    start: (page - 1) * limit + 1,
                    end: Math.min(page * limit, total),
                    total
                }) }}
            </span>
        </div>
    </UContainer>
</template>