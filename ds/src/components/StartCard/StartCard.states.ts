/**
 * StartCard.states.ts — محور البطاقة في المختبر (§11.1):
 * الشكلان (choice وtile) وحالة الاختيار.
 */
export const StartCardStates = ['choice', 'choice-selected', 'tile'] as const;

export type StartCardStateId = (typeof StartCardStates)[number];
