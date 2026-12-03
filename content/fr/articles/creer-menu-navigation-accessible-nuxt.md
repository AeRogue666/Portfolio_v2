---
title: Sauver le soldat Burger - Bâtir un menu mobile et desktop enfin accessible avec Nuxt 4 et Nuxt UI v3
created_at: "2026-11-26"
description: Ne coincez plus vos utilisateurs clavier dans votre DOM. Apprenez à coder un menu mobile et desktop accessible avec Nuxt 4, Nuxt UI v3, focus trap et inert.
feed_summary: La majorité des menus burger mobiles sont un escape game involontaire pour les lecteurs d'écran et la navigation clavier. Voici un guide pratique et prêt à l'emploi pour corriger votre architecture avec Nuxt 4, Tailwind CSS v4, Reka Ui et l'attribut HTMl natif inert.
feed_title: Bâtir un menu mobile et desktop accessible avec Nuxt 4 et Nuxt UI v3
accessible_name: déclaration d'accessibilité - l'envers du décor
locale: fr
kind: article
previewUrl: /articles/creer-menu-navigation-accessible-nuxt
slug: creer-menu-navigation-accessible-nuxt
translationKey: "menu-accessible-nuxt"
pinned: false
tags:
  - accessibilite
  - a11y
  - nuxt 4
  - nuxt ui
  - vue.js
  - tailwindcss
---

> "il y a trois sortes de mensonges: les mensonges, les gros mensonges et les benchmarks". - un développeur lucide (ou presque Mark Twain).

S'il y a bien un composant qui symbolise à lui seul le naufrage de l'accessibilité sur le web moderne, c'est le menu mobile (celui-dont-on-ne-doit-pas-prononcer-le-nom). Ce fameux bouton burger à trois traits qui cache souvent une misère technique sans nom.

Vous avez claqué le budget annuel d'une petite commune dans une refonte graphique rutilante, les animations glissent comme du beurre sur une poêle chaude, mais votre navigation s'effondre au moindre passage d'un lecteur d'écran ou d'un utilisateur qui navigue au clavier ? Bravo, vous venez de construire un escape game involontaire.

Le coupable est presque toujours le même : la flemme CSS. La majorité des menus se contentent de planquer un bloc visuellement avec un `opacity: 0` ou de l'expédier hors de l'écran via un `transform: translateX(-100%)`, sans jamais prévenir l'arbre d'accessibilité. Résultat des courses : l'utilisateur au clavier appuie sur `Tab` et part explorer les limbes invisibles de votre DOM. Le focus se perd dans le néant, l'utilisateur rage-quit, et votre taux de conversion plonge avec lui.

::responsive-image
---
title: ""
desktop: "/images/article/creer-menu-navigation-accessible-nuxt/a11y_is_dead.png"
tablet: "/images/article/creer-menu-navigation-accessible-nuxt/a11y_is_dead.png"
mobile: "/images/article/creer-menu-navigation-accessible-nuxt/a11y_is_dead.png"

---
::

Aujourd'hui, on remet les pendules à l'heure. On va bâtir une architecture de navigation (mobile et desktop) propre, robuste et réellement utilisable par tout le monde. On va le faire avec Nuxt 4, Tailwind CSS v4 et Nuxt UI v3 (propulsé par les primitives Reka UI). Et si vous codez sous React, Svelte ou en JavaScript pur sans filet de sécurité, restez dans le coin : les concepts d'accessibilité qu'on va voir ici sont universels et sauveront aussi vos interfaces

## 1. Le chef d'orchestre : la barre de navigation (`AppHeader.vue`)

Pour éviter de coder un plat de spaghettis impossible à maintenir, on découpe notre navigation en composants sémantiques. Le point d'entrée, c'est notre en-têt(`<UHeader>`), qui va jouer le rôle d'aiguilleur entre l'affichage mobile et l'affichage grand écran.

On crée un composant parent `AppHeader` dans le dossier `components/layout/` de Nuxt 4 :

