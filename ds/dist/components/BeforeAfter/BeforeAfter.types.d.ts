/**
 * BeforeAfter.types.ts — props of the edit's effect table (MICRO-R3-2
 * 4-edit-movement §1/§3/§7 — القرار 89).
 *
 * «لا يُحفظ شيء قبل أن ترى أثره» — the two-column effect rows under a
 * form: what the row is NOW, the becomes arrow, and what it becomes AFTER
 * the save. The APP computes every number; the component only renders
 * (§7: a composition of KeyValueList's pair anatomy and Money — the
 * numbers arrive ready). Used by edit, cancel, merge, and split.
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
import type { MoneyInput } from '../../lib/format-money';
/** MICRO-ADMIN: a side that is words, not money (a listing's title). */
export interface BeforeAfterText {
    text: string;
}
/** One effect row: the app's term, the number NOW, and the number the
 *  save makes it. Only rows that CHANGE ride the table (§3: «يظهر فقط
 *  ما سيتغير» — the app filters; a note-only edit sends no rows). */
export interface BeforeAfterRow {
    /** The row's name — the app's words («الكاش»، «الحساب»، «لك»، «عليك»،
     *  «ربح الشهر»). */
    label: string;
    /** The number as it is NOW (§3: 15 — caption, text-secondary). */
    now: MoneyInput | BeforeAfterText;
    /** The number the save makes it (§3: 18, weight 600). The component
     *  colors it: below zero renders red with the «تحت الصفر» badge and the
     *  hint line (V04); a known zero stays ordinary. */
    after: MoneyInput | BeforeAfterText;
}
export interface BeforeAfterProps extends Omit<HTMLAttributes<HTMLDListElement>, 'children'> {
    /** The table's own heading — «بعد الحفظ» in the edit form, «بعد
     *  الإلغاء» in the cancel one. Required: the rule's own words name the
     *  moment the numbers speak of. */
    heading: string;
    /** The effect rows — only what changes. An EMPTY list renders the
     *  idle line «لم تغيّر شيئاً بعد.» (§3: the save button's own disable
     *  is the app's; the line is the table's). */
    items: readonly BeforeAfterRow[];
    /** §3 (المبالغ مخفية): the EDITED amounts show here — the app opened
     *  this very movement to edit it — while the BALANCES alone stay
     *  hidden «••••». Default false renders every number plainly (the
     *  edit's own rule). */
    balancesHidden?: boolean;
    /** The under-zero hint line (V04: «ربما نسيت تسجيل شيء دخل الكاش.») —
     *  the app's sentence under ANY row whose after crosses below zero;
     *  rendered once under the table when at least one row did. */
    belowZeroHint?: string;
    /** loading rests the rows on skeletons. */
    state?: 'idle' | 'loading';
    /** React 19 ref-as-prop on the root dl. */
    ref?: Ref<HTMLDListElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    /** Arbitrary data attributes ride the root (the gates' data-ds-check). */
    [key: `data-${string}`]: string | number | boolean | undefined;
}
/** A composed node the app may ride under the table (unused today;
 *  kept out of the props on purpose — the spec's table owns its rows). */
export type BeforeAfterChild = ReactNode;
