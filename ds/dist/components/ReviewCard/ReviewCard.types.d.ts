/**
 * ReviewCard props — MANAGE-COMPONENTS-SPECS §2.9 item 3.
 *
 * One element's review after an interruption (P-12 orders / P-13
 * receivables). The app owns the words (a.deliver, r.cancelled,
 * r.still_open, r.settled) and the completion rules: `value` arrives
 * only after the choice's sheet (if any) completes.
 */
import type { MoneyDirection, MoneyInput } from '../../lib/format-money';
export interface ReviewChoice {
    value: string;
    /** The ready button label («تم التسليم»، «أُلغي»، «ما زال قائماً»). */
    label: string;
}
export type ReviewSaveState = 'idle' | 'sending' | 'failed';
export interface ReviewCardProps {
    /** The card title («أبو محمد · طقم صلاة»). */
    label: string;
    /** البندان 215/216 (أمر المالك 27/12 الجزء 2): ذيل العنوان المحفوظ
     *  من القص («× 600») — يُرسم بعد الاسم على السطر نفسه ولا يُقص أبداً:
     *  الاسم وحده يُقص بـ«…» بعد سطرين، والكمية كاملة دائماً — عقد
     *  ‎labelEnd نفسه الذي أغلقه الثاني في ObjectRow (البند 215). */
    labelEnd?: string;
    /** The caption under the title, text-secondary. */
    caption?: string;
    /** The optional amount — rides Money at the header's end. 79(ز) (البند
     * 159): MoneyInput (the canonical money string or a number) — the hosts
     * pass filsToMoneyString's output, never a manual /1000 division.
     * البند 191: `direction` is the meaning's color on the inner Money —
     * «راجع فلوسك» debt cards read their remainder green (`in` for لك)
     * and the payment schedules petrol (`out` for عليك) — §2.3; omitted
     * keeps the ordinary number (the order cards' price stays plain,
     * §2.5). The reader's word rides Money itself. */
    amount?: {
        value: MoneyInput;
        direction?: 'none' | MoneyDirection;
    };
    /** 2 or 3 choices, equal weight (ن-خ9). */
    choices: ReviewChoice[];
    /** `null` (the default) = the card stands open. */
    value?: string | null;
    /** The collapsed row's result text («ما زال قائماً»). */
    resultLabel?: string;
    onChoose?: (value: string) => void;
    /** When passed, the collapsed row presses and reopens. */
    onReopen?: () => void;
    /** The save lifecycle; `sending` disables all and loads the chosen. */
    saveState?: ReviewSaveState;
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    ref?: React.Ref<HTMLDivElement>;
}
