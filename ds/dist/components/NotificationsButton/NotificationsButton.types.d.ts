/**
 * NotificationsButton.types.ts — props of the bell (BRIEF 9.1, 23.23,
 * 23.24(2)).
 *
 * The 8px `brand-anchor` unread dot with its ring of the bar's own
 * background — the 0.20.0 bell, unchanged. micro-r4/1 §2's count tile
 * moved to its own component `NotificationsBell` (micro-r5/2، القرار
 * 91); the `count` variant was deleted from here with it.
 */
import type { HTMLAttributes, Ref } from 'react';
export interface NotificationsButtonProps extends Omit<HTMLAttributes<HTMLButtonElement>, 'children'> {
    /**
     * The unread count the accessible name carries — the dot itself shows
     * no number. At 0 nothing shows and the name stays plain
     * «الإشعارات».
     */
    value?: number;
    /** The accessible name override — defaults to the count-aware name. */
    label?: string;
    /** Fires on the press (the app opens the notifications). */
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
