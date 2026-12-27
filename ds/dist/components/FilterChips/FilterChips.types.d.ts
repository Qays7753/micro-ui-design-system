/**
 * FilterChips.types.ts — props of the FilterChips row (BRIEF 9.1, 23.16,
 * 23.18) + the cells layout and per-cell menu (DESIGN-STANDARD-4.0
 * ADDENDUM-B, owner decisions 2026-12-13: ب1/ب5) + the applied-values
 * row (M-08 §2.2.3 — رقائق المختار القابلة للإزالة).
 *
 * Three layouts beside the default chip row:
 * - default (BRIEF 9.1): the horizontally scrolling multi-select chip row.
 * - `layout="cells"`† (ADDENDUM-B 1أ): four content-width cells in one row,
 *   no horizontal scroll; more than 4 filters render 3 + «كل الفلاتر · N».
 *   Each cell is a single-select filter opening a `menu`† dropdown (1ج).
 * - `layout="applied"`† (M-08 §2.2.3): the wrapping applied-values row —
 *   «label ✕» chips whose press removes them; ينكسر أسطراً ولا يتمرر.
 *
 * Free design-value props banned (23.18); every value comes from tokens.
 */
import type { ReactNode, Ref } from 'react';
export interface ChipOption {
    /** The chip's stable identity — a value inside the selected array. */
    value: string;
    /** The visible label (`label`/`label-strong` type); dictionary text (24).
     *  For a `select`† chip this is the FILTER'S OWN NAME — shown while
     *  nothing is chosen («المدينة»); after choosing, `selectedLabel`
     *  replaces it in the chip (§3: «رقاقة فيها اسم الفلتر، وبعد
     *  الاختيار القيمة»). */
    label: string;
    /** 79(…) / القسم 3 (MICRO-POLISH-R2-1.0 §3) — the chip's VARIANT
     *  `toggle` (default, unchanged) is the on/off filter: the name
     *  alone, NO arrow, and `Check` 16 at the start when selected.
     *  `select` is the value-choose filter: the caret at the END — ف12:
     *  the arrow means «opens a list or sheet» and nothing else — and
     *  the press fires `onChipOpen` (the host's list/sheet), NEVER the
     *  row's toggle. No fourth variant: the stateless shortcut is the
     *  `layout="links"` row, not a chip variant. */
    variant?: 'toggle' | 'select';
    /** `variant="select"`† only — the chosen value's label; rides in place of the
     *  filter's name and paints the selected look (brand-anchor), with
     *  the caret kept (a selected filter still opens to re-choose). */
    selectedLabel?: string;
    /** `variant="select"`† only — true while the host's list/sheet is open: rotates
     *  the caret 180° with motion.duration.xs (§3 motion; the host owns
     *  the list itself). */
    open?: boolean;
    /** Disables one chip only (23.24(15): no motion, no color). */
    disabled?: boolean;
}
/** One dropdown option inside a cell's `menu`† (ADDENDUM-B 1ج). */
export interface FilterMenuOption {
    /** The option's stable identity — the value written into the cell. */
    value: string;
    /** The visible value line (`body` type; `body-strong` when chosen). */
    label: string;
    /** The caption line under the value («محافظة مشروعك»، «غداً»، «ما تحمله») — omitted when absent. */
    caption?: string;
    /** Disables one option (23.2). */
    disabled?: boolean;
}
/** Per-cell menu configuration (ADDENDUM-B 1ج — single select, ≤ 15). */
export interface FilterCellMenu {
    /**
     * The dropdown options. First is always the clear choice «أي…» — the
     * component prepends it from `clearLabel`; the array carries the rest.
     * More than `quality.menu-max-options` (15) renders NO menu (P4.1).
     */
    options: readonly FilterMenuOption[];
    /** «أي محافظة» — the clear option's label; dictionary text (24). */
    clearLabel: string;
    /**
     * The menu's fixed size — MICRO-MARKET-2.0 §2.2 and
     * MICRO-CARS-1.0 (decision 89/90, batch 0.21.0):
     * - `standard` — size.menu-width (216): the market's filter menus.
     * - `wide` — size.menu-width-wide (288): the drivers' car-type
     *   list, on every size.
     * Unset keeps the CURRENT form (content-sized, min 200 — the
     * 1ج rule): the width and the stacked option anatomy below ride
     * ONLY when this option is used.
     * With a fixed width each option renders STACKED — the name on
     * its own line (never truncated, it wraps) and the explanation
     * under it (up to two lines, never truncated) — §2.2 «كل خيار
     * حتى سطرين: الاسم، وتحته الشرح. لا يُقص الاسم».
     */
    size?: 'standard' | 'wide';
    /**
     * «امسح الكل» — the app-side behavior is owned by the app; this fires
     * BEFORE the cell clears so the result line can reset its own state.
     */
    onClear?: () => void;
}
export interface FilterCell {
    /** The cell's stable identity — its value inside the row's value array. */
    value: string;
    /** The filter's name line (`caption` type, `text-secondary` — 1أ). */
    label: string;
    /** The chosen option's label — renders «الكل» (allLabel) when unset. */
    selectedLabel?: string;
    /**
     * The chosen value's SHORT display in the CELL — MICRO-CARS-1.0
     * (decision 90): the cell is 76 wide on 360, so «دراجة نارية» rides
     * as «دراجة» in the cell while the reader hears the FULL name
     * (`selectedLabel` — set BOTH together; the component throws when a
     * shortLabel arrives without its full name). In the menu the FULL
     * name always shows, never truncated.
     */
    shortLabel?: string;
    /**
     * The dropdown (1ج). A cell without a `menu`† (or over 15 options)
     * has no dropdown — its press fires the row's `onCellOpen` instead
     * (P4.1 1ب, DIAGNOSIS #107) and the app opens the filter's sheet.
     */
    menu?: FilterCellMenu;
    /** Disables one cell only (23.2). */
    disabled?: boolean;
    /**
     * «كل الفلاتر» as a MANUAL cell (السوق 2.0 §2.1/S05 — البند 221):
     * a fourth cell that opens the host's all-filters DESTINATION on
     * `onCellOpen` (a full screen in the next market) instead of the
     * collapsed `AllFiltersCell` (which renders only when >4 filters).
     * Marks the cell with `mds-filter-cell--all` — the same contract
     * marker check 46 skips — and the READER hears the bare name (it is
     * not a filter of its own; the visible second line keeps the
     * coordinator-approved «الكل» exactly as the plain cell renders it).
     */
    all?: boolean;
}
export interface FilterChipsProps {
    /** The chips in display order — the app defines it (default layout). */
    leading: readonly ChipOption[];
    /**
     * The selected values; the app owns them (BRIEF 11). Default layout:
     * the multi-select array. Cells layout: at most one value per cell
     * (single select, ADDENDUM-B ب6); an array keeps one shared API.
     */
    value: readonly string[];
    /** Reports the next selected-value array (unified onChange, 23.18). */
    onChange: (values: string[]) => void;
    /** Disables the whole row (23.2). */
    disabled?: boolean;
    /** The row's accessible name (23.17: natural Arabic words). */
    label: string;
    /**
     * `cells`† renders the ADDENDUM-B cell row instead of the scrolling
     * chips. Requires `cells`; `leading` stays for the default layout.
     * `links`† renders the DECISION 75(و) shortcuts strip: the SAME chips
     * in ONE row that scrolls horizontally — a scoped exception to the
     * wrap rule (decision 65) granted for the STATELESS quick-links row
     * alone (a hidden filter is a result the user can't see; a hidden
     * shortcut is just a shortcut). No snap (L9: chips never snap), the
     * next edge peeks (layout.scroll-peek-min), at most 6 links.
     * `applied`† (M-08 §2.2.3 — سطر الفلاتر المطبقة/المختار) renders the
     * APPLIED-VALUES row: one «label ✕» chip per applied value, its press
     * REMOVES that value from the row's own value array (onChange), and
     * the row WRAPS onto more lines instead of scrolling («ينكسر أسطراً
     * ولا يتمرر»). The pill is the chip's FULL touch box (the applied
     * chip is a summary being removed, not a filter being toggled) and
     * the text rides label-size at the body weight — the shipped M-08
     * shape, measured pixel-for-pixel from the simulation before the
     * transfer. The optional `trailing` slot rides inside the row after
     * the chips — the host's «امسح الكل» text Button (M-08 §2.2.3).
     */
    layout?: 'cells' | 'links' | 'applied';
    /**
     * `layout="applied"` — the host's trailing node inside the wrapping
     * row, after the chips: M-08 §2.2.3's `Button variant="text"
     * size="sm"` «امسح الكل». Wraps WITH the chips (it is part of the
     * line). Unused by the other layouts.
     */
    trailing?: ReactNode;
    /**
     * The cells (ADDENDUM-B 1أ) — required when `layout="cells"`. More
     * than 4 render 3 + «كل الفلاتر · N» (never hidden by scrolling).
     */
    cells?: readonly FilterCell[];
    /**
     * «الكل» — the empty cell's value line (1أ); dictionary text (24).
     * Required when `layout="cells"`; unused by the default chip row.
     */
    allLabel?: string;
    /**
     * «كل الفلاتر» — the 4th cell when there are more than 4 filters
     * (1أ). `appliedCount` paints «كل الفلاتر · {N}». Opening it is the
     * app's own full-filters screen (M-06) — the library only renders
     * the cell and reports the press.
     */
    allFiltersLabel?: string;
    /** How many filters are applied — paints «كل الفلاتر · {N}». */
    appliedCount?: number;
    /** Fires when the «كل الفلاتر» cell is pressed. */
    onAllFilters?: () => void;
    /**
     * P4.1 جدول 1ب (DIAGNOSIS #107): a cell whose press has NO dropdown of
     * its own — no `menu`†, or more than `quality.menu-max-options` (15)
     * options — fires this INSTEAD of doing nothing, and the app opens the
     * filter's SHEET (M-05 multi/count, or M-08 search/many). The dropdown
     * path (`menu`† within 15) is untouched: each cell still opens its own
     * menu alone (owner decision) and never calls this.
     */
    onCellOpen?: (cell: FilterCell) => void;
    /**
     * 79(…) / القسم 3 (ف12): the PRESS of a `variant="select"` chip — the
     * host opens the filter's own list/sheet (M-05/M-06/M-08 by what the
     * filter needs); the row NEVER toggles a select chip. The toggle variant
     * keeps the row's own onChange path untouched.
     */
    onChipOpen?: (chip: ChipOption) => void;
    /**
     * 79(…) / القسم 3 — the counter chip, the STRIP'S OWN LAST CHIP:
     * «الفلاتر» with the filters icon 16, painted in the SELECTED shape
     * with «· {appliedCount}» once filters are applied; its press opens
     * the app's full-filters screen (M-06) through `onAllFilters` (the
     * same callback the cells layout's fourth cell uses). Renders in the
     * default strip only; a `links` row carries no counter (a shortcut
     * strip has no filters to count).
     */
    counter?: {
        label: string;
    };
    /**
     * Android back: the APP pushes a history entry at open and calls
     * this on popstate (K1.3, exactly SidePanel's contract) — the library
     * itself stores nothing.
     */
    onBack?: () => void;
    /** React 19 ref-as-prop on the scroll container. */
    ref?: Ref<HTMLDivElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
}
