/**
 * format-money.ts — BRIEF section 8, complete, pure (no DOM, no Arabic text:
 * all words come from the `texts` argument, bound by callers to
 * src/i18n/ar.ts `getMoneyTexts()`).
 *
 * Rules implemented (BRIEF 8):
 * - Western digits only; thousands separator ',' and decimal '.'.
 * - Signs: in -> '+', out -> '−' (U+2212, the real minus), transfer -> none.
 *   Without a flow, a negative value renders '−'.
 * - Fils: exactly 3 decimals when non-zero, none when zero
 *   («12.500 د» and «2.250 د», but «150 د», never «150.000 د»).
 * - Unit 'د' after the number; the component draws the 4px gap from
 *   --mds-layout-amount-unit-gap, this function returns parts (and a
 *   plain-space `display` assembly for tests and non-React callers).
 * - Debts: «لك 45 د» / «عليك 20 د» (word + amount, no sign).
 * - Hidden: '•••• د' (4 × U+2022), no sign, no fils, debt word kept.
 * - Missing (null/undefined): '—', never a zero.
 * - Screen-reader text in full words: «سالب 35 دينار», «12 دينار و500 فلس»,
 *   «لك 45 دينار», «المبلغ مخفي».
 */
/** Money flow — decides the sign (BRIEF 8; prop renamed from direction per و-1 item 31). */
export type MoneyFlow = 'in' | 'out' | 'transfer';
/** Debt side (BRIEF 8: لك / عليك). */
export type DebtSide = 'forYou' | 'againstYou';
/** Every word formatMoney needs; bound to ar.ts `getMoneyTexts()` by callers. */
export interface MoneyAriaTexts {
    /** Display unit after the number, e.g. د */
    readonly unit: string;
    /** Aria minus word, e.g. سالب */
    readonly minus: string;
    /** Aria currency word, e.g. دينار */
    readonly dinar: string;
    /** Aria fils word, e.g. فلس */
    readonly fils: string;
    /** Aria conjunction, e.g. و */
    readonly and: string;
    /** Debt word: لك */
    readonly forYou: string;
    /** Debt word: عليك */
    readonly againstYou: string;
    /** Aria phrase for hidden amounts, e.g. المبلغ مخفي */
    readonly hidden: string;
    /** The in-flow word for the screen reader, e.g. داخل (MANAGE §3.1-3) */
    readonly inWord: string;
    /** The out-flow word for the screen reader, e.g. خارج (MANAGE §3.1-3) */
    readonly outWord: string;
    /** Aria phrase for missing values, e.g. القيمة غير متوفرة */
    readonly missing: string;
    /** Four U+2022 bullets for hidden display (BRIEF 23.22) */
    readonly hiddenGlyph: string;
    /** The em dash shown for missing values (BRIEF 8) */
    readonly missingGlyph: string;
}
export type MoneyInput = string | number | null | undefined;
export interface MoneyFormatOptions {
    /**
     * Money flow (و-1 item 31, renamed from direction). When given, the sign follows it and the magnitude is
     * used ('out' + 35 -> '−35'). When omitted, the value's own sign is used.
     */
    readonly flow?: MoneyFlow;
    /** Renders «لك …» / «عليك …» (no +/− sign). */
    readonly debt?: DebtSide;
    /** Hidden amounts: bullets + unit, no sign, no fils (BRIEF 23.22). */
    readonly hidden?: boolean;
    /** MANAGE's two money modes (PLAN-MANAGE MA3, spec §3.1 ن-خ12):
     *  `compact` is the brief's own behaviour and the default — fils shown
     *  only when non-zero; `detailed` shows 3 decimals ALWAYS («1,250.000»).
     *  The unit stays OUT of the assembled number (Money draws it). */
    readonly mode?: 'compact' | 'detailed';
    /** Spec 3.1 §2.3.2 (unit أ3): with `compact`, the fraction sheds its
     *  trailing zeros — 3.500 → «3.5», 0.750 → «0.75», 2.125 stays «2.125».
     *  NEVER rounds (the displayed value is the stored value); `detailed`
     *  is untouched (3 decimals always); default false — compact without it
     *  stays «12.350». The screen-reader words keep the full fils. */
    readonly trimZeros?: boolean;
    /** Required for display and aria strings. */
    readonly texts: MoneyAriaTexts;
}
/** Formatted money: parts for precise rendering + assembled strings. */
export interface MoneyResult {
    /** True when the input was null/undefined (display is the em dash). */
    readonly missing: boolean;
    /** True when amounts are hidden (display is bullets + unit). */
    readonly hidden: boolean;
    readonly debt: DebtSide | null;
    /** '', '+', or '−' (U+2212). */
    readonly sign: '' | '+' | '−';
    /** Grouped integer digits, e.g. '12,450' ('' when hidden/missing). */
    readonly int: string;
    /** Fraction with dot, e.g. '.125' ('' when zero fils, hidden or missing). */
    readonly frac: string;
    /** The unit word ('' when missing). */
    readonly unit: string;
    /** Debt word ('لك'/'عليك') or ''. */
    readonly debtWord: string;
    /** Full display assembly (plain single spaces). */
    readonly display: string;
    /** Full screen-reader sentence in words. */
    readonly aria: string;
}
/**
 * Format one money value. Pure: same input, same output.
 *
 * ```ts
 * formatMoney('-35', { texts: getMoneyTexts() }).display   // '−35 د'
 * formatMoney('12.500', { texts: getMoneyTexts() }).aria    // '12 دينار و500 فلس'
 * formatMoney(45, { debt: 'forYou', texts }).display   // 'لك 45 د'
 * ```
 */
export declare function formatMoney(input: MoneyInput, opts: MoneyFormatOptions): MoneyResult;
