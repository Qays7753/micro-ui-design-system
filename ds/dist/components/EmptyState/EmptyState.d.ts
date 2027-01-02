/**
 * EmptyState — the empty state surface (BRIEF 23.7 as amended by addendum
 * 1.7 ت9 and K6 of DESIGN-STANDARD-4.0 / owner Decision 48).
 *
 * K6 (ت6): the ghost rows are gone (ت9) AND the state carries Micro's
 * mark — the object's icon inside a `size.empty-mark` circle of
 * brand-signal-tint. First element, START-aligned (ت9: centering is a
 * template tell), aria-hidden (the sentence is the information), no
 * motion (M2), and it counts as ONE terracotta position (T5).
 * The ONE body sentence stays text-primary (the content here), then
 * `layout.empty-state-gap`, then AT MOST one secondary action (و-1
 * item 14). Content ≤ 280 wide (size.empty-state-content-max).
 *
 * `align="center"` (331, D04 of micro-final/4-dashboard): the dashboard's
 * empty card — the same parts centred on the card itself, the icon bare
 * and grey with no mark circle (EmptyState.css draws the anatomy).
 */
import type { EmptyStateProps } from './EmptyState.types';
import './EmptyState.css';
export declare function EmptyState({ label, icon, heading, art, trailing, align, className, id, style, ref, ...rest }: EmptyStateProps): import("react").JSX.Element;
