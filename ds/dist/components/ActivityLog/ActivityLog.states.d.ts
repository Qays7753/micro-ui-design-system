/**
 * ActivityLog.states.ts — applicable states from BRIEF 9.0 + §1.18.
 */
export declare const ActivityLogStates: readonly ["default", "idle", "loading", "empty", "day-header", "full-log-disclosure"];
export type ActivityLogStateId = (typeof ActivityLogStates)[number];
