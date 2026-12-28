/**
 * TransferRow.types.ts — props of the transfer row (BATCH2-SPECS §2.2;
 * MICRO-R7 06-rows §1/§3; BRIEF 23.18 unified vocabulary).
 *
 * A transfer between two funds in a list: the ObjectRow anatomy with the
 * circle 40 filled brand-signal (the white arrows-left-right 20), the
 * title ONE line — «من الكاش إلى الحساب» inside SlideName (the old text
 * arrow is gone; the screen reader hears «من … إلى …»), and at the end
 * Money with NO sign and small fils (below one dinar: all one size),
 * then the date. The money-in/out movement with an external party is
 * NOT this row (MovementRow).
 */
import type { ButtonHTMLAttributes, Ref } from 'react';
import type { MoneyInput } from '../../lib/format-money';
import type { DataState } from '../../lib/types';
import type { RowMotionProps } from '../../motion/row-motion';
export interface TransferRowProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onPress' | 'onLongPress' | 'value'>, RowMotionProps {
    /** The source fund name («درج الكاش»). */
    from: string;
    /** The destination fund name («الحساب البنكي»). */
    to: string;
    /** The second line: the description when there is one, else «تحويل». */
    caption?: string;
    /** The amount; Money renders it terracotta (role.money-transfer)
     *  UNSIGNED (القرار 85 §1 rule 5) — the circle and the color carry
     *  the meaning. */
    value: MoneyInput;
    /** A7 (`mark`† on the operational rows): when set, the row renders the
     *  party's EntityMark (its letter from this string) INSTEAD of the
     *  transfer icon. The default stays the icon exactly (C5: the
     *  operational money rows carry no entity mark; the host opts in). */
    mark?: string;
    /** The date text under the amount (القرار 78(د) — the time lives in
     *  the transfer's details; the digits ride LTR isolation, R3). */
    time?: string;
    /** Fires when the row is pressed (opens the transfer's sheet). */
    onPress?: () => void;
    /** Long-press opens the action menu (edit / delete the transfer). */
    onLongPress?: () => void;
    /** Loading renders the Skeleton row shapes (§0.2 item 1). */
    state?: DataState;
    /** Disables the row (23.24(15)). */
    disabled?: boolean;
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLButtonElement>;
}
