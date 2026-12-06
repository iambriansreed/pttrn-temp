# Design tokens

Every color, size, radius, shadow and type setting in pttrn is a design token: a named value that lives in Figma, in
the token files, and in the stylesheets under the same name. Components never carry a hardcoded value where a token
exists, and the build fails on a custom property that is not one.

## Where tokens come from

Designers own the tokens as variables in the **U.S. Web Design System Design Kit** in Figma. From there:

1. The pttrn Figma plugin, **pttrn Export Tokens**, exports the Figma variables as token files in
   [the standard design token format](https://www.designtokens.org/): `tokens/*.tokens.json`.
2. `@ptrn/styles` builds the stylesheets (`tokens.css` and `themes/*.css`) and a typed catalog (`tokens.js`) from those
   files.

Every token keeps its Figma name as a comment in the stylesheets and as `$extensions.pttrn.figma` in the token files,
so a designer and an engineer searching for the same string land on the same thing.

The primitives are meant to match the U.S. Web Design System code. `npm run tokens:check-uswds` in `@ptrn/styles`
compares them with the `@uswds/uswds` release recorded in `tokens/uswds.json`, and a weekly workflow repeats the check,
so a drift between the Design Kit and the system's code is caught and reviewed rather than discovered in a component.

## Three tiers

| Tier          | Prefix          | Example                                     | Who changes it                                          |
| ------------- | --------------- | ------------------------------------------- | ------------------------------------------------------- |
| **Primitive** | `--usa-*`       | `--usa-color-red-50`, `--usa-spacing-2`     | The U.S. Web Design System. The raw palette and scales. |
| **Theme**     | `--theme-*`     | `--theme-color-ink`, `--theme-font-size-ui` | The theme. Semantic choices from primitives.            |
| **Component** | `--component-*` | `--component-button-padding`                | The component spec in Figma.                            |

Components reach for the highest tier that expresses the intent. A button's background is a theme or component token,
never `--usa-color-blue-60v` directly, because the theme is what changes between `default`, `project-theme` and
`project-theme-dark`.

## Modes

A collection with several modes is switched with its own `data-*` attribute on `<html>` or any element below it:
`data-uswds-theme` picks the theme, `data-font-type-*` and `data-font-role-*` pick the type families. The header of
`tokens.css` lists every attribute and its values. A token that aliases a themed token changes with it, so most
components never need to know which mode is active.

### The dark theme

`project-theme-dark` is derived from `project-theme` by `@ptrn/styles` rather than exported from Figma, because the
kit's dark mode only swaps ink and ink-reverse. The rule mirrors each color family's ladder (lightest and darkest,
lighter and darker, light and dark trade places; medium and vivid stay), keeps the base ladder one step above the
gray-90 page, and swaps the transparent blacks and whites of the disabled tones. The U.S. Web Design System's grade
arithmetic makes the contrast hold by construction: text and background grades 50 apart meet 4.5:1, so a `dark` tone
on the page or on `base-lightest` passes in both themes.

Components therefore pick tones by role, not by name: `medium` tones are fills that carry white text, `dark` and
`darker` tones (and `--component-link-color`) are text on the page, `lightest` and `lighter` are surfaces and borders.
A `medium` tone used as text passes on white and fails on the dark page.

## Rules for component styles

- **Spacing** (padding, margin, gap, offsets, border and outline widths, radii) uses the spacing scale:
  `var(--usa-spacing-1)` is 8px, `--usa-spacing-05` is 4px, `--usa-spacing-1px` and `--usa-spacing-2px` exist for
  hairlines. A value that is not on the scale is a design question, not a magic number.
- **Color** uses theme or component tokens. No hex, no `rgb()`, no primitive unless the design names one.
- **Tones by role**: `medium` for fills under white text, `dark` or `darker` (or `--component-link-color`) for text,
  `lightest` and `lighter` for surfaces and borders. The dark theme mirrors the ladders, so a `medium` tone used as
  text fails there.
- **Type** uses the `--usa-font-*` and `--theme-font-*` tokens for family, size and weight.
- **Icon and control sizes** are the exception today: `20px`, `24px` and `28px` boxes are literal until the size
  scale is a token in Figma.
- A component may declare its own custom properties for internal wiring (`--flag-size`), set from a prop, as long as
  they resolve to tokens or to values the component owns.

`npm run check:css-vars` in `@ptrn/react` and `@ptrn/web` verifies every `var(--...)` against the token catalog.

## Naming

Token names are paths, lowercase, hyphenated: `tier / object / property / variant`. `--component-accordion-button-
background-color` reads as the accordion's button's background color. Keep the object before the property
(`button-padding`, not `padding-button`), name the intent over the value (`ink`, not `gray-90`), and never encode a
value in a name that may change (`large`, not `24`).

## Changing a token

1. Change the variable in the Figma file.
2. Export with **pttrn Export Tokens** and replace `packages/styles/tokens/` with the `tokens/` folder from the zip
   file.
3. Run `npm run build --workspace @ptrn/styles`. The stylesheets and the catalog regenerate; the automated checks fail
   if they do not match the token files.
4. If a token was renamed, the custom property check tells you every component that used the old name.

## Use the catalog in code

```ts
import { tokens } from '@ptrn/styles/tokens';

tokens['--theme-color-ink'].figma; // '#-theme/color/ink'
tokens['--theme-color-ink'].modes; // values in the other themes
```
