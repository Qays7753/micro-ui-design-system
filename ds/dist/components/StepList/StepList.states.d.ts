/**
 * StepList.states.ts — محور المكوّن في المختبر (§11.1):
 * الجولة المبكرة (next وحدها)، والوسط (done/now/next)،
 * والنهاية (كلها done)، وخطوة واحدة معزولة (بلا خط واصل).
 */
export declare const StepListStates: readonly ["early", "mid", "last", "single"];
export type StepListStateId = (typeof StepListStates)[number];
export declare const STEPLIST_STATE_ITEMS: Record<StepListStateId, readonly {
    label: string;
    state?: 'done' | 'now' | 'next';
}[]>;
