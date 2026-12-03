<script setup lang="ts">
import PostBadge from './molecules/PostBadge.vue';
import PostBase from './molecules/PostBase.vue';
import ResponsiveImage from '../ResponsiveImage.vue';
import type { FeedItem } from '@/types/feed';

const props = defineProps<{
    post: FeedItem,
}>();

const { t, locale } = useI18n(),
    accessibilityStore = useAccessibilityStore(),
    { formatDate } = useDate(),
    localePath = useLocalePath();

const displayTitle = computed(() => props.post.feed_title ?? props.post.title);
const badgeLabel = computed(() => {
    if (props.post.pinned) return t('post.pinned_post');

    const kindLabel = t(`post.type.${props.post.kind}`),
        fallbackLabel = props.post.kindFallback ? t(`post.type.${props.post.kindFallback}`) : '';

    return locale.value === 'en'
        ? `${kindLabel} ${fallbackLabel}`.trim()
        : `${fallbackLabel} ${kindLabel}`.trim();
    /* if (props.post.pinned) {
        return locale.value === 'en'
            ? `${t(`post.type.${props.post.kind}`)} ${t(`post.type.${props.post.kindFallback}`)}`
            : `${t(`post.type.${props.post.kindFallback}`)} ${t(`post.type.${props.post.kind}`)}`
    }
    return t(`post.type.${props.post.kind}`); */
});

const badgeIcon = computed(() => (props.post.pinned ? 'fa7-solid:thumbtack' : undefined)),
    postUrl = computed(() => getPostUrl(props.post)),
    cardType = computed(() => props.post.kindFallback || props.post.kind),
    grayscale = computed(() => accessibilityStore.grayscale),
    created_atDate = computed(() => formatDate(props.post.created_at)), // dayjs(props.post.created_at).locale(locale.value).format("DD MMMM YYYY")
    updated_atDate = computed(() => formatDate(props.post.updated_at)); // dayjs(props.post.updated_at).locale(locale.value).format("DD MMMM YYYY")
</script>

<template>
    <PostBase :card-type="cardType" :pinned="post.pinned">
        <template #meta>
            <div class="flex justify-between items-center w-full mb-3">
                <PostBadge :label="badgeLabel" :icon="badgeIcon" :color="post.pinned ? 'success' : 'neutral'"
                    :variant="'soft'" :size="'md'" class="fs-body"
                    :class-name="grayscale ? 'bg-(--bg-3) text-(--text-2)' : post.pinned ? 'text-(--text-2)' : 'bg-(--bg-3) text-(--text-2)'" />
                <div class="flex flex-col items-end gap-1">
                    <time v-if="post.created_at" :datetime="post.created_at" class="fs-small text-(--text-2)">
                        {{ t('post.created_on') }} {{ created_atDate }}
                    </time>
                    <time v-if="post.updated_at" :datetime="post.updated_at" class="fs-small text-(--text-2)">
                        {{ t('post.updated_on') }} {{ updated_atDate }}
                    </time>
                </div>
            </div>
            <ResponsiveImage v-if="post.image" :image="post.image" class="rounded-xl overflow-hidden"
                :class="grayscale ? 'grayscale-100' : ''" />
            <div v-else class="w-full h-49.5 lg:h-47 bg-(--bg-3) my-2 rounded-xl overflow-hidden"></div>
        </template>

        <h3 class="fs-title font-semibold leading-snug text-(--text)">
            {{ displayTitle }}
        </h3>
        <p class="fs-body leading-relaxed text-(--text-2) max-w-prose">
            {{ post.feed_summary ?? post.description }}
        </p>

        <div v-if="post.tags && post.tags.length > 0" class="flex flex-wrap gap-2 mt-2">
            <PostBadge v-for="tag in post.tags" :label="tag" :key="tag" :variant="'soft'" :color="'neutral'"
                :size="'sm'" :class-name="'bg-(--bg-3) text-(--text-2) fs-body border border-(--border-subtle)'" />
        </div>

        <template #actions>
            <NuxtLink :to="localePath(postUrl)"
                :aria-label="`${t(post.kind !== 'about' ? 'post.read_post' : `post.read_about`)} : ${displayTitle}`"
                class="inline-flex items-center gap-2 text-(--accent) hover:text-(--accent-hover) font-medium fs-body transition-colors">
                {{ t(post.kind !== 'about' ? 'post.read_post' : `post.read_about`) }}
                <UIcon name="fa7-solid:arrow-right" class="fs-small" />
            </NuxtLink>
        </template>
    </PostBase>
</template>