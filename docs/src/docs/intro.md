# Getting Started

This website is built entirely with the components, icons, styles, and utilities from the Pattern Design System. We use our own work to build it, a practice known as [eating your own dog food](https://en.wikipedia.org/wiki/Eating_your_own_dog_food). The site is updated as new features, components, and designs are added to Pattern.

You can find the source for every package in this monorepo at [https://github.com/iambriansreed/pttrn](https://github.com/iambriansreed/pttrn).

Want to help build the Pattern Design System? Start with [Contributing](/contributing). Have feedback about this website or any of our packages? Open an issue on the [GitHub issue tracker](https://github.com/iambriansreed/pttrn/issues).

## @ptrn/react

```bash
npm install @ptrn/react
```

The `@ptrn/react` package provides all the React components, hooks, and utilities. It automatically includes all styles from `@ptrn/styles`, so you don't need to install `@ptrn/styles` separately. To apply styles, render the <a href="/styles#style-providers">StylesProvider</a>. Explore the available components on the <a data-testid="components-link" href="/components">components page</a>.

## @ptrn/icons

```bash
npm install @ptrn/icons
```

The `@ptrn/icons` package provides the full set of icons. Browse the full icon library on the <a data-testid="icons-link" href="/icons">icons page</a>.

## @ptrn/styles

```bash
npm install @ptrn/styles
```

The `@ptrn/styles` package is typically not used directly unless you are building with something other than React or need to access raw stylesheets and utilities. It contains the U.S. Web Design System design tokens and themes, exported from its Design Kit in Figma, and the shared reset. You can browse the available stylesheets on the <a data-testid="styles-link" href="/styles">styles page</a>.

### Versioning

All packages follow [semantic versioning](https://semver.org/).
