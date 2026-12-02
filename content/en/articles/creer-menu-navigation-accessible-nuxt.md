---
title: Sauver le soldat Burger - Bâtir un menu mobile et desktop enfin accessible avec Nuxt 4 et Nuxt UI v3
created_at: "2026-11-26"
description: 
feed_summary: 
feed_title: Sauver le soldat Burger - Bâtir un menu mobile et desktop enfin accessible avec Nuxt 4 et Nuxt UI v3
accessible_name: déclaration d'accessibilité - l'envers du décor
locale: en
kind: article
previewUrl: /articles/coder-navigation-accessible-nuxt
slug: coder-navigation-accessible-nuxt
pinned: false
tags:
  - accessibilite
  - conformite
  - rgaa
---

S'il y a bien un composant qui symbolise à lui seul le naufrage de l'accessibilité sur le "nouveau web", c'est le menu mobile (le fameux bouton burger). Vous avez mis 3 millions d’euros dans une refonte graphique, et votre menu s’effondre au moindre passage d’un lecteur d’écran ou d'une tabulation clavier ? Félicitations, vous avez du boulot devant vous.

Pourquoi ? Parce que la majorité des menus modernes se contentent de masquer visuellement un bloc en CSS (`opacity: 0` ou un simple `transform: translateX`) sans gérer l'arbre d'accessibilité. Résultat : l'utilisateur au clavier continue de tabuler sur des liens invisibles cachés derrière l'écran, le focus se perd, et la navigation devient impossible.

Voyons comment bâtir un menu mobile (Drawer) irréprochable avec **Nuxt 4**, **Tailwind CSS**, et **Nuxt UI v3** (propulsé par **Reka UI**) en résolvant pas à pas les vrais défis du terrain.

## 1. L'architecture de la barre de navigation (`AppHeader.vue`)

Pour créer une interface robuste, nous allons découper notre navigation en composants sémantiques réutilisables. Le point d'entrée est notre en-tête (`<UHeader>`), qui orchestre le bouton mobile et le bouton desktop.

Nous allons créer un composant parent `AppHeader` que nous allons mettre dans le dossier `layout` des composants Nuxt 4 (ce qui doit ressembler à `components/layout/AppHeader.vue`) :

```vue
<script setup lang="ts">
// gestionnaire d'état partagé pour l'ouverture/fermeture du menu Desktop
const isDesktopSidebarCollapsed = useState("sidebar-collapsed", () => false)
</script>

<template>
	<UHeader class="flex items-center w-full h-24 bg-(--bg) p-4 border-b border-(--border-medium) gap-2 relative z-50" 
	:ui={ container: 'max-w-none mx-6' }>
		<!-- Réservé exclusivement à la navigation mobile -->
		<template #toggle>
			<AppSidebarMobile />
		</template>
		
		<template #left>
			<!-- Bouton pour plier/déplier le menu latéral au format desktop -->
			<UButton id="button-sidebar-desktop" variant="ghost" color="neutral" icon="i-fa7-solid-bars" size="xl" aria-label="Basculer l'affichage du menu latéral" class="hidden lg:flex" @click="isDesktopSidebarCollapsed = !isDesktopSidebarCollapsed" />
			
			<!-- LOGO DU SITE -->
			<UContainer :class="isDesktopSidebarCollapsed ? 'hidden' : 'hidden md:flex'">
				<NuxtLink to="/" class="text-xl font-black text-neutral-50 tracking-wider">
					Mon <span class="text-amber-600">Site</span>
				</NuxtLink>
			</UContainer>
		</template>
		
		<template #right>
			<div class="flex items-center gap-4">
				<!-- Contenu additionnel droit -->	
			</div>
		</template>
	</UHeader>
</template>
```

## 2. Le panneau Mobile Accessible (`AppSidebarMobile.vue`)

Sur les écrans mobiles ou tactiles, la navigation est déportée dans un volet coulissant latéral. C'est là que le composant `USlideover` de Nuxt UI v3 déploie toute sa puissance sémantique. Il s'occupe d'injecter les bons attributs ARIA pour que l'utilisateur de lecteur d'écran sache immédiatement qu'une modale interactive est active.

