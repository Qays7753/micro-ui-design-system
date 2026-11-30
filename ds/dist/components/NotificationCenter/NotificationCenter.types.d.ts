/**
 * NotificationCenter.types.ts — props of the notifications sheet
 * (BATCH2-SPECS §1.23).
 *
 * The sheet the bell (NotificationsButton) opens: temporal groups with
 * PINNED titles (23.24(5)) — «اليوم»، «سابقاً» — each a Surface of
 * ObjectRow notifications. NEVER an object's event log (that is
 * ActivityLog). The sheet rides Sheet's `full` variant (ت6's
 * always-92% list): canvas with white surfaces at a FIXED height.
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
/** One notification — an unread one carries the dot and the strong
 *  title; a press opens its object and makes it read (§1.23-2). */
export interface NotificationItem {
    /** The object's stable identity — handed to onPress. */
    value: string;
    /** The notification line («وصل عرض سعر من عمر الزعبي») — an amount
     *  inside the line rides a Money node so it hides with the page
     *  (§1.23-6, the ActivityLog precedent). */
    label: ReactNode;
    /** The mark at the row's start — the party's EntityMark or the type
     *  icon (§1.23-2; the app passes it with its own mapping, rule 4). */
    leading?: ReactNode;
    /** The notification's time as displayed («قبل 5 دقائق») — the row's
     *  caption line under the text (the sentence keeps the width it
     *  needs; the 2.1أ mock's approved layout). */
    time?: string;
    /** The group the app assigned («اليوم»، «سابقاً») — the render never
     *  touches the clock (§1.23-2; the ActivityLog day precedent). */
    mode?: 'today' | 'earlier';
    /** The unread flag (default false — read): the dot at the row's end
     *  and the body-strong title; a read row carries neither (§1.23-2,
     *  criterion 1). */
    unread?: boolean;
}
export interface NotificationCenterProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /** The notifications, display order inside their groups (§1.23-2). */
    items: readonly NotificationItem[];
    /** idle · loading · empty — loading rests the group skeletons; empty
     *  composes EmptyState with no button (§1.23-4). */
    state?: 'idle' | 'loading' | 'empty';
    /** A row press opens the target object (the app mounts it) and makes
     *  the notification read (§1.23-2) — the LinkedObjects onPress
     *  precedent; the spec's own prop list names no handler for the
     *  press it mandates. */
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
