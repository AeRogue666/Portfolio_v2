<script setup lang="ts">
import IndexSection from '../components/index/IndexSection.vue';
import LandingSection from '../components/index/LandingSection.vue';
import ClientCarousel from '../components/index/organisms/ClientCarousel.vue';
import ProcessContainer from '../components/index/organisms/ProcessContainer.vue';
import ServicesContainer from '../components/index/organisms/ServicesContainer.vue';
import QuestionContainer from '../components/index/organisms/QuestionContainer.vue';
import SprintingDoodle from '../components/doodles/SprintingDoodle.vue';
import PartnerBentoGrid from '../components/index/organisms/PartnerBentoGrid.vue';
import ContactLinkBase from '~/components/layout/molecules/ContactLinkBase.vue';

interface Element {
    title: string,
    description?: string,
    icon: string,
    class?: string,
    iconClass?: string,
}

interface Partner {
    tag: string,
    title: string,
    description?: string,
    image: string;
    imageAlt?: string,
    class?: string,
    imageClass?: string,
}

const { t, locale, locales } = useI18n(),
    accessibilityStore = useAccessibilityStore(),
    colorMode = useColorMode(),
    route = useRoute(),
    { formatISO } = useDate();

const grayscale = computed(() => accessibilityStore.grayscale);

// Clients sections
const clientsAsyncKey = computed(() => `index-clients-${locale.value}`);
const { data: clientsData, error: clientsError } = await useAsyncData(
    () => clientsAsyncKey.value,
    () => useLocalizedCollection("clients", locale.value)
        .where("kind", "=", "client")
        .all(),
    /* $fetch<FeedResponse>('/api/posts', {
        query: { locale: locale.value }
    }), */
    { watch: [locale] }
);
if (clientsError.value) {
    throw createError({ status: 404, statusMessage: 'Posts data not found', cause: clientsError.value, fatal: true })
}

const clientsCarouselItems = computed(() => {
    if (!clientsData.value) return [];

    return clientsData.value.filter((item) =>
        item.kind === "client" && item.image && item.title && item.customer_name
    ).map(item => ({
        title: item.feed_title ?? item.title ?? "",
        description: item.feed_summary ?? item.description,
        testimony: item.testimony,
        customer_name: item.customer_name ?? "",
        customer_job: item.customer_job,
        customer_city: item.customer_city,
        customer_enterprise_name: item.customer_enterprise_name,
        image: item.image?.sources?.feed?.mobile
            || item.image?.sources?.detail?.mobile
            || '',
        alt: item.image!.alt,
        link: `/clients/${item.slug}`,
    }))
});

// Services section
const servicesAsyncKey = computed(() => `index-services-${locale.value}`);

const { data: servicesData, error: servicesError } = await useAsyncData(
    () => servicesAsyncKey.value,
    () => useLocalizedCollection("services")
    .select("slug", "created_at", "updated_at", "previewUrl", "title", "description", "shortDescription", "feed_title", "feed_summary", "tag", "accessible_name")
    .all(),
    // .where("locale", "=", locale.value)
    /* $fetch('/api/services', {
        query: { locale: locale.value }
    }), */
    { watch: [locale] }
);
if (servicesError.value) {
    throw createError({ status: 404, statusMessage: 'Pricing services data not found', cause: servicesError.value, fatal: true })
}
const initialServicesContainerItems = computed(() => {
    if (!servicesData.value) return [];

    const servicesItems = servicesData.value.map((item) => ({
        slug: item.slug,
        created_at: item.created_at,
        updated_at: item.updated_at,

        title: item.title ?? "",
        description: item.description,
        shortDescription: item.shortDescription,
        feed_title: item.feed_title,
        feed_summary: item.feed_summary,
        tag: item.tag,
        accessible_name: item.accessible_name,
    }));

    return servicesItems
});
const servicesContainerItems = computed(() => {
    const filteredElements = ["formations", "maintenance-informatique"];

    return initialServicesContainerItems.value.filter((item: { slug: string }) => !filteredElements.includes(item.slug));
});
const secondaryServicesContainerItems = computed(() => {
    const filteredElements = ["formations", "maintenance-informatique"];

    return initialServicesContainerItems.value.filter((item: { slug: string }) => filteredElements.includes(item.slug));
});

