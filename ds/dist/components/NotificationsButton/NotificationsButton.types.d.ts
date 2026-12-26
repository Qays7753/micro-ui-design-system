/**
 * NotificationsButton.types.ts — props of the bell (BRIEF 9.1, 23.23,
 * 23.24(2) + micro-r4/1-notifications §2, batch 0.21.0).
 *
 * - `variant="dot"` (default, unchanged): the 8px `brand-anchor` dot —
 *   the 0.20.0 bell.
 * - `variant="count"`† (§2, batch 0.21.0): the bell tile 40 inside the
 *   48 touch with the bell 22, the count circle 18 (`brand-anchor`,
 *   white number — 1 to 9, then «9+») and the one-swing arrival
 *   animation (`motion.bell-swing`, from 14° decreasing).
 *
 * `value` is what arrived since the notifications were LAST OPENED (§2's
 * own meaning — NOT the unread count): the app clears it when the page
 * opens, even if nothing was pressed. The reader hears «الإشعارات، 3
 * جديدة».
 */
import type { HTMLAttributes, Ref } from 'react';
export interface NotificationsButtonProps extends Omit<HTMLAttributes<HTMLButtonElement>, 'children'> {
    /**
     * The count the bell shows — §2: what arrived since the notifications
     * were last opened (the app clears it at open, even without presses).
     * At 0 nothing shows and the name stays plain «الإشعارات».
     */
    value?: number;
    /**
     * `dot` (default — the 8px unread dot, unchanged) or `count` (§2, batch
     * 0.21.0): the 40 tile with the bell 22, the count circle 18 with the
     * white number (1–9, then «9+») and the one-swing arrival animation.
     */
    variant?: 'dot' | 'count';
    /** The accessible name override — defaults to the count-aware name. */
    label?: string;
    /** Fires on the press (the app opens the notifications page). */
    onPress?: () => void;
    /** React 19 ref-as-prop on the button. */
    ref?: Ref<HTMLButtonElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    /** Arbitrary data attributes ride the root (the gates' data-ds-check). */
    [key: `data-${string}`]: string | number | boolean | undefined;
}
