<script setup lang="ts">
import type { SelectItem } from '@nuxt/ui';
import type { FeedKind } from '@/types/feed';
import type { FeedSortValue } from '@/types/feedFilters';

const props = defineProps<{
    availableTags: string[];
    selectedTags: string[];
    selectedKinds: FeedKind[];
    sortBy: FeedSortValue;
    hasActiveFilters: boolean;
    activeFiltersCount: number;
}>();

const emit = defineEmits<{
    'toggle-tag': [tag: string];
    'toggle-kind': [kind: FeedKind];
    'set-sort': [sort: FeedSortValue];
    'reset-filters': [];
}>();

const { t } = useI18n(),
    accessibilityStore = useAccessibilityStore(),
    colorMode = useColorMode();

const isFiltersOpen = ref(false);

// Computed pour synchroniser sortBy (prop) avec le USelect
const sortValue = computed<FeedSortValue>({
    get: () => props.sortBy,
    set: (value) => {
        emit('set-sort', value)
    }
});

const sortOptions = computed<SelectItem[]>(() =>
    [
        { value: 'recent', label: t('filters.sort.recent') },
        { value: 'oldest', label: t('filters.sort.oldest') },
        { value: 'alpha', label: t('filters.sort.alpha') },
        { value: 'alpha-desc', label: t('filters.sort.alpha_desc') },
    ]);

// Kinds disponibles - "pinned" est intentionnellement absent : c'est un état dérivé (kindFallback), pas un type que l'utilisateur choisit de filtrer
const availableKinds: { value: FeedKind; label: string }[] = [
    { value: 'project', label: 'post.type.project' },
    { value: 'experiment', label: 'post.type.experiment' },
    { value: 'about', label: 'post.type.about' },
    { value: 'client', label: 'post.type.client' },
    { value: 'note', label: 'post.type.note' },
    { value: 'job', label: 'post.type.job' },
    { value: 'read', label: 'post.type.read' },
    { value: 'talk', label: 'post.type.talk' },
    { value: 'article', label: 'post.type.article' },
];

// Grayscale
const grayscale = computed({
    get: () => accessibilityStore.grayscale,
    set: () => accessibilityStore.toggleGrayscale(),
});

// Props
const isTagSelected = (tag: string): boolean => props.selectedTags.includes(tag),
    isKindSelected = (kind: FeedKind): boolean => props.selectedKinds.includes(kind);

// Actions Handlers
const handleTagClick = (tag: string) => emit('toggle-tag', tag),
    handleKindClick = (kind: FeedKind) => emit('toggle-kind', kind);

const handleResetFilters = () => {
    emit('reset-filters');
    isFiltersOpen.value = false;
};
</script>

