/**
 * AskPanel.states.ts — the component's axis (BATCH2-SPECS §7.1): the
 * first empty open (no suggestions), a live conversation, and offline.
 */
export declare const AskPanelStates: readonly ["first-open", "conversation", "offline"];
export type AskPanelStateId = (typeof AskPanelStates)[number];
