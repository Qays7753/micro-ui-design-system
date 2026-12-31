/**
 * MonthGrid.tsx — the month grid (BATCH2-SPECS §3.5).
 *
 * - A WHITE strip at the FULL screen width (و-2 item 26,
 *   layout.month-grid-margin = 0): surface background, no radius, a
 *   hairline surface-edge border on the top and the bottom ONLY (criterion
 *   4: no side borders, no radius on the phone). On the tablet it narrows
 *   to the content max with side borders and a radius (§3.5-2's «داخل
 *   Surface عادي»).
 * - The day-names row at height 24 (space): micro in text-secondary
 *   centered per column, in weekStart order.
 * - The cell: width = the strip ÷ 7 (criterion 1), height size.touch-min,
 *   the day number `body` with NO leading zero (criterion 3) inside a
 *   size.day-mark circle, and up to three size.dot-event dots in
 *   text-secondary under it (the dot row keeps its height even when
 *   empty — the circle never shifts when the dots arrive).
 * - Out-of-month days: EMPTY cells (the grid structure kept).
 * - Today: a today-ring (border.signal-line in the today-ring role)
 *   around the circle. Selected: the circle fills brand-anchor with the
 *   number on-anchor — and the ring stays when the selected day IS today.
 * - Range mode: the start and the end circles fill brand-anchor, and a
 *   brand-selected-bg band at the circle's height joins them through the
 *   in-range cells (§3.5-2). A press restarts a complete range, and a day
 *   before the current start restarts too; the end completes it.
 * - Days outside [min, max] disable (§3.5-4). View mode renders NO
 *   buttons at all — nothing is selectable.
 * - Screen reader (§3.5-7): role="grid" labelled by the month's NAME
 *   («تشرين الثاني 2026»); a cell reads «27 تشرين الثاني، خميس، اليوم،
 *   3 عناصر»; the arrow keys walk the cells (roving tabindex — the first
 *   day carries tab stop 0; right = the earlier day in RTL's reading
 *   direction, up/down jump a week).
 * - Motion: the selection rides motion.quick; the month swap from the
 *   parent's PeriodSwitcher fades (motion.fade — the composition's own
 *   wiring at 4.15).
 *
 * MICRO-ORDERS-CALENDAR-1.0 (أ2/أ3/أ7/ب2/ب3) — cellShape="tile": the
 * orders calendar's approved anatomy (the white tile per day, the
 * selected fills its tile, today's terracotta ring) and the FOLD BY
 * CLIPPING: the page owns the scroll, the host drives it through the
 * imperative fold handle (foldRef — ideally via the library's own
 * useMonthFold engine), and the grid only DRAWS: the body clips from
 * its bottom (--mds-month-clip), the week rows ride one shared shift
 * (--mds-month-shift, the anchor row's rise), the handle rides its own
 * (--mds-month-handle-shift), and the adjacent-month days of the
 * selected day's week appear at the fold's own opacity
 * (--mds-month-p) — touchable only at the full fold (data-fold-week).
 * The grid keeps its full height in the page in every frame (ب3-2: no
 * height, no margin, no top ever changes), and every size is measured
 * from the live DOM (ب3-7) so 200% holds.
 */
