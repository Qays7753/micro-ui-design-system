/** AskSection.states.ts — محور المكوّن: ترتيباته الثلاثة، والعنوان المتأخر. */
export const AskSectionStates = ['stack', 'list', 'pair', 'waiting'] as const;

export type AskSectionStateId = (typeof AskSectionStates)[number];
