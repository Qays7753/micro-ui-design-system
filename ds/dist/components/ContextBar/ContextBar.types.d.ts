/**
 * ContextBar.types.ts — props of the top context bar (BRIEF 9.1, 23.16,
 * 23.20, 27.3 + MAIN-SCREENS-1.1 §1.2, unit ج4 + DESIGN-STANDARD-4.0 K1).
 *
 * 56 high (size.context-bar), `canvas` background, a 1px
 * `surface-edge` BOTTOM hairline that appears ONLY while content
 * scrolled under it (the host passes the signal through `caption`).
 *
 * K1.1 (A4) — the bar's own anatomy, for every role:
 * - START slot (`leading`): the menu IconButton (main screens — opens the
 *   SidePanel) or the back IconButton (sub screens).
 * - THE BOX (K1.2 — the bar renders it): the title+search box that takes
 *   every remaining width. `label` is its title and the screen's ONLY h1
 *   (L7); with `search` the box is a button that expands into the search
 *   field (K1.3); without it the title paints bare, never a button.
 * - END slot (`trailing`): AskButton (symbol alone) then the bell — the
 *   bell in the corner (Decision 6). `onMore` adds the sub bar's «⋯»
 *   (Decision 35) as the LAST tile after the host's own tiles.
 * - layer.bars (23.15); the top safe area rides the padding (27.3).
 */
import type { ReactNode, Ref } from 'react';
/** K1.2 — the search behavior config: passing `search` turns the title
 *  box into the search entry. The host owns the query, the results and
 *  the recents; the library stores NOTHING (23.18: no storage). */
export interface ContextBarSearchConfig {
    /** Fires when the expansion opens (the host may pin its own history
     *  entry — K1.3: the Android back closes the expansion through it). */
    onOpen?: () => void;
    /** Fires after quality.search-debounce-ms of typing stillness, with
     *  the live draft text. */
    onQueryChange?: (query: string) => void;
    /** Fires on Enter / the keyboard's search key, with the draft. */
    onSubmit?: (query: string) => void;
    /** Fires when the expansion closes with unsubmitted text — the draft
     *  and the results clear (no silent filter, K1.3). */
    onCancel?: () => void;
    /** §6 (the search's return session): the host asks the bar to RE-OPEN
     *  its field after the system back landed on the search's own screen
     *  (a result had opened a page over it). The draft starts from
     *  `query`, the field takes NO focus (no keyboard — a remount, not a
     *  fresh open), and `onQueryChange` fires at once so the results ride
     *  the same frame. `token` changes per request — the same word twice
     *  is still two requests; null = no request. The library stores
     *  nothing (23.18): the session lives in the host. */
    resume?: {
        query: string;
        token: number;
    } | null;
}
export interface ContextBarProps {
    /** ج4 (MAIN-SCREENS-1.1 §7.1): `sub` (default) — the current behavior
     *  exactly; `main` — the main screens' bar: the start slot takes the
     *  row's remaining width (the account box fills it), the slots' touch
     *  boxes sit flush (§1.5's own arithmetic), and the tablet margin rides
     *  the wide screens. */
    variant?: 'main' | 'sub';
    /** Start slot: the menu IconButton (main screens) or a back IconButton
     *  (sub screens); children fall here when leading is absent. */
    leading?: ReactNode;
    /** End slot content: NotificationsButton then AskButton (the
     *  confirmed order — Ask last in the corner, bell just inside). */
    trailing?: ReactNode;
    /** True while content scrolled under the bar: the bottom hairline
     *  shows ONLY then (23.16). */
    caption?: boolean;
    /** The bar's accessible name AND the box's title — the screen name
     *  (K1.2: it is the screen's only h1). */
    label: string;
    /** K1.2: pass it and the title box becomes the search entry. */
    search?: ContextBarSearchConfig;
    /** The committed search text — owned by the host (K1.2). While the
     *  expansion is open it seeds the draft. */
    query?: string;
    /** The results content — the host composes it from P1 (K1.3). */
    results?: ReactNode;
    /** The recent searches — the host stores them (max
     *  quality.recent-searches-max per screen) and passes the list. */
    recent?: string[];
    /** A recent row press (K1.3). */
    onRecentPress?: (text: string) => void;
    /** A recent row's clear press (K1.3). */
    onRecentRemove?: (text: string) => void;
    /** The results state (K1.3): `idle` · `loading` · `empty` · `error`. */
    searchState?: 'idle' | 'loading' | 'empty' | 'error';
    /** The APPLIED search (K1.3): shows the filtered screen with the
     *  «بحث: {النص}» row under the bar until cleared. */
    applied?: string;
    /** The applied row's own clear (K1.3). */
    onClearApplied?: () => void;
    /** K1.1 (Decision 35): pass it on the sub bar and the «⋯» IconButton
     *  renders as the END tile — it opens the object's secondary-actions
     *  sheet (the host owns the sheet). Only when the object HAS
     *  secondary actions. */
    onMore?: () => void;
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLDivElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    children?: ReactNode;
}
