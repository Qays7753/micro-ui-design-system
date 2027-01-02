/**
 * AskDraftCard.types.ts — the confirmation card of an Ask action
 * (MICRO-ASK-CHAT-1.0 §5, the owner decision 84's first new component;
 * decision 6's irreversible shape and decision 8's no-flight receipt).
 *
 * GENERAL (§5): the card does NOT know the action's kind, never saves,
 * and the state is the APP's. Two quick presses = ONE call (ك8). The
 * amount displays through Money with its direction passed from the app —
 * the card itself writes no color and no sign.
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
/** A row's own state (§5.2): idle, or the two review states. */
export type AskDraftRowState = 'idle' | 'missing' | 'uncertain';
/** One label/value row (§5.1). The value wraps, never truncates; the
 *  reading height is 40 and 48 while pressed. A missing row blocks the
 *  confirm; an uncertain one never does. */
export interface AskDraftRow {
    /** The label (type.label, text-secondary) at the row's start. */
    label: string;
    /** The value (type.body-strong) at the row's end — Money for amounts. */
    value?: ReactNode;
    /** idle · missing (the whole row paints status-waiting-bg edge to edge
     *  with «اختر» + the arrow; the confirm becomes «أكمل الناقص» and opens
     *  the first missing) · uncertain (the value shows with «تأكّد منه» in
     *  status-waiting-fg under it; confirming means agreeing with it). */
    state?: AskDraftRowState;
    /** ASK-2 (§4 البند 6): الصف يبقى ظاهراً حين تُطوى الصفوف — «الباقي»
     *  و«الموعد» في بطاقات البيع بالدين والسداد (والناقص صفّه `missing`
     *  ويبقى دائماً). التطبيق يعلم صفي الباقي والموعد؛ المكتبة لا تقرأ
     *  الأسماء. */
    keep?: boolean;
    /** The row's press — in `editing` every row opens its own tool; the
     *  missing row's press opens the missing one. */
    onPress?: () => void;
}
/** An item's own state (§5.6): idle, missing (as the rows), or the two
 *  partial-save results. */
export type AskDraftItemState = 'idle' | 'missing' | 'saved' | 'failed';
/** One action inside a multi-action card (§5.6): an icon, the action's
 *  name, a line, and the amount. Pressing opens the item's details (the
 *  app's sheet); more than five fold with «كل الأشياء ({count})»; a
 *  partial save paints every row with its own result and the button says
 *  «أعد محاولة الباقي». The irreversible never joins a group. */
export interface AskDraftItem {
    /** The item's icon (20, at the row's start). */
    icon?: ReactNode;
    /** The action's own name (type.body-strong). */
    label: string;
    /** The line under the name (type.caption, text-secondary). */
    caption?: string;
    /** The amount (type.body-strong, at the row's end) — Money for amounts. */
    value?: ReactNode;
    /** idle · missing · saved (ToneDone + «خُفظ») · failed (ToneProblem +
     *  «لم يُحفظ»). */
    state?: AskDraftItemState;
    /** The row's press — opens the item's details in the app's sheet. */
    onPress?: () => void;
}
/** The card's own state (§5.3) — the app owns the truth of it. The
 *  five receipt states fold the card into its receipt shape (§5.4). */
export type AskDraftCardState = 'pending' | 'editing' | 'sending' | 'saved' | 'failed' | 'unknown' | 'offline' | 'cancelled' | 'undone' | 'held' | 'expired';
export interface AskDraftCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title' | 'value' | 'state' | 'onChange'> {
    /** The card's title (type.label-strong) — «تسجيل مصروف» or, with
     *  `items`, the group's own words («3 أشياء للتأكيد»). */
    title: string;
    /** The header's icon (20, decorative — the title carries the name). */
    icon?: ReactNode;
    /** The ONE prominent value (§5.1): a NUMBER renders through Money
     *  (size lg) with `direction` passed from the app — the card writes no
     *  color and no sign; a STRING renders as text in type.title-section,
     *  up to two lines. Exactly one of the two forms. */
    value?: string | number;
    /** The amount's direction — passed STRAIGHT THROUGH to Money (the
     *  app's meaning; the card never colors or signs by itself). The
     *  القرار 85 §2.6/§8 vocabulary: in green / out petrol / transfer
     *  terracotta; none keeps the ordinary ink (§2.6 «إن لم يُعرف المعنى
     *  فعادي»). */
    direction?: 'none' | 'in' | 'out' | 'transfer';
    /** The label/value rows (§5.1/§5.2). More than five fold to the first
     *  four + «كل التفاصيل ({count})»; the missing and the uncertain rows
     *  and the rows marked `keep` (ASK-2 §4 item 6: «الباقي» and «الموعد»)
     *  stay visible ALWAYS. */
    rows?: AskDraftRow[];
    /** Several actions in ONE card (§5.6) — with `rows` absent: the rows
     *  slot becomes the items list. More than five fold to the first five
     *  + «كل الأشياء ({count})»; no amount total in the header. */
    items?: AskDraftItem[];
    /** The card's state — the APP's truth (§5.3). Default `pending`. */
    state?: AskDraftCardState;
    /** §5.5 (decision 6): the action with NO undo — FIVE differences, never
     *  the color alone: the «لم يُنفَّذ» badge, the warning line, the
     *  action's OWN name on a danger button, «لا، ارجع» instead of «إلغاء»,
     *  and ConfirmSheet before the call. Built as a SHAPE in the lab only. */
    irreversible?: boolean;
    /** The primary button's own words for `irreversible` («ألغِ الطلب») —
     *  never a bare «تأكيد» there. */
    actionLabel?: string;
    /** The receipt's own sub-line (§5.4) — the app's place («درج الكاش»);
     *  absent: the state's own line («حُفظ» · «أُلغي. لم يُحفظ شيء» ·
     *  «تراجعت عنه» · «لم يُحفظ. ينتظر تأكيدك» · «لم يُؤكَّد في وقته»). */
    note?: string;
    /** Reports the field's text as it changes — in the EDITING state the
     *  prominent amount rides it (the AmountField's normalized value);
     *  absent everywhere else. */
    onChange?: (value: string) => void;
    /** ASK-2 (البند 6ج): عملية مثلها مسجّلة. تظهر فوق الصفوف وتُضغط لفتحها،
     *  ويصير زر التأكيد «سجّل عملية ثانية». في `pending` وحدها. التطبيق يقرر
     *  ما هو المكرر، ويمرر وقتها منسّقاً («اليوم 10:15 ص»). */
    previous?: {
        label: string;
        time: string;
        value?: ReactNode;
        onPress?: () => void;
    };
    /** The primary action's press — «تأكيد» (or its state's own words), or
     *  ConfirmSheet's confirm for `irreversible`; on a RECEIPT the body's
     *  press opens the underlying motion (the app's). Two quick presses =
     *  ONE call (ك8). */
    onPress?: () => void;
    /** «تعديل» — hidden for `irreversible` (the five-difference shape has
     *  «لا، ارجع» alone). */
    onEdit?: () => void;
    /** «إلغاء» — or «لا، ارجع» when `irreversible`. */
    onCancel?: () => void;
    /** The receipt's «تراجع» (§5.4) — stays while the conversation is open;
     *  after it the undo lives on the motion's page (the app's logic). */
    onUndo?: () => void;
    /** React 19 ref-as-prop on the card's root. */
    ref?: Ref<HTMLElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    /** Arbitrary data attributes ride the root (the gates' data-ds-check). */
    [key: `data-${string}`]: string | number | boolean | undefined;
}
