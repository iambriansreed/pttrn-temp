import { Page } from 'components/Page';
import { Syntax } from 'components/Syntax';
import { EXTERNAL_LINK_PROPS } from 'utils/externalLink';

export function Stylesheets() {
    return (
        <Page>
            <h3>Style</h3>
            <p>
                The styles use the U.S. Web Design System design tokens, exported from its Design Kit in Figma as custom
                properties. There are three themes: <code>default</code>, <code>project-theme</code> and{' '}
                <code>project-theme-dark</code>. The page uses <code>default</code> until a{' '}
                <code>data-uswds-theme</code> attribute picks another one, on the <code>html</code> element or on any
                other element.
            </p>
            <div>
                <Syntax code='<html data-uswds-theme="project-theme-dark">' language="html" />
            </div>

            <h3 title="Style Providers">Providers</h3>
            <p>
                If you are using <strong>@ptrn/react</strong> React components, render the style provider once. It adds
                the tokens, every theme and the base styles to the page. <code>UIProvider</code> sets{' '}
                <code>data-uswds-theme</code> from its <code>theme</code>.
            </p>
            <Syntax
                code={`import { StylesProvider } from '@ptrn/react/StylesProvider';

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <StylesProvider />
        <RouterProvider router={router} />
    </StrictMode>,
);`}
                language="typescript"
            />

            <h3>Stylesheets</h3>
            <p>
                Without <strong>@ptrn/react</strong>, load the stylesheets from the <code>@ptrn/styles</code> package:
                the tokens, then one theme. Each theme file is complete, and each variable has its exact Figma name in a
                comment above it.
            </p>
            <Syntax
                code={`import '@ptrn/styles/reset.css';\nimport '@ptrn/styles/tokens.css';\nimport '@ptrn/styles/themes/default.css';`}
                language="typescript"
            />

            <h3>Custom Properties Plugin</h3>
            <p>
                For pttrn interface work we use the{' '}
                <a
                    href="https://marketplace.visualstudio.com/items?itemName=vunguyentuan.vscode-css-variables"
                    {...EXTERNAL_LINK_PROPS}
                >
                    CSS Variable Autocomplete
                </a>{' '}
                extension, which completes custom property names as you type. It helps when you need the exact name of a
                custom property.
            </p>
        </Page>
    );
}
