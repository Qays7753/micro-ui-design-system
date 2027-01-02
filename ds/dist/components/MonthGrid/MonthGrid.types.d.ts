/**
 * MonthGrid.types.ts — props of the month grid (BATCH2-SPECS §3.5, 23.18).
 *
 * The monthly calendar strip: for the monthly calendar screens, for the
 * DateQuickChips «تاريخ آخر» sheet, and for range picking — NOT a
 * replacement for WeekStrip above the daily calendar (§3.5-1).
 */
import type { HTMLAttributes, Ref } from 'react';
/** The selection mode (§3.5-3: «طريقة الاختيار» — `mode`, not `kind`,
 *  owner decision 1.3). */
export type MonthGridMode = 'single' | 'range' | 'view';
/** A range draft: the start circle once picked, the end when it completes. */
export interface MonthGridRange {
    /** The range's first day, DD/MM/YYYY. */
    start?: string;
    /** The range's last day, DD/MM/YYYY. */
    end?: string;
}
/** The selection: a single date, or the range draft in range mode. */
export type MonthGridValue = string | MonthGridRange;
export interface MonthGridProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'children'> {
    /** `bleed` (أمر المالك، جولة المكوّنات — البند 3): الشبكة تتجاوز
     *  حشوة صفحة الطلبات بمقدار space-2 من كل جانب فتلتصق خلاياها
     *  بحافة الصفحة كما في نموذج 6-orders O01. مكان قاعدة كانت في الشاشة. */
    bleed?: boolean;
    /** The displayed month, MM/YYYY («11/2026» — the label's own month form).
     * The PARENT owns it (the DatePicker composition rides the sheet's
     * PeriodSwitcher month); the grid never steps it itself. */
    month: string;
    /** The selection: a single date (single), or the range draft (range).
     * View mode ignores it. */
    value?: MonthGridValue;
    /** The items per day, keyed DD/MM/YYYY (§3.5-3 «عدد العناصر لكل يوم»):
     *  a plain number draws up to three count dots (the default anatomy);
     *  ج6 — the presence object carries the attention flag (the late
     *  orders day: §4.2's role.dot-attention dot in square shape, and the
     *  screen-reader name «فيه طلبات متأخرة»). */
    items?: Record<string, MonthGridDayItems>;
    /** The earliest selectable day, DD/MM/YYYY — earlier days disable. */
    min?: string;
    /** The latest selectable day, DD/MM/YYYY — later days disable. */
    max?: string;
    /** The first day of the week, 0 (Sunday, the owner's decision 1.1) to 6. */
    weekStart?: number;
    /** The selection mode: `single` (one day), `range` (a start and an end),
     * or `view` (nothing selectable — the plain month view). */
    mode?: MonthGridMode;
    /** #36 (the repair round): today's date key (ISO, YYYY-MM-DD —
     *  WeekStrip's own contract). The today ring — and the invalid-month
     *  fallback's current month — apply to it. Omitted: the DEVICE CLOCK,
     *  exactly as before (no existing host changes). The host with a
     *  pinned calendar (a frozen simulation) can now show the ring in its
     *  own month instead of the device's. */
    today?: string;
    /** ج6 (MAIN-SCREENS-1.1 §4.2/§7.1): `circle` (default — the current
     *  anatomy exactly, the «تاريخ آخر» sheet and DatePicker untouched) ·
     *  `square` — the ORDERS strip's square cells: the visible square is
     *  size.day-square (44, or the cell's width − 4 when narrower) in
     *  radius.md on surface-well, the number body at its TOP, and ONE
     *  presence dot (not a count) under it — role.dot-attention for
     *  attention days, text-secondary otherwise; today rides the
     *  today-ring around the square and body-strong; selected fills
     *  brand-anchor with the number and the dot on-anchor. ·
     *  `plain` — K3.1's K3-orders anatomy: NO fill and NO border for any
     *  day; the number body in its size.day-mark space; today rides the
     *  today-ring role as the circle's; selected fills brand-anchor with
     *  the number on-anchor; the dots (size.dot-event) ONLY on days with
     *  items, in their tones and order — a day with no items carries no
     *  dot row at all. ·
     *  `tile` — MICRO-ORDERS-CALENDAR-1.0 أ2/أ3 (the orders calendar's
     *  approved shape): the cell's touch zone is the column wide at
     *  size.weekstrip-cell-44, the VISIBLE tile is the cell minus 2 on
     *  every side (a 4 gutter between tiles) in radius.sm on color.surface
     *  — no border, no shadow; the number body at the tile's top (its
     *  dot track ALWAYS reserved — every number on one line), ONE
     *  size.dot-event dot (text-secondary, role.dot-attention on a late
     *  day) fully inside the tile; selected fills the tile brand-anchor
     *  with the number and dot on-anchor; today rides a
     *  role.today-ring (border.signal-line) OUTSIDE the tile, hugging
     *  it — and stays when today is selected; the press states ride
     *  surface-pressed / brand-anchor-pressed; the keyboard focus ring
     *  rides INSIDE the tile (role.focus-ring) so it never mixes with
     *  today's ring. The out-of-month days of the SELECTED day's week
     *  render as the adjacent month's own dates (text-secondary, the
     *  fold's opacity — أ3 state 7); every other out-of-month cell
     *  renders nothing at all (no tile, no number, no touch — أ3 state
     *  8). The tile grid carries the collapse handle zone (24) and the
     *  fold machinery (see foldRef) on color.canvas — no white strip. */
    cellShape?: 'circle' | 'square' | 'plain' | 'tile';
    /** MICRO-ORDERS-CALENDAR Part B (ب2/ب3 — the fold by clipping): the
     *  imperative fold handle. The HOST owns the page scroll and drives
     *  the draw through it (ideally via the library's own useMonthFold
     *  engine); the grid NEVER scrolls and never re-renders per frame —
     *  setFold writes clip-path, transforms and the adjacent-days'
     *  opacity alone, once per call. Tile only. */
    foldRef?: Ref<MonthGridFoldHandle>;
    /** Reports the collapse handle's press — the host scrolls the page
     *  to the other fold end (the engine's toggle). Tile only. */
    onToggle?: () => void;
    /** K3.2: mount the collapse handle under the grid — a real button
     *  (48-high touch area at the grid's full width) with aria-expanded
     *  and the name «اطوِ إلى أسبوع» / «اعرض الشهر كاملاً». Pressing it
     *  toggles the collapsed state. */
    collapsible?: boolean;
    /** K3.2: the collapsed state — OWNED AND PERSISTED BY THE HOST, so
     *  the user finds the calendar as they left it. Uncontrolled when
     *  omitted: the grid holds it itself (the default false). */
    collapsed?: boolean;
    /** K3.2: reports a collapse/open driven by the handle, the swipe, or
     *  the keyboard — the host stores it (the «finds it as they left
     *  it» contract). */
    onCollapsedChange?: (collapsed: boolean) => void;
    /** البند 157 (القرار 73أ — مرجع samsung-calendar): the FINGER-TRACKED
     *  fold. The component does NOT own the gesture: the host passes the
     *  fold's progress and the library DRAWS it only — 0 the open month
     *  exactly as today, 1 the collapsed week strip exactly as today (the
     *  binary `collapsed` prop keeps owning the handle's semantics), and
     *  between them the rows fold row by row toward the selected day's
     *  week: the fold ladder starts at the month's two EDGES and converges
     *  inward (the reference's own mid frame: the rows clip and fade from
     *  both edges together), the folding row rides its fraction as a clip +
     *  fade, and the anchor week grows toward WeekStrip's own 56 rung. The
     *  value is clamped to [0, 1] (out-of-range draws the nearer end).
     *  Reduced motion: the host jumps 0/1 and the grid draws each state
     *  instantly — nothing animates inside (no transition touches the
     *  ladder). Every size rides its token by name (size.touch-min,
     *  size.weekstrip-cell-44, size.weekstrip-cell-56). */
    collapseProgress?: number;
    /** Reports the picked day (single) or the growing range draft (range) —
     * grid-snapped dates; view mode never fires it. */
    onChange?: (value: MonthGridValue) => void;
    /** React 19 ref-as-prop on the grid root. */
    ref?: Ref<HTMLDivElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    /** Arbitrary data attributes ride the root (the gates' data-ds-check). */
    [key: `data-${string}`]: string | number | boolean | undefined;
}
/** ج6 (MAIN-SCREENS-1.1 §4.2): one day's items — a plain count (the
 *  default: dots by count, exactly the current behavior) or a presence
 *  object carrying the attention flag (the «late orders» day: the dot
 *  draws in role.dot-attention). MICRO-ORDERS-CALENDAR ج5: the object
 *  also carries the day's real count («عدد الطلبات») for the screen
 *  reader — the tile draws ONE dot regardless. */
export type MonthGridDayItems = number | {
    attention?: boolean;
    count?: number;
};
/** MICRO-ORDERS-CALENDAR Part B (ب2/ب3): the fold's imperative handle —
 *  the host drives the draw; the grid only renders it. All values are
 *  measured from the live DOM (ب3-7), so every font scale holds. */
export interface MonthGridFoldHandle {
    /** Draw the fold: c px clipped from the grid's bottom (clamped to
     *  [0, D]). Writes --mds-month-clip / --mds-month-p /
     *  --mds-month-shift / --mds-month-handle-shift (CSS turns them into
     *  clip-path and transforms alone — ب3-2: no height, no margin, no
     *  top, ever) and the handle's aria (ج5). */
    setFold: (px: number) => void;
    /** The fold distance D = (the month's weeks − 1) × the measured row
     *  height (ب2) — the host clamps and targets its scroll with it. */
    foldDistance: () => number;
    /** Whether the drawn fold sits at its full end (the week state —
     *  p ≥ 0.99, the prototype's own threshold). */
    isFolded: () => boolean;
    /** The grid's root element — the fold engine's own touch surface
     *  (ب5's horizontal swipe listens here). */
    root: () => HTMLDivElement | null;
}
