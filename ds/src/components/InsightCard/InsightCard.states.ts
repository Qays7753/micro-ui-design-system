/**
 * InsightCard.states.ts — the manage axis (MANAGE-SPECS 2.10): the
 * net-profit card with a sub-line, the expandable one (collapsed), and
 * the loading skeleton.
 */
export const InsightCardStates = ['plain', 'expandable', 'loading'] as const;

export type InsightCardStateId = (typeof InsightCardStates)[number];
