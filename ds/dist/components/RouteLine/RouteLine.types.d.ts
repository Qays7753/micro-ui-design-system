/**
 * RouteLine.types.ts — DELIVERY 3.1 §2.1.2 (أ8) + owner decision د1.
 *
 * The delivery «from / to» line. NOT for market routes (its own list
 * components) — delivery only.
 */
import type { HTMLAttributes, Ref } from 'react';
import type { ContactBarProps } from '../ContactBar/ContactBar.types';
/** One stop of the route. The contact options (2.1.2 item 3) ride
 *  ContactBar's own props; passing `contact` replaces the point's
 *  onCall button. */
export interface RouteStop {
    /** The province + district, body-strong text-primary («عمّان، ماركا»). */
    readonly title: string;
    /** The address description, caption text-secondary, up to 3 lines. */
    readonly address?: string;
    /** «اسأل عن:» / «المستلم:» — the caption prefix line. */
    readonly contactLabel?: string;
    /** The one-call shortcut (owner side) — replaced by `contact` when passed. */
    readonly onCall?: () => void;
    /** ContactBar's own options for this stop (the driver side). */
    readonly contact?: Omit<ContactBarProps, 'value' | 'label'>;
    /** The phone for the ContactBar (contact's companion). */
    readonly phone?: string;
    /** The party name for the accessible names (contact's companion). */
    readonly name?: string;
    /** 3.1's textual maps query («عمّان، ماركا، شارع …») — shows the maps
     *  link; when absent and mapLocation exists, د1's precise link rides. */
    readonly mapQuery?: string;
    /** د1 (owner decision): the precise location — when passed, the maps
     *  link opens THE POINT ITSELF (lat,lng); otherwise the encoded query. */
    readonly mapLocation?: {
        lat: number;
        lng: number;
    };
}
export interface RouteLineProps extends Omit<HTMLAttributes<HTMLDivElement>, 'from' | 'to' | 'title'> {
    /** full (the booking page, D-06, D-09) · compact (the booking row
     *  2.2.12) · provinces (the one-line provinces strip) · fullDay. */
    variant?: 'full' | 'compact' | 'provinces' | 'fullDay';
    /** The pickup stop. In compact/provinces: its title string. */
    from: RouteStop | string;
    /** The delivery stop; omitted in fullDay (the day covers all). */
    to?: RouteStop | string;
    /** The progress paint (before · carrying · delivered). */
    progress?: 'before' | 'carrying' | 'delivered';
    /** `problem` — the تعذّr overlay on carrying. */
    tone?: 'problem';
    /** Shows the maps link (the DRIVER side only — the app decides). */
    driver?: boolean;
    /** The fullDay's caption text («يوم كامل»). */
    fullDayLabel?: string;
    /** React 19 ref-as-prop on the root. */
    ref?: Ref<HTMLDivElement>;
}