```vue
<script setup lang="ts">
const isDesktopSidebarCollapsed = useState("sidebar-collapsed", () => false)
</script>

<template>
 <UHeader class="flex items-center w-full h-24 bg-(--bg) p-4 border-b border-(--border-medium) gap-2 relative z-50" 
 :ui="{ container: 'max-w-none mx-6' }">
  <!-- Réservé exclusivement à la navigation mobile -->
  <template #toggle>
   <AppSidebarMobile />
  </template>
  
  <template #left>
   <!-- Bouton pour plier/déplier le menu latéral au format desktop -->
   <UButton id="button-sidebar-desktop" variant="ghost" color="neutral" icon="i-fa7-solid-bars" size="xl" :aria-expanded="!isDesktopSidebarCollapsed" aria-controls="sidebar-left-desktop" :aria-label="isDesktopSidebarCollapsed ? 'Afficher le menu latéral' : 'Masquer le menu latéral'" class="hidden lg:flex" @click="isDesktopSidebarCollapsed = !isDesktopSidebarCollapsed" />
   
   <!-- LOGO DU SITE -->
   <UContainer :class="isDesktopSidebarCollapsed ? 'hidden' : 'hidden md:flex'">
    <NuxtLink to="/" class="text-xl font-black text-neutral-50 tracking-wider">
     Mon <span class="text-amber-600">Site</span>
    </NuxtLink>
   </UContainer>
  </template>
  
  <template #right>
   <div class="flex items-center gap-4">
    <!-- Contenu additionnel (CTA, profil utilisateur, etc.) - requiert votre carte bancaire --> 
   </div>
  </template>
 </UHeader>
</template>
```

Notez deux détails qui changent la vie des lecteurs d'écran sur le bouton desktop : l'attribut `:aria-expanded` qui annonce clairement si le tiroir est ouvert ou fermé, et `aria-controls` qui fait le lien logique avec l'identifiant du menu qu'il pilote. C'est gratuit, propre, et ça évite de laisser les utilisateurs dans le flou.

## 2. Le tiroir mobile sans piège mortel (`AppSidebarMobile.vue`)

Sur mobile et tablette, la navigation se réfugie dans un panneau coulissant latéral. C'est ici que le composant `USlideover` de Nuxt UI v3 sort les muscles. Sous le capot, il gère toute la plomberie ARIA pour transformer ce panneau en une véritable modale interactive reconnue par les technologies d'assistance.

On crée `components/AppSidebarMobile.vue` :

```vue
<script setup lang="ts">
import { ref } from "vue"

const isOpen = ref(false)
</script>

<template>
 <div class="lg:hidden">
  <UButton id="button-sidebar-mobile" variant="ghost" color="neutral" icon="i-fa7-solid-bars" size="xl" :aria-expanded="isOpen" aria-controls="sidebar-left-mobile" :aria-label="isOpen ? 'Fermer le menu de navigation' : 'Ouvrir le menu de navigation'" @click="isOpen = !isOpen" />
  
  <USlideover v-model:open="isOpen" side="left" id="sidebar-left-mobile" description="Utilisez la touche Tabulation pour parcourir les rubriques du site." :ui="{
  content: 'flex flex-col justify-between w-screen sm:max-w-md h-screen bg-(--bg) p-6 border-r border-(--border-medium)',
  body: 'flex-1 mt-6 p-0 overflow-y-auto'
  }">
  <template #body>
   <nav aria-label="Navigation principale" class="flex flex-col space-y-4">
    <NuxtLink to="/" class="text-lg font-medium py-3 px-4 rounded-xl text-neutral-300 hover:bg-neutral-900 hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-amber-400 motion-safe:transition-colors" @click="isOpen = false">
    Accueil
    </NuxtLink>
    <NuxtLink to="/services" class="text-lg font-medium py-3 px-4 rounded-xl text-neutral-300 hover:bg-neutral-900 hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-amber-400 motion-safe:transition-colors" @click="isOpen = false">
    Nos Prestations
    </NuxtLink>
    <NuxtLink to="/a-propos" class="text-lg font-medium py-3 px-4 rounded-xl text-neutral-300 hover:bg-neutral-900 hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-amber-400 motion-safe:transition-colors" @click="isOpen = false">
    A Propos
    </NuxtLink>
    <NuxtLink to="/contact" class="text-lg font-medium py-3 px-4 rounded-xl text-neutral-300 hover:bg-neutral-900 hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-amber-400 motion-safe:transition-colors" @click="isOpen = false">
    Contact
    </NuxtLink>
   </nav>
  </template>
  
  <template #footer>
   <UButton label="Fermer le menu" color="neutral" variant="outline" block size="lg" class="rounded-xl border-(--border-medium) focus-visible:outline-4 focus-visible:outline-amber-400" @click="isOpen = false" />
  </template>
  </USlideover>
 </div>
</template>
```

