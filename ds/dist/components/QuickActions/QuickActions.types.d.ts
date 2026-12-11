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
export type QuickActionsLayout = 'row' | 'list' | 'grid' | 'pair';
export interface QuickActionsProps {
    items: QuickActionItem[];
    /** `row` under the page header; `list` inside the new-operation sheet;
     *  `grid`/`pair` on the main screens (MAIN-SCREENS 3.3/3.4).
     *
     *  @deprecated passing 'pair' — N4 of DESIGN-STANDARD 4.0 (القرار 47):
     *  two big tiles for two actions are replaced by the host-composed
     *  action row (P6.1: two `Button` size="sm" in a wrapping flex row).
     *  The 'pair' value is deleted in the rollout's final stage (B4/A13)
     *  after check 30 proves nothing uses it; no new usage. */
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
    onPress?: (value: string) => void;
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    ref?: React.Ref<HTMLDivElement>;
}
export type QuickActionItemProps = never;
