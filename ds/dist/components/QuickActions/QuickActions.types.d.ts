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
}
export type QuickActionsLayout = 'row' | 'list';
export interface QuickActionsProps {
    items: QuickActionItem[];
    /** `row` under the page header; `list` inside the new-operation sheet. */
    layout?: QuickActionsLayout;
    /** The group name for the screen reader (§2.1 item 3). */
    label?: string;
    onPress?: (value: string) => void;
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    ref?: React.Ref<HTMLDivElement>;
}
export type QuickActionItemProps = never;
