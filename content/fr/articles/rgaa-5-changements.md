---
title: "RGAA 5 : ce qui change vraiment et ce que cela implique pour vos projets"
created_at: "2026-11-30"
description: La France a dévoilé le RGAA 5 le 3 novembre 2026 pour une publication prévue en décembre 2026. Faut-il tout refaire ? Décryptage des vrais changements techniques et méthodologies, avec des exemples concrets.
feed_summary: "Dévoilé le 3 novembre 2026 avant sa sortie officielle en décembre, le RGAA 5 arrive. Pas de panique : pas besoin de tout jeter. Voici l'analyse concrète des évolutions techniques, des nouveaux critères et de ce qui change dans vos audits."
feed_title: "RGAA 5 : décryptage des nouveautés et impacts sur vos sites web"
accessible_name: rgaa 5, les changements à venir
locale: fr
kind: article
image:
  alt: 
  sources:
    feed:
      mobile: /images/article/rgaa-5-changements/mobile.png
      desktop: /images/article/rgaa-5-changements/desktop.png
      tablet: /images/article/rgaa-5-changements/mobile.png
    detail:
      mobile: /images/article/rgaa-5-changements/mobile.png
      desktop: /images/article/rgaa-5-changements/desktop.png
      tablet: /images/article/rgaa-5-changements/mobile.png
previewUrl: /articles/rgaa-5-changements
slug: rgaa-5-changements
translationKey: "rgaa-5-changements"
pinned: false
tags:
    - rgaa
    - accessibilite
    - wcag
    - a11y
    - Nuxt 4
    - Vue.js
---

## INTRODUCTION

Le 3 novembre 2026, la Direction interministérielle du numérique (DINUM) a levé le voile sur la version 5 du Référentiel général d'amélioration de l'accessibilité (RGAA). Sa publication officielle est attendue pour décembre 2026, avant une entrée en vigueur par décret courant 2027. Cette mise à jour majeure aligne enfin le cadre français sur les dernières exigences européennes, notamment la norme EN 301 549 v4.1.1 et les critères WCAG 2.2.

Concrètement, qu'est-ce qui évolue pour les équipes produit, les développeurs et les auditeurs ? Et surtout, faut-il tout casser et tout refaire ? Faisons le point.

::responsive-image
---
title: ""
desktop: "/images/article/rgaa-5-changements/desktop.png"
tablet: "/images/article/rgaa-5-changements/desktop.png"
mobile: "/images/article/rgaa-5-changements/desktop.png"

---
::

## La fin du taux de conformité moyen : Pourquoi c'est une excellente nouvelle

Jusqu'ici, les grilles d'audit du RGAA 4 calculaient deux indicateurs : le taux global (le seul faisant foi légalement) et le taux moyen (la moyenne des scores obtenus page par page). Dans les faits, beaucoup d'organisations mettaient ce taux moyen en avant dans leur déclaration d'accessibilité ou en comité de direction pour adoucir un bilan mitigé. Le RGAA 5 supprime purement et simplement cet indicateur. Voici pourquoi par le calcul.

### L'illusion statistique d'un tunnel d'achat

Prenons l'exemple concret d'un audit simplifié portant sur 10 critères et 4 pages clés d'un parcours e-commerce :

- Page 1 (Accueil) : 10 critères conformes sur 10 (100%)
- Page 2 (Panier) : 10 critères conformes sur 10 (100%)
- Page 3 (Livraison) : 10 critères conformes sur 10 (100%)
- Page 4 (Paiement) : 9 critères conformes sur 10 (90%). le seul critère en échec concerne le bouton "Payer", totalement inaccessible au clavier.

Avec le taux moyen, on additionne les scores des pages et on divise par quatre : (100 + 100 + 100 + 90) / 4 = 97.5 % de conformité. Sur le papier, le site semble exemplaire.

Sur le terrain en revanche, 100 % des utilisateurs naviguant au clavier ou avec un lecteur d'écran sont bloqués à la dernière étape et ne peuvent pas valider leur commande. Afficher 97.5 % de réussite pour un service inutilsiable n'a aucun sens métier. Le taux moyen avait un défaut majeur : plus l'échantillon d'audit comportait de pages, plus un bug critique isolé se retrouvait noyé dans la masse.

## Place à la notion de non-conformité bloquante

