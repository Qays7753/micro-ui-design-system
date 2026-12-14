/**
 * BalanceRow.types.ts — props of the manage balance row
 * (MANAGE-SPECS 2.8).
 */
import type { HTMLAttributes, Ref } from 'react';
import type { MoneyInput } from '../../lib/format-money';
export interface BalanceRowProps extends Omit<HTMLAttributes<HTMLDivElement>, 'label'> {
    /** The name («سلمى الحوراني»). */
    label: string;
    /** The kind's words («متبقٍ على طلب») — the app's. Rides `caption`
     *  (the spec's «kind» is the banned alias; the words are the row's
     *  second-line caption). */
    caption?: string;
    /** The remaining amount — no sign, no direction color (ق2). */
    amount: MoneyInput;
    /** The age in DAYS from the server — the row formats it through the
     *  shared age words (ق1: the same table for the same inputs). */
    ageDays?: number;
    /** compact · detailed — Money's mode. */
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
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLDivElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
}
