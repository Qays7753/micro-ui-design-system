/**
 * OrderRow.types.ts — props of the manage order row (MANAGE-SPECS 2.6,
 * MICRO-R7 06-rows).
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
/** The manage status: the app passes its own word and tone. */
export interface OrderRowStatus {
    /** «متأخر» / «لم يُدفع» — the app's word (06-rows §1: a colored WORD
     *  under the value now, not a badge — except in the statusInline mode). */
    readonly label: string;
    /** Owner decision 3 + MICRO-R7: «متأخر» waiting, «لم يُدفع» waiting,
     *  «ملغى» neutral — the word's own color (status-waiting-fg /
     *  status-problem-fg; everything else the caption-strong weight alone). */
    readonly tone: 'neutral' | 'waiting' | 'done' | 'problem' | 'info';
    /** The statusInline mode's own badge icon (kept there until batch 3);
     *  the 06-rows word carries no icon. */
    readonly icon?: ReactNode;
}
/** `more`†: the «⋯» IconButton's own payload (the app's options sheet). */
export interface OrderRowMoreAction {
    /** «خيارات أخرى» — the app's words for the accessible name. */
    readonly label: string;
    /** Opens the app's options sheet (S-01). */
    readonly onPress: () => void;
}
/** `extraStatus`†: the second status word beside the first (2.1.9) —
 *  in the 06-rows shape it rides the end column under the first word;
 *  in the statusInline mode it stays a badge beside the first. */
export interface OrderRowExtraStatus {
    /** The badge's word («يُخفى عند اكتمله»…). */
    readonly label: string;
    /** The tone pair (C6). */
    readonly tone: 'neutral' | 'waiting' | 'done' | 'problem' | 'info';
    /** The tone's own icon (16 — the statusInline mode's badge alone). */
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
    /** The order's title — the product's own words (القرار 83), ONE line
     *  always (06-rows §1): what fits stays, what is longer walks (SlideName). */
    label: string;
    /** السطر الثاني تحت الاسم — its parts «،»-separated (MICRO-R7 TEXTS:
     *  «سلمى الحوراني، طلب 1210»). The quantity rides it FIRST («150 حبة،
     *  رنا العبادي») — the old `labelEnd` title-end is gone (06-rows §3). */
    caption: ReadonlyArray<string | OrderCaptionPart>;
    /** MICRO-R7 (06-rows §3): the TIME at the first line's end — the end
     *  column's value line («10:00 ص»), digits LTR-isolated by the shared
     *  IsolatedText (R3 check 21). «بلا وقت» is the app's own missing value.
     *  No default — a row without a value renders no end value line. */
    value?: string;
    /** DELIVERY 2.3.6: the route line (from → to) as the row's own line
     *  between the name and the caption (2.2.12 item 2). No default. */
    route?: OrderRowRoute;
    /** DELIVERY 2.3.6: the «مطلوب منك» attention dot at the row's start
     *  padding (2.2.12): role.dot-attention color, size.dot-attention 8,
     *  center 6 from the row's start edge; the screen reader reads it
     *  BEFORE the name. No default — unchanged without it. */
    attention?: boolean;
    /** The order's status — a colored WORD in the end column's second line
     *  (06-rows §1: «متأخر» under the time), except in the statusInline
     *  mode where the badge stays. The normal status («قادم») is NOT
     *  written — the app omits it (MICRO-R7 TEXTS). */
    status?: OrderRowStatus;
    /** MARKET R2 §5 (MICRO-POLISH-R2-1.0 §5 — «إعلاناتي» المجمّعة):
     *  the badge rides INLINE at the START of the caption line —
     *  «StatusBadge · price» — and the caption line takes the `type.label`
     *  metrics (§5: «السعر type.label»); the action line renders INSIDE
     *  the text column (the action button at the line's start, `more`† at
     *  its end); the reason `meta` lines clamp at two (§5: «حتى سطرين»);
     *  and a leading EntityMark renders at 56 (space-56) with
     *  radius.entity-44 (§5's «الصورة المصغرة 56»). This WHOLE mode keeps
     *  its pre-06 look until batch 3 (06-rows §4: «يبقى حتى الدفعة 3»). */
    statusInline?: boolean;
    /** MARKET هـ.4: `labelLines={2}` lets the name break TWO lines
     *  (clamped) instead of the 06-rows one walking line — the
     *  statusInline listing title carries its own words. Ignored outside
     *  the statusInline mode (06-rows §1: the name is ONE line always). */
    labelLines?: 1 | 2;
    /** `density="tight"` (أمر المالك، جولة المكوّنات — البند 3): صف
     *  التقويم والقائمة في «الطلبات» — الحد الأدنى 64 وحشوة 10 (لا 72
     *  و12)، وسطرا النص بلا فجوة بينهما (نموذج 6-orders O01–O03 .rw).
     *  مكان قاعدة كانت في شاشة الطلبات. */
    density?: 'regular' | 'tight';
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
    /** MARKET 2.1.9: a SECOND status word beside the first. */
    extraStatus?: OrderRowExtraStatus;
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