Petite subtilité cruciale : on passe bien une prop `title="Menu principal"` au `USlideover` en plus de la description. Une boîte de dialogue sans titre accessible, c'est comme un livre sans couverture : un lecteur d'écran va annoncer "Boîte de dialogue" sans dire de quoi il s'agit. De plus, NuxtLink ajoute automatiquement `aria-current="page"` sur le lien correspondant à la route active. Votre utilisateur sait toujours où il met les pieds.

## 3. Focus Trap et touche Echap : les videurs de votre DOM

Si vous deviez coder un tiroir mobile en JavaScript pur, vous devriez gérer à la main deux mécanismes qui font souvent transpirer les développeurs front-end. Grâce à Reka UI, tout est géré nativement :

- **Le Focus Trap (Piège à focus) :** Dès que `USlideover` s'ouvre, il verrouille les portes. Le focus clavier et le lecteur d'écran sont confinés à l'intérieur du panneau. L'utilisateur a beau marteler la touche `Tab`, il bouclera sagement entre les liens du menu et le bouton de fermeture. Impossible d'aller se perdre sur les liens du footer cachés derrière le voile sombre.
- **La fermeture au clavier (Touche Échap) :**  C'est un réflexe universel au clavier. Appuyer sur **Échap** ferme immédiatement le volet. Mais le vrai luxe, c'est la restitution du focus : le composant **renvoie automatiquement le curseur sur le bouton burger** qui a ouvert le menu. L'utilisateur reprend exactement là où il s'était arrêté, sans devoir retraverser toute la page depuis le début.

## 4. Le panneau Desktop et l'attribut magique `inert` (`AppSidebarDesktop.vue`)

Sur grand écran (`lg:block`), on affiche une barre latérale fixe (`<aside>`). Le problème classique survient quand l'utilisateur clique sur le bouton pour la replier : on veut une jolie transition CSS qui la fait glisser et disparaître, mais on ne veut surtout pas que les liens qu'elle contient restent atteignables au clavier pendant qu'elle est cachée.

C'est là qu'intervient le héros méconnu du HTML moderne : l'attribut `inert`.

Désormais supporté nativement par tous les navigateurs majeurs, `inert` indique au navigateur qu'un élément et tous ses enfants doivent être totalement figés. Plus de clics, plus de sélection de texte, plus d'arrêt avec la touche `Tab`, et invisibilité totale pour les lecteurs d'écran. Le tout, sans casser vos animations CSS de sortie (contrairement à un brutal `display:none`).

On crée donc `components/AppSidebarDesktop.vue` au même endroit que `AppSidebarMobile.vue` :

```vue
<script setup lang="ts">
const isCollapsed = useState('sidebar-collapsed')
</script>

<template>
 <aside id="sidebar-left-desktop" :aria-hidden="isCollapsed" :inert="isCollapsed" class="hidden lg:block w-64 h-fit bg-(--bg) sticky top-24 overflow-y-auto shrink-0 transition-all duration-300" :class="isCollapsed ? 'opacity-0 pointer-events-none translate-x-full' : 'opacity-100 translate-x-0'">
  <nav aria-label="Navigation principale" class="flex flex-col space-y-4">
   <NuxtLink to="/" class="text-lg font-medium py-3 px-4 rounded-xl text-neutral-300 hover:bg-neutral-900 hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-amber-400 transition-colors">
    Accueil
   </NuxtLink>
   <NuxtLink to="/services" class="text-lg font-medium py-3 px-4 rounded-xl text-neutral-300 hover:bg-neutral-900 hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-amber-400 transition-colors">
    Nos Prestations
   </NuxtLink>
   <NuxtLink to="/a-propos" class="text-lg font-medium py-3 px-4 rounded-xl text-neutral-300 hover:bg-neutral-900 hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-amber-400 transition-colors">
    A Propos
   </NuxtLink>
   <NuxtLink to="/contact" class="text-lg font-medium py-3 px-4 rounded-xl text-neutral-300 hover:bg-neutral-900 hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-amber-400 transition-colors">
    Contact
   </NuxtLink>
  </nav>
 </aside>
</template>
```


