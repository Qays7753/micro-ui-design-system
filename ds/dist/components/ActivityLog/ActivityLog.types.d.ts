/**
 * ActivityLog.types.ts — props of the object event log
 * (BATCH2-SPECS §1.18).
 *
 * An object's event log inside `ObjectSheet`. NEVER the notifications
 * list (that is NotificationCenter). Empty: the component does not
 * render at all (§1.18-4) — the app composes nothing in its place.
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
/** One event: the actor's action, its time, and the day it belongs to. */
export interface ActivityItem {
    /** The event line — the actor + the action («السائق اقترح إلغاء
     *  المهمة»); the current user is «أنت». An amount inside the line
     *  rides a Money node (it hides with the page, §1.18-6). */
    text: ReactNode;
    /** The event's time as displayed («10:42 ص»). */
    time: string;
    /** The day's label the app computed («اليوم»، «أمس»، «27/11/2026») —
     *  the label-strong header renders whenever it CHANGES between
     *  items; the app owns the clock, never the render (§1.18-2). */
    day?: string;
}
export interface ActivityLogProps extends Omit<HTMLAttributes<HTMLOListElement>, 'children'> {
    /** The events, NEWEST first (§1.18-2, criterion 2) — the first five
     *  show, the rest ride the «السجل كاملاً» Disclosure (§1.18-2,
     *  criterion 1). */
    items: readonly ActivityItem[];
    /** idle · loading · empty — loading rests three skeleton events;
     *  empty renders nothing at all (§1.18-4). */
    state?: 'idle' | 'loading' | 'empty';
    /** R3/5 (design-kit/8-edit-movement V08 ‎.tl): `cards` — a point
     *  timeline: every event carries its point on the start edge (the newest
     *  one in brand-anchor), its `time` as the heading above, and its `text`
     *  inside a white card under it (the app passes the changed rows —
     *  `KeyValueList layout="inline"`). Default keeps the text-over-time
     *  event exactly as it was. */
    layout?: 'default' | 'cards';
    /** React 19 ref-as-prop on the root ol. */
    ref?: Ref<HTMLOListElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    /** Arbitrary data attributes ride the root (the gates' data-ds-check). */
    [key: `data-${string}`]: string | number | boolean | undefined;
}
