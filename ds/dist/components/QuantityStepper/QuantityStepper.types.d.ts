/**
 * QuantityStepper.types.ts — props of the quantity stepper (BATCH2-SPECS
 * §1.6, 23.18 + MANAGE §3.3, PLAN-MANAGE MA3).
 *
 * Integer quantities by default (piece counts, packages): NOT for money
 * (AmountField). A dir="ltr" group — minus at the left, the number in the
 * middle, plus at the right — because the stepper reads as a number line.
 * The long press repeats the step every motion.response-max-ms (§1.6-5);
 * the field accepts typing and an out-of-range value returns to the bound
 * on blur.
 *
 * MANAGE's additions (§3.3, additive): `fractional` (ن-خ17) — quantities
 * with fractions (2.5 كغ): pressing the value opens the AmountKeypad with
 * the decimal point (up to 3 places) instead of direct typing, the buttons
 * step by 1 ALWAYS (2.5 + 1 = 3.5), «−» disables when (value − 1) < min,
 * and min defaults to 1 (the manage components list 1.2); and `unit`
 * (ن-خ18) — the unit text after the value, 4 away, body in
 * text-secondary, inside the isolation with the number («2.5 كغ»).
 */
import type { ReactNode, Ref } from 'react';
export interface QuantityStepperProps {
    /** The group's accessible name («الكمية») — also the field's name. */
    label: string;
    /** The current integer quantity (controlled). Undefined = min (§1.6-4). */
    value?: number;
    /** Reports the next quantity (unified onChange, 23.18). */
    onChange?: (value: number) => void;
    /** The lower bound; «−» disables here (م-خ1). Default 0. */
    min?: number;
    /** The upper bound; «+» disables here (م-خ1). Undefined = no ceiling. */
    max?: number;
    /** The step size (م-خ1) — default 1 (integer quantities, §1.6); the
     * DurationPicker sheet rides 15 (ADDENDUM §3.3: «بخطوة 15 دقيقة»). A
     * typed value snaps to the step grid on blur. */
    step?: number;
    /** MANAGE §3.1 ن-خ17: fractional quantities — the value opens the
     *  AmountKeypad (decimal point, ≤3 places) instead of typing; the
     *  buttons step by 1 always; min defaults to 1. Without it the integer
     *  behaviour is EXACTLY as before (criterion 3). */
    fractional?: boolean;
    /** MANAGE §3.3 ن-خ18: the unit after the value («كغ»), 4 away, body in
     *  text-secondary, inside the isolation with the number («2.5 كغ»);
     *  the value announces with it. */
    unit?: string;
    /** Disables the whole group (23.2). */
    disabled?: boolean;
    /** 276/7 (نموذج 13-market S12): `md` (الافتراضي — رقم الكمية amount-row
     *  في خانة touch-min) · `lg` — عدّاد تفاصيل الإعلان: الرقم 20/24/500
     *  بخط العرض (type.number-md) في خانة 44 (size.stepper-value)، والمجموع
     *  كذلك، وسطره التقريبي caption. يُمرَّر المجموع Money بsize="inherit". */
    size?: 'md' | 'lg';
    /** 13-market S12/S13 (the kit): `face` — the buttons wear the model's
     *  .ib look: a 48 zone with a 40 radius-md white face (hairline
     *  surface-edge border, icon 20 text-primary, pressed = surface-pressed
     *  on the face alone) instead of the round 48 circles. Default `round`
     *  keeps §1.6 exactly as it was. */
    variant?: 'round' | 'face';
    /** 13-market S12/S13: the «المجموع تقريباً» slot — the block at the
     *  row's end side (visually the LEFT edge in the RTL screen, the
     *  model's .to): the label caption under it the app's amount node
     *  (a Money). No default — the row stays the bare [− n +] line. */
    total?: ReactNode;
    /** The total slot's caption label («المجموع تقريباً») — the app's
     *  words; the component owns none (§1.6-8). */
    totalLabel?: string;
    /** React 19 ref-as-prop on the group root. */
    ref?: Ref<HTMLDivElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    /** Arbitrary data attributes ride the root (the gates' data-ds-check). */
    [key: `data-${string}`]: string | number | boolean | undefined;
}
