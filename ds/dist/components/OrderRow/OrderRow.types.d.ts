/**
 * OrderRow.types.ts — props of the manage order row (MANAGE-SPECS 2.6).
 */
import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode, Ref } from 'react';
import type { MoneyInput } from '../../lib/format-money';
/** ن-خ5: one caption part — plain text or a Money fragment. */
export interface OrderCaptionPart {
    /** The money amount of the part («المدفوع 10 من 25 د»). */
    readonly money: MoneyInput;
    /** The part's words rendered before the amount. */
    readonly label?: string;
}
/** ن-خ6: the row's trailing action button. */
export interface OrderRowAction {
    /** «تم التسليم» — the app's words. */
    readonly label: string;
    /** Opens the app's situation sheet (P-70/P-63). */
    readonly onPress: () => void;
}
/** ن-خ7: the tracker-only swipe action (ح38). */
export interface OrderSwipeAction {
    /** «إخفاء من المتتبّع» — the app's words. */
    readonly label: string;
    /** The app's hide flow (P-78). */
    readonly onPress: () => void;
}
/** The manage status: the app passes its own word, tone and icon. */
export interface OrderRowStatus {
    /** «مجدول» / «متأخر» — the app's word. */
    readonly label: string;
    /** Owner decision 3: «مجدول» neutral + its icon, «متأخر» waiting. */
    readonly tone: 'neutral' | 'waiting' | 'done' | 'problem' | 'info';
    /** The neutral tone's icon (3.7 — status-scheduled). */
    readonly icon?: ReactNode;
}
/** `more`†: the «⋯» IconButton's own payload (the app's options sheet). */
export interface OrderRowMoreAction {
    /** «خيارات أخرى» — the app's words for the accessible name. */
    readonly label: string;
    /** Opens the app's options sheet (S-01). */
    readonly onPress: () => void;
}
/** `extraStatus`†: the second badge beside the first (2.1.9). */
export interface OrderRowExtraStatus {
    /** The badge's word («يُخفى عند اكتمله»…). */
    readonly label: string;
    /** The StatusBadge tone pair (C6). */
    readonly tone: 'neutral' | 'waiting' | 'done' | 'problem' | 'info';
    /** The tone's own icon (16). */
    readonly icon?: ReactNode;
}
/** DELIVERY 3.1 §2.3.6: the route second line — { from, to } strings,
 *  rendered between the name line and the caption with 4 gaps (2.2.12
 *  item 2: a RouteLine compact — «ماركا ← الرصيفة» label line). */
export interface OrderRowRoute {
    /** The pickup side («ماركا»). */
    readonly from: string;
    /** The delivery side («الرصيفة»). */
    readonly to: string;
}
export interface OrderRowProps extends Omit<HTMLAttributes<HTMLDivElement>, 'label' | 'caption'> {
    /** The customer's name (free text — NO EntityMark, ق2). */
    label: string;
    /** البندان 215 و216: نهاية العنوان التي لا تُقص — الكمية مثل
     * «× 150». الاسم وحده يُقص بـ«…»، والنهاية تبقى ظاهرة على
     * السطر نفسه، وسطر واحد وارتفاع الصف كما هو. قارئ الشاشة
     * يسمع العنوان كاملًا مرة واحدة. بلا افتراضي. */
    labelEnd?: string;
    /** The second line's parts, « · »-separated (ن-خ5). */
    caption: ReadonlyArray<string | OrderCaptionPart>;
    /** DELIVERY 2.3.6: the route line (from → to) as the row's second
     *  line (2.2.12 item 2). No default — the manage look is unchanged. */
    route?: OrderRowRoute;
    /** DELIVERY 2.3.6: the «مطلوب منك» attention dot at the row's start
     *  padding (2.2.12): role.dot-attention color, size.dot-attention 8,
     *  center 6 from the row's start edge; the screen reader reads it
     *  BEFORE the name. No default — unchanged without it. */
    attention?: boolean;
    /** The order's status badge beside the name. */
    status?: OrderRowStatus;
    /** MARKET هـ.4 (MICRO-VISUAL-POLISH-1.0): `statusAtEnd` moves the
     *  status badge (and `extraStatus`) from beside the name to the ROW'S
     *  END — «إعلاناتي»'s row: the title owns the line, the badge reads
     *  the row's verdict at its end. Default keeps the badge beside the
     *  name exactly as it was. */
    statusAtEnd?: boolean;
    /** MARKET R2 §5 (MICRO-POLISH-R2-1.0 §5 — «إعلاناتي» المجمّعة):
     *  `statusInline` rides the status badge (and `extraStatus`) INLINE
     *  at the START of the caption line — «StatusBadge · price» — and the
     *  caption line takes the `type.label` metrics (§5: «السعر
     *  type.label»); the action line renders INSIDE the text column (the
     *  action button at the line's start, `more`† at its end); the reason
     *  `meta` lines clamp at two (§5: «حتى سطرين»); and a leading
     *  EntityMark renders at 56 (space-56) with radius.entity-44 (§5's
     *  «الصورة المصغرة 56») — the list divider's lead follows it (78ج).
     *  Default keeps the هـ.4/manage looks exactly as they were. */
    statusInline?: boolean;
    /** MARKET هـ.4: `labelLines={2}` lets the name break TWO lines
     *  (clamped) instead of the manage row's one ellipsized line — the
     *  listing title carries its own words. Default `1` keeps the manage
     *  look exactly as it was. */
    labelLines?: 1 | 2;
    /** MARKET 2.1.9 (B3): the EntityMark at the row's START — `lg` (64)
     *  with the listing's cover photo in `src` and radius.entity-64 (the
     *  cover leads the row; ق2's «no EntityMark» applies only when this
     *  is not passed). No default — the manage look stays free-text. */
    leading?: ReactNode;
    /** MARKET 2.1.9: extra caption lines AFTER the badge line — each
     *  `caption` text-secondary; the reason line (سطر السبب) carries no
     *  line clamp. No default — no lines. */
    meta?: ReadonlyArray<string>;
    /** MARKET 2.1.9: the «⋯» IconButton at the action line's END
     *  (S-01's «خيارات أخرى»). No default — no button. */
    more?: OrderRowMoreAction;
    /** MARKET 2.1.9: a SECOND badge beside the first, chip-gap apart. */
    extraStatus?: OrderRowExtraStatus;
    /** MICRO-ORDERS-CALENDAR أ6 (the orders screen's day rows): the row's
     *  own END column — a free stack the host composes. The tracker's day
     *  row rides the TIME on the title's line and the status badge on the
     *  caption's line («السطر الأول: اسم الزبون، وفي نهايته الوقت.
     *  السطر الثاني: المحتوى ورقم الطلب، وفي نهايته الحالة»). Absent:
     *  the row exactly as before — no other host changes. */
    trailing?: ReactNode;
    /** The trailing action (2.6 item 3) — omitted in cancelled orders. */
    action?: OrderRowAction;
    /** The tracker-only swipe action (ح38) — the app enables it there. */
    swipeAction?: OrderSwipeAction;
    /** The row's press. */
    onPress?: () => void;
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLDivElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
}
/** The action button's own props (rendered by the row as its child). */
export type OrderRowActionProps = ButtonHTMLAttributes<HTMLButtonElement>;
