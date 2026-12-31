/**
 * ResultLine.states.ts — the component's axis (MICRO-R7 3/10-search §2;
 * MICRO-MARKET-2.0 §2.4): the count alone, the count with the sort
 * choice, the sort pressed, the long count at 200%, and «لا نتائج» with
 * its card.
 */
export const ResultLineStates = ['count', 'withSort', 'sortPressed', 'longCount', 'none'] as const;

export type ResultLineStateId = (typeof ResultLineStates)[number];
