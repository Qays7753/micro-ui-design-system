/**
 * StartCard.states.ts — محور البطاقة في المختبر (§11.1):
 * الشكلان (choice وtile) وحالة الاختيار.
 */
export declare const StartCardStates: readonly ["choice", "choice-selected", "tile"];
export type StartCardStateId = (typeof StartCardStates)[number];
