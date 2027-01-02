/** HelpPage.states.ts — محور حالات صفحة المساعدة (H02: واحد مفتوح في المرة). */
export const HelpPageStates = ['opens', 'first-open', 'all-closed'] as const;

export type HelpPageStateId = (typeof HelpPageStates)[number];