<template>
    <section aria-labelledby="feed-filter-title">
        <h2 id="feed-filter-title" class="sr-only">{{ t("filters.label") }}</h2>
        <!-- Tri + Bouton filtres -->
        <div class="flex items-center gap-2 mt-4 mb-4">
            <!-- Tri -->
            <div class="flex items-center gap-2">
                <label id="sort-select-label" for="sort-select" class="text-(--text-2) fs-body">
                    {{ t('filters.sort.label') }}
                </label>
                <USelect id="sort-select" v-model="sortValue" :items="sortOptions" color="neutral" size="xl"
                    class="ring-transparent transition-colors" :ui="{
                        base: 'bg-(--bg-2) hover:bg-(--bg-2) focus-visible:bg-(--bg-2) fs-body',
                        content: 'bg-(--bg-2)',
                        value: grayscale && colorMode.value == 'dark' ? 'text-inverted fs-body' : 'text-(--text) fs-body',
                        item: grayscale && colorMode.value == 'dark' ? 'text-inverted fs-body' : 'text-(--text) fs-body'
                    }" />
            </div>

            <div class="flex items-center ml-auto gap-2">
                <!-- Badge compteur de filtres actifs -->
                <div aria-live="polite" aria-atomic="true" class="text-sm text-(--text-2) whitespace-nowrap fs-body">
                    <span v-if="hasActiveFilters">
                        {{ t('filters.active_count', { count: selectedTags.length }) }}
                    </span>
                </div>

                <UModal v-model:open="isFiltersOpen" class="flex flex-col w-full h-full gap-4"
                    :title="t('filters.filters')" :description="t('filters.filter_options')" :close="{
                        class: 'fs-body text-(--text)'
                    }" :ui="{
                        base: 'bg-(--bg-2) hover:bg-(--bg-2) focus-visible:bg-(--bg-2) fs-body',
                        content: 'bg-(--bg-2)',
                        value: grayscale && colorMode.value == 'dark' ? 'text-inverted fs-body' : 'text-(--text) fs-body',
                        item: grayscale && colorMode.value == 'dark' ? 'text-inverted fs-body' : 'text-(--text) fs-body',
                    }">
                    <UButton :label="t('filters.filters')" :aria-description="t('filters.filter_description')"
                        :aria-expanded="isFiltersOpen" aria-controls="filters-panel" variant="ghost" color="neutral"
                        size="xl" leading-icon="fa7-solid:sliders"
                        class="flex flex-row bg-(--bg-2) text-base text-(--text) font-medium hover:bg-(--bg-2) focus-visible:bg-(--bg-2) focus:ring-2 focus:ring-inverted fs-body" />

                    <template #body>
                        <!-- Kinds -->
                        <div class="mb-4">
                            <h3 class="mb-3 fs-subtitle font-semibold text-(--text-2) leading-snug text-scalable">
                                {{ t('filters.kinds') }}
                            </h3>
                            <div class="flex flex-wrap gap-2" role="group" :aria-label="t('filters.kinds')">
                                <UButton v-for="kind in availableKinds" :key="kind.value"
                                    @click="handleKindClick(kind.value)" :aria-pressed="isKindSelected(kind.value)"
                                    :class="[
                                        'px-3 py-2 font-medium rounded transition-colors fs-body',
                                        isKindSelected(kind.value) && grayscale
                                            ? 'bg-(--text) text-(--bg) hover:bg-(--bg) hover:text-(--text) hover:ring-2 hover:ring-(--focus) focus-visible::bg-(--bg) focus-visible::text-(--text) focus-visible::ring-2 focus-visible::ring-(--focus)'
                                            : isKindSelected(kind.value)
                                            ? 'bg-(--brand-color)/50 text-(--text) ring-2 ring-(--focus)'
                                            : 'bg-(--bg-3) text-(--text-2) border border-(--border-subtle)'
                                    ]">
                                    {{ t(kind.label) }}
                                    <UIcon v-if="isKindSelected(kind.value)" name="fa7-solid:check" class="size-3.5"
                                        aria-hidden="true" />
                                </UButton>
                            </div>
                        </div>

                        <!-- Séparateur -->
                        <hr class="w-full h-px border-0 bg(--border-subtle) my-4" aria-hidden="true" />

                        <!-- Tags -->
                        <div class="mb-4">
                            <h3 class="mb-3 fs-subtitle font-semibold text-(--text-2) leading-snug">
                                {{ t('filters.tags') }}
                            </h3>
                            <div class="flex flex-wrap gap-2" role="group" :aria-label="t('filters.tags')">
                                <UButton v-for="tag in availableTags" :key="tag" @click="handleTagClick(tag)"
                                    :aria-pressed="isTagSelected(tag)" :class="[
                                        'px-3 py-2 text-sm font-medium rounded transition-colors fs-body',
                                        isTagSelected(tag) && grayscale
                                            ? 'bg-(--text) text-(--bg) hover:bg-(--bg) hover:text-(--text) hover:ring-2 hover:ring-(--focus) focus-visible::bg-(--bg) focus-visible::text-(--text) focus-visible::ring-2 focus-visible::ring-(--focus)'
                                            : isTagSelected(tag)
                                            ? 'bg-(--brand-color)/50 text-(--text) ring-2 ring-(--focus)'
                                            : 'bg-(--bg-3) text-(--text-2) border border-(--border-subtle)'
                                    ]">
                                    {{ tag }}
                                    <UIcon v-if="isTagSelected(tag)" name="fa7-solid:check" class="size-3.5"
                                        aria-hidden="true" />
                                </UButton>
                            </div>
                            <p v-if="availableTags.length === 0" class="mt-2 fs-small text-(--text-3) italic">
                                {{ t('filters.no_tags') }}
                            </p>
                        </div>

                        <!-- Bouton Reset -->
                        <div v-if="hasActiveFilters" class="pt-4 border-t border-(--border-subtle)">
                            <UButton @click="handleResetFilters" variant="soft" color="neutral"
                                class="text-base bg-(--danger) text-(--text) fs-body hover:bg-(--danger)/20 border border-(--border-medium) font-medium">
                                <Icon name="fa7-solid:filter" class="size-4" />
                                {{ t('filters.reset') }}
                            </UButton>
                        </div>
                    </template>
                </UModal>
            </div>
        </div>
    </section>
</template>

<style lang="css" scoped>
.slide-down-enter-active,
.slide-down-leave-active {
    transition: all 0.3s ease;
}

.slide-down-enter-from,
.slide-down-leave-to {
    opacity: 0;
    transform: translateY(-10px);
}
</style>