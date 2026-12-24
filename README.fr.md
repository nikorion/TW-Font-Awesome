# TW-Font-Awesome

[English](README.md) · **Français**

![Status](https://img.shields.io/badge/status-experimental-orange)
![TiddlyWiki](https://img.shields.io/badge/TiddlyWiki-%E2%89%A55.3.0-blue)

Un plugin TiddlyWiki qui embarque les icônes de Font Awesome 7 Free, près de 2 000, avec trois macros pour les écrire.

## Présentation

Le plugin contient une seule feuille de style : les fichiers officiels de Font Awesome, avec leurs trois polices intégrées en base64. Les icônes s’affichent donc hors ligne et dans un wiki en un seul fichier. Il pèse environ 420 ko.

| Macro | Style | Exemple |
|---|---|---|
| `fas` | plein | `<<fas flag>>` |
| `far` | contour | `<<far eye>>` |
| `fab` | marques | `<<fab github 3>>` |

Le second paramètre est la taille, de 1 à 10 (2 par défaut). Le readme du plugin montre le reste : effets, classes HTML.

Il remplace [TW5FontAwesome](https://github.com/thediveo/TW5FontAwesome) de TheDiveO, archivé en 2021 avec Font Awesome 5. C’est une réécriture : aucun code n’en est repris. Les noms d’icônes de la version 5 fonctionnent toujours, car Font Awesome les garde comme alias.

## Installation

**Démo en ligne** : [nikorion.github.io/TW-Font-Awesome](https://nikorion.github.io/TW-Font-Awesome/), pour essayer le plugin avant de l’installer.

**Depuis la bibliothèque de plugins nikorion** (TiddlyWiki propose ensuite chaque nouvelle version en mise à jour) :

1. Sur [nikorion.github.io/TW-Plugin-Library](https://nikorion.github.io/TW-Plugin-Library/), glissez le bouton **Bibliothèque de plugins nikorion** sur votre wiki (une fois par wiki).
2. Ouvrez *Panneau de configuration → Plugins → Obtenir d’autres plugins → Ouvrir la bibliothèque de plugins*, choisissez l’onglet nikorion et installez **Font Awesome**.

**À la main** : téléchargez [`TW-Font-Awesome-Plugin.json`](https://nikorion.github.io/TW-Font-Awesome/TW-Font-Awesome-Plugin.json) et glissez-le sur votre wiki.

Le plugin nécessite TiddlyWiki 5.3.0 ou plus récent.

## Développement

Clonez [tw-dev](https://github.com/nikorion/tw-dev) à côté de ce dépôt : la commande `pnpm dev` l’exécute.

```sh
pnpm install
pnpm dev      # wiki de dev avec rechargement à chaud ; l'URL s'affiche au démarrage
pnpm build    # dist/TW-Font-Awesome-Plugin.json et docs/ (wiki de démo)
```

La commande `pnpm build` seule a besoin de la variable `TIDDLYWIKI_PLUGIN_PATH` : faites-la pointer sur `../tw-dev/.state/TW-Font-Awesome/plugins`, créé par `pnpm dev`.

Le wiki de dev prend le thème Folio dans les sources locales de [TW-Themes](https://github.com/nikorion/TW-Themes). La démo ne le contient pas : elle charge le thème publié à son ouverture (`demo/online-theme.tid`), et s’ouvre avec Vanilla si elle n’y parvient pas.

## Mettre à jour Font Awesome

Lancez `pnpm update:fontawesome`. La commande met à jour le paquet npm `@fortawesome/fontawesome-free`, reconstruit `styles/font-awesome.css`, copie la licence, met à jour la version dans les tiddlers readme et licence, puis construit le plugin. Ne modifiez jamais la feuille de style à la main.

Une nouvelle version majeure peut retirer ou redessiner des icônes : vérifiez d’abord celles que le wiki utilise.

## Crédits

Icônes, polices et feuilles de style de [Font Awesome](https://fontawesome.com). Ce plugin n’est pas officiel : il n’est ni réalisé ni approuvé par Fonticons, la société qui édite Font Awesome. Les icônes de marques restent les marques de leurs propriétaires.

Développé avec l’aide d’Anthropic Claude pour le code, la relecture et la documentation.

## Licence

Licence MIT : voir `LICENSE`. Font Awesome Free a ses propres licences, gardées dans le plugin : SIL OFL 1.1 pour les polices, MIT pour le code.
