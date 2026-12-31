/** AskPoints.states.ts — محور المكوّن: سبب برقم، وفكرة بزر، وقائمة ما يتذكّره المساعد. */
export const AskPointsStates = ['reason', 'idea', 'list'] as const;

export type AskPointsStateId = (typeof AskPointsStates)[number];
