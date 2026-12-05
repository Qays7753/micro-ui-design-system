/**
 * Money.types.ts — props of the Money component (BRIEF 8, 9.3, 23.18, 23.22
 * + MANAGE §3.1, PLAN-MANAGE MA3).
 *
 * Unified property names only (23.18): the amount arrives as `value`, the
 * signed forms through `flow` (داخل/خارج/تحويل، و-1 item 31) and `debt` (لك/عليك) —
 * the same semantics lib/format-money defines for the whole library.
 * MANAGE's additions (§3.1, all additive): `mode` (ب1's two forms),
 * `direction` (د4's money direction with its colors — the same axis as
 * `flow`, manage's newer name; pass one, direction wins when both),
 * `muted` (text-secondary whatever the direction), and `unknown`
 * (ب2's «غير معروف حتى المطابقة» in place of the number).
 * Amount visibility is NEVER a prop: it comes from the app-owned context
 * (BRIEF 23.22). Free design-value props (color/padding/…) are banned.
 */
import type { Ref } from 'react';
import type { HTMLAttributes } from 'react';
import type { DebtSide, MoneyFlow, MoneyInput } from '../../lib/format-money';
import type { DataState, Size } from '../../lib/types';
/**
 * Money sizes (BRIEF 23.18: every component documents its subset).
 * md = amount-row 16/24/600 (rows, debts), lg = number-lg 28/36/500 with
 * digit tracking (large figures outside Metric).
 */
export type MoneySize = Extract<Size, 'md' | 'lg'>;
/**
 * Money data states (BRIEF 8: a missing value shows «—», a loading one the
 * gray skeleton — never a zero). `error`/`empty` do not apply to a bare
 * amount; missing values are `value={null}`.
 */
export type MoneyState = Extract<DataState, 'idle' | 'loading'>;
export interface MoneyProps extends HTMLAttributes<HTMLSpanElement> {
    /** Amount as a western-digit decimal string or number; null/undefined = missing («—»). */
    value: MoneyInput;
    /** Money flow: in → «+», out → «−» (U+2212), transfer → no sign (BRIEF 8, و-1 item 31). */
    flow?: MoneyFlow;
    /** Debt form: forYou → «لك …», againstYou → «عليك …» (BRIEF 8). */
    debt?: DebtSide;
    /** MANAGE §3.1 ن-خ12 (ب1): `compact` (default) = the brief's own
     *  behaviour — fils only when non-zero; `detailed` = 3 decimals
     *  ALWAYS («1,250.000»). */
    mode?: 'compact' | 'detailed';
    /** Spec 3.1 §2.3.2 (unit أ3): with `compact` the fraction sheds its
     *  trailing zeros — 3.500 renders «3.5 د»، 0.750 → «0.75 د»، 2.125 stays;
     *  NEVER rounds. `detailed` untouched; default false (compact without
     *  it stays «12.350 د»). The screen-reader words keep the full fils. */
    trimZeros?: boolean;
    /** MANAGE §3.1 ن-خ13 (د4): the money direction with its colors —
     *  `in` renders «+» in role.money-in (ن-ر6, the status-done green),
     *  `out` renders «−» in text-primary (the ordinary color — an
     *  outgoing amount is never red), `none` (default) keeps the value's
     *  own sign. The same axis as `flow` under manage's newer name;
     *  when both are passed, direction wins. CONSTRAINT: with in/out the
     *  value must be ≥ 0 — a negative with a direction renders without
     *  it and warns in development. */
    direction?: 'none' | 'in' | 'out';
    /** MANAGE §3.1 ن-خ14: text-secondary whatever the direction — the
     *  sign stays, only the color rests. */
    muted?: boolean;
    /** MANAGE §3.1 ن-خ15 (ب2): renders «غير معروف حتى المطابقة»
     *  (l.unknown_balance) in place of the number and unit, in
     *  text-secondary and its context's own type. The priority: hidden
     *  first, then unknown, then the missing «—», then the value. */
    unknown?: boolean;
    /** md (default) = amount-row; lg = number-lg with digit tracking (BRIEF 5.3). */
    size?: MoneySize;
    /** loading renders the skeleton block and sets aria-busy (BRIEF 8, 23.17). */
    state?: MoneyState;
    /** Disabled look: disabled-fg text (BRIEF 23.2). */
    disabled?: boolean;
    /** React 19 ref-as-prop on the root span. */
    ref?: Ref<HTMLSpanElement>;
}
