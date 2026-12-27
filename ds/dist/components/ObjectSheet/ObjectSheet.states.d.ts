/**
 * ObjectSheet.states.ts — applicable states from BRIEF 9.0 + §1.19.
 */
export declare const ObjectSheetStates: readonly ["default", "loading", "error", "locked", "with-track", "with-actions"];
export type ObjectSheetStateId = (typeof ObjectSheetStates)[number];
