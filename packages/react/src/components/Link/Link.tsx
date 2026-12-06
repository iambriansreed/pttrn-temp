import { AnchorHTMLAttributes, ComponentType, lazy, LazyExoticComponent, Suspense } from 'react';
import { CommonPropsLibrary, ElementProps } from '-/types/common';

export type LinkProps = Pick<CommonPropsLibrary, 'disabled'> & {
    /**
     * The label of the link.
     *
     * @required
     */
    label: string;
    /** The variant of the link. Controls the icon that is displayed and link target. */
    trailingIcon?: 'chevron' | 'external' | 'link';
    /**
     * The [href](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a#href) of the link.
     *
     * @example
     *     https://pttrn.iambrian.com
     */
    href: AnchorHTMLAttributes<unknown>['href'];
    /**
     * The size of the link.
     *
     * @default base
     */
    size?: 'base' | 'large' | 'small';
    /**
     * Change the color of the link to a subtle color. This is useful for links that are not primary actions, for
     * example footer menus.
     *
     * @default default
     */
    variant?: 'default' | 'subtle-inverse' | 'subtle';
    /**
     * The [target](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a#target) of the link. If the
     * `trailingIcon` is set to `external`, this will default to `_blank`.
     *
     * @default _self
     */
    target?: '_blank' | '_parent' | '_self' | '_top';
};

/**
 * The trailing icons, each loaded the first time a link shows it. Made once here rather than in render: a lazy
 * component made in render is new every time, so every render suspends on it again, and a render inside a transition
 * (React Router 7 wraps every navigation in one) retries forever and never shows.
 */
const TRAILING_ICONS: Record<NonNullable<LinkProps['trailingIcon']>, LazyExoticComponent<ComponentType<unknown>>> = {
    external: lazy(() => import('@ptrn/icons/OpenInNew').then((module) => ({ default: module.SvgOpenInNew }))),
    chevron: lazy(() => import('@ptrn/icons/ChevronRight').then((module) => ({ default: module.SvgChevronRight }))),
    link: lazy(() => import('@ptrn/icons/Link').then((module) => ({ default: module.SvgLink }))),
};

/**
 * This is the standalone link component. Inline links can use the native `a` element.
 *
 * @example
 *     import { Link } from '@ptrn/react/Link';
 *
 *     <Link href="https://example.com" label="Example label" trailingIcon="external" />;
 *
 * @name Link
 * @phase Stable
 */
export function Link({ label, trailingIcon, size, variant, target = '_self', ...props }: ElementProps<LinkProps, 'a'>) {
    const LazyIcon = trailingIcon && TRAILING_ICONS[trailingIcon];

    return (
        <a
            {...props}
            data-pttrn="link"
            data-size={size}
            data-subtle={variant === 'subtle' || undefined}
            data-subtle-inverse={variant === 'subtle-inverse' || undefined}
            data-trailing-icon={trailingIcon || undefined}
            target={trailingIcon === 'external' ? '_blank' : target}
        >
            <span>{label}</span>
            {trailingIcon === 'external' && <span data-sr-only> (opens in a new tab)</span>}
            {LazyIcon && (
                <span aria-hidden="true" data-link-icon>
                    <Suspense fallback={null}>
                        <LazyIcon />
                    </Suspense>
                </span>
            )}
        </a>
    );
}
