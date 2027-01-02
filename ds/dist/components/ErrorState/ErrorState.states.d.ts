/**
 * ErrorState.states.ts — applicable states from BRIEF 9.0 + §1.21.
 */
export declare const ErrorStatesStates: readonly ["default", "standalone", "with-previous-data", "retrying", "icon-danger", "no-retry"];
export type ErrorStateStateId = (typeof ErrorStatesStates)[number];