import { useEffect, useImperativeHandle, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { t } from '../../i18n/ar';
import type { ArKey } from '../../i18n/ar';
import { pluralAr } from '../../i18n/plural';
import { pluralNouns } from '../../i18n/ar';
import {
  dateKey,
  daysInMonth,
  epochDays,
  formatDateParts,
  fromEpochDays,
  startOfToday,
} from '../../lib/format-period';
import { usePress } from '../../lib/use-press';
import type { SimpleDate } from '../../lib/format-period';
import type {
  MonthGridDayItems,
  MonthGridFoldHandle,
  MonthGridMode,
  MonthGridProps,
  MonthGridRange,
} from './MonthGrid.types';
import './MonthGrid.css';

/** The day-name keys, Sunday-first (the owner's list, 3.4). */
const DAY_KEYS: readonly ArKey[] = [
  'day.0',
  'day.1',
  'day.2',
  'day.3',
  'day.4',
  'day.5',
  'day.6',
];

/** The month-number → dictionary-key map (typed keys, no template union). */
const MONTH_KEYS: Readonly<Record<number, ArKey>> = {
  1: 'month.1',
  2: 'month.2',
  3: 'month.3',
  4: 'month.4',
  5: 'month.5',
  6: 'month.6',
  7: 'month.7',
  8: 'month.8',
  9: 'month.9',
  10: 'month.10',
  11: 'month.11',
  12: 'month.12',
};

/** One day of the Gregorian calendar — a REAL date for every cell of the
 *  grid: MICRO-ORDERS-CALENDAR أ7-3 (the adjacent month's days of the
 *  selected day's week) needs their own numbers; the circle/square/plain
 *  shapes still render their out-of-month cells EMPTY, exactly as
 *  before. */
interface CellDay {
  year: number;
  month: number;
  day: number;
  /** DD/MM/YYYY — the cell's own date form. */
  date: string;
}

/** ج6 (MAIN-SCREENS-1.1 §4.2): read one day's items — a plain number is
 *  the count (the default anatomy); the presence object's attention flag
 *  is the late-orders day, and MICRO-ORDERS-CALENDAR ج5 carries the day's
 *  real count for the screen reader (the tile draws ONE dot regardless). */
function dayItems(entry: MonthGridDayItems | undefined): { count: number; attention: boolean } {
  if (entry === undefined) return { count: 0, attention: false };
  if (typeof entry === 'number') return { count: entry, attention: false };
  return { count: entry.count ?? 1, attention: entry.attention === true };
}

export function MonthGrid({
  month,
  value,
  items,
  min,
  max,
  weekStart = 0,
  mode = 'single',
  cellShape = 'circle',
  today: todayKey,
  collapsible = false,
  collapsed: collapsedProp,
  onCollapsedChange,
  collapseProgress,
  foldRef,
  onToggle,
  onChange,
  bleed = false,
  className,
  id,
  style,
  ref,
  ...rest
}: MonthGridProps) {
  // #36 (the repair round): the host may pin "today" (WeekStrip's own
  // ISO contract, YYYY-MM-DD) — a frozen calendar shows its ring in its
  // own month. Omitted (or unparseable): the DEVICE CLOCK exactly as
  // before, so no existing host changes.
  const today = useMemo<SimpleDate>(() => {
    if (todayKey !== undefined) {
      const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(todayKey);
      if (m) return { year: +m[1], month: +m[2], day: +m[3] };
    }
    return startOfToday();
  }, [todayKey]);

  /** The displayed month, normalized MM/YYYY (invalid → the current month). */
  const anchor = useMemo(() => {
    const parts = month.split('/');
    if (parts.length === 2) {
      const year = Number.parseInt(parts[1], 10);
      const parsed = Number.parseInt(parts[0], 10);
      if (Number.isFinite(year) && Number.isFinite(parsed) && parsed >= 1 && parsed <= 12) {
        return { year, month: parsed };
      }
    }
    return { year: today.year, month: today.month };
  }, [month, today.year, today.month]);

  /** The weeks of the displayed month: rows × 7 columns of REAL dates —
   *  the first row aligned to weekStart, the out-of-month cells carrying
   *  the adjacent months' own days (the tile's anchor week reads them;
   *  every other shape renders them empty as it always did). */
  const weeks = useMemo(
    () => buildWeeks(anchor.year, anchor.month, weekStart),
    [anchor.year, anchor.month, weekStart],
  );

  /** The selection, split per mode. */
  const single = mode === 'single' && typeof value === 'string' ? value : undefined;
  const range = mode === 'range' && value !== undefined && typeof value !== 'string'
    ? (value as MonthGridRange)
    : undefined;

  // K3.2: the collapse state — the HOST owns and persists it when it
  // passes the prop (controlled); the grid holds it itself otherwise
  // (uncontrolled, the default false).
  const [collapsedInternal, setCollapsedInternal] = useState(false);
  const collapsed = collapsedProp ?? collapsedInternal;
  /** MICRO-ORDERS-CALENDAR أ3 state 7 — DIAGNOSIS-PHONE 204 (30/12/2026):
   *  the adjacent days are unavailable unless the grid is at the full
   *  fold, so the DOM `disabled` follows the live fold at the very
   *  threshold that writes data-fold-week (drawFold below): a day the
   *  user can neither see nor touch (ب2) is not left an enabled button
   *  in the tree. The fold is imperative (the host drives its pixels),
   *  so the flag is mirrored into state only when it flips. */
  const [weekFold, setWeekFold] = useState(false);
  const weekFoldRef = useRef(false);
  const setCollapsed = (next: boolean): void => {
    if (collapsedProp === undefined) setCollapsedInternal(next);
    onCollapsedChange?.(next);
  };

  /* البند 157 (القرار 73أ): the finger-tracked fold. The host owns the
   *  gesture and passes its progress; the grid DRAWS it. Clamped to
   *  [0, 1]; omitted — K3.2's binary contract, untouched. */
  const progress = collapseProgress === undefined
    ? undefined
    : Math.min(1, Math.max(0, collapseProgress));
  /** The mid ladder draws only BETWEEN the ends: 0 and 1 are TODAY'S
   *  exact open and collapsed anatomy (the branch renders them), so
   *  the endpoints stay pixel-identical to the binary states. */
  const collapsing = progress !== undefined && progress > 0 && progress < 1;
  /** The DRAWN state: progress owns it when passed (1 = the strip);
   *  the host's boolean otherwise, exactly as K3.2. The HANDLE keeps
   *  reading the semantic `collapsed` — mid-drag the host has not
   *  flipped it yet, and the drawn strip follows the finger, not the
   *  stored state. */
  const drawnCollapsed = progress !== undefined ? progress >= 1 : collapsed;

  /** K3.2: the collapsed strip renders the SELECTED day's week alone —
   *  «بتشريح WeekStrip نفسه» (size.weekstrip-cell): the week row the
   *  selection (or today, when nothing is selected) sits in. The TILE
   *  fold (ب2) reads the very same row as its ANCHOR — the week the
   *  rows rise toward. */
  const selectedDate = single ?? range?.start ?? undefined;
  const anchorWeekIndex = useMemo(() => {
    const anchorKey = selectedDate ?? formatDateParts(today);
    return weeks.findIndex((week) => week.some((day) => day.date === anchorKey));
  }, [weeks, selectedDate, today]);

  /** MICRO-ORDERS-CALENDAR أ7-3/ب2: the tile's FOLD machinery. Measured
   *  row height (ب3-7: from the live DOM — the ResizeObserver re-reads it
   *  when the font scale grows the rows, and the grown height re-draws
   *  the last fold clamped to the taller D: no scroll event rides a
   *  font-scale change), the imperative handle writing
   *  clip-path / transforms / opacity alone (ب3-2/ب3-6), and the handle's
   *  aria (ج5) flipped at the ends. */
  const tile = cellShape === 'tile';
  const foldRootRef = useRef<HTMLDivElement | null>(null);
  const rowHeightRef = useRef(0);
  const lastFoldPxRef = useRef(0);
  const drawFoldRef = useRef<((px: number) => void) | null>(null);
  useEffect(() => {
    if (!tile) return undefined;
    const root = foldRootRef.current;
    if (!root) return undefined;
    const measure = () => {
      const first = root.querySelector<HTMLElement>('.mds-month-week');
      if (!first) return;
      const height = first.offsetHeight;
      if (height === rowHeightRef.current) return;
      rowHeightRef.current = height;
      // the grown rows re-draw the last fold against the new D — the
      // geometry changed with no scroll to carry it (م3)
      drawFoldRef.current?.(lastFoldPxRef.current);
    };
    measure();
    if (typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    return () => ro.disconnect();
  }, [tile, weeks.length]);

  const foldDistance = (): number => Math.max(0, weeks.length - 1) * rowHeightRef.current;
  /** COORDINATOR POINT 3: the last drawn fold, in px — the geometry
   *  changes (the month steps, the selection moves the anchor row, the
   *  font scale grows the rows) with NO scroll event, and the drawn
   *  clip/shift must follow in the SAME commit or the grid shows the
   *  departed month's stale fold (م3: a half fold — or a fully clipped
   *  grid when the new month has fewer weeks). */
  const drawFold = (px: number): void => {
    const rootEl = foldRootRef.current;
    if (!rootEl) return;
    const distance = foldDistance();
    const c = Math.max(0, Math.min(px, distance));
    lastFoldPxRef.current = c;
    const p = distance > 0 ? c / distance : 0;
    const week = p >= 0.99;
    if (week !== weekFoldRef.current) {
      weekFoldRef.current = week;
      setWeekFold(week);
    }
    const shift = p * Math.max(0, anchorWeekIndex) * rowHeightRef.current;
    rootEl.style.setProperty('--mds-month-clip', `${Math.round(c * 100) / 100}px`);
    rootEl.style.setProperty('--mds-month-p', String(Math.round(p * 1e4) / 1e4));
    rootEl.style.setProperty('--mds-month-shift', `${-Math.round(shift * 100) / 100}px`);
    rootEl.style.setProperty('--mds-month-handle-shift', `${-Math.round(c * 100) / 100}px`);
    if (week) rootEl.setAttribute('data-fold-week', '1');
    else rootEl.removeAttribute('data-fold-week');
    const handleEl = rootEl.querySelector<HTMLElement>('.mds-month-collapse');
    if (handleEl) {
      handleEl.setAttribute('aria-expanded', String(!week));
      handleEl.setAttribute('aria-label', week ? t('month.expandToMonth') : t('month.collapseToWeek'));
    }
  };
  /** The latest-draw ref for the ResizeObserver's re-read: assigned in
   *  a layout effect (every render, after the commit — never during
   *  render: refs are not written in the render body), so a resize
   *  (the 200% font growing the rows) re-draws the last fold against
   *  the fresh geometry (م3). */
  useLayoutEffect(() => {
    drawFoldRef.current = drawFold;
  });
  /** The same-commit re-draw (م3): the layout effect runs before the
   *  paint, so the new D is drawn in the very frame the new month
   *  commits — clamped to the last drawn px (the visual state the user
   *  was in), never the departed geometry's stale values. */
  useLayoutEffect(() => {
    if (!tile) return;
    drawFold(lastFoldPxRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tile, weeks.length, anchorWeekIndex]);

  /** The fold's imperative handle (ب2/ب3) — useImperativeHandle keeps it
   *  fresh across renders (the anchor row moves with the selection). */
  const foldApi = useMemo<MonthGridFoldHandle>(() => ({
    setFold: (px: number) => drawFold(px),
    foldDistance,
    isFolded: () => foldRootRef.current?.hasAttribute('data-fold-week') === true,
    root: () => foldRootRef.current,
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [weeks.length, anchorWeekIndex]);

  /** The host's foldRef rides React's own imperative-ref plumbing
   *  (layout-effect timing — even earlier than the old passive effect:
   *  the host's own layout effects already see the fresh handle), and
   *  React nulls it on unmount by itself. */
  useImperativeHandle(foldRef, () => foldApi, [foldApi]);

  /** البند 157: the fold ladder — rank = depth − |row − anchor|: the
   *  month's two EDGE rows fold first and the fold converges inward
   *  toward the selected day's week (the reference's own mid frame:
   *  rows clip and fade from BOTH edges together; the anchor week
   *  rises alone). A row's fraction at progress p is p×depth − rank —
   *  one rung at a time, strictly monotone: every rung interval drops
   *  a full row (size.touch-min) while the anchor gains at most its
   *  56-rung remainder, so the grid height never rises on the way
   *  down. */
  const anchorRow = collapsing ? (anchorWeekIndex >= 0 ? anchorWeekIndex : 0) : -1;
  const foldDepth = collapsing ? Math.max(anchorRow, weeks.length - 1 - anchorRow) : 0;
  const foldOf = (rowIndex: number): number => {
    if (!collapsing || rowIndex === anchorRow) return 0;
    const rank = foldDepth - Math.abs(rowIndex - anchorRow);
    return Math.min(1, Math.max(0, (progress ?? 0) * foldDepth - rank));
  };
  /** The fraction the row carries as a custom property — a plain
   *  number for CSS calc, free of float dust (0.1×3 artifacts). */
  const foldText = (fold: number): string => String(Math.round(fold * 1e6) / 1e6);

  /** The first day-carrying cell's date — the tab stop (roving tabindex).
   *  MICRO-ORDERS-CALENDAR: the adjacent days join the grid, but the
   *  FIRST IN-MONTH day keeps the seat (the adjacent cells sit at
   *  tabIndex −1 — the arrows reach them at the week fold, ج5). */
  const firstDay = weeks.flat().find((day) => day.month === anchor.month)?.date;

  const classes = [
    'mds-month-grid',
    `mds-month-grid--${mode}`,
    `mds-month-grid--${cellShape}`,
    collapsible ? 'mds-month-grid--collapsible' : '',
    drawnCollapsed ? 'mds-month-grid--collapsed' : '',
    collapsing ? 'mds-month-grid--collapsing' : '',
    bleed ? 'mds-month-grid--bleed' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');
  const gridName = t('month.srGrid', { month: t(MONTH_KEYS[anchor.month]), year: anchor.year });
  /** The mid ladder's root plumbing: the anchor's growth curve reads
   *  the progress from the root (one var, one source) and the probe
   *  reads the drawn rung off data-collapse-progress. Both are
   *  layout-neutral attributes — the endpoint branches keep TODAY'S
   *  exact DOM plus the one data attribute. */
  const rootStyle = collapsing
    ? ({ ...(style as Record<string, string | undefined>), '--mds-month-progress': foldText(progress ?? 0) } as React.CSSProperties)
    : style;


  /** A cell press: single reports the day; range grows the draft. */
  const handlePick = (day: CellDay): void => {
    if (mode === 'single') {
      onChange?.(day.date);
      return;
    }
    if (mode !== 'range') return;
    if (range === undefined || range.start === undefined || range.end !== undefined) {
      // no draft, or a complete range — start over
      onChange?.({ start: day.date });
      return;
    }
    if (dateKey(day.date) <= dateKey(range.start)) {
      // before the current start, or the same day again — start over
      onChange?.({ start: day.date });
      return;
    }
    onChange?.({ start: range.start, end: day.date });
  };

  return (
    <div
      ref={(node: HTMLDivElement | null) => {
        foldRootRef.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) (ref as { current: HTMLDivElement | null }).current = node;
      }}
      id={id}
      style={rootStyle}
      className={classes}
      role="grid"
      aria-label={gridName}
      data-month={`${String(anchor.month).padStart(2, '0')}/${anchor.year}`}
      data-collapse-progress={progress !== undefined ? foldText(progress) : undefined}
      onKeyDown={mode === 'view' ? undefined : (event) => walkArrows(event)}
      data-ds-check="month-grid"
      {...rest}
    >
      <div className="mds-month-days" role="row">
        {DAY_KEYS.map((_, index) => (
          <span key={index} className="mds-month-day-name mds-type-micro" role="columnheader">
            {t(DAY_KEYS[(index + weekStart) % 7])}
          </span>
        ))}
      </div>
      {/* K3.2: the collapse body — the weeks (all, or the selected week
          alone in WeekStrip's own anatomy when collapsed). The transition
          rides transform + clip-path + opacity only (M4: no height in any
          frame). The collapsed strip renders ONLY the anchor week's row,
          at size.weekstrip-cell height — «بتشريح WeekStrip نفسه».
          MICRO-ORDERS-CALENDAR ب2/ب3 (tile): this same body is the FOLD's
          clip element — inset(0 0 c 0) from the page's own scroll — and
          every week row rides the one shared --mds-month-shift. */}
      <div
        className={['mds-month-body', tile ? 'mds-month-body--fold' : ''].filter(Boolean).join(' ')}
        {...(drawnCollapsed ? { 'data-collapsed-week': anchorWeekIndex } : {})}
      >
        {(drawnCollapsed ? [weeks[anchorWeekIndex >= 0 ? anchorWeekIndex : 0]] : weeks).map(
          (week, rowIndex) => {
            /* البند 157: the mid ladder's per-row drawing — the folding
             *  row carries its fraction (CSS clips and fades it), the
             *  fully folded row leaves the tab order, and the anchor
             *  week keeps its seat while it grows. Rows that have not
             *  started folding carry NO class and NO inline style: their
             *  natural height (min-height that grows with the text)
             *  stays untouched at every font scale. */
            const fold = collapsing ? foldOf(rowIndex) : 0;
            const rowClass = [
              'mds-month-week',
              drawnCollapsed ? 'mds-month-week--collapsed' : '',
              collapsing && rowIndex === anchorRow ? 'mds-month-week--anchor' : '',
              collapsing && fold >= 1 ? 'mds-month-week--folded' : '',
              collapsing && fold > 0 && fold < 1 ? 'mds-month-week--folding' : '',
            ].filter(Boolean).join(' ');
            const rowStyle = collapsing && fold > 0 && fold < 1
              ? ({ '--mds-month-fold': foldText(fold) } as React.CSSProperties)
              : (drawnCollapsed && rowIndex === 0 && anchorWeekIndex > 0
                  ? { transform: 'translateY(0)' }
                  : undefined);
            return (
            <div
              className={rowClass}
              role="row"
              key={rowIndex}
              style={rowStyle}
            >
              {week.map((day, dayIndex) => {
                const outOfMonth = day.month !== anchor.month;
                /* MICRO-ORDERS-CALENDAR أ3 state 8: an out-of-month cell
                 *  OUTSIDE the selected day's week renders nothing at all
                 *  — no tile, no number, no touch (the circle/square/
                 *  plain shapes keep today's EMPTY cells for every
                 *  out-of-month day). State 7: inside the anchor week
                 *  the tile draws the ADJACENT month's own day. */
                if (outOfMonth && (!tile || rowIndex !== anchorWeekIndex)) {
                  return (
                    <span className="mds-month-cell mds-month-cell--empty" role="gridcell" key={dayIndex} />
                  );
                }
                const focusable = day.date === firstDay;
                return (
                  <DayCell
                    key={day.date}
                    day={day}
                    selected={single === day.date}
                    rangeStart={range?.start === day.date}
                    rangeEnd={range?.end === day.date}
                    inRange={
                      range?.start !== undefined
                      && range?.end !== undefined
                      && dateKey(range.start) <= dateKey(day.date)
                      && dateKey(day.date) <= dateKey(range.end)
                    }
                    count={dayItems(items?.[day.date]).count}
                    attention={dayItems(items?.[day.date]).attention}
                    cellShape={cellShape}
                    adjacent={tile && outOfMonth}
                    collapsed={drawnCollapsed}
                    disabled={
                      (min !== undefined && dateKey(day.date) < dateKey(min))
                      || (max !== undefined && dateKey(day.date) > dateKey(max))
                      // state 7 (DIAGNOSIS 204): untouchable off the full fold
                      || (tile && outOfMonth && !weekFold)
                    }
                    focusable={focusable}
                    mode={mode}
                    isToday={epochDays(day) === epochDays(today)}
                    onPick={handlePick}
                  />
                );
              })}
            </div>
            );
          },
        )}
      </div>
      {/* MICRO-ORDERS-CALENDAR أ1-5/ب1 (tile): the fold's handle — the
          24-high zone under the grid that rises with the fold, a real
          button (ج5's names and aria-expanded, drawn imperatively by
          setFold) whose press reports to the host (the page scrolls to
          the other end). */}
      {tile ? (
        <FoldHandle onPress={() => onToggle?.()} />
      ) : collapsible ? (
        <CollapseHandle collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
      ) : null}
    </div>
  );
}

/** MICRO-ORDERS-CALENDAR أ1-5: the fold handle — the visible bar
 * (size.handle-width × size.handle-height in color.handle) centered in a
 * 24-high zone that carries the grid's own dividing hairline (أ1: the
 * hairline under the handle zone, the device's width). The touch floor is
 * the zone itself (24 — أ1's own number): the ROOT's clip (ب3-2) cuts at
 * the handle's translated hairline, so no continuation may ride below
 * the fold edge over the day title's middle — the title keeps its own
 * hits (the owner's elementFromPoint ruling). */
function FoldHandle({ onPress }: { onPress: () => void }) {
  const { isPressed, pressProps } = usePress({ onPress });
  return (
    <button
      type="button"
      className={[
        'mds-month-collapse',
        'mds-month-collapse--fold',
        isPressed ? 'mds-month-collapse--pressed' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      aria-expanded
      aria-label={t('month.collapseToWeek')}
      data-ds-check="month-grid-collapse"
      {...pressProps}
    >
      <span className="mds-month-collapse-bar" aria-hidden="true" />
    </button>
  );
}

/** K3.2: the collapse handle — under the grid, centered: the visible
 *  bar rides size.handle-width × size.handle-height in color.handle; its
 *  touch area is 48 at the grid's full width; a real button carrying
 *  aria-expanded and the name «اطوِ إلى أسبوع» / «اعرض الشهر كاملاً». */
function CollapseHandle({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  const { isPressed, pressProps } = usePress({ onPress: onToggle });
  const name = collapsed ? t('month.expandToMonth') : t('month.collapseToWeek');
  return (
    <button
      type="button"
      className={[
        'mds-month-collapse',
        isPressed ? 'mds-month-collapse--pressed' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      aria-expanded={!collapsed}
      aria-label={name}
      data-ds-check="month-grid-collapse"
      {...pressProps}
    >
      <span className="mds-month-collapse-bar" aria-hidden="true" />
    </button>
  );
}

/** One selectable day: the circle-number button inside its gridcell. */
function DayCell({
  day,
  selected,
  rangeStart,
  rangeEnd,
  inRange,
  count,
  attention,
  cellShape,
  adjacent,
  collapsed,
  disabled,
  focusable,
  mode,
  isToday,
  onPick,
}: {
  day: CellDay;
  selected: boolean;
  rangeStart: boolean;
  rangeEnd: boolean;
  inRange: boolean;
  count: number;
  attention: boolean;
  cellShape: 'circle' | 'square' | 'plain' | 'tile';
  /** MICRO-ORDERS-CALENDAR أ3 state 7: an adjacent-month day inside the
   *  selected day's week — text-secondary at the fold's own opacity,
   *  touchable only at the full fold (ب2). */
  adjacent: boolean;
  collapsed?: boolean;
  disabled: boolean;
  focusable: boolean;
  mode: MonthGridMode;
  isToday: boolean;
  onPick: (day: CellDay) => void;
}) {
  const interactive = mode !== 'view' && !disabled;
  const { isPressed, pressProps } = usePress({
    onPress: () => onPick(day),
    disabled: !interactive,
  });
  const square = cellShape === 'square';
  // K3.1 (plain): no fill and no border for ANY day — the number sits in
  // its size.day-mark SPACE (not a drawn circle), the today ring rides the
  // today-ring role exactly as the circle's, selected fills brand-anchor
  // with the number on-anchor, and the dots render ONLY on days with
  // items — a day with no items carries NO dot row at all (the plain
  // anatomy has no reserved dot track).
  const plain = cellShape === 'plain';
  // MICRO-ORDERS-CALENDAR أ2 (tile): the VISIBLE tile — the cell minus 2
  // on every side (a 4 gutter), radius.sm, color.surface, no border, no
  // shadow; the number body at its top with the dot track ALWAYS
  // reserved under it (every number on one line), ONE dot whatever the
  // count, fully inside the tile.
  const tile = cellShape === 'tile';
  // §4.2 (ج6): the square's ONE presence dot (never a count) — attention
  // days in role.dot-attention, the plain days in text-secondary; the
  // circle keeps its up-to-three count dots exactly as before. The TILE
  // (أ2) draws ONE dot too — its track always reserved.
  const dotCount = square ? 1 : tile ? (count > 0 ? 1 : 0) : count;
  const name = cellName(day, isToday, count, attention, square, selected, tile);
  const classes = [
    'mds-month-cell-button',
    adjacent ? 'mds-month-cell-button--adjacent' : '',
    collapsed ? 'mds-month-cell-button--weekstrip' : '',
    selected || rangeStart || rangeEnd ? 'mds-month-cell-button--selected' : '',
    inRange ? 'mds-month-cell-button--in-range' : '',
    rangeStart ? 'mds-month-cell-button--range-start' : '',
    rangeEnd ? 'mds-month-cell-button--range-end' : '',
    isToday ? 'mds-month-cell-button--today' : '',
    isPressed ? 'mds-month-cell-button--pressed' : '',
  ]
    .filter(Boolean)
    .join(' ');
  const dots = plain && dotCount < 1 ? null : (
    <span
      className={[
        'mds-month-dots',
        dotCount >= 1 ? '' : 'mds-month-dots--empty',
        (square || tile) && attention ? 'mds-month-dots--attention' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      aria-hidden="true"
    >
      {dotCount >= 1 ? <span className="mds-month-dot" /> : null}
      {dotCount >= 2 ? <span className="mds-month-dot" /> : null}
      {dotCount >= 3 ? <span className="mds-month-dot" /> : null}
    </span>
  );
  /* §4.2 (ج6): the SQUARE is the visible cell — the number at its top and
     the ONE dot INSIDE it (4 under the number); the circle keeps the
     number-in-circle + dots-below anatomy exactly as before.
     K3.1 (plain): the mark is the number alone in its day-mark SPACE —
     no drawn circle, no fill, no border.
     MICRO-ORDERS-CALENDAR أ2 (tile): the TILE is the visible cell — the
     number at its top, the ALWAYS-reserved dot track inside it; the
     adjacent day reads the same anatomy at its own opacity. */
  const mark = tile ? (
    <span className="mds-month-tile">
      <span className="mds-month-mark-number mds-type-body">{day.day}</span>
      {dots}
    </span>
  ) : square ? (
    <span className="mds-month-square" data-ds-check="month-grid-day-square">
      {/* #89-ب: today's number rides the shared body-strong class
          (ds/src/strong-line.css — صنف مشترك، لا نسخ); other days
          keep the plain body type. */}
      <span
        className={[
          'mds-month-mark-number',
          isToday ? 'mds-strong-line' : 'mds-type-body',
        ].join(' ')}
      >
        {day.day}
      </span>
      {dots}
    </span>
  ) : plain ? (
    <span className="mds-month-mark mds-month-mark--plain">
      <span className="mds-month-mark-number mds-type-body">{day.day}</span>
    </span>
  ) : (
    <span className="mds-month-mark">
      <span className="mds-month-mark-number mds-type-body">{day.day}</span>
    </span>
  );

  return (
    <span className="mds-month-cell" role="gridcell" aria-selected={selected || rangeStart || rangeEnd || inRange ? true : undefined}>
      {mode === 'view' ? (
        <span className="mds-month-cell-static" data-day={day.date}>
          {mark}
          {square || tile ? null : dots}
        </span>
      ) : (
        <button
          type="button"
          className={classes}
          aria-label={name}
          disabled={disabled}
          tabIndex={focusable ? 0 : -1}
          data-day={day.date}
          {...(interactive ? pressProps : {})}
        >
          {mark}
          {square || tile ? null : dots}
        </button>
      )}
    </span>
  );
}

/** Build the month's weeks: rows × 7 REAL dates (the grid is the
 *  contiguous calendar — the first row aligned to weekStart), so the
 *  tile's anchor week reads the ADJACENT months' own days (أ7-3). The
 *  circle/square/plain renderers keep their out-of-month cells EMPTY
 *  exactly as before. */
function buildWeeks(year: number, month: number, weekStart: number): CellDay[][] {
  const total = daysInMonth(year, month);
  /** The weekday of the 1st, shifted into weekStart columns. */
  const lead = (new Date(Date.UTC(year, month - 1, 1)).getUTCDay() - weekStart + 7) % 7;
  /** The Sunday-before-the-1st (on weekStart's grid) — a REAL date even
   *  before the month begins. */
  const startEpoch = Date.UTC(year, month - 1, 1 - lead);
  const cells = Math.ceil((lead + total) / 7) * 7;
  const weeks: CellDay[][] = [];
  for (let i = 0; i < cells; i += 7) {
    weeks.push(
      Array.from({ length: 7 }, (_, k): CellDay => {
        const d = new Date(startEpoch + (i + k) * 86400000);
        const parts = { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate() };
        return { ...parts, date: formatDateParts(parts) };
      }),
    );
  }
  return weeks;
}

/** The cell's accessible name: «27 تشرين الثاني، خميس، اليوم، 3 عناصر» —
 *  and in the square shape (§4.2 ج6) the attention day reads «فيه طلبات
 *  متأخرة» and the plain presence day stays at its counted name.
 *  MICRO-ORDERS-CALENDAR ج5 (tile): «التاريخ، واسم اليوم، و«اليوم» إن
 *  كان، و«مختار»، وعدد الطلبات، و«فيه طلبات متأخرة» إن وُجدت» — the
 *  selected word and the ORDERS count ride the tile's own name. */
function cellName(
  day: CellDay,
  today: boolean,
  count: number,
  attention = false,
  square = false,
  selected = false,
  tile = false,
): string {
  let name = t('month.srCell', {
    day: day.day,
    month: t(MONTH_KEYS[day.month]),
    weekday: t(DAY_KEYS[weekdayOf(day)]),
  });
  if (today) {
    name = t('month.srCellToday', { name, today: t('dateWord.today') });
  }
  if (tile) {
    if (selected) {
      name = t('month.srCellSelected', { name });
    }
    if (count > 0) {
      name = t('month.srCellCount', { name, counted: pluralAr(count, pluralNouns.dayOrders) });
    }
    if (attention) {
      name = t('month.srCellAttention', { name });
    }
    return name;
  }
  if (square && attention) {
    return t('month.srCellAttention', { name });
  }
  if (count > 0) {
    name = t('month.srCellCount', { name, counted: pluralAr(count, pluralNouns.dayItems) });
  }
  return name;
}

/** The day's weekday, 0 = Sunday. */
function weekdayOf(day: CellDay): number {
  return new Date(Date.UTC(day.year, day.month - 1, day.day)).getUTCDay();
}

/** The arrow walk (§3.5-7): right = the earlier day (RTL's reading
 *  direction), left = the next day, up/down = a week. Disabled cells are
 *  skipped by the walk's own rule — focus never lands on a dead day.
 *  MICRO-ORDERS-CALENDAR ج5: the fully clipped rows and the adjacent
 *  days OUTSIDE the week fold sit outside the focus too — the walk
 *  reads the live fold state off the root. */
function walkArrows(event: React.KeyboardEvent<HTMLDivElement>): void {
  if (!['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
  const active = document.activeElement as HTMLElement | null;
  if (!active || !active.dataset.day) return;
  const current = parseDay(active.dataset.day);
  if (!current) return;
  event.preventDefault();
  const shift = event.key === 'ArrowRight' ? -1
    : event.key === 'ArrowLeft' ? 1
      : event.key === 'ArrowUp' ? -7
        : 7;
  const next = formatDateParts(fromEpochDays(epochDays(current) + shift));
  const root = event.currentTarget;
  const cell = root.querySelector(`button[data-day="${next}"]`) as HTMLElement | null;
  if (cell && !(cell as HTMLButtonElement).disabled && focusableInFold(cell, root)) {
    cell.focus();
  }
}

/** ج5: a day button is focusable in the fold only when its tile paints:
 *  the adjacent days only at the full fold, and no row fully clipped by
 *  the fold's own clip (ب2's c) — measured from the live geometry, so
 *  every font scale holds. A zero-rect host (jsdom) carries no
 *  geometry: the walk falls back to the DOM's own contract. */
function focusableInFold(cell: HTMLElement, root: HTMLElement): boolean {
  if (cell.classList.contains('mds-month-cell-button--adjacent')
    && !root.hasAttribute('data-fold-week')) {
    return false;
  }
  const body = cell.closest('.mds-month-body');
  if (!body) return true;
  const bodyRect = body.getBoundingClientRect();
  if (bodyRect.top === 0 && bodyRect.bottom === 0) return true;
  const clip = Number.parseFloat(
    root.style.getPropertyValue('--mds-month-clip') || '0',
  ) || 0;
  const visibleBottom = bodyRect.bottom - clip;
  const cellRect = cell.getBoundingClientRect();
  return cellRect.top < visibleBottom && cellRect.bottom > bodyRect.top;
}

function parseDay(value: string): { year: number; month: number; day: number } | undefined {
  const parts = value.split('/');
  if (parts.length !== 3) return undefined;
  const day = Number.parseInt(parts[0], 10);
  const month = Number.parseInt(parts[1], 10);
  const year = Number.parseInt(parts[2], 10);
  if (!Number.isFinite(day) || !Number.isFinite(month) || !Number.isFinite(year)) return undefined;
  return { year, month, day };
}
