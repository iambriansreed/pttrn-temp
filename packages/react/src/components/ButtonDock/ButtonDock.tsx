import './button-dock.scss';
import { Button, ButtonProps } from '-/components/Button/Button';

export type ButtonDockProps = {
    /**
     * The primary button in the dock. If a secondary button is provided, the primary renders on the right side.
     *
     * @required
     */
    primaryButton: ButtonProps;
    /**
     * The secondary button. If provided, it renders on the left side.
     *
     * @required
     */
    secondaryButton?: ButtonProps;
    /**
     * How the buttons are arranged when more than one button is provided.
     *
     * @default fill
     */
    arrangement?: 'fill' | 'spread';
    /**
     * If the dock should render inline or fixed to the bottom of the viewport.
     *
     * @default inline
     */
    mode?: 'fixed' | 'inline';
};

/**
 * A sticky or fixed bar with action buttons that stay on the screen while the page scrolls. The bar can also sit at the
 * bottom of a page's body content.
 *
 * @example
 *     import { ButtonDock } from '@ptrn/react/ButtonDock';
 *
 *     <ButtonDock
 *         primaryButton={{
 *             children: 'Send',
 *             label: 'send',
 *         }}
 *         secondaryButton={{
 *             children: 'Cancel',
 *             label: 'cancel',
 *         }}
 *     />;
 *
 * @name ButtonDock
 * @phase Dev
 */
export function ButtonDock({ primaryButton, secondaryButton, arrangement = 'fill', mode = 'inline' }: ButtonDockProps) {
    const finalArrangement = secondaryButton ? arrangement : 'fill';

    return (
        <div data-arrangement={finalArrangement} data-mode={mode} data-pttrn="button-dock">
            {secondaryButton && <Button {...{ size: 'medium', variant: 'secondary', ...secondaryButton }} />}

            <Button {...{ size: 'medium', variant: 'primary', ...primaryButton }} />
        </div>
    );
}
