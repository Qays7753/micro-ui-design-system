/**
 * LinkedObjects.states.ts — applicable states from BRIEF 9.0 + §3.6.
 */
export declare const LinkedObjectsStates: readonly ["default", "idle", "empty", "chips-row", "section-rows", "link-sheet", "actions-menu"];
export type LinkedObjectsStateId = (typeof LinkedObjectsStates)[number];
