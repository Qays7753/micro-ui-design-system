/** AskPoints.states.ts — محور المكوّن: سبب برقم، وفكرة بزر. */
export const AskPointsStates = ['reason', 'idea'] as const;

export type AskPointsStateId = (typeof AskPointsStates)[number];