Pour remplacer cet indicateur cosmétique, le RGAA 5 introduit un garde-fou strict : la non-conformité bloquante. Si une seule erreur empêche un usager d'accéder à une information essentielle ou de finaliser une action (comme un menu impossible à ouvrir au clavier ou une animation impossible à mettre en pause), le site bascule automatiquement dans la catégorie "Accessibilité : non conforme". Et ce, même si son taux de conformité global dépasse les 50 %.

## FAUT-IL TOUT REFAIRE ?

La réponse courte est non. Si votre site a déjà fait l'objet d'une mise en conformité sérieuse sous le RGAA 4, vous avez déjà accompli la grande majorité du travail. Les fondamentaux du web sémantique, des contrastes, de la navigation au clavier et de la structuration des formulaires restent identiques.

En revanche, vous ne pourrez plus vous contenter d'un score global supérieur à 50 % pour afficher une conformité partielle si des parcours critiques restent bloqués. Votre feuille de route pour 2027 consistera surtout à traquer et corriger ces points bloquants en priorité, puis à auditer les nouveautés fonctionnelles intégrées au référentiel.

## Les autres évolutions majeures à anticiper

Au-delà du mode de calcul, le RGAA 5 élargit son terrain de jeu et durcit le suivi administratif.

### Un référentiel unifié pour le web, le mobile et la bureautique

Le RGAA ne se limite plus aux sites internet. La version 5 se découpe désormais en trois volets distincts pour couvrir l'ensemble d'un service numérique : les sites web, les applications mobiles et les documents bureautiques (PDF, fichiers texte, etc.). Les critères restent communs lorsqu'ils s'appliquent, mais chaque support dispose de ses propres tests techniques et de son propre environnement de référence.

### 40 nouveaux critères ajoutés et 1 critère retiré pour coller aux usages actuels

Pour intégrer les WCAG 2.2 et la norme européenne, le référentiel ajoute 40 nouveaux critères tout en simplifiant et réorganisant l'existant. Des fonctionnalités très courantes mais jusqu'ici mal encadrées font leur entrée officielle dans les grilles d'audit : les fenêtres de discussion (tchat), les captchas, les outils d'édition en ligne, la visioconférence, la téléphonie, l'authentification biométrique ou encore les paramètres et surcouches d'accessibilité. Une table de correspondance entre le RGAA 4 et le RGAA 5 sera publiée pour aider les auditeurs à s'y retrouver.

| Critère WCAG 2.2 | Niveau | Ce qui est concrètement demandé |
| --- | --- | --- |
| 2.4.11 Focus non masqué | AA | L'élément qui reçoit le focus clavier ne doit pas être entièrement caché, par exemple par un bandeau cookies ou un en-tête fixe |
| 2.4.12 Focus non masqué étendu | AAA (bonne pratique recommandée - non obligatoire) | L'élément qui reçoit le focus clavier ne doit pas être caché du tout (totalement visible), par exemple par un bandeau cookies ou un en-tête fixe et doit rester visible dans la fenêtre d'affichage |
| 2.4.13 Apparence du focus | AAA (bonne pratique recommandée - non obligatoire) | L'indicateur de focus clavier doit être suffisamment grand et contrasté pour être facile à repérer. Pas de focus sombre si bordures sombres par exemple. La zone de l'indicateur doit avoir un contour minimal de 2 pixels CSS et un ratio de contraste de 3:1. |
| 2.5.7 Mouvements de glissement | AA | Toute action faite en glissant (curseur de prix, tri par glisser-déposer, carte) doit aussi être possible par un simple clic ou toucher |
| 2.5.8 Taille de la cible | AA | Les zones cliquables doivent mesurer au moins 24 pixels par 24 pixels CSS, ou être suffisamment espacées |
| 3.2.6 Aide cohérente | A | Quand une aide est proposée (téléphone, chat, page contact), elle se trouve au même endroit d'une page à l'autre sur tout le site |
| 3.3.7 Saisie redondante | A | Une information déjà saisie dans un même parcours est pré-remplie ou proposée, plutôt que redemandée |
| 3.3.8 Authentification accessible | AA | Se connecter ne doit pas reposer sur un test cognitif, comme retenir un mot de passe, recopier des caractères ou résoudre une énigme, sans alternative ni aide. Le copier-coller et les gestionnaires de mots de passe doivent fonctionner |
| 3.3.9 Authentification accessible étendue | AAA (bonne pratique recommandée - non obligatoire) | Se connecter ne doit pas reposer sur un test cognitif, comme retenir un mot de passe, recopier des caractères, reconnaître une image, des vidéos, des sons ou sélectionner un élément (par exemple: "cliquez sur toutes les voitures"). Le copier-coller, l'auto-remplissage ou les gestionnaires de mots de passe doivent fonctionner. Des alternatives sans charge cognitive doivent être proposées comme des clés d'accès (passkeys / WebAuthn), liens magiques par e-mail ou connexion via un fournisseur d'identité, ou fournir une aide dédiée comme un mécanisme intégré qui assiste l'utilisateur pour passer l'étape sans devoir mémoriser ou deviner son contenu ou sa réponse seul. |

