/**
 * SearchField.types.ts — props of the section search (ADDENDUM §1.1, 23.18).
 *
 * Searching INSIDE one section above its list. NOT the general search
 * (that is Ask), and not in lists shorter than 6 items. NO error state
 * (§1.1-4) — a wrong query is «12 نتيجة», not a red field.
 */
import type { ReactNode, Ref } from 'react';
/** MICRO-ADMIN: one result. */
export interface SearchResult {
    value: string;
    label: string;
    caption?: string;
    leading?: ReactNode;
}
/** MICRO-ADMIN: results of one kind («أشخاص»). An empty group is not sent. */
export interface SearchResultGroup {
    label: string;
    items: readonly SearchResult[];
}
export interface SearchResults {
    /** The list's accessible name («نتائج البحث»). */
    label: string;
    groups: readonly SearchResultGroup[];
    /** One line instead of the groups: searching, nothing found, too short,
     *  offline. */
    message?: ReactNode;
    /** A result was chosen: by press, or by Enter (the first one when no
     *  arrow moved). */
    onSelect: (value: string) => void;
    /** Escape, or a press outside. */
    onDismiss: () => void;
    /** `drop` floats under the field; `inline` flows under it (the phone's
     *  full screen). Default `drop`. */
    placement?: 'drop' | 'inline';
}
export interface SearchFieldProps {
    /** MICRO-ADMIN: the results under the field. Omitted = closed, and the
     *  field is exactly the one it was. The app searches; the field shows. */
    results?: SearchResults;
    /** The key that jumps here, drawn in the empty field («/»). */
    shortcut?: string;
    /** The accessible name (not rendered — the placeholder stands in, §1.1-8). */
    label: string;
    /** The guiding text: «ابحث في <اسم القسم>». */
    placeholder?: string;
    /** The query (controlled). */
    value?: string;
    /** Fires per keystroke. */
    onChange?: (value: string) => void;
    /** Disables the field. */
    disabled?: boolean;
    /** React 19 ref-as-prop on the root container. */
    ref?: Ref<HTMLDivElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    /** Arbitrary data attributes ride the root (the gates' data-ds-check). */
    [key: `data-${string}`]: string | number | boolean | undefined;
}
