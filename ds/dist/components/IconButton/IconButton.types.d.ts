/**
 * IconButton.types.ts — props of the IconButton (BRIEF 23.2, 23.3, 23.18 +
 * MAIN-SCREENS-1.1 §7.1, unit ج2).
 *
 * An icon-only control: it MUST name itself for the screen reader (`label`,
 * 29.1-م4) — there is no visible text to read. The icon arrives as children
 * (one icon, 24). Press/long-press via lib/use-press; `density` large is the
 * driver's 56 touch target (23.18, BRIEF 7); `variant` secondary is the
 * main-screen bar's tile family (MAIN-SCREENS-1.1 §1.1). Free design-value
 * props banned.
 */
import type { ButtonHTMLAttributes, ReactNode, Ref } from 'react';
import type { Density } from '../../lib/types';
export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onPress' | 'onLongPress'> {
    /** The accessible name (29.1-م4): icon-only buttons carry no visible text. */
    label: string;
    /** The icon — exactly one, rendered at 24 (23.3). */
    children?: ReactNode;
    /** MAIN-SCREENS-1.1 §7.1 (unit ج2): `plain` (default) — the bare 48
     *  circle exactly as before; `secondary` — the main-screen bar's tile
     *  family (§1.1): a size.bar-button (40) square tile of `surface` with
     *  a hairline `surface-edge` edge and radius.md, centered inside the
     *  SAME 48 touch circle, the icon 24 in `text-primary`, pressed
     *  `surface-pressed` + the button press scale. No default changes.
     *  MICRO-ORDERS-CALENDAR أ4 (decision 5 «زر + ممتلئ»): `primary` —
     *  the SAME tile anatomy, FILLED `brand-anchor` with the icon 24 in
     *  `on-anchor` and pressed `brand-anchor-pressed`; the orders
     *  month-row's own filled +. No default changes. */
    variant?: 'plain' | 'secondary' | 'primary';
    /** Fired on release unless the press was cancelled (moved > 8px). */
    onPress?: () => void;
    /** Fired after the 500ms long-press while still held (lib/use-press). */
    onLongPress?: () => void;
    /** Disabled look: icon in disabled-fg (23.2). */
    disabled?: boolean;
    /** regular = 48 circle; large = driver mode 56 (23.18, BRIEF 7). Reads the
     *  screen's DensityProvider (أ2, 2.3.3); an explicit prop wins. */
    density?: Density;
    /** React 19 ref-as-prop on the button element. */
    ref?: Ref<HTMLButtonElement>;
}