Nous allons créer un composant `AppSidebarMobile.vue` que nous allons mettre dans le dossier des composants de Nuxt 4 (ce qui donne `components/AppSidebarMobile.vue`) :

```vue
<script setup lang="ts">
import { ref } from "vue"

const isOpen = ref(false)
</script>

<template>
	<div class="lg:hidden">
		<UButton id="button-sidebar-mobile" variant="ghost" color="neutral" icon="i-fa7-solid-bars" size="xl" :aria-label="isOpen ? 'Fermer le menu de navigation' : 'Ouvrir le menu de navigation'" @click="isOpen = !isOpen" />
		
		<USlideover v-model:open="isOpen" side="left" id="sidebar-left-mobile" description="Utilisez la touche Tabulation pour parcourir les rubriques du site." :ui="{
		content: 'flex flex-col justify-between w-screen sm:max-w-md h-screen bg-(--bg) p-6 border-r border-(--border-medium)',
		body: 'flex-1 mt-6 p-0 overflow-y-auto'
		}">
		<template #body>
			<nav class="flex flex-col space-y-4">
				<NuxtLink to="/" class="text-lg font-medium py-3 px-4 rounded-xl text-neutral-300 hover:bg-neutral-900 hover:text-amber-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400 transition-colors" @click="isOpen = false">
				Accueil
				</NuxtLink>
				<NuxtLink to="/services" class="text-lg font-medium py-3 px-4 rounded-xl text-neutral-300 hover:bg-neutral-900 hover:text-amber-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400 transition-colors" @click="isOpen = false">
				Nos Prestations
				</NuxtLink>
				<NuxtLink to="/a-propos" class="text-lg font-medium py-3 px-4 rounded-xl text-neutral-300 hover:bg-neutral-900 hover:text-amber-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400 transition-colors" @click="isOpen = false">
				A Propos
				</NuxtLink>
				<NuxtLink to="/contact" class="text-lg font-medium py-3 px-4 rounded-xl text-neutral-300 hover:bg-neutral-900 hover:text-amber-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400 transition-colors" @click="isOpen = false">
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

## 3. Focus Trap et touche Echap : Les Gardiens du DOM

En coulisses, Nuxt UI v3 utilise des primitives qui gèrent nativement les deux plus grands défis de l'accessibilité sur mobile :

- **Le Focus Trap (Piège à focus) :** Dès que le composant `USlideover` passe à l'état `open`, e focus du clavier ou du lecteur d'écran est automatiquement capturé et confiné à l'intérieur du conteneur mobile. L'utilisateur au clavier a beau appuyer sur `Tab`, - il naviguera en boucle uniquement entre les liens du menu et le bouton de fermeture. Il ne peut plus s'égarer sur les liens invisibles restés en arrière-plan sur la page d'accueil.
    
- **La fermeture au clavier (Touche Échap) :** Un utilisateur au clavier s'attend légitimement à pouvoir fermer n'importe quel volet volant en appuyant sur la touche **Échap (Escape)**. Nuxt UI intercepte cet événement par défaut pour nettoyer le DOM et, subtilité indispensable, **il renvoie le focus précisément sur le bouton déclencheur mobile** qui avait ouvert le menu. L'utilisateur sait exactement où il se trouve et reprend sa navigation sans encombre.

## 4. Le panneau latéral Desktop et l'attribut `inert` (`AppSidebarDesktop.vue`)

Pour les écrans d'ordinateurs (`lg:block`), nous utilisons un panneau fixe sur le côté (`<aside>`). Le défi technique ici est d'éviter qu'un utilisateur naviguant au clavier ne puisse tabuler à l'intérieur du menu lorsque celui-ci est masqué ou plié visuellement.

Pour résoudre cela, Nuxt 4 et Tailwind v4 nous permettent d'exploiter un attribut HTML5 majeur : `inert`. Lorsqu'un élément est marqué comme `inert`, le navigateur l'ignore totalement lors de la navigation au clavier (Touche Tab) et les lecteurs d'écran font comme s'il n'existait pas.

Nous allons donc créer un composant `AppSidebarDesktop.vue` que nous allons mettre au même endroit que `AppSidebarMobile.vue` :

```vue
<script setup lang="ts">
import { ref } from "vue"

