---
title: "Déclaration d'accessibilité : Derrière le mirage des 100% de conformité"
created_at: "2026-11-26"
description: "Devenue un argument marketing pour vendre des audits au rabais, la déclaration d'accessibilité cache parfois de vraies dérives légales. Enquête sur les limites du système."
feed_summary: "Outil légal essentiel à l'origine, la déclaration d'accessibilité est devenue le produit d'appel favori de certaines agences SEO et de communication pour vendre des packages bon marché, parfois dans l'illégalité. Que se passe-t-il vraiment derrière ces taux de 100 % affichés ? Enqu^te sur les dérives et les limites du système."
feed_title: "Déclaration d'accessibilité : L'envers du décor"
accessible_name: déclaration d'accessibilité, l'envers du décor
locale: fr
kind: article
previewUrl: /articles/declaration-accessibilite-conformite
slug: declaration-accessibilite-conformite
translationKey: "declaration-accessibilite-conformite"
pinned: false
tags:
  - accessibilite
  - conformite
  - rgaa
---

## Introduction contextuelle

France, 2026.

Dans l’arène des marchés publics, le badge « 100 % conforme au RGAA » est devenu le Graal commercial absolu. Pour les collectivités territoriales, les mairies et les ministères, c'est l'assurance juridique d'éviter les sanctions. Pour les grandes agences web industrielles, c'est l'argument massue pour remporter des appels d'offres à plusieurs dizaines de milliers d'euros.

C'est ainsi qu'est né le « Greenwashing de l'accessibilité » : une pratique qui consiste à transformer une obligation légale d'inclusion humaine en un simple exercice de rhétorique et d'affichage politique. On ne compte plus les sites institutionnels qui affichent fièrement une absence totale de non-conformité sur leur page de déclaration, alors que leur code source réel s'effondre à la moindre analyse technique un peu poussée.

::responsive-image
---
title: "Figure 1 : L'affichage marketing par excellence. Une déclaration officielle affirmant fièrement une conformité totale (100%) et l'absence absolue de non-conformité réglementaire."
desktop: "/images/article\declaration-accessibilite-conformite/image_1.png"
tablet: "/images/article\declaration-accessibilite-conformite/image_1.png"
mobile: "/images/article\declaration-accessibilite-conformite/image_1.png"

---
::

## La mécanique de la complaisance : le piège de l'échantillon

Comment un site truffé d'erreurs sémantiques peut-il légalement revendiquer un score de 100 % ? La réponse se cache dans le protocole même du Référentiel Général d’Amélioration de l’Accessibilité (RGAA).

Un audit de conformité réglementaire ne porte jamais sur l'intégralité des milliers de pages d'un site vivant. Il s'appuie sur un « échantillon » : un groupe réduit de pages jugées représentatives (la page d'accueil, la page contact, les mentions légales, et quelques pages de fonctionnalités clés).

La tentation est alors trop grande pour les géants du web public. Il leur suffit de nettoyer chirurgicalement, presque de manière artificielle, les quelques URL de cet échantillon officiel pour obtenir le sésame légal. Une fois l'audit validé et la déclaration signée, le reste du site, les articles d'actualité, les formulaires profonds, les modules tiers comme les bandeaux de cookies, est abandonné à sa triste réalité technique. L'accessibilité est validée dans un bocal de laboratoire, mais elle est inexistante dans la vraie vie des utilisateurs.

Pour ne plus vous laisser séduire par ces déclarations de complaisance, il existe une parade imparable : celle du pas de côté technique.

## La méthode du pas de côté : Comment auditer le code derrière le badge

Pour vérifier si le badge « 100 % conforme » d'un site public ou d'une grande agence relève de l'accessibilité réelle ou de l'habillage politique, vous n'avez pas besoin d'être un ingénieur en informatique ou un expert en accessibilité. Il vous suffit d'adopter une méthode rigoureuse en trois étapes pour faire tomber les masques du marketing.

### Etape 1 : Installer le révélateur sémantique

Oubliez les rapports PDF d'audit de 150 pages rédigés par des commissions. Téléchargez une extension de navigateur reconnue mondialement par les professionnels du secteur, comme **[WAVE (Web Accessibility Evaluation Tool)](https://chromewebstore.google.com/detail/wave-evaluation-tool/jbbplnpkjmmeebjpijfedlgcdilocofh)** (disponible aussi en version Web, [WAVE WebAIM](https://wave.webaim.org/)) ou **[Axe DevTools](https://chromewebstore.google.com/detail/axe-devtools-web-accessib/lhdoppojpmngadmnindnejefpokejbdd)**. Ces outils ne font pas de politique : ils analysent le DOM (le code source structuré de la page) et affichent visuellement les erreurs sous forme de drapeaux colorés et des notes directement sur l'écran.

### Etape 2 : Sortir de la zone de confort (le test hors-échantillon)

C'est ici que réside le secret de la supercherie. Lorsqu'une agence industrielle réalise son propre audit pour publier sa déclaration obligatoire, elle ne teste qu'un échantillon réduit de pages (généralement la page d'accueil, la page contact et les mentions légales). Elle nettoie chirurgicalement ces 4 ou 5 URL pour obtenir légalement le score maximal.