// Expertise section
const expertiseElements = reactive<Element[]>([
    {
        title: t('index.expertise_section.process.1.title'),
        description: t('index.expertise_section.process.1.description'),
        icon: 'fa7-solid:magnifying-glass',
        class: 'bg-blue-700',
        iconClass: 'size-24 bg-white',
    },
    {
        title: t('index.expertise_section.process.2.title'),
        description: t('index.expertise_section.process.2.description'),
        icon: 'fa7-solid:pen-ruler',
        class: 'bg-pink-500',
        iconClass: 'size-24 bg-white',
    },
    {
        title: t('index.expertise_section.process.3.title'),
        description: t('index.expertise_section.process.3.description'),
        icon: 'fa7-solid:shapes',
        class: 'bg-green-500',
        iconClass: 'size-24 bg-white',
    },
    {
        title: t('index.expertise_section.process.4.title'),
        description: t('index.expertise_section.process.4.description'),
        icon: 'fa7-solid:warning',
        class: 'bg-orange-500',
        iconClass: 'size-24 bg-white',
    },
    {
        title: t('index.expertise_section.process.5.title'),
        description: t('index.expertise_section.process.5.description'),
        icon: 'fa7-solid:comments',
        class: 'bg-yellow-500',
        iconClass: 'size-24 bg-white',
    },
]);

// Differenciation section
const differenciationElements = reactive<Element[]>([
    {
        title: t('index.differenciation_section.process.1.title'),
        description: t('index.differenciation_section.process.1.description'),
        icon: 'fa7-solid:user-check',
        class: 'bg-yellow-500',
        iconClass: 'size-24 bg-white',
    },
    {
        title: t('index.differenciation_section.process.2.title'),
        description: t('index.differenciation_section.process.2.description'),
        icon: 'fa7-brands:accessible-icon',
        class: 'bg-purple-500',
        iconClass: 'size-24 bg-white',
    },
    {
        title: t('index.differenciation_section.process.3.title'),
        description: t('index.differenciation_section.process.3.description'),
        icon: 'fa7-solid:arrow-trend-up',
        class: 'bg-green-500',
        iconClass: 'size-24 bg-white',
    },
    {
        title: t('index.differenciation_section.process.4.title'),
        description: t('index.differenciation_section.process.4.description'),
        icon: 'fa7-brands:kakao-talk',
        class: 'bg-lime-500',
        iconClass: 'size-24 bg-white',
    },
    {
        title: t('index.differenciation_section.process.5.title'),
        description: t('index.differenciation_section.process.5.description'),
        icon: 'material-symbols:language-french',
        class: 'bg-blue-500',
        iconClass: 'size-24 bg-white',
    },
]);

const questionElements = reactive<Element[]>([
    {
        title: t('index.problem_section.problem.1.title'),
        description: t('index.problem_section.problem.1.description'),
        icon: 'fa7-solid:eye',
        iconClass: 'size-16 md:size-8',
    },
    {
        title: t('index.problem_section.problem.2.title'),
        description: t('index.problem_section.problem.2.description'),
        icon: 'fa7-solid:arrow-trend-up',
        iconClass: 'size-16 md:size-8',
    },
    {
        title: t('index.problem_section.problem.3.title'),
        description: t('index.problem_section.problem.3.description'),
        icon: 'fa7-solid:gear',
        iconClass: 'size-16 md:size-8',
    },
    {
        title: t('index.problem_section.problem.4.title'),
        description: t('index.problem_section.problem.4.description'),
        icon: 'fa7-solid:tachometer-fast',
        iconClass: 'size-16 md:size-8',
    },
]);

const partnerElements = reactive<Partner[]>([
    {
        tag: t('index.partner_section.partners.1.tag'),
        title: t('index.partner_section.partners.1.title'),
        description: t('index.partner_section.partners.1.description'),
        image: '/images/logo/partenaires/emerveilles_par_ardeche.png',
        imageAlt: t('index.partner_section.partners.1.image_alt'),
        class: 'md:col-span-2',
        imageClass: 'h-14'
    },
    {
        tag: t('index.partner_section.partners.2.tag'),
        title: t('index.partner_section.partners.2.title'),
        description: t('index.partner_section.partners.2.description'),
        image: '/images/logo/partenaires/pollen_scop.png',
        imageAlt: t('index.partner_section.partners.2.image_alt'),
        class: '',
        imageClass: 'h-12'
    },
]);