## 5. Les deux péchés capitaux du CSS (et comment s'en repentir)

Un DOM bien structuré ne suffit pas si votre feuille de style sabote l'expérience visuelle ou physique de vos visiteurs.
Voici les deux règles d'or à graver sur votre bureau, dans le marbre et dans votre tête.

### A. bannissez le `outline:none` sauvage (`focus-visible`)

Supprimer le contour de focus par défaut des navigateurs parce que "*ça fait un cadre bleu moche quand je clique*", c'est l'équivalent numérique de retirer les rampes d'escalier parce que ça gâche la perspective du hall d'entrée. Sans indicateur visuel, naviguer au clavier revient à jouer à colin-maillard sur une autoroute.

::responsive-image
---
title: ""
desktop: "/images/article/creer-menu-navigation-accessible-nuxt/a11y_debt.png"
tablet: "/images/article/creer-menu-navigation-accessible-nuxt/a11y_debt.png"
mobile: "/images/article/creer-menu-navigation-accessible-nuxt/a11y_debt.png"

---
::

La solution moderne s'appelle `focus-visible` (disponible nativement en CSS et via le préfixe `focus-visible` dans Tailwind). Ce sélecteur est intelligent : il n'affiche pas le contour lors d'un clic à la souris ou au doigt, mais il dégaine immédiatement un encadré bien contrasté (ici en jaune ambré `outline-amber-400`) dès qu'une touche du clavier est utilisée. Tout le monde est content : le designer garde son interface épurée au clic, et l'utilisateur au clavier voit parfaitement où il se trouve.

**Petit plus** : Associé le texte à une couleur de fond respectant un ratio de contraste supérieur à 4.5:1 comme l'exige le WCAG niveau AA, votre menu reste lisible en toutes circonstances, même sur un écran mobile exposé en plein soleil.

### B. Calmez vos animations (`motion-safe`)

Les panneaux qui glissent, rebondissent et fondent à l'écran flattent l'ego du développeur, mais ils peuvent déclencher de vrais malaises physiques (nausées, migraines, perte d'équilibre) chez les personnes souffrant de troubles vestibulaires (dysfonctionnement du système vestibulaire situé dans l'oreille interne contrôlant l'équilibre, la perception des mouvements et la stabilité du regard, pouvant provoquer des chutes, des nausées, des migraines, ou même des malaises).

Tous les systèmes d'exploitation proposent une option "Réduire les animations". En CSS pur, cela correspond à la media query `prefers-reduced-motion`. Avec Tailwind, il suffit de préfixer vos classes de transition par `motion-safe` :

```postcss
 class="motion-safe:transition-all motion-safe:duration-300"
```

Si l'utilisateur a activé la réduction des mouvements sur son téléphone ou son ordinateur, l'animation est purement et simplement court-circuitée : le menu s'affiche ou disparaît instantanément, sans aucun effet de glissement.

## Conclusion : L'accessibilité n'est pas une option payante

Bâtir une navigation propre avec Nuxt 4 et Nuxt UI v3 ne demande pas de réinventer la roue ni de passer trois semaines à lire des spécifications techniques indigentes. En associant les bons composants sémantiques, en verrouillant les zones masquées avec `inert`, et en respectant les préférences visuelles et motrices de vos utilisateurs, vous transformez un composant souvent catastrophique en un modèle de fluidité. Votre code est plus léger, vos utilisateurs sont autonomes, et votre bouton burger cesse enfin d'être un piège à souris.

> L'article est mis en forme par Gemini avec pour base les éléments que je lui fournis (tous vérifiés, de sources connues et fiables). Je rédige la base de la structure, le code, et le fond, et l'IA m'aide à arrondir les angles sur la forme et la présentation.
