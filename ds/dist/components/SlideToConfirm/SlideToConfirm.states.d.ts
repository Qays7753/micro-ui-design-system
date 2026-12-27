/**
 * SlideToConfirm.states.ts — applicable states from BRIEF 9.0 + §1.13.
 */
export declare const SlideToConfirmStates: readonly ["default", "idle", "dragging", "past-confirm-ratio", "hold-filling", "loading", "done", "disabled"];
export type SlideToConfirmStateId = (typeof SlideToConfirmStates)[number];