Pour mener votre contre-expertise, faites un pas de côté :

- Fuyez la page d'accueil.
- Allez chercher une page profonde : un vieil article d'actualité, la page de présentation des élus, le catalogue des services, ou un formulaire de démarche en ligne.
- Activez l'extension WAVE sur cette page « oubliée » par les auditeurs de complaisance.

Le résultat parlera de lui-même.

### Etape 3 : La confrontation sémantique

Comparez les résultats de l'outil avec la déclaration officielle du site. Si l'extension affiche des alertes rouges critiques (comme des formulaires sans étiquettes `<label>`, des boutons vides ou des structures de titres `<h1>` à `<h6>` complètement décousues), vous venez de mettre le doigt sur un échantillonnage de complaisance. Le site est peut-être conforme sur le papier de son échantillon officiel, mais il est discriminant dans la réalité de ses contenus vivants.

::responsive-image
---
title: "Figure 2 : Le retour à la réalité technique. L'outil d'audit WAVE révèle sur cette même page 3 erreurs critiques de formulaires sans étiquettes et des alertes de structure sémantique. Le code contredit la promesse."
desktop: "/images/article\declaration-accessibilite-conformite/image_2.png"
tablet: "/images/article\declaration-accessibilite-conformite/image_2.png"
mobile: "/images/article\declaration-accessibilite-conformite/image_2.png"

---
::

## Vers un RGAA véritable : passer de l'affichage à la responsabilité collective

Le constat est sans appel : tant que la conformité restera réduit à un score administratif auto-déclaré, l'inclusion numérique demeurera une fiction juridique.
Pour que l'accessibilité devienne enfin une réalité tangible pour les personnes utilisant un lecteur d'écran ou la navigation au clavier, il ne suffit plus d'attendre de nouveaux textes : il faut appliquer et renforcer les mécanismes existants autour de trois leviers démocratiques et techniques.

### 1. Des sanctions indexées sur le chiffre d'affaires et réellement appliquées

Les amendes forfaitaires actuelles du RGAA (25 000€ à 50 000€ renouvelables tous les 6 mois sous contrôle de l'Arcom) restent indolores pour les ministères, les grandes métropoles ou les multinationals du logiciel : elles sont simplement intégrées comme une ligne comptable ordinaire. Même avec l'entrée en application de l'European Accessibility Act (EAA) depuis juin 2025, qui expose le secteur privé à des contraventions cumulables contrôlées par la DGCCRF, le levier financier reste trop timide face aux grands groupes. A l'instar du RGPD, les sanctions devraient être obligatoirement indexées sur un pourcentage du chiffre d'affaires ou du budget annuel. Le jour où le défaut d'accessibilité représentera un risque financier majeur, les priorités des directions changeront du jour au lendemain.

### 2. L'alliance entre artisans du code et usagers concernés

L'accessibilité institutionnelle ne peut pas être le monopole de bureaux d'études déconnectés de la production technique, ni se limiter à une lecture théorique de grilles de contrôle. Un audit pertinent repose un binôme indissociable : d'un côté, **des développeurs aguerris**, capables de concevoir des architectures sémantiques propres (en HTML natif ou via des briques accessibles comme Reka UI dans l'écosystème Nuxt) et de corriger concrètement le code; de l'autre, **des testeurs en situation de handicap**, seuls légitimes pour valider l'expérience réelle au clavier ou au lecteur d'écran au-delà de la simple conformité syntaxique.

### 3. La transparence ouverte et le contrôle citoyen

En démocratie numérique, la confiance ne se décrète pas : elle se vérifie. Plutôt que des déclarations opaques figées dans le temps, les organismes publics et les agences qui rédigent les référentiels devraient montrer l'exemple en soumettant leurs propres vitrines à des audits publics, indépendants et reproductibles. Plus largement, ouvrir les données de conformité et encourager les signalements citoyens, comme tout usager peut le faire en deux minutes avec un outil gratuit tel que WAVE, permet de replacer l'accessibilité là où elle aurait toujours dû être : **un bien commun et un droit fondamental à l'information pour toutes et tous**.

Et vous, qu'en pensez-vous ? Avez-vous déjà été confronté à ce type d'agences ? 
Peut-être en faites-vous partie d'une, si c'est le cas, n'hésitez pas à donner votre avis sur l'envers du décor, ce qui se passe coté agence, pourquoi de telles décisions ?

Aureldev - CodeKorico

> Tous les éléments sur lesquels je me base pour écrire sont anonymisés afin d'éviter tout "retour de bâton" de la part des sites utilisés.
> L'article est mis en forme par Gemini avec pour base des éléments extraits de sites internet institutionnels et agences d'audit d'accessibilité reconnues par l'état sur lesquels je scanne le code avec des outils d'audit. Je rédige la base de la structure, le code et le fond, et l'IA m'aide à arrondir les angles sur la forme.
