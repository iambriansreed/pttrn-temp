import { Link } from '@ptrn/react/Link/Link';
import { useNavigate } from 'react-router-dom';
import { EXTERNAL_LINK_PROPS } from 'src/utils/externalLink';
import { DOCUMENTED_PACKAGE } from 'src/utils/packages';

const REPOSITORY = 'https://github.com/iambriansreed/pttrn';

type FooterLink = { label: string; href: string } | { label: string; to: string };

const COLUMNS: { title: string; links: FooterLink[] }[] = [
    {
        title: 'Community',
        links: [
            { label: 'Contributing', to: '/contributing' },
            { label: 'Governance', to: '/governance' },
            { label: 'Report an issue', href: `${REPOSITORY}/issues` },
        ],
    },
    {
        title: 'Resources',
        links: [
            { label: 'Changelog', to: '/changelog' },
            { label: 'Source code', href: REPOSITORY },
            { label: 'Packages on npm', href: 'https://www.npmjs.com/org/ptrn' },
        ],
    },
];

/**
 * The site footer: the project pages that stay out of the side nav, where the code lives, the license, and the credit
 * the Bespoke Design System's license asks for. Its column titles are not headings, so the "On this page" menu, which
 * lists every heading in the main area, leaves them out.
 */
export function Footer() {
    const navigate = useNavigate();

    return (
        <footer data-footer>
            <div data-footer-columns>
                {COLUMNS.map((column) => (
                    <div key={column.title}>
                        <p data-footer-title id={`footer-${column.title.toLowerCase()}`}>
                            {column.title}
                        </p>
                        <ul aria-labelledby={`footer-${column.title.toLowerCase()}`}>
                            {column.links.map((link) => (
                                <li key={link.label}>
                                    {'to' in link ? (
                                        <Link
                                            href={link.to}
                                            label={link.label}
                                            onClick={(event) => {
                                                event.preventDefault();
                                                navigate(link.to);
                                            }}
                                            variant="subtle"
                                        />
                                    ) : (
                                        <Link
                                            href={link.href}
                                            label={link.label}
                                            rel={EXTERNAL_LINK_PROPS.rel}
                                            trailingIcon="external"
                                            variant="subtle"
                                        />
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
            <p data-footer-legal>
                pttrn is released under the{' '}
                <Link
                    href={`${REPOSITORY}/blob/main/LICENSE`}
                    label="MIT License"
                    rel={EXTERNAL_LINK_PROPS.rel}
                    target="_blank"
                    variant="subtle"
                />
                . It is built from the Bespoke Design System, released under the{' '}
                <Link
                    href="https://creativecommons.org/licenses/by/4.0/"
                    label="Creative Commons Attribution 4.0 license"
                    rel={EXTERNAL_LINK_PROPS.rel}
                    target="_blank"
                    variant="subtle"
                />
                , and uses the tokens of the{' '}
                <Link
                    href="https://designsystem.digital.gov/"
                    label="U.S. Web Design System"
                    rel={EXTERNAL_LINK_PROPS.rel}
                    target="_blank"
                    variant="subtle"
                />
                . This site documents {DOCUMENTED_PACKAGE.name} {DOCUMENTED_PACKAGE.version}.
            </p>
        </footer>
    );
}
