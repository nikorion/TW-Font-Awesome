# TW-Font-Awesome

**English** · [Français](README.fr.md)

![Status](https://img.shields.io/badge/status-experimental-orange)
![TiddlyWiki](https://img.shields.io/badge/TiddlyWiki-%E2%89%A55.3.0-blue)

A TiddlyWiki plugin that embeds the icons of Font Awesome 7 Free, nearly 2,000 of them, with three macros to write them.

## Overview

The plugin holds one stylesheet: the official Font Awesome files, with their three fonts embedded in base64. The icons therefore show offline and in a single-file wiki. It weighs about 420 KB.

| Macro | Style | Example |
|---|---|---|
| `fas` | solid | `<<fas flag>>` |
| `far` | regular | `<<far eye>>` |
| `fab` | brands | `<<fab github 3>>` |

The second parameter is the size, from 1 to 10 (2 by default). The plugin's readme shows the rest: effects, HTML classes.

It replaces [TW5FontAwesome](https://github.com/thediveo/TW5FontAwesome) by TheDiveO, archived in 2021 with Font Awesome 5. It is a rewrite: no code was taken from it. Icon names of version 5 still work, because Font Awesome keeps them as aliases.

## Installation

**Live demo**: [nikorion.github.io/TW-Font-Awesome](https://nikorion.github.io/TW-Font-Awesome/), to try the plugin before installing it.

**From the nikorion plugin library** (TiddlyWiki then offers each new version as an update):

1. On [nikorion.github.io/TW-Plugin-Library](https://nikorion.github.io/TW-Plugin-Library/), drag the **nikorion plugin library** button onto your wiki (once per wiki).
2. Open *Control Panel → Plugins → Get more plugins → Open plugin library*, choose the nikorion tab and install **Font Awesome**.

**By hand**: download [`TW-Font-Awesome-Plugin.json`](https://nikorion.github.io/TW-Font-Awesome/TW-Font-Awesome-Plugin.json) and drag it onto your wiki.

It requires TiddlyWiki 5.3.0 or later.

## Development

Clone [tw-dev](https://github.com/nikorion/tw-dev) next to this repository: `pnpm dev` runs it.

```sh
pnpm install
pnpm dev      # dev wiki with hot reload; the URL is printed on start
pnpm build    # dist/TW-Font-Awesome-Plugin.json and docs/ (demo wiki)
```

`pnpm build` alone needs `TIDDLYWIKI_PLUGIN_PATH`: point it to `../tw-dev/.state/TW-Font-Awesome/plugins`, created by `pnpm dev`.

The dev wiki takes the Folio theme from the local sources of [TW-Themes](https://github.com/nikorion/TW-Themes). The demo does not hold it: it loads the published theme when it opens (`demo/online-theme.tid`), and opens with Vanilla if it cannot.

## Updating Font Awesome

Run `pnpm update:fontawesome`. It updates the npm package `@fortawesome/fontawesome-free`, rebuilds `styles/font-awesome.css`, copies the licence, updates the version in the readme and licence tiddlers, then builds the plugin. Never edit the stylesheet by hand.

A new major version may drop or redraw icons: check the ones the wiki uses first.

## Credits

Icons, fonts and stylesheets by [Font Awesome](https://fontawesome.com). This plugin is unofficial: it is neither made nor endorsed by Fonticons, the company behind Font Awesome. The brand icons remain trademarks of their owners.

Developed with assistance from Anthropic Claude for code, review and documentation.

## License

MIT License: see `LICENSE`. Font Awesome Free has its own licences, kept in the plugin: SIL OFL 1.1 for the fonts, MIT for the code.