Pour ce qui est du critère retiré, c'est le 4.1.1 Parsing du WCAG 2.2, jugé obsolète du fait que les navigateurs et les technologies d'assistance savent désormais interpréter un code imparfait, ce qui n'était pas le cas jusqu'à présent. On ne sait pas encore comment le RGAA 5 traitera son homologue, le critère 8.2 qui demande un code source valide.

### Une transparence accrue pour les usagers

La déclaration d'accessibilité gagne en clarté. Elle doit désormais mettre en évidence les moyens de contact permettant aux utilisateurs de signaler un problème, mais aussi lister explicitement les points bloquants connus en attendant leur résolution. De plus, le schéma pluriannuel d'accessibilité abandonne son format libre pour adopter un modèle normalisé, obligeant les organisations à documenter rigoureusement leurs actions.

### Un contrôle renforcé pour le secteur public

Les administrations, collectivités et établissements publics de santé ne publieront plus directement leur déclaration d'accessibilité sur leurs propres sites. Ils devront la déposer via un téléservice dédié de l'État, qui générera un lien unique à intégrer en pied de page. Cette centralisation va grandement faciliter le travail de l'Arcom (Autorité de régulation de la communication audiovisuelle et numérique), chargée depuis 2023 de contrôler le respect des obligations légales et habilitée à prononcer des mises en demeure et des sanctions financières en cas de manquement.

## EN CONCLUSION

Le RGAA 5 marque la fin d'une approche purement comptable de l'accessibilité. En supprimant le taux moyen et en sanctionnant les points bloquants dès la mention légale, le référentiel remet l'expérience réelle de l'utilisateur au centre du jeu. Pour les équipes techniques, c'est l'occasion de prioriser les correctifs qui ont un véritable impact sur le terrain plutôt que de courir après des pourcentages artificiels.

Cependant, jusqu'à ce que le décret soit publié courant 2027, c'est le RGAA 4.1.2 déjà en place qui reste la référence sur laquelle baser vos audits et votre code.
Pour rappel, les déclarations d'accessibilité effectuées avant la publication du RGAA 5 restent valables 18 mois, dans la limite de 3 ans à partir de leur date de publication.
Cela n'empêche donc pas les entreprises et collectivités d'effectuer dès à présent leur audit, de corriger en priorité des parcours essentiels (navigation, formulaires, connexion, commande), puis de vérifier les nouveaux critères du WCAG 2.2 avant de prévoir un contre-audit après la publication du RGAA 5, afin de mettre à jour la déclaration sur le nouveau référentiel.

Sources officielles pour aller plus loin :

[L'annonce de la DINUM sur DesignGouv du 3 novembre 2026](http://design.numerique.gouv.fr/articles/2026-11-03-rgaa5/)

[Référentiel général d'amélioration de l'accessibilité](https://accessibilite.numerique.gouv.fr/)

[The European accessibility standard EN 301 549 has been updated - AccessibleEU](https://accessible-eu-centre.ec.europa.eu/content-corner/news/european-accessibility-standard-en-301-549-has-been-updated-2026-09-07_en)

PDF de la norme EN 301 549 (attention pour les lecteurs d'écran) :
[La norme européenne EN 301 549 v4.1.1](https://www.etsi.org/deliver/etsi_en/301500_301599/301549/04.01.01_60/en_301549v040101p.pdf)

> L'article est mis en forme par Gemini avec pour base les éléments que je lui fournis (tous vérifiés, de sources connues et fiables). Je rédige la base de la structure, le code, et le fond, et l'IA m'aide à arrondir les angles sur la forme et la présentation.
