/**
 * NotificationsButton.types.ts — خصائص جرس الشريط العلوي (D9،
 * micro-r4/1-notifications §2).
 *
 * مربع أبيض 40 داخل لمس 48، وجرس 22، وعدد 18 ثابت (من 1 إلى 9 ثم «9+»)
 * بلون brand-anchor على زاوية المربع العليا اليسرى.
 */
import type { HTMLAttributes, Ref } from 'react';
export interface NotificationsButtonProps extends Omit<HTMLAttributes<HTMLButtonElement>, 'children'> {
    /**
     * العدد الذي يُرى على الجرس ويحمله اسم قارئ الشاشة: من 1 إلى 9 كما هو،
     * ثم «9+». عند 0 لا يُرى عدد والاسم «الإشعارات» وحده.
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
