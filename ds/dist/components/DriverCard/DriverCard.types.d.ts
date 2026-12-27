/**
 * DriverCard.types.ts — DELIVERY 3.1 §2.1.1 (أ9).
 *
 * The driver's directory card: the ObjectCard shell (surface, radius.lg,
 * no border no shadow) with the 4:5 photo, the favorite overlay button,
 * the name, the reputation line (or the new-driver badge), the meta line,
 * and the optional fixed-route hint.
 */
import type { HTMLAttributes, Ref } from 'react';
/** rating: { value, count } for the reputation line, or isNew for the
 *  new-driver badge (2.1.1 item 2.2). */
export type DriverRating = {
    value: string;
    count: number;
    isNew?: false;
} | {
    isNew: true;
};
/** routeHint: the fixed-route signal (2.1.1 item 2.4) — day + time. */
export interface DriverRouteHint {
    /** «الثلاثاء» */
    readonly day: string;
    /** «10:00 ص» */
    readonly time: string;
}
export interface DriverCardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'name' | 'title'> {
    /** The driver's name (one line, ellipsized). */
    name: string;
    /** The photo URL. The space is reserved by the RATIO before the image
     *  arrives (no layout jump); the letter is the fallback (2.1.6). */
    photo?: string;
    /** The initial letter (the photo's fallback). */
    initial?: string;
    /** The reputation or the new-driver state. */
    rating?: DriverRating;
    /** One caption line, ellipsized («بكب · ماركا · 200 طلب»). */
    meta?: string;
    /** The fixed-route hint — shown ONLY when the route matches today's
     *  filter (the app decides; the suspended route never passes it). */
    routeHint?: DriverRouteHint;
    /** The favorite state (registered owners with a project only). */
    favorite?: boolean;
    /** Fires on the favorite button. The button never opens the file.
     *  The heart is drawn ONLY when this (or `favorite`) is passed — a
     *  card without them carries no heart at all (DIAGNOSIS-PHONE #39:
     *  never a dead focusable button; the guest's guide, DELIVERY 3.3
     *  part 7) — and the card itself stays fully pressable. */
    onFavorite?: () => void;
    /** Shows «أنت» in the overlay's place (never with favorite). */
    isSelf?: boolean;
    /** preview (D-02.1): no press, no favorite, no focus. */
    preview?: boolean;
    /** The card's press (opens the file). */
    onPress?: () => void;
    /** React 19 ref-as-prop on the root. */
    ref?: Ref<HTMLDivElement>;
}
