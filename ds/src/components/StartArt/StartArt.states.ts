/** StartArt.states.ts — محور اللوحة في المختبر: الأنواع الخمسة وحالة paused. */
export const StartArtStates = ['welcome', 'band', 'paused', 'keyboard', 'three-cards'] as const;
export type StartArtStateId = (typeof StartArtStates)[number];
