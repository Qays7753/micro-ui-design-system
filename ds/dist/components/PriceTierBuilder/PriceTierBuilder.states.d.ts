/**
 * PriceTierBuilder.states.ts — applicable states from BRIEF 9.0 + §1.14
 * + the MARKET 2.1.11 axis (A9): the from model, the market limits,
 * and the minimum-order row error.
 */
export declare const PriceTierBuilderStates: readonly ["default", "idle", "empty", "filled", "open-tail", "add-sheet", "edit-sheet", "error-below", "error-needs-end", "error-price", "delete-confirm", "loading", "disabled", "from-model", "from-first-locked", "from-error-above-prev", "from-error-below-next", "from-error-price-above", "min-items-hint", "max-items", "lock-structure"];
export type PriceTierBuilderStateId = (typeof PriceTierBuilderStates)[number];
