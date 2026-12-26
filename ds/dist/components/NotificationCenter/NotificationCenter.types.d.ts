/**
 * NotificationCenter.types.ts — props of the notifications sheet/page
 * (BATCH2-SPECS §1.23 + micro-r4/1-notifications §1–§7, decisions 87–90).
 *
 * The bell (NotificationsButton) opens it. TWO forms:
 * - `variant="sheet"` (default, unchanged): the full Sheet with temporal
 *   groups of ObjectRow notifications.
 * - `variant="page"`† (§1, batch 0.21.0): a NORMAL PAGE entering from the
 *   left — no Sheet at all: «صفحة عادية، تدخل من جهة اليسار حيث الجرس».
 *   The notification is a door to another screen and the back must return
 *   to it IN PLACE — only a page gives that (§1's own reason).
 *
 * The page's row (§4) carries its own anatomy options: `media` (the 44
 * image), `stamp` (the 22 news-type stamp on the image's corner),
 * `context` (the 13 secondary line: the product first, then the place or
 * the time), `actions` (up to 2 — one filled, one gray; a button in it
 * makes the notification read), `result` (the green line that replaces
 * the buttons) and `due` (the waiting badge above the buttons).
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
/** One action button of a notification that waits for you (§4): the
 *  FIRST renders filled, the second gray — never more than two. */
export interface NotificationAction {
    /** The button's own words («وافق بـ 4 د»، «ارفض»). */
    label: string;
    /** Fires the action — and makes the notification read (§3: read by
     *  opening it OR pressing a button in it). */
    onPress: () => void;
}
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
     *  the app passes it with its own mapping, rule 4). Unused by the page
     *  variant, whose row renders `media` instead. */
    leading?: ReactNode;
    /** The notification's time as displayed («قبل 5 دقائق») — the row's
     *  caption line under the text (the sheet) / the end column (the
     *  page, §4: «الآن»، «قبل 10 دقائق»، «1:15 م»، ثم «24/11»). */
    time?: string;
    /** The group the app assigned: «اليوم»، «أمس»، «سابقاً» (§3 — the page's
     *  three temporal groups; the sheet maps «أمس» into «سابقاً» — its own
     *  two-group form). The render never touches the clock (§1.23-2). */
    mode?: 'today' | 'yesterday' | 'earlier';
    /** The unread flag (default false — read): the dot at the row's end
     *  and the strong title; a read row carries neither (§1.23-2, §3). */
    unread?: boolean;
    /** `variant="page"` row — §4's media: the 44 image (the driver's own
     *  photo, the project's, the listing's) or, from the administration or
     *  the system, an icon on brand-selected-bg. The app's node. */
    media?: ReactNode;
    /** `variant="page"` row — §4's stamp ON the image's corner: 22
     *  brand-logo circle carrying the app's white 12 icon — says the news
     *  type (truck · check · x · tag · clock). Decorative: the sentence
     *  already carries the meaning, so it renders aria-hidden. */
    stamp?: ReactNode;
    /** `variant="page"` row — §4's context line under the sentence, 13
     *  text-secondary: the product first, then the place or the
     *  appointment. The app's node. */
    context?: ReactNode;
    /** `variant="page"` row — §4's action buttons (up to two: the first
     *  filled, the second gray). A press fires it AND makes the
     *  notification read; the buttons disappear once `result` is set. */
    actions?: readonly NotificationAction[];
    /** `variant="page"` row — §4's result line (N04): the buttons
     *  disappear and the green sentence («وافقت. تأكد الحجز.») takes
     *  their place — what was decided elsewhere shows the same line, or
     *  «انتهى الوقت». */
    result?: ReactNode;
    /** `variant="page"` row — §4's due line: the waiting badge
     *  («ينتهي بعد 50 دقيقة») above the buttons. */
    due?: ReactNode;
}
export interface NotificationCenterProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /** The notifications, display order inside their groups (§1.23-2). */
    items: readonly NotificationItem[];
    /** idle · loading · empty — loading rests the group skeletons (the
     *  page's five §7/N11 rows); empty composes the empty state (the
     *  sheet: EmptyState; the page: the bell drawing and «لا إشعارات
     *  بعد» with the app's role line through `emptyHint`). */
    state?: 'idle' | 'loading' | 'empty';
    /**
     * `sheet` (default — the always-92% full sheet, unchanged) or `page`
     * (§1: a normal page, no Sheet) — the 0.21.0 notifications page.
     */
    variant?: 'sheet' | 'page';
    /** A row press opens the target object (the app mounts it) and makes
     *  the notification read (§1.23-2; §4: always — with or without
     *  buttons). */
    onPress?: (item: NotificationItem) => void;
    /**
     * `variant="page"` — «اجعل الكل مقروءاً» (§3): the text at the end of
     *  the first title when two or more are unread; the dots disappear
     *  together, no confirmation. Fires after the component marks its own
     *  rows read.
     */
    onMarkAllRead?: () => void;
    /** `variant="page"` — the empty state's role line (§7/N10: «وسطر بحسب
     *  الدور»). */
    emptyHint?: string;
    /** Fires when the sheet asks to close (Sheet's own contract — the
     *  page variant ignores it: its close is the app's own back). */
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