const isCollapsed = useState('sidebar-collapsed')
</script>

<template>
	<aside id="sidebar-left-desktop" :aria-hidden="isCollapsed" :inert="isCollapsed" class="hidden lg:block w-64 h-fit bg-(--bg) sticky top-24 overflow-y-auto shrink-0 transition-all duration-300" :class="isCollapsed ? 'opacity-0 pointer-events-none translate-x-full' : 'opacity-100 translate-x-0'">
		<nav class="flex flex-col space-y-4">
			<NuxtLink to="/" class="text-lg font-medium py-3 px-4 rounded-xl text-neutral-300 hover:bg-neutral-900 hover:text-amber-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400 transition-colors" @click="isOpen = false">
				Accueil
			</NuxtLink>
			<NuxtLink to="/services" class="text-lg font-medium py-3 px-4 rounded-xl text-neutral-300 hover:bg-neutral-900 hover:text-amber-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400 transition-colors" @click="isOpen = false">
				Nos Prestations
			</NuxtLink>
			<NuxtLink to="/a-propos" class="text-lg font-medium py-3 px-4 rounded-xl text-neutral-300 hover:bg-neutral-900 hover:text-amber-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400 transition-colors" @click="isOpen = false">
				A Propos
			</NuxtLink>
			<NuxtLink to="/contact" class="text-lg font-medium py-3 px-4 rounded-xl text-neutral-300 hover:bg-neutral-900 hover:text-amber-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400 transition-colors" @click="isOpen = false">
				Contact
			</NuxtLink>
		</nav>
	</aside>
</template>
```


## 5. Contraste du focus et préférences de mouvement

Pour parfaire l'expérience utilisateur et éliminer toute exclusion visuelle ou cognitive, deux ajustements CSS sont indispensables :

### A. Ne masquez jamais le focus (`focus-visible`)

Pour parfaire l'expérience utilisateur et éliminer toute exclusion visuelle ou cognitive, deux ajustements CSS sont indispensables `outline: none`. C'est une barrière bloquante pour les internautes qui n'utilisent pas de souris.

En utilisant l'utilitaire `focus-visible` de Tailwind, le contour n'apparaît pas au clic de la souris, mais s'affiche de manière ultra-contrastée (ici, une outline jaune ambré `outline-amber-400`) dès qu'un utilisateur bascule sur une navigation au clavier. Associé à des couleurs de fond respectant un ratio de contraste supérieur à 4.5:1 (`bg-(--bg)`) comme l'exige le WCAG, votre menu reste lisible en toutes circonstances, même sur un écran mobile exposé en plein soleil.

### B. Respecter le choix de l'utilisateur (`motion-reduce`)

Les animations de glissement de l'overlay ou du panneau mobile (`USlideover`) flattent l'œil du designer, mais elles peuvent provoquer de profonds malaises (nausées, vertiges, maux de tête) chez les personnes souffrant de troubles vestibulaires ou de sensibilité cognitive.

Nuxt UI v3 intègre par défaut le respect des préférences système. Pour vos propres transitions CSS personnalisées, pensez à utiliser la variante de Tailwind :

```postcss
	class="motion-safe:transition-all motion-safe:duration-300"
```

SI l'option de réduction des mouvements est active sur l'appareil (peu importe le système d'exploitation), la transition CSS est instantanément désactivée pour afficher un basculement fixe et immédiat.

## Conclusion : L'art du code propre

Bâtir une interface avec Nuxt 4 et Nuxt UI v3 ne doit pas être un prétexte pour céder à la facilité des templates génériques. En configurant intelligemment l'état réactif de vos tiroirs, en encapsulant proprement les zones invisibles grâce à `inert`, et en respectant les critères de contrastes et de mouvements, vous redonnez ses lettres de noblesse au développement web : une structure légère, moderne, performante, et utilisable de manière universelle.

> This article is formatted by Gemini based on the elements I provide (all verified and from known, reliable sources). I draft the basic structure, code, and content, and the AI helps me polish the presentation.
