# @ptrn/styles

## 0.1.0

### Minor Changes

- def2c6b: First public release. The design tokens as custom properties, built from the U.S. Web Design System Design Kit: the primitives, the `default`, `project-theme` and `project-theme-dark` themes, the fonts, the prose styles and the reset that `@ptrn/react` and `@ptrn/web` share, plus the tokens as a JavaScript module.

### Patch Changes

- 5f2caef: Plainer descriptions: component, prop, attribute and spec text no longer uses em dashes, arrows, curly quotes or acronyms, and the Model Context Protocol server's messages use three dots instead of an ellipsis character.
- 83b103f: Project themes: `--theme-color-disabled-dark`, `-darker` and `-darkest` now continue the disabled scale (black at 70, 80 and 90 percent on project-theme, white on project-theme-dark) instead of flipping color, which left disabled text, such as a disabled Button label or menu item, invisible on the page.
