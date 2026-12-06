# @ptrn/react

## 0.1.0

### Minor Changes

- def2c6b: First public release. The React components of the Pattern Design System, the reference implementation: each Stable component has a behavior and accessibility spec, tests with jest-axe, and visual baselines in the `default`, `project-theme` and `project-theme-dark` themes. Ships `DESIGN.md` for coding agents.
- 1561336: MenuButton (Preview): a button that opens a menu of actions, like the "more" menu on a table row. Items run their `onClick` or follow their `href`; it follows the menu button pattern in the Authoring Practices Guide from the World Wide Web Consortium (arrow keys, Home and End, Escape returns focus, and Escape stops at the menu inside a Modal). `useMenuButton` (`@ptrn/react/hooks/useMenuButton`) gives the same behavior to a trigger that is not a Button. Breadcrumb's folded pages and AvatarGroup's "+N" overflow now use it; choosing a person in the overflow runs that avatar's `onClick`, and a disabled one is skipped.

### Patch Changes

- 5f2caef: Plainer descriptions: component, prop, attribute and spec text no longer uses em dashes, arrows, curly quotes or acronyms, and the Model Context Protocol server's messages use three dots instead of an ellipsis character.
- 7ae0cb0: Link: a page showing a Link with a `trailingIcon` now updates inside a transition. Each render used to make a new lazy icon and suspend on it, so an update in a transition, such as every React Router 7 navigation, never finished and the page stayed as it was.
- 1561336: ListItem: `aria-disabled` and `aria-readonly` are now rendered as given instead of only styling the item, so a disabled menu item or option is announced as disabled.
- 1561336: Snackbar: the docs now say when to use `disableFocusTrap` (a brief confirmation that needs no action keeps focus where it was and is still announced) and that the managed form needs `<SnackbarManager />` rendered once.
- Updated dependencies [def2c6b]
- Updated dependencies [def2c6b]
- Updated dependencies [5f2caef]
- Updated dependencies [83b103f]
    - @ptrn/icons@0.1.0
    - @ptrn/styles@0.1.0
