<script setup lang="ts">
import type { BreadcrumbItem } from '@nuxt/ui';
import ArticleLayout from '@/components/layout/molecules/ArticleLayout.vue';
import PackagesContainer from '@/components/index/organisms/PackagesContainer.vue'
import ContactLinkBase from '~/components/layout/molecules/ContactLinkBase.vue';

const route = useRoute(),
    { t, locale, locales } = useI18n(),
    { formatDate, formatISO } = useDate();

const slug = computed(() => String(route.params.slug));
const asyncKey = computed(() => `services-${slug.value}-${locale.value}`);

const { data: service, error } = await useAsyncData(
    () => asyncKey.value,
    () => useLocalizedCollection("services", locale.value)
        .where("slug", "=", slug.value)
        .first(),
    /* $fetch(`/api/services/${route.params.slug}`, {
        query: { locale: locale.value }
    }), */
);
const travelExpensesArray = reactive<{ language: 'en' | 'fr', children: Array<{ title: string, area: string, price: string }> }[]>([
    {
        "language": "fr",
        "children": [
            {
                "title": "Moins de 20 km",
                "area": "Aubenas, Vals-les-Bains, Lachapelle-sous-Aubenas, Ucel, Thueyts, Largentière, Antraigues..",
                "price": "Offert (0 €)"
            },
            {
                "title": "De 20 à 35 km",
                "area": "Joyeuse, Villeneuve-de-Berg, Les Vans, Montpezat..",
                "price": "Forfait 15 €"
            },
            {
                "title": "De 35 à 50 km",
                "area": "Privas, Vallon-Pont-d'Arc, Le Teil, Ruoms..",
                "price": "Forfait 25 €"
            },
            {
                "title": "Au-delà de 50 km",
                "area": "Montélimar, Drôme, Haute-Loire",
                "price": "0.60 €/km A/R au-delà des 20 premiers kilomètres (ou télémaintenance privilégiée)"
            }
        ]
    },
    {
        "language": "en",
        "children": [
            {
                "title": "Moins de 20 km",
                "area": "(Aubenas, Vals-les-Bains, Lachapelle-sous-Aubenas, Ucel, Thueyts, Largentière, Antraigues..)",
                "price": "Offert (0 €)"
            },
            {
                "title": "De 20 à 35 km",
                "area": "(Joyeuse, Villeneuve-de-Berg, Les Vans, Montpezat..)",
                "price": "Forfait 15 €"
            },
            {
                "title": "De 35 à 50 km",
                "area": "(Privas, Vallon-Pont-d'Arc, Le Teil, Ruoms..)",
                "price": "Forfait 25 €"
            },
            {
                "title": "Au-delà de 50 km",
                "area": "(Montélimar, Drôme, Haute-Loire)",
                "price": "0.60 €/km A/R au-delà des 20 premiers kilomètres (ou télémaintenance privilégiée)"
            }
        ]
    }
]);


if (error.value) throw createError({ statusCode: 500, message: 'Failed to load service', statusMessage: 'Failed to load service', cause: error.value, fatal: true });
if (!service.value) throw createError({ statusCode: 404, message: 'Service not found', statusMessage: 'Service not found', cause: error.value, fatal: true });

const breadcrumbItems: BreadcrumbItem[] = [
    {
        label: t('breadcrumb.services'),
        to: '/services'
    },
    {
        label: service.value?.title,
        to: ''
    }
];

const articlePublishedTime = computed(() => formatISO(service.value?.created_at)), // dayjs(service.value?.created_at).locale(locale.value).format()
    articleModifiedTime = computed(() => formatISO(service.value?.updated_at)); // dayjs(service.value?.updated_at).locale(locale.value).format()
const created_atDate = computed(() => formatDate(service.value?.created_at)), // dayjs(service.value?.created_at).locale(locale.value).format("DD MMMM YYYY")
    updated_atDate = computed(() => formatDate(service.value?.updated_at)); // dayjs(service.value?.updated_at).locale(locale.value).format("DD MMMM YYYY")

const src = computed(() => service.value?.image?.sources?.detail?.mobile || service.value?.image?.sources?.feed?.mobile || ''),
    tabletSrc = computed(() => service.value?.image?.sources?.detail?.tablet || service.value?.image?.sources?.feed?.tablet || src.value),
    desktopSrc = computed(() => service.value?.image?.sources?.detail?.desktop || service.value?.image?.sources?.feed?.desktop || tabletSrc.value);

const serviceType = computed(() => {
    if (slug.value === "maintenance-informatique") {
        return slug.value
    }
    return slug.value.split('-')[0]
});
const travelExpenses = computed(() => travelExpensesArray
    .find((travel: { language: 'en' | 'fr'; }) => travel.language === locale.value)
    ?.children
);

watchEffect(() => {
    if (!service.value) return;
});

