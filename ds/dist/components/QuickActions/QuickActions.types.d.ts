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
    onPress?: (value: string) => void;
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    ref?: React.Ref<HTMLDivElement>;
}
export type QuickActionItemProps = never;
