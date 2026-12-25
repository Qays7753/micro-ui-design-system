export declare const StepListStates: readonly ["early", "mid", "last", "single"];
export type StepListStateId = (typeof StepListStates)[number];
export declare const STEPLIST_STATE_ITEMS: Record<StepListStateId, readonly {
    label: string;
    state?: 'done' | 'now' | 'next';
}[]>;