const fillColors = ref<string[]>(['--bg-3', '--card-experiment-bg', '--card-about-bg', '--card-job-bg', '--card-about-bg', '--bg-2', '--bg-3']),
    bgColors = ref<string[]>(['bg-(--bg-3)', 'bg-(--card-job-bg)', 'bg-(--card-project-bg)', 'bg-(--card-job-bg)', 'bg-(--card-about-bg)', 'bg-(--bg-2)']);

watch(() => colorMode.value,
    (mode: string) => {
        fillColors.value =
            mode === 'dark'
                ? ['--bg-3', '--card-experiment-bg', '--card-about-bg', '--card-job-bg', '--card-about-bg', '--bg-2', '--bg-3']
                : ['--card-client-bg', '--card-experiment-bg', '--card-project-bg', '--card-read-bg', '--card-about-bg', '--bg-2']
        bgColors.value =
            mode === 'dark'
                ? ['bg-(--bg-3)', 'bg-(--card-job-bg)', 'bg-(--card-project-bg)', 'bg-(--card-job-bg)', 'bg-(--card-about-bg)', 'bg-(--bg-3)']
                : ['bg-(--bg-2)', 'bg-(--card-experiment-bg)', 'bg-(--card-project-bg)', 'bg-(--card-read-bg)', 'bg-(--card-about-bg)', 'bg-(--bg-2)']
    },
    { immediate: false });

const articlePublishedTime = computed(() => formatISO('01-01-2026')), // dayjs('01-01-2026').locale(locale.value).format()
    articleModifiedTime = computed(() => formatISO(new Date())); // dayjs(new Date()).locale(locale.value).format()

useSeoMeta({
    title: t('seo.home.title'),
    ogTitle: t('seo.home.title'),
    description: t('seo.home.description'),
    ogDescription: t('seo.home.description'),
    ogUrl: () => `https://codekorico.com${route.path}`,
    articlePublishedTime: articlePublishedTime.value ?? "",
    articleModifiedTime: articleModifiedTime.value ?? "",
});

useSchemaOrg([
    {
      "@type": "FAQPage",
      mainEntity: [
        {
            "@type": "Question",
            name: t('index.problem_section.problem.1.title'),
            acceptedAnswer: {
                "@type": "Answer",
                text: t('index.problem_section.problem.1.description'),
            }
        },
        {
            "@type": "Question",
            name: t('index.problem_section.problem.2.title'),
            acceptedAnswer: {
                "@type": "Answer",
                text: t('index.problem_section.problem.2.description'),
            }
        },
        {
            "@type": "Question",
            name: t('index.problem_section.problem.3.title'),
            acceptedAnswer: {
                "@type": "Answer",
                text: t('index.problem_section.problem.3.description'),
            }
        },
        {
            "@type": "Question",
            name: t('index.problem_section.problem.4.title'),
            acceptedAnswer: {
                "@type": "Answer",
                text: t('index.problem_section.problem.4.description'),
            }
        },
      ]
    }
])
</script>

<template>
    <UContainer class="max-w-none">
        <!-- Landing section -->
        <LandingSection id="landing-section" aria-labelledby="index-title" tabindex="-1">
            <template #tag>
                <div role="img" :aria-label="t('index.lettered_logo')">
                    <NuxtImg id="index-title-img-light" :src="'/images/logo/logo_k_light.png'" alt="" aria-hidden="true"
                        width="250" height="250" sizes="xs:100vw sm:100vw md:80vw lg:16rem"
                        :class="grayscale ? 'grayscale-100' : ''" class="dark:hidden" fetchpriority="high"
                        loading="eager" />
                    <NuxtImg id="index-title-img-dark"
                        :src="grayscale ? '/images/logo/logo_k_light.png' : '/images/logo/logo_k_dark.png'" alt=""
                        aria-hidden="true" width="250" height="250" sizes="xs:100vw sm:100vw md:80vw lg:16rem"
                        :class="grayscale ? 'grayscale-100' : ''" class="hidden dark:block" fetchpriority="high"
                        loading="eager" />
                </div>
            </template>

            <template #title>
                <h1 id="index-title"
                    class="flex flex-col font-bold fs-hero tracking-tight lg:font-extrabold lg:leading-none lg:text-center mb-4 lg:mb-7 xl:px-36  leading-relaxed whitespace-normal wrap-break-word max-w-[60%] sm:max-w-none">
                    <span class="text-(--accent)">{{ t('index.landing_section.title_accent') }}</span>
                    <span class="text-(--text)">{{ t('index.landing_section.title_rest') }}</span>
                </h1>
            </template>

            <template #description>
                <p class="font-normal lg:text-center max-w-[60vw] text-(--text-2) mb-6 sm:px-16 xl:px-48 fs-subtitle">
                    {{ t('index.landing_section.description') }}
                </p>
            </template>

            <ContactLinkBase :cta-label="t('index.landing_section.cta_project')" :cta-icon="'fa7-solid:comment-dots'"
                :cta-class="'inline-flex items-center justify-center px-5 py-2.5 gap-2 rounded-lg bg-(--text) text-(--bg) border border-transparent transition-all duration-200 hover:bg-(--bg-3)/10 hover:text-(--text) hover:border-(--text) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--focus) fs-lead shadow-md leading-relaxed whitespace-normal wrap-break-word max-w-[65%] sm:max-w-none'" />

            <ContactLinkBase :cta-label="t('index.landing_section.cta_audit')" :cta-icon="'fa7-solid:chart-simple'"
                :cta-class="'inline-flex items-center justify-center px-5 py-2.5 gap-2 rounded-lg bg-(--bg-2) text-(--text) border transition-all duration-200 hover:bg-(--text) hover:text-(--bg) hover:border-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--focus) fs-body shadow-sm leading-relaxed whitespace-normal wrap-break-word max-w-[65%] sm:max-w-none'"
                :project-type="'audit'" :sub-type="'audit-flash'" />
        </LandingSection>

        <!-- CTA section -->
        <IndexSection id="problem-section" :class="bgColors?.[0]" :fill="fillColors?.[1]">
            <template #tag>
                <span class="font-semibold lg:text-center text-(--text-2) tracking-widest uppercase fs-small">
                    {{ t('index.problem_section.tag') }}
                </span>
            </template>

            <template #title>
                <h2 id="problem-title"
                    class="font-semibold leading-snug text-scalable tracking-tight lg:font-extrabold lg:leading-none lg:text-center mb-4 lg:mb-7 xl:px-36 fs-title">
                    {{ t('index.problem_section.title') }}
                </h2>
            </template>

            <template #description>
                <p class="lg:text-center w-full text-(--text-2) mb-6 sm:px-16 xl:px-48 fs-lead">
                    {{ t('index.problem_section.description') }}
                </p>
            </template>

            <QuestionContainer :elements="questionElements" />

            <p class="text-center w-full text-(--text-2) my-6 sm:px-16 xl:px-48 fs-lead">
                {{ t('index.problem_section.commitment') }}
            </p>

            <LazyDoodlesSelfieDoodle class="w-full md:w-1/2 lg:w-1/3 xl:w-1/4 2xl:w-1/5" :bg-color="'var(--bg-3)'"
                :fill-color="'var(--accent)'" :stroke-color="'var(--text)'" />
        </IndexSection>

        <!-- Plan section (Prestations) -->
        <IndexSection id="services-section" :class="bgColors?.[1]" :fill="fillColors?.[2]">
            <template #tag>
                <span class="font-semibold lg:text-center text-(--text-2) tracking-widest uppercase fs-small">
                    {{ t('index.services_section.tag') }}
                </span>
            </template>

            <template #title>
                <h2 id="services-title"
                    class="font-semibold leading-snug text-scalable tracking-tight lg:font-extrabold lg:leading-none lg:text-center mb-4 lg:mb-7 xl:px-36 fs-title">
                    {{ t('index.services_section.title') }}
                </h2>
            </template>

            <template #description>
                <p class="font-normal lg:text-center w-full text-(--text-2) mb-6 sm:px-16 xl:px-48 fs-lead">
                    {{ t('index.services_section.description') }}
                </p>
            </template>

            <ServicesContainer :services="servicesContainerItems" :service-page="false" />

            <p class="flex flex-col font-normal lg:text-center w-full text-(--text-2) my-6 sm:px-16 xl:px-48 fs-lead">
                <span>{{ t('index.services_section.want_more.question') }}</span>
                <span>{{ t('index.services_section.want_more.answer') }}</span>
            </p>
            <ContactLinkBase :cta-label="t('index.landing_section.cta_contact_me')" :cta-icon="'fa7-solid:message'"
                :cta-class="'inline-flex items-center justify-center px-5 py-2.5 gap-2 rounded-lg bg-(--bg-2) text-(--text) border transition-all duration-200 hover:bg-(--text) hover:text-(--bg) hover:border-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--focus) fs-body shadow-sm whitespace-normal break-words'"
                :project-type="'message'" />
        </IndexSection>

        <!-- Secondary Plan section (Prestations secondaires) -->
        <IndexSection id="services-section-secondary" :class="bgColors?.[1]" :fill="fillColors?.[2]">
            <template #tag>
                <span class="font-semibold lg:text-center text-(--text-2) tracking-widest uppercase fs-small">
                    {{ t('index.services_secondary_section.tag') }}
                </span>
            </template>

            <template #title>
                <h2 id="services-secondary-title"
                    class="font-semibold leading-snug text-scalable tracking-tight lg:font-extrabold lg:leading-none lg:text-center mb-4 lg:mb-7 xl:px-36 fs-title">
                    {{ t('index.services_secondary_section.title') }}
                </h2>
            </template>

            <template #description>
                <p class="font-normal lg:text-center w-full text-(--text-2) mb-6 sm:px-16 xl:px-48 fs-lead">
                    {{ t('index.services_secondary_section.description') }}
                </p>
            </template>

            <ServicesContainer :services="secondaryServicesContainerItems" :service-page="false" />

            <p class="flex flex-col font-normal lg:text-center w-full text-(--text-2) my-6 sm:px-16 xl:px-48 fs-lead">
                <span>{{ t('index.services_section.want_more.question') }}</span>
                <span>{{ t('index.services_section.want_more.answer') }}</span>
            </p>
            <ContactLinkBase :cta-label="t('index.landing_section.cta_contact_me')" :cta-icon="'fa7-solid:message'"
                :cta-class="'inline-flex items-center justify-center px-5 py-2.5 gap-2 rounded-lg bg-(--bg-2) text-(--text) border transition-all duration-200 hover:bg-(--text) hover:text-(--bg) hover:border-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--focus) fs-body shadow-sm whitespace-normal break-words'"
                :project-type="'message'" />
        </IndexSection>

        <!-- Expertise section (Process) -->
        <IndexSection id="expertise-section" :class="bgColors?.[2]" :fill="fillColors?.[3]">
            <template #tag>
                <span class="font-semibold lg:text-center text-(--text-2) tracking-widest uppercase fs-small">
                    {{ t('index.expertise_section.tag') }}
                </span>
            </template>

            <template #title>
                <h2 id="expertise-title"
                    class="font-semibold leading-snug text-scalable tracking-tight lg:font-extrabold lg:leading-none lg:text-center mb-4 lg:mb-7 xl:px-36 fs-title">
                    {{ t('index.expertise_section.title') }}
                </h2>
            </template>

            <template #description>
                <p class="font-normal lg:text-center max-w-[60vw] text-(--text-2) mb-6 sm:px-16 xl:px-48 fs-lead">
                    {{ t('index.expertise_section.description') }}
                </p>
            </template>

            <ProcessContainer :elements="expertiseElements" :variant="'process'" />
        </IndexSection>

        <!-- Section différenciation (ou la fin de la section process) -->
        <IndexSection id="differenciation-section" :class="bgColors?.[3]" :fill="fillColors?.[4]">
            <template #tag>
                <span class="font-semibold lg:text-center text-(--text-2) tracking-widest uppercase fs-small">
                    {{ t('index.differenciation_section.tag') }}
                </span>
            </template>

            <template #title>
                <h2 id="differenciation-title"
                    class="font-semibold leading-snug text-scalable tracking-tight lg:font-extrabold lg:leading-none lg:text-center mb-4 lg:mb-7 xl:px-36 fs-title">
                    {{ t('index.differenciation_section.title') }}
                </h2>
            </template>

            <template #description>
                <p class="font-normal lg:text-center max-w-[60vw] text-(--text-2) mb-6 sm:px-16 xl:px-48 fs-lead">
                    {{ t('index.differenciation_section.description') }}
                </p>
            </template>

            <ProcessContainer :elements="differenciationElements" :variant="'differentiation'" />
        </IndexSection>

        <!-- Partenaires section -->
        <IndexSection id="partner-section" :class="bgColors?.[4]" :fill="fillColors?.[5]">
            <template #tag>
                <span class="font-semibold lg:text-center text-(--text-2) tracking-widest uppercase fs-small">
                    {{ t('index.partner_section.tag') }}
                </span>
            </template>

            <template #title>
                <h2 id="partner-title"
                    class="font-semibold leading-snug text-scalable tracking-tight lg:font-extrabold lg:leading-none lg:text-center mb-4 lg:mb-7 xl:px-36 fs-title">
                    {{ t('index.partner_section.title') }}
                </h2>
            </template>

            <template #description>
                <p class="font-normal lg:text-center max-w-[60vw] text-(--text-2) mb-6 sm:px-16 xl:px-48 fs-lead">
                    {{ t('index.partner_section.description') }}
                </p>
            </template>

            <PartnerBentoGrid :partners="partnerElements" :class="grayscale ? 'grayscale-100' : ''" />
        </IndexSection>

        <!-- Clients section -->
        <IndexSection v-if="clientsCarouselItems.length !== 0" id="client-section" :class="bgColors?.[4]" :fill="fillColors?.[5]">
            <template #tag>
                <span class="font-semibold lg:text-center text-(--text-2) tracking-widest uppercase fs-small">
                    {{ t('index.client_section.tag') }}
                </span>
            </template>

            <template #title>
                <h2 id="client-title"
                    class="font-semibold leading-snug text-scalable tracking-tight lg:font-extrabold lg:leading-none lg:text-center mb-4 lg:mb-7 xl:px-36 fs-title">
                    {{ t('index.client_section.title') }}
                </h2>
            </template>

            <template #description>
                <p class="font-normal lg:text-center max-w-[60vw] text-(--text-2) mb-6 sm:px-16 xl:px-48 fs-lead">
                    {{ t('index.client_section.description') }}
                </p>
            </template>

            <ClientCarousel v-if="clientsCarouselItems.length !== 0" :client="clientsCarouselItems" />
            <div v-else class="flex flex-col justify-center items-center w-full gap-6">
                <ContactLinkBase :cta-label="t('index.client_section.be_the_first')" :cta-icon="'fa7-solid:heart'"
                    :cta-class="'px-5 py-2.5 gap-2 rounded-lg bg-(--text) border border-(--accent)/40 text-(--bg) font-medium transition-colors hover:bg-(--bg-3)/10 hover:text-(--text) hover:border-(--text) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(---focus) fs-subtitle whitespace-normal break-words'" />

                <SprintingDoodle class="w-full md:w-1/2 lg:w-1/3 xl:w-1/4 2xl:w-1/5" :bg-color="`var(--card-about-bg)`"
                    :fill-color="'var(--brand-color)'" :stroke-color="'var(--text-2)'" />
            </div>
        </IndexSection>

        <!-- Contact section (CTA) -->
        <IndexSection id="contact-section" :class="bgColors?.[5]" :fill="fillColors?.[6]">
            <template #tag>
                <span class="font-semibold lg:text-center text-(--text-2) tracking-widest uppercase fs-small">
                    {{ t('index.contact_section.tag') }}
                </span>
            </template>

            <template #title>
                <h2 id="contact-title"
                    class="font-semibold leading-snug text-scalable tracking-tight lg:font-extrabold lg:leading-none lg:text-center mb-4 lg:mb-7 xl:px-36 fs-title">
                    {{ t('index.contact_section.title') }}
                </h2>
            </template>

            <template #description>
                <p class="font-normal lg:text-center max-w-[60vw] text-(--text-2) mb-6 sm:px-16 xl:px-48 fs-lead">
                    {{ t('index.contact_section.description') }}
                </p>
            </template>

            <ContactLinkBase :cta-label="t('index.landing_section.cta_project')" :cta-icon="'fa7-solid:comment-dots'"
                :cta-class="'inline-flex items-center justify-center px-5 py-2.5 gap-2 rounded-lg bg-(--text) text-(--bg) border border-transparent transition-all duration-200 hover:bg-(--bg-3)/10 hover:text-(--text) hover:border-(--text) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--focus) fs-lead shadow-md whitespace-normal break-words'" />

            <div
                class="w-full bg-(--bg-2) border border-solid border-(--border-medium) rounded-xl my-8 p-6 text-center">
                <p class="text-(--text) font-medium">
                    {{ t('index.contact_section.reassurance_banner') }}
                </p>
            </div>

            <ContactLinkBase :cta-label="t('index.landing_section.cta_contact_me')" :cta-icon="'fa7-solid:message'"
                :cta-class="'inline-flex items-center justify-center px-5 py-2.5 gap-2 rounded-lg bg-(--bg-2) text-(--text) border transition-all duration-200 hover:bg-(--text) hover:text-(--bg) hover:border-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--focus) fs-body shadow-sm whitespace-normal break-words'"
                :project-type="'message'" />
        </IndexSection>
    </UContainer>
</template>