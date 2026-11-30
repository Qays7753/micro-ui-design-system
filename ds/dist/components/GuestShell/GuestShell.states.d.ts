/**
 * GuestShell.states.ts — applicable states from BATCH2-SPECS §1.24-4
 * («الحالات: كالمحتوى» — the shell itself owns none beyond its chrome).
 *
 * The resting shell, and the scrolled bar (the hairline appears).
 */
export declare const GuestShellStates: readonly ["default", "scrolled"];
export type GuestShellStateId = (typeof GuestShellStates)[number];
