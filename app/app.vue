<script setup lang="ts">
const { t, locale, locales } = useI18n();

useSeoMeta({
  ogSiteName: "CodeKorico",
  ogType: 'website',
  twitterCard: 'summary_large_image',
  articleAuthor: ['CodeKorico'],
  ogLocale: 'fr_FR',
  ogLocaleAlternate: 'en_US',
  ogImage: 'https://codekorico.com/website_banner.png',
  ogImageAlt: t('seo.home.description'),
  ogImageType: 'image/png',
  ogImageWidth: 1900,
  ogImageHeight: 778,
});

useSchemaOrg([
  defineLocalBusiness({
    innerHTML: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "name": "CodeKorico",
      "image": "https://codekorico.com/website_banner.png",
      "@id": "https://codekorico.com",
      "url": "https://codekorico.com",
      "telephone": "+33743347803",
      "priceRange": "$$", // $$ pour tarifs modérés / accessibles; $$$ pour tarifs élevés / haut de gamme
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "555 Chemin des Traverses, Pépinière l'Espélidou",
        "addressLocality": "Lachapelle-sous-Aubenas",
        "postalCode": "07200",
        "addressRegion": "Ardèche",
        "addressCountry": "FR"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "44.5654",
        "longitude": "4.2852"
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday"
        ],
        "opens": "09:00",
        "closes": "17:00"
      },
      "sameAs": [
        "https://linkedin.com/in/aurelien-gasnier",
        "https://github.com/AeRogue666",
        "https://codekorico.medium.com",
        "https://www.facebook.com/people/CodeKorico/61596505328017/",
        "https://pollen.coop/entrepreneur/codekorico-developpement-web-accessibilite-formation/",
      ],
      "knowsAbout": [
        "développement web accessible",
        "accessibilité numérique",
        "eco-conception web",
        "optimisation seo",
        "performance web",
        "maintenance informatique",
        "dépannage informatique à domicile",
        "dépannage informatique à distance",
        "formation numérique",
        "intelligence artificielle éthique",
        "conformité RGAA",
        "hébergement web européen RGPD",
        "nuxt.js",
        "vue.js",
        "storyblok",
        "prismic",
        "strapi",
        "directus",
        "cms",
        "shopify",
        "wordpress",
      ],
      "areaServed": [
        {
          "@type": "AdministrativeArea",
          "name": "Ardèche"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Drôme"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Haute-Loire"
        },
        {
          "@type": "Place",
          "name": "Aubenas"
        },
        {
          "@type": "Place",
          "name": "Lachapelle-sous-Aubenas"
        },
        {
          "@type": "Place",
          "name": "Privas"
        },
        {
          "@type": "Place",
          "name": "Annonay"
        },
        {
          "@type": "Place",
          "name": "Vallon-Pont-d'Arc"
        },
        {
          "@type": "Place",
          "name": "Le Teil"
        },
        {
          "@type": "Place",
          "name": "Guilherand-Granges"
        },
        {
          "@type": "Place",
          "name": "Valence"
        },
        {
          "@type": "Place",
          "name": "Montélimar"
        },
        {
          "@type": "Place",
          "name": "Romans-sur-Isère"
        },
        {
          "@type": "Place",
          "name": "Pierrelatte"
        },
        {
          "@type": "Place",
          "name": "Livron-sur-Drôme"
        },
        {
          "@type": "Place",
          "name": "Tournon-sur-Rhône"
        },
        {
          "@type": "Place",
          "name": "Le Puy-en-Velay"
        },
        {
          "@type": "Place",
          "name": "Yssingeaux"
        },
        {
          "@type": "Place",
          "name": "Monistrol-sur-Loire"
        }
      ],
      "alternateName": [
        "CodeKorico",
        "Aureldev",
      ],
      "parentOrganization": {
        "@type": "Organization",
        "name": "Pollen SCOP",
        "url": "https://pollen.coop"
      }
    }
    )
  })
]);
</script>

<template>
  <UApp>
    <a href="#main-content"
      class="absolute -top-full left-0 sr-only focus:not-sr-only focus:top-0 focus:bg-(--bg) focus:text-(--text) focus:py-2 focus:px-4 focus:z-50">
      {{ t('header.skip_content') }}
    </a>
    <NuxtAnnouncer />
    <NuxtRouteAnnouncer />
    <NuxtLayout />
  </UApp>
</template>