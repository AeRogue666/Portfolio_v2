<script setup lang="ts">
import LandingContainer from '~/components/index/organisms/LandingContainer.vue';

const { t, locale } = useI18n();

// Services section
const servicesAsyncKey = computed(() => `index-landing-${locale.value}`);

const { data: landingData, error: landingError } = await useAsyncData(
    () => servicesAsyncKey.value,
    () => useLocalizedCollection("landing")
        .where("locale", "=", locale.value)
        .all(),
    { watch: [locale] }
);
if (landingError.value) {
    throw createError({ status: 404, statusMessage: 'Pricing services data not found', cause: landingError.value, fatal: true })
}
const landingContainerItems = computed(() => {
    if (!landingData.value) return [];

    const servicesItems = landingData.value.map((item) => ({
        slug: item.slug,
        created_at: item.created_at,
        updated_at: item.updated_at,

        title: item.title ?? "",
        description: item.description,
        feed_title: item.feed_title,
        feed_summary: item.feed_summary,
        tag: item.tag,
        accessible_name: item.accessible_name,
    }));

    const filteredElements = servicesItems.filter((item: { slug: string }) => item.slug == 'formation');
    const nonFilteredElements = servicesItems.filter((item: { slug: string }) => item.slug !== 'formation');

    return [...nonFilteredElements, ...filteredElements];
});

useHead({
    title: `${t('index.services_section.title')} - CodeKorico` || "Mes Services - CodeKorico",
    meta: [{ name: 'description', content: `${t('index.services_section.description')}` }]
});
</script>

<template>
    <UContainer class="prose prose-neutral w-full max-w-7xl mx-auto px-4 py-10 prose-headings:scroll-mt-24">
        <header class="flex flex-col mb-10">
            <h1 id="services-index-title"
                class="fs-heading font-bold lg:leading-none my-2">
                {{ t('index.services_section.title') || "Mes Prestations & Services" }}
            </h1>
            <p class="text-(--text-2) fs-subtitle max-w-[65ch] leading-snug wrap-break-word">
                {{ t('index.services_section.description') || 
                "Découvrez comment je peux vous accompagner dans vos projets web et d'accessibilité." }}
            </p>
        </header>
        
        <LandingContainer :landings="landingContainerItems" :landing-page="true" />
    </UContainer>
</template>