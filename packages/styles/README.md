# @ptrn/styles

The pttrn design tokens and the reset that `@ptrn/react` and `@ptrn/web` share.

The tokens come from the U.S. Web Design System Design Kit in Figma. The source of truth in this package is `tokens/`,
a set of token files in the [standard design token format](https://www.designtokens.org/) that the Figma plugin
exports; everything else here is built from them.

| File                            | What it is                                                                                                                                                                           |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `tokens/`                       | The token source: `manifest.json` plus one token file per collection, or per mode of a multi-mode collection. `uswds.json` records the cross-check with U.S. Web Design System Core. |
| `tokens.css`                    | Built. Every token except the theme: the U.S. Web Design System primitives, the font collections and their modes.                                                                    |
| `themes/default.css`            | Built. The `default` theme from the U.S. Web Design System, complete.                                                                                                                |
| `themes/project-theme.css`      | Built. The `project-theme` theme from the U.S. Web Design System, complete.                                                                                                          |
| `themes/project-theme-dark.css` | Built. The `project-theme-dark` theme, derived from `project-theme` (see below).                                                                                                     |
| `tokens.js`, `tokens.d.ts`      | Built. Every token with its custom property name, Figma name, type, value and mode values, typed, for tooling and the docs.                                                          |
| `fonts.css`                     | Hand-written. Loads Public Sans, Merriweather and Roboto Mono from this package's `@fontsource` dependencies, so the fonts ship with your app. Needs a bundler.                      |
| `fonts.google.css`              | Hand-written. The same families from Google Fonts, for a page without a bundler.                                                                                                     |
| `reset.css`                     | Hand-written. `@ptrn/react` loads it for the page, and each `@ptrn/web` element includes it in its shadow root.                                                                      |
| `prose.css`                     | Hand-written. U.S. Web Design System prose styles (`usa-prose`) for long-form content: the elements directly inside a `data-prose` element. Opt in; nothing loads it for you.        |

## Use it

Load the fonts and `tokens.css`, then one theme file. The fonts must go through your bundler, from a stylesheet or
JavaScript import in your app; `@ptrn/react` does not inject them, because a runtime-injected `<style>` cannot resolve
the `@fontsource` imports. Without a bundler, link `fonts.google.css` instead.

```css
@import '@ptrn/styles/fonts.css';
@import '@ptrn/styles/tokens.css';
@import '@ptrn/styles/themes/default.css';
```

Each theme file sets `:root` and `[data-uswds-theme="<name>"]`, so the last one loaded is the page default. Load more
than one only to switch part of the page with the `data-uswds-theme` attribute. The header of `tokens.css` lists the
other mode attributes (`data-font-type-*`, `data-font-role-*`).

From Sass, load a file with the Node package importer (`--pkg-importer=node`, or `new NodePackageImporter()` from
JavaScript):

```scss
@use 'pkg:@ptrn/styles/reset';
```

From JavaScript or TypeScript, the token catalog:

```ts
import { tokens, collections } from '@ptrn/styles/tokens';

tokens['--usa-color-red-50'].value; // 'rgb(216 57 51)'
tokens['--theme-color-ink'].modes; // { 'project-theme-dark': 'var(--usa-color-gray-5)', ... }
```

Tools that read the standard design token format can load `@ptrn/styles/tokens/manifest.json` and the files it lists.

## The token files

`tokens/manifest.json` records where the tokens came from (the Figma file and when it was exported) and lists every
collection: its name, slug, the `data-*` attribute that switches its mode, its modes and the default. A single-mode
collection is one file, `<collection>.tokens.json`; a multi-mode collection has one complete file per mode,
`<collection>/<mode>.tokens.json`. The theme collection (`USWDS Theme`) builds into `themes/` instead of blocks in
`tokens.css`.

Each file is a design token document whose top-level group is the collection slug, so a reference is unambiguous across
collections: `{color.usa.color.red.50}`. Every token carries `$extensions.pttrn.css`, its custom property name exactly
as the stylesheets declare it, and `$extensions.pttrn.figma`, its name in Figma. Colors are `srgb` objects with a hex
fallback, sizes are `dimension` objects, and a few Figma string variables that no standard type fits (a size name, a
focus style) use `string`, which is pttrn's extension of the type list.

## Update the tokens

1. Build the Figma plugin: `npm run build --workspace ptrn-figma-plugin`.
2. In the U.S. Web Design System Design Kit file in Figma, run **Plugins > Development > pttrn Export Tokens** and
   click **Download ZIP**.
3. Replace this package's `tokens/` folder with the `tokens/` folder from the ZIP.
4. Run `npm run build --workspace @ptrn/styles`. It rebuilds `tokens.css`, `themes/` and `tokens.js` from the token
   files; the automated checks fail if the built files and the token files disagree.

### The dark theme is derived

`project-theme-dark` is not taken from the export. The Figma kit's dark mode only swaps ink and ink-reverse, which
leaves every surface light under white text, so the build derives the dark mode from `project-theme` instead
(`scripts/derive-dark-theme.ts`, run by `npm run build` through `--derive-dark`, or alone with
`npm run tokens:derive-dark`). Each color family's ladder is mirrored: lightest and darkest, lighter and darker, light
and dark trade places while medium and vivid stay, so filled controls keep their white text. The base ladder sits one
step above the gray-90 page, disabled swaps black-transparent for white-transparent, and component tokens that name
white or black take ink-reverse or ink. The manifest records this under `source.derived`. Edit the rule, not the file:
the next build rewrites `tokens/uswds-theme/project-theme-dark.tokens.json`.

The ZIP also holds the stylesheets the plugin builds itself, so a consumer without this pipeline can still use the
export directly. An export from an older plugin version that only produced stylesheets can be imported with
`npm run tokens:import -- --from <folder with tokens.css and themes/>`.

## Cross-check with U.S. Web Design System Core

The kit is the source of truth, but its primitives are meant to match the code of the U.S. Web Design System.
`npm run tokens:check-uswds` downloads the `@uswds/uswds` release recorded in `tokens/uswds.json` and compares every
literal `usa.*` color, spacing and font-size token with the token sources of U.S. Web Design System Core. The record
lists the release, the shared tokens that agree, the kit's own tokens (the proto, serif and mono type scales, the radii)
and the known differences; today the kit's `red-cool` vivid grades differ from Core 3.14.0 by a point or two. The
command, and the weekly `USWDS cross-check` workflow, fail when the comparison no longer matches the record. Review
the change, then run `npm run tokens:check-uswds -- --write` to record it; `-- --uswds <version>` checks a newer
release.

See [`figma-plugin/README.md`](../../figma-plugin/README.md) for what the export contains.
