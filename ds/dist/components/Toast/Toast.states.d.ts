/** Toast.states.ts — applicable states (BRIEF 9.0 + 23.12 +
 *  micro-r4/1-notifications §6, دفعة 0.21.0). */
export declare const ToastStates: readonly ["default", "withAction", "focusedPaused", "topCard", "topCardWithMedia"];
export type ToastStateId = (typeof ToastStates)[number];
