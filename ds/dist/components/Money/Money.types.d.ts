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
import type { DebtSide, MoneyDirection, MoneyFlow, MoneyInput } from '../../lib/format-money';
import type { DataState } from '../../lib/types';
/**
 * Money sizes (BRIEF 23.18 + القرار 85 §8): md = amount-row 16/24/600
 * (rows, debts), lg = number-lg 28/36/500 with digit tracking (large
 * figures outside Metric), hero = display-hero 40/48/500 (the «اسأل»
 * card's prominent value, MICRO-ASK-CHAT-1.0 §5.1 — one per card).
 * §8-1: when the number exceeds 7 خانات («1,472.000») EVERY size steps
 * down one step: md 16→14 (label-strong), lg 28→22 (title-section),
 * hero 40→28 (number-lg).
 * القرار 88 (بطاقات المال §6): `inherit` carries NO trio of its own —
 * family, size, line and weight all come from the host slot (the money
 * TILE's band container sets them); the money tiles' six band sizes are
 * host CSS, so the size ladder here stays three trios + the escape.
 * ROUND-FIX B4 (item 272): `title` = title-screen 28/36/600 with the
 * display family — the balance head's total («مبالغ عند السائقين»), a
 * size the sim used to force from its screen CSS.
 */
export type MoneySize = 'md' | 'lg' | 'hero' | 'title' | 'section' | 'inherit';
/**
 * Money data states (BRIEF 8: a missing value shows «—», a loading one the
 * gray skeleton — never a zero). `error`/`empty` do not apply to a bare
 * amount; missing values are `value={null}`.
 */
export type MoneyState = Extract<DataState, 'idle' | 'loading'>;
export interface MoneyProps extends HTMLAttributes<HTMLSpanElement> {
    /** Amount as a western-digit decimal string or number; null/undefined = missing («—»). */
    value: MoneyInput;
    /** The OLD name of the same axis — an alias of `direction` with the
     *  SAME new behavior (القرار 85 توضيح 2: unsigned magnitudes); it stays
     *  until its call sites are replaced, then it is deleted. */
    flow?: MoneyFlow;
    /** Debt form: forYou → «لك …», againstYou → «عليك …» (BRIEF 8). */
    debt?: DebtSide;
    /** §6 (القرار 85): the READER'S debt word alone — «لك 45 ديناراً» —
     *  while the visual stays the bare direction-colored number (the لك
     *  and عليك ROWS show no debt word; their section's title carries the
     *  meaning, yet the reader must hear it). */
    srDebt?: DebtSide;
    /** 79(ز) / ف2 (MICRO-POLISH-R2-1.0): the shape is ONE — every amount
    *  carries three decimal places and the western thousands separator
    *  ALWAYS («9.000 د», «1,472.000 د»). The old `mode` prop
    *  ('compact' | 'detailed', القرار 25) is REPEALED — there is no
    *  second shape to choose; formatMoney owns the one rule. */
    /** The UNIFIED money meaning (القرار 85 توضيح 2, MICRO-MONEY-3.0 §8):
     *  `in` → green (role.money-in), `out` → petrol (role.money-out),
     *  `transfer` → terracotta (role.money-transfer), `loss` → red with
     *  NO sign — a POSITIVE value the adjacent label names («خسارتك»).
     *  Every direction renders the magnitude UNSIGNED (§1 rule 5: the one
     *  sign in all of manage is «−» and it means below zero alone), and
     *  picks the reader's word («دخل»/«خرج»/«تحويل»; `loss` reads bare —
     *  §6). `none` (the old default) and omitting both keep the value's
     *  own sign — below zero renders «−» red. A KNOWN ZERO renders
     *  ordinary in every case (§2.2: «صفر معروف عادي، في كل مكان، ولو
     *  كان مصاريف أو مبيعات»). CONSTRAINT: with a direction the value
     *  must be ≥ 0 — a negative with a direction renders below-zero red
     *  without it and warns in development. `direction` wins over `flow`.
     *  On HeroSurface the number is ALWAYS white (§2.6) — the colors
     *  yield to the hero's own ink. */
    direction?: 'none' | MoneyDirection;
    /** MANAGE §3.1 ن-خ14: text-secondary whatever the direction — the
     *  sign stays, only the color rests. */
    muted?: boolean;
    /** MANAGE §3.1 ن-خ15 (ب2): renders «غير معروف حتى المطابقة»
     *  (l.unknown_balance) in place of the number and unit, in
     *  text-secondary and its context's own type. The priority: hidden
     *  first, then unknown, then the missing «—», then the value.
     *  'short' (القرار 88، بطاقات المال M05): the money TILE's band word
     *  «غير معروف» ALONE (l.unknown_balance_short) — the reserved band
     *  line never carries the MANAGE sentence. */
    unknown?: boolean | 'short';
    /** md (default) = amount-row; lg = number-lg with digit tracking
     *  (BRIEF 5.3); hero = display-hero 40 («اسأل» card §5.1); title =
     *  title-screen 28/36/600 display (the balance head's total, item
     *  272); inherit = the host slot's own trio (القرار 88 §6 — the money
     *  tiles' band).
     *  §8 fix 1: a number above 7 خانات shrinks ONE step (lg → 22, hero →
     *  28) and never leaves its tile. */
    size?: MoneySize;
    /** القرار 88 (بطاقات المال §6 + §2.3 «هذا الأسبوع»): 'small' renders
     *  the fils (with their leading dot) at 68% of the amount's size,
     *  weight 500 and 90% opacity — «جزء من المبلغ», ONE color with the
     *  sign and the dinars in every state (§5's text-secondary rest for
     *  the ordinary number's fils steps aside here; the opacity carries
     *  the lightness). For the money tiles and «هذا الأسبوع»'s card
     *  ALONE; the default keeps decision 85 §5's own rule. */
    fils?: 'default' | 'small';
    /** §2.1 (MICRO-MONEY-3.0 — البند 191): 'shown' (the default) renders
     *  the unit «د» after the number; 'none' drops the VISUAL unit alone
     *  — the day-header totals in «الحركات» read «دخل 12.500» with no «د»
     *  — and it drops it in every visual state (the hidden bullets render
     *  «••••» alone). The reader keeps the full words WITH the currency
     *  from formatMoney (23.17 — the visual drop is not a reader drop);
     *  the missing «—» never carried a unit anyway (§3.1). 'small' keeps
     *  the unit and draws it at type.money-unit-small-size (0.6em of the
     *  amount) — the market's big price alone (276/6, DIAGNOSIS 327). */
    unit?: 'shown' | 'none' | 'small';
    /** Whole dinars (لوحة المؤشرات، micro-final/4-dashboard): an amount
     *  whose fils are exactly zero renders WITHOUT its decimal part —
     *  «1.379 د» not «1.379.000 د»; an amount WITH fils keeps its three
     *  decimals (ف2: never rounded). Rides formatMoney's own `whole`
     *  option straight through. */
    whole?: boolean;
    /** loading renders the skeleton block and sets aria-busy (BRIEF 8, 23.17). */
    state?: MoneyState;
    /** Disabled look: disabled-fg text (BRIEF 23.2). */
    disabled?: boolean;
    /** React 19 ref-as-prop on the root span. */
    ref?: Ref<HTMLSpanElement>;
}
