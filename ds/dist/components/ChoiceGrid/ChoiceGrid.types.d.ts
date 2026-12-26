/**
 * ChoiceGrid props — MANAGE-COMPONENTS-SPECS §2.2 item 3.
 *
 * `items` arrives from the app in its order (ن-خ1's shape: value, label,
 * optional icon element, tone, disabled) — no fixed list lives inside the
 * component (PLAN-MANAGE rule 4). The component never compares a value
 * against a manage constant (§0.2 item 1).
 */
import type { ReactNode } from 'react';
export interface ChoiceGridItem {
    value: string;
    /** The ready label text (the app owns the copy). */
    label: string;
    /** The item's optional second line: caption 13/20 text-secondary under
     *  the label — the app's ready text (a short help line per choice). */
    caption?: string;
    /** The bound icon element (§8.2: the category→icon binding lives in the app). */
    icon?: ReactNode;
    disabled?: boolean;
}
export interface ChoiceGridProps {
    label: string;
    items: ChoiceGridItem[];
    /** The selected value; `null` (the default) = no selection (§2.2 item 4). */
    value?: string | null;
    onChange?: (value: string) => void;
    disabled?: boolean;
    /** The ready error text under the grid (ن-خ2); the selection survives. */
    error?: string;
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    ref?: React.Ref<HTMLDivElement>;
}
