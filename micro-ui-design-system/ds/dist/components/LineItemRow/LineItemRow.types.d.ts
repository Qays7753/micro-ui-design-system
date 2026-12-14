/**
 * LineItemRow props — MANAGE-COMPONENTS-SPECS §2.5 item 3.
 *
 * A sale-form line (P-60) or a delivered order's lines view. The row
 * carries NO delete (the owner's order: the delete lives inside the
 * P-62 edit sheet), and the fractional quantity option (ن-خ17) belongs
 * to the first agent's MA3 — until it merges the integer QuantityStepper
 * ships and the fractional case rides «يُكمَّل بعد الدمج» (REPORT-B).
 */
import type { ReactNode } from 'react';
export interface LineItemRowProps {
    /** The line description («فستان سهرة») — one line, clipped with «…». */
    label: string;
    /** The integer quantity (the library's stepper is integer-only now). */
    quantity: number;
    onQuantityChange?: (value: number) => void;
    /** The unit word the app supplies («قطعة»، «م»، «كغ»). */
    unit?: string;
    /** The optional end caption from the app (the unit price) — a string,
     *  or a Money node: و-2 item 8 lets the amount ride Money here. */
    caption?: ReactNode;
    /** Row press OR the edit icon — the app opens the P-62 sheet. */
    onEdit?: () => void;
    /** The locked variant: no input, the whole press → onLockedPress. */
    locked?: boolean;
    onLockedPress?: () => void;
    /** The ready error text under the row (ن-خ2) — E-QTY from the app. */
    error?: string;
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    ref?: React.Ref<HTMLDivElement>;
}
