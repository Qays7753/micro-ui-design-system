import type { BalanceRowProps } from './BalanceRow.types';
import './BalanceRow.css';
/** The age words for whole days (ق1 — the shared table, through the
 *  dictionary keys). */
export declare function ageWords(days: number): string;
export declare function BalanceRow({ label, caption, amount, direction, ageDays, mode, layout, mark, trailing, landed, onLandedEnd, onPress, className, id, style, ref, ...rest }: BalanceRowProps): import("react").JSX.Element;
