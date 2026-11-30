/**
 * LockedDetails.states.ts — applicable states from BRIEF 9.0 + §1.20.
 *
 * One state (§1.20-4): the block is what the unsigned visitor sees —
 * the ghosts are STATIC (never a loading pulse). The lab axis is the
 * two sizes.
 */
export declare const LockedDetailsStates: readonly ["default", "compact"];
export type LockedDetailsStateId = (typeof LockedDetailsStates)[number];
