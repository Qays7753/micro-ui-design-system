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
    /** The amount's mode (3.1: compact · detailed) — Money's own. */
    readonly mode?: 'compact' | 'detailed';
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
    /** The trailing action (2.6 item 3) — omitted in cancelled orders. */
    action?: OrderRowAction;
    /** The tracker-only swipe action (ح38) — the app enables it there. */
    swipeAction?: OrderSwipeAction;
    /** compact («مشروعي الآن») · detailed (the lists) — passed to Money. */
    mode?: 'compact' | 'detailed';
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
