/**
 * side-panel-live.ts — the live side-panel registry (ACCOUNT-PANEL-1.0 ب2).
 *
 * A sheet opened while a side panel is open takes the SECOND stacking level
 * (sheet-2 over scrim-2, within layer.max-stacked-sheets) even though it is
 * the first live sheet: the panel below it already holds layer.sheet, so a
 * plain first-level sheet would paint its scrim UNDER the panel. Sheet.tsx
 * reads the count at its own mount; the panel registers itself while it is
 * the real fixed overlay (a re-hosted static presentation — the lab's
 * specimen stage — never registers, exactly like Sheet's inert walk).
 *
 * Module-level like Sheet's liveSheets: registration order is mount order,
 * no context, no provider.
 */
/** The panel enters the screen (its fixed overlay mounted and open). */
export declare function sidePanelOpened(token: symbol): void;
/** The panel left the screen (exit completed or unmounted). */
export declare function sidePanelClosed(token: symbol): void;
/** How many real side panels are on screen right now (Sheet's level input). */
export declare function sidePanelsOnScreen(): number;