if (service.value) {
    useSeoMeta({
        title: `${service.value.feed_title} | CodeKorico`,
        ogTitle: `${service.value.feed_title} | CodeKorico`,
        description: service.value.feed_summary,
        ogDescription: service.value.feed_summary,
        ogUrl: () => `https://codekorico.com${route.path}`,
        ogType: "website",
        ogImage: () => "https://codekorico.com",
        ogImageAlt: t('seo.page.description', { pagetitle: service.value?.title }),
        ogImageType: 'image/png',
        ogImageWidth: 1900,
        ogImageHeight: 778,
        articlePublishedTime: () => articlePublishedTime.value ?? created_atDate.value ?? undefined,
        articleModifiedTime: () => articleModifiedTime.value ?? updated_atDate.value ?? undefined,
    });

    useSchemaOrg([
        {
            "@type": "Service",
            "@id": () => `https://codekorico.com${route.path}#service`,
            name: () => service.value?.title,
            description: () => service.value?.shortDescription,
            url: () => `https://codekorico.com${route.path}`,
            provider: {
                "@id": "https://codekorico.com"
            },
            areaServed: [
                {
                    "@type": "AdministrativeArea",
                    name: "Auvergne-Rhône-Alpes"
                },
                {
                    "@type": "AdministrativeArea",
                    name: "Ardèche"
                },
                {
                    "@type": "AdministrativeArea",
                    name: "Drôme"
                },
                {
                    "@type": "AdministrativeArea",
                    name: "Haute-Loire"
                },
            ],
            inLanguage: () => (locale.value === "fr" ? "fr-FR" : "en-US"),
            offers: () =>
            service.value?.packages?.map((pkg: any) => ({
                "@type": "Offer",
                name: pkg.title,
                priceCurrency: "EUR",
                availability: "https://schema.org",
                itemOffered: {
                    "@type": "Service",
                    name: pkg.title
                }
            })) || []
        }
    ]);
}
</script>

<template>
    <template v-if="service">
        <ArticleLayout class="fs-body">
            <template #header>
                <UBreadcrumb :items="breadcrumbItems" :aria-label="t('breadcrumb.title')" class="my-2 fs-body"
                    color="neutral" :ui="{
                        list: 'flex flex-col md:flex-row items-start',
                        link: 'text-(--text-2) hover:text-(--text) transition-colors'
                    }">
                    <template #item-label="{ item }">
                        <span :class="[item.to ? 'underline' : 'no-underline']">
                            {{ item.label }}
                        </span>
                    </template>

                    <template #separator>
                        <span class="mx-2 text-(--text-muted)" aria-hidden="true">/</span>
                    </template>
                </UBreadcrumb>

                <p class="fs-small text-(--text-2)">
                    {{ t('project.published_on') }}
                    <time v-if="service.created_at" :datetime="articlePublishedTime">{{ created_atDate }}</time>
                    <template v-if="service.updated_at">
                        & {{ t('post.updated_on') }}
                        <time :datetime="articleModifiedTime">{{ updated_atDate }}</time>
                    </template>
                </p>

                <h1 id="service-title" class="fs-heading font-semibold tracking-tight leading-snug my-2">
                    {{ service.title }}
                </h1>
                <p class="fs-subtitle text-(--text-2) leading-snug">
                    {{ service.shortDescription }}
                </p>
            </template>

            <ContentRenderer :value="service" />

            <ul>
                <li v-for="(content, i) in service.packages" :key="i" class="flex flex-col mb-6 gap-6">
                    <h2 class="fs-subtitle font-semibold tracking-tight leading-snug mt-2">{{ content.title }}</h2>
                    <PackagesContainer :services="content.children" />
                </li>
            </ul>

            <div class="flex flex-col md:flex-row justify-evenly">
                <ContactLinkBase :cta-label="t(`plans.cta_link_base.${serviceType}`)"
                    :cta-icon="'fa7-solid:comment-dots'"
                    :cta-class="'inline-flex items-center justify-center px-5 py-2.5 gap-2 rounded-lg bg-(--text) text-(--bg) border border-transparent transition-all duration-200 hover:bg-(--bg-3)/10 hover:text-(--text) hover:border-(--text) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--focus) fs-body shadow-md whitespace-normal break-words'"
                    :project-type="serviceType" />
            </div>

            <div class="flex flex-col gap-2">
                <p class="flex flex-col leading-snug gap-2">
                    <span class="fs-lead font-semibold tracking-tight">{{ t('plans.warning.title') }}</span>
                    <span class="fs-small text-(--text-2) leading-snug">* {{ t('plans.warning.description') }}</span>
                </p>
                <div class="mt-4">
                    <p class="flex flex-col leading-snug gap-2 wrap-break-word">
                        <span class="fs-body font-semibold tracking-tight">{{ t('plans.travel_expenses.title') }}</span>
                        <span class="fs-small text-(--text-2)">
                            {{ t('plans.travel_expenses.description') }} :
                        </span>
                    </p>
                    <ul>
                        <li v-for="travel in travelExpenses" :key="travel" class="ml-6 list-disc">
                            <p class="fs-small text-(--text-2) wrap-break-word">
                                <strong>{{ travel.title }}</strong> ({{ travel.area }}) : <strong>{{ travel.price
                                    }}</strong>
                            </p>
                        </li>
                    </ul>
                </div>
            </div>
        </ArticleLayout>
    </template>
    <template v-else>
        <p class="fs-body">
            {{ t('error.content_unavailable') }}
        </p>
    </template>
</template>

<style lang="css">
h1 {
    font-size: var(--font-size-heading);
    line-height: 1.2;
}

h2 {
    font-size: var(--font-size-title);
    line-height: 1.3;
}

h3 {
    font-size: var(--font-size-subtitle);
    line-height: 1.4;
}

.lead {
    font-size: var(--font-size-lead);
    line-height: 1.6;
}

p,
li,
td,
dd {
    font-size: var(--font-size-body);
    line-height: 1.6;
}

small,
time,
caption,
.metadata {
    font-size: var(--font-size-small);
    line-height: 1.5;
}
</style>