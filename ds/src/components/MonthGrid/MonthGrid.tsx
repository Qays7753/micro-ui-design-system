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
 */
import { useMemo, useState } from 'react';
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

/** The date a cell carries. */
interface CellDay {
  year: number;
  month: number;
  day: number;
  /** DD/MM/YYYY — the cell's own date form. */
  date: string;
}

/** ج6 (MAIN-SCREENS-1.1 §4.2): read one day's items — a plain number is
 *  the count (the default anatomy); the presence object's attention flag
 *  is the late-orders day. */
function dayItems(entry: MonthGridDayItems | undefined): { count: number; attention: boolean } {
  if (entry === undefined) return { count: 0, attention: false };
  if (typeof entry === 'number') return { count: entry, attention: false };
  return { count: 1, attention: entry.attention === true };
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
  onChange,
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

  /** The weeks of the displayed month: rows × 7 columns, the out-of-month
   *  days as null (empty cells, §3.5-2), the first row aligned to
   *  weekStart. */
  const weeks = useMemo(
    () => buildWeeks(anchor.year, anchor.month, weekStart),
    [anchor.year, anchor.month, weekStart],
  );

  /** The selection, split per mode. */
  const single = mode === 'single' && typeof value === 'string' ? value : undefined;
  const range = mode === 'range' && value !== undefined && typeof value !== 'string'
    ? (value as MonthGridRange)
    : undefined;

  /** K3.2: the collapse state — the HOST owns and persists it when it
   *  passes the prop (controlled); the grid holds it itself otherwise
   *  (uncontrolled, the default false). */
  const [collapsedInternal, setCollapsedInternal] = useState(false);
  const collapsed = collapsedProp ?? collapsedInternal;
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
   *  selection (or today, when nothing is selected) sits in. */
  const selectedDate = single ?? range?.start ?? undefined;
  const collapsedWeekIndex = useMemo(() => {
    const anchorKey = selectedDate ?? formatDateParts(today);
    return weeks.findIndex((week) => week.some((day) => day !== null && day.date === anchorKey));
  }, [weeks, selectedDate, today]);

  /** البند 157: the fold ladder — rank = depth − |row − anchor|: the
   *  month's two EDGE rows fold first and the fold converges inward
   *  toward the selected day's week (the reference's own mid frame:
   *  rows clip and fade from BOTH edges together; the anchor week
   *  rises alone). A row's fraction at progress p is p×depth − rank —
   *  one rung at a time, strictly monotone: every rung interval drops
   *  a full row (size.touch-min) while the anchor gains at most its
   *  56-rung remainder, so the grid height never rises on the way
   *  down. */
  const anchorRow = collapsing ? (collapsedWeekIndex >= 0 ? collapsedWeekIndex : 0) : -1;
  const foldDepth = collapsing ? Math.max(anchorRow, weeks.length - 1 - anchorRow) : 0;
  const foldOf = (rowIndex: number): number => {
    if (!collapsing || rowIndex === anchorRow) return 0;
    const rank = foldDepth - Math.abs(rowIndex - anchorRow);
    return Math.min(1, Math.max(0, (progress ?? 0) * foldDepth - rank));
  };
  /** The fraction the row carries as a custom property — a plain
   *  number for CSS calc, free of float dust (0.1×3 artifacts). */
  const foldText = (fold: number): string => String(Math.round(fold * 1e6) / 1e6);

  /** The first day-carrying cell's date — the tab stop (roving tabindex). */
  const firstDay = weeks.flat().find((day) => day !== null)?.date;

  const classes = [
    'mds-month-grid',
    `mds-month-grid--${mode}`,
    `mds-month-grid--${cellShape}`,
    collapsible ? 'mds-month-grid--collapsible' : '',
    drawnCollapsed ? 'mds-month-grid--collapsed' : '',
    collapsing ? 'mds-month-grid--collapsing' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');
  const gridName = t('month.srGrid', { month: t(MONTH_KEYS[anchor.month]), year: anchor.year });
  /** The mid ladder's root plumbing: the anchor's growth curve reads
   *  the progress from the root (one var, one source) and the probe
   *  reads the drawn rung off data-collapse-progress. Both are
   *  layout-neutral attributes — the endpoint branches keep TODAY'S
   * exact DOM plus the one data attribute. */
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
      ref={ref}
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
          at size.weekstrip-cell height — «بتشريح WeekStrip نفسه». */}
      <div
        className="mds-month-body"
        {...(drawnCollapsed ? { 'data-collapsed-week': collapsedWeekIndex } : {})}
      >
        {(drawnCollapsed ? [weeks[collapsedWeekIndex >= 0 ? collapsedWeekIndex : 0]] : weeks).map(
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
              : (drawnCollapsed && rowIndex === 0 && collapsedWeekIndex > 0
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
                if (!day) {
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
                    collapsed={drawnCollapsed}
                    disabled={
                      (min !== undefined && dateKey(day.date) < dateKey(min))
                      || (max !== undefined && dateKey(day.date) > dateKey(max))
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
      {collapsible ? (
        <CollapseHandle collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
      ) : null}
    </div>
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
  cellShape: 'circle' | 'square' | 'plain';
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
  // §4.2 (ج6): the square's ONE presence dot (never a count) — attention
  // days in role.dot-attention, the plain days in text-secondary; the
  // circle keeps its up-to-three count dots exactly as before.
  const dotCount = square ? 1 : count;
  const name = cellName(day, isToday, count, attention, square);
  const classes = [
    'mds-month-cell-button',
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
        square && attention ? 'mds-month-dots--attention' : '',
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
     no drawn circle, no fill, no border. */
  const mark = square ? (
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
          {square ? null : dots}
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
          {square ? null : dots}
        </button>
      )}
    </span>
  );
}

/** Build the month's weeks: rows × 7, nulls for the out-of-month cells,
 *  the first row aligned to weekStart (criterion-4 alignment through the
 *  parent's PeriodSwitcher pairing). */
function buildWeeks(year: number, month: number, weekStart: number): (CellDay | null)[][] {
  const total = daysInMonth(year, month);
  /** The weekday of the 1st, shifted into weekStart columns. */
  const lead = (new Date(Date.UTC(year, month - 1, 1)).getUTCDay() - weekStart + 7) % 7;
  const cells: (CellDay | null)[] = [];
  for (let i = 0; i < lead; i += 1) cells.push(null);
  for (let day = 1; day <= total; day += 1) {
    cells.push({ year, month, day, date: formatDateParts({ year, month, day }) });
  }
  while (cells.length % 7 !== 0) cells.push(null);
  const weeks: (CellDay | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}

/** The cell's accessible name: «27 تشرين الثاني، خميس، اليوم، 3 عناصر» —
 *  and in the square shape (§4.2 ج6) the attention day reads «فيه طلبات
 *  متأخرة» and the plain presence day stays at its counted name. */
function cellName(day: CellDay, today: boolean, count: number, attention = false, square = false): string {
  let name = t('month.srCell', {
    day: day.day,
    month: t(MONTH_KEYS[day.month]),
    weekday: t(DAY_KEYS[weekdayOf(day)]),
  });
  if (today) {
    name = t('month.srCellToday', { name, today: t('dateWord.today') });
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
 *  skipped by the walk's own rule — focus never lands on a dead day. */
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
  const cell = event.currentTarget.querySelector(`button[data-day="${next}"]`) as HTMLElement | null;
  if (cell && !(cell as HTMLButtonElement).disabled) {
    cell.focus();
  }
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
