/**
 * BalanceRow.types.ts — props of the manage balance row (MANAGE-SPECS
 * 2.8; MICRO-R7 06-rows §1/§3).
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
import type { MoneyInput } from '../../lib/format-money';
/** The trailing slot's content — the age («منذ 7 أيام») or the overdue
 *  word («متأخر 5 أيام» — computed from the due date by the host). A
 *  plain string rides the time slot isolated (dates LTR, check 21); an
 *  object paints the status word class with its tone; a node passes
 *  through untouched. */
export type BalanceRowTrailing = string | {
    label: string;
    tone?: 'waiting' | 'problem' | 'neutral';
} | ReactNode;
export interface BalanceRowProps extends Omit<HTMLAttributes<HTMLDivElement>, 'label'> {
    /** The name («سلمى الحوراني»). */
    label: string;
    /** The kind's words («متبقٍ على طلب») — the app's. Rides `caption`
     *  (the spec's «kind» is the banned alias; the words are the row's
     *  second-line caption).
     *  البند 153: a STRING caption isolates its date/time/phone runs with
     *  the shared IsolatedText (the ObjectRow contract — check 21 green
     *  with «يستحق 30/11 · طلب 1175» inside), and a NODE caption passes
     *  through untouched (the host's own markup). */
    caption?: string | ReactNode;
    /** The remaining amount — no sign (ق2); `direction` colors it. */
    amount: MoneyInput;
    /** The unified money meaning (القرار 85 §2.3 + 06-rows §1): in = «لك» —
     *  the FILLED green circle (money-in) leads and the amount rides
     *  role.money-in; out = «عليك» — the FILLED petrol circle (money-out)
     *  and role.money-out. Both circles are filled now — the difference
     *  lives in the arrow and the color. Row layout only: the sentence
     *  layout is a sentence and its amount keeps the text color (§2.6).
     *  The reader hears the debt word the visual omits — «لك 45 ديناراً»
     *  (§6, through Money's srDebt). */
    direction?: 'in' | 'out';
    /** The age in DAYS from the server — the row formats it through the
     *  shared age words (ق1: the same table for the same inputs) and
     *  renders them UNDER THE AMOUNT (06-rows §3 — it was glued to the
     *  caption). `trailing` wins when both are passed. */
    ageDays?: number;
    /** MICRO-R7 (06-rows §3): the row's tail UNDER THE AMOUNT — the age or
     *  the overdue word («متأخر 5 أيام», from the due date — the host
     *  computes it; «تحت الصفر» rides problem). Wins over `ageDays`. */
    trailing?: BalanceRowTrailing;
    /** The figure's size (3.1): compact = the row amount (md),
     *  detailed = the large figure (number-lg). Money's own shape
     *  is ONE since 79(ز) — this prop no longer touches it. */
    mode?: 'compact' | 'detailed';
    /** row (the 72 row) · sentence (the row-plain template line). */
    layout?: 'row' | 'sentence';
    /** A7 (`mark`† on the operational rows): when set (row layout only), the
     *  row renders the party's EntityMark (its letter from this string)
     *  before the text — the 72 row-with-mark anatomy. The default stays NO
     *  mark exactly (C5: the operational money rows carry no entity mark;
     *  the host opts in). The sentence layout ignores it (row-plain). */
    mark?: string;
    /** The row's press. */
    onPress?: () => void;
    /** ح26 (البند 153 — the light DebtCard carried): the row its sheet
     *  touched lights once after the sheet closes; the app resets it to
     *  false on onLandedEnd. Same ladder as the 2.2 rows (frequent 200
     *  hold + 600 fade; rare 400 + 800). */
    landed?: false | 'frequent' | 'rare';
    /** fires when the landing light completes (ت11 — the timer channel). */
    onLandedEnd?: () => void;
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLDivElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
}
