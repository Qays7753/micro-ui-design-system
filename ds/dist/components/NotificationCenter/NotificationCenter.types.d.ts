/**
 * NotificationCenter.types.ts — props of the notifications sheet
 * (BATCH2-SPECS §1.23 + micro-r4/1-notifications, decisions 87–90).
 *
 * The bell (NotificationsButton) opens it: the always-92%-full Sheet
 * with temporal groups of ObjectRow notifications — the component's
 * ONLY form. micro-r4/1 §1–§7's page moved to its own component
 * `NotificationsPage` (micro-r5/2-notifications-search، القرار 91);
 * the `page` variant was deleted from here with it.
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
/** One notification — an unread one carries the dot and the strong
 *  title; a press opens its object and makes it read (§1.23-2). */
export interface NotificationItem {
    /** The object's stable identity — handed to onPress. */
    value: string;
    /** The notification line («وصل عرض سعر من عمر الزعبي») — the verb
     *  first and the name bold (§4); an amount inside the line rides a
     *  Money node so it hides with the page (§1.23-6, N13). */
    label: ReactNode;
    /** The mark at the row's start (the sheet's ObjectRow mark — §1.23-2;
     *  the app passes it with its own mapping, rule 4). */
    leading?: ReactNode;
    /** The notification's time as displayed («قبل 5 دقائق») — the row's
     *  caption line under the text (the sheet). */
    time?: string;
    /** The group the app assigned: «اليوم»، «أمس»، «سابقاً» (§3 — the
     *  sheet maps «أمس» into «سابقاً»: its own two-group form). The
     *  render never touches the clock (§1.23-2). */
    mode?: 'today' | 'yesterday' | 'earlier';
    /** The unread flag (default false — read): the dot at the row's end
     *  and the strong title; a read row carries neither (§1.23-2, §3). */
    unread?: boolean;
}
export interface NotificationCenterProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /** The notifications, display order inside their groups (§1.23-2). */
    items: readonly NotificationItem[];
    /** idle · loading · empty — loading rests the two skeleton groups
     *  (23.10); empty composes EmptyState with no button (§1.23-4). */
    state?: 'idle' | 'loading' | 'empty';
    /** A row press opens the target object (the app mounts it) and makes
     *  the notification read (§1.23-2). */
    onPress?: (item: NotificationItem) => void;
    /** Fires when the sheet asks to close (Sheet's own contract). */
    onDismiss: () => void;
    /** React 19 ref-as-prop on the component root. */
    ref?: Ref<HTMLDivElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    /** Arbitrary data attributes ride the root (the gates' data-ds-check). */
    [key: `data-${string}`]: string | number | boolean | undefined;
}
