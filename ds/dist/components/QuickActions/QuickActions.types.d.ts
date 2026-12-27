/**
 * QuickActions props — MANAGE-COMPONENTS-SPECS §2.1.
 *
 * `items` (ن-خ1) arrives from the app in its order — no fixed list lives
 * inside the component (PLAN-MANAGE rule 4). The `icon` slot carries the
 * bound element (§8.2: the operation→icon binding lives in the app), so
 * the library never resolves a semantic name to a fixed table.
 */
import type { ReactNode } from 'react';
export interface QuickActionItem {
    /** The operation value the app receives back. */
    value: string;
    /** The short label, shown in the row chips. */
    label: string;
    /** The full label, shown in the sheet list and read to the screen
     *  reader in BOTH layouts (§2.1 item 3). */
    fullLabel?: string;
    /** The bound icon element (§8.2). */
    icon?: ReactNode;
    /**
     * MARKET 2.0 §1.4.1 (القرار 91 — النسخ أولاً): the section DRAWING
     * (raw svg markup — the library's own CATEGORY_ART from
     * QuickActions.art.ts, copied as-is from micro-r3-2/3-market/
     * category-art). In a grid tile it REPLACES the icon: the tile becomes
     * the drawn category box (§1.4) when the QuickActions `art` option is
     * on. The tile never scales or recolors the drawing — it renders it
     * as-is and sizes its svg through the tokens.
     */
    art?: string;
    disabled?: boolean;
    /**
     * MAIN-SCREENS 3.3: the ONE primary tile of the grid — a petroleum
     * draft border + petroleum ink (the icon and label ride brand-anchor;
     * the icon is the app's Fill weight). ONE item maximum, and it is
     * always rendered first regardless of array order. No fill block
     * (3.1: no brand-selected-bg on canvas).
     */
    featured?: boolean;
}
export type QuickActionsLayout = 'row' | 'list' | 'grid' | 'drawer';
export interface QuickActionsProps {
    items: QuickActionItem[];
    /** `row` under the page header; `list` inside the new-operation sheet;
     *  `grid` on the main screens (MAIN-SCREENS 3.3); `drawer` the horizontal
     *  quick-actions drawer (القرار 81ب — MICRO-FINANCE-UI-1.1 §2.3): eight buttons,
     *  the first four fully visible and scroll-peek-min of the fifth — every
     *  item a direct button (no «المزيد», no sheet, no maxVisible). The former `pair`
     *  value was deleted in B4 (القرار 47, after check 30 proved nothing
     *  uses it): two big tiles for two actions are the host-composed
     *  action row (P6.1 — two `Button` size="sm" in a wrapping flex row). */
    layout?: QuickActionsLayout;
    /** The group name for the screen reader (§2.1 item 3). */
    label?: string;
    /**
     * MAIN-SCREENS 3.3: how many tiles the grid shows before the
     * «المزيد» tile. More than 4 items shows the first 3 + «المزيد»
     * (opening the «كل العمليات» sheet); 4 or fewer shows them all.
     * No second row, no horizontal scroll.
     */
    maxVisible?: number;
    /**
     * MAIN-SCREENS 3.3: the «المزيد» tile's label (defaults to the
     * qa.more i18n string). The sheet title rides qa.all_operations.
     */
    moreLabel?: string;
    /**
     * MARKET 2.1.2 (B3): `2` — TWO rows of 4 in the M-01 categories
     * grid: up to 8 items show, the eighth being «المزيد». The rule is
     * the categories' own (navigation, not actions — the exception to
     * 1.1(11)'s «no second row»; the concept asks for 7 categories).
     * Default `1` — the single row the operations grid keeps. With
     * `rows="2"`: 8 or fewer items show ALL of them (no «المزيد»
     * tile); more than 8 show 7 + «المزيد».
     */
    rows?: 1 | 2;
    /**
     * MARKET 2.1.2 (B3): «المزيد» becomes a NAVIGATION LINK to this
     * href (M-01's «كل الأقسام، 20» — a full page) instead of opening
     * the «كل العمليات» sheet. `role="link"`, and the screen-reader
     * name rides qa.all_categories with the app's count. No default —
     * the tile keeps the sheet behavior.
     */
    moreHref?: string;
    /**
     * MARKET 2.0 §1.4: the drawn category boxes — grid layout with items
     * carrying `art` (the drawing replaces the icon):
     * - `'home'`: the market main page's eight boxes — 4 per row × 2 rows
     *   (the rows=2 capacity logic: 8 or fewer show them ALL, more shows
     *   7 + «المزيد»), box 96 high r-lg, drawing 44, the word 13/18/500
     *   ONE line, press 0.97.
     * - `'catalog'`: «كل الأقسام» — 3 per row, every item shows (no
     *   «المزيد», the rows flow), box 112 high r-money-tile, drawing 56,
     *   the word 14/20/500 one line.
     * On ≤339px containers (size.category-narrow) the home word drops to
     * 12 with the drawing 40, and the catalog word to 13 (the model's own
     * max-width:339 rule). Not passed (or with art-less items): the tile
     * keeps its §3.3 anatomy — the option changes nothing for the
     * existing grids.
     */
    art?: 'home' | 'catalog';
    onPress?: (value: string) => void;
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    ref?: React.Ref<HTMLDivElement>;
}
export type QuickActionItemProps = never;
