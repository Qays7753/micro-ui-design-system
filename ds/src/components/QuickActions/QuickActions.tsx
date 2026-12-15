/**
 * QuickActions — the quick-operation row and its sheet list
 * (MANAGE-COMPONENTS-SPECS §2.1).
 *
 * - `row`: a horizontal scroller that bleeds past the column padding to
 *   both screen edges, scrolls WITH the page (no fixed/sticky, no snap,
 *   no arrows, hidden scrollbar, `overscroll-behavior-x: contain`). The
 *   chips are 48 high, content-width, capped at chip-max-width with «…».
 * - `list`: a `Surface` of `row-plain` rows carrying the FULL labels —
 *   the sheet inside «عملية جديدة».
 * - Screen reader: the row is a `toolbar` named `label`, each chip a
 *   button named `fullLabel`, arrows move focus between the chips; the
 *   list is a `list` of row buttons named `fullLabel`.
 * - Empty `items` renders NOTHING (§2.1 item 4).
 * - Press: ح02 on the row chip (press-in scale), ح03 on the list row
 *   (surface-pressed) — the Button recipe, shared.
 */
import { useLayoutEffect, useRef, useState } from 'react';
import { t } from '../../i18n/ar';
import { Surface } from '../Surface/index';
import { Sheet } from '../Sheet/index';
import { usePress } from '../../lib/use-press';
import type { QuickActionItem, QuickActionsProps } from './QuickActions.types';
import './QuickActions.css';

/** Arrow-key roving inside the toolbar (§2.1 item 7): ← → move focus. */
function onToolbarKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  const root = event.currentTarget;
  const chips = Array.from(
    root.querySelectorAll<HTMLButtonElement>('.mds-quick-actions-chip'),
  ).filter((chip) => !chip.disabled);
  if (chips.length === 0) return;
  const index = chips.indexOf(document.activeElement as HTMLButtonElement);
  // RTL: ← advances, → goes back.
  const delta = event.key === 'ArrowLeft' ? 1 : -1;
  const next = chips[(index + delta + chips.length) % chips.length];
  next?.focus();
  event.preventDefault();
}

function RowChip({ item, onPress }: { item: QuickActionItem; onPress?: (value: string) => void }) {
  // The native click carries the activation (touch + Space + Enter through
  // one path); usePress only paints the pressed state (no double fire).
  const { pressProps } = usePress({ disabled: item.disabled });
  return (
    <button
      type="button"
      className={[
        'mds-quick-actions-chip',
        item.disabled ? 'mds-quick-actions-chip--disabled' : '',
      ].join(' ')}
      aria-label={item.fullLabel ?? item.label}
      disabled={item.disabled}
      onClick={item.disabled ? undefined : () => onPress?.(item.value)}
      {...pressProps}
    >
      {item.icon ? <span className="mds-quick-actions-chip-icon" aria-hidden="true">{item.icon}</span> : null}
      <span className="mds-quick-actions-chip-label mds-type-label-strong mds-truncate">{item.label}</span>
    </button>
  );
}

/**
 * MAIN-SCREENS 3.3 — the grid of equal-width operation tiles.
 *
 * - Columns equal by the item count (2/3/4), filling the content width,
 *   gap `layout.chip-gap`, no scroll, tile width
 *   «(content − (n−1)×gap) ÷ n».
 * - Tile: min-height `size.quick-action` (grows with text), padding
 *   12 block / 4 inline, radius `radius.md`, centered content —
 *   the icon 24, `space-8`, then a label-strong up to two lines + «…».
 * - Featured (one max, always first): border.draft in brand-anchor +
 *   brand-anchor ink; the app's icon carries the Fill weight.
 * - More than maxVisible items: the first 3 + a «المزيد» tile
 *   (DotsThree) that opens the «كل العمليات» Sheet with the full
 *   `layout="list"` — no second row, no horizontal scroll.
 * - 200%: once the tile width falls under `size.quick-action-min`
 *   (4.5em), the grid collapses to 2×2 (never 3 columns). Measured
 *   live with a ResizeObserver on the grid container.
 * - Press: the featured tile paints brand-selected-bg, the normal one
 *   surface-pressed, both `motion.press-scale.button`; focus ring
 *   rides the shared role rule; a featured tile never disables (3.3:
 *   an unavailable action is simply not featured).
 * - Reader: role="group" named «العمليات السريعة»; every tile a
 *   button named fullLabel; «المزيد» reads «كل العمليات، {N}».
 */
function GridTile({
  item,
  onPress,
  more,
  moreHref,
  categorized,
}: {
  item: QuickActionItem;
  onPress?: (value: string) => void;
  more?: { count: number; label: string };
  moreHref?: string;
  /** MARKET 2.1.2 / Decision 55: rows=2 — the category tile's icon rides
   * inside the shared K6 mark circle (.mds-mark-circle, base.css); the
   * operations tile (rows=1) keeps its plain icon. */
  categorized?: boolean;
}) {
  const { pressProps } = usePress({ disabled: item.disabled });
  // MARKET 2.1.2: with moreHref the «المزيد» tile is a NAVIGATION LINK
  // (M-01's «كل الأقسام، 20») — role=link, an anchor, never the sheet.
  const name = more
    ? moreHref
      ? t('qa.all_categories_count', { count: more.count })
      : t('qa.all_operations_count', { label: t('qa.all_operations'), count: more.count })
    : (item.fullLabel ?? item.label);
  const classes = [
    'mds-quick-actions-tile',
    item.featured ? 'mds-quick-actions-tile--featured' : '',
    item.disabled ? 'mds-quick-actions-tile--disabled' : '',
    more ? 'mds-quick-actions-tile--more' : '',
  ].filter(Boolean).join(' ');
  const content = (
    <>
      {item.icon ? (
        <span
          className={['mds-quick-actions-tile-icon', categorized ? 'mds-mark-circle' : '']
            .filter(Boolean)
            .join(' ')}
          aria-hidden="true"
        >
          {item.icon}
        </span>
      ) : null}
      <span className="mds-quick-actions-tile-label mds-type-label-strong">
        {more ? more.label : item.label}
      </span>
    </>
  );
  if (more && moreHref) {
    return (
      <a
        href={moreHref}
        role="link"
        className={classes}
        aria-label={name}
      >
        {content}
      </a>
    );
  }
  return (
    <button
      type="button"
      className={classes}
      aria-label={name}
      disabled={item.disabled}
      onClick={item.disabled ? undefined : () => onPress?.(item.value)}
      {...pressProps}
    >
      {content}
    </button>
  );
}

function GridActions({
  items,
  groupName,
  maxVisible,
  moreLabel,
  rows = 1,
  moreHref,
  onPress,
  className,
  id,
  style,
  ref,
}: {
  items: QuickActionItem[];
  groupName: string;
  maxVisible: number;
  moreLabel?: string;
  rows?: 1 | 2;
  moreHref?: string;
  onPress?: (value: string) => void;
  className?: string;
  id?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLDivElement>;
}) {
  // 3.3: one featured max, and it is ALWAYS first — array order cannot
  // move it. A second featured flag is IGNORED (the first in array
  // order wins the promotion; the rest render as normal tiles).
  // MARKET 2.1.2: the CATEGORIES grid carries no featured at all.
  const featuredIndex = items.findIndex((i) => i.featured);
  const ordered =
    featuredIndex >= 0
      ? [
          items[featuredIndex],
          ...items
            .filter((_, i) => i !== featuredIndex)
            .map((i) => ({ ...i, featured: false })),
        ]
      : items;
  // MARKET 2.1.2: rows=2 — TWO rows of 4 (the M-01 categories): up to
  // 8 items show them ALL; more than 8 show the first 7 + «المزيد».
  // rows=1 keeps MAIN-SCREENS 3.3's rule: more than maxVisible shows
  // the first 3 + «المزيد» — never a second row, never scroll.
  const capacity = rows === 2 ? 8 : maxVisible;
  const overflow = ordered.length > capacity;
  const visibleCount = overflow ? capacity - 1 : ordered.length;
  const visible = overflow ? ordered.slice(0, visibleCount) : ordered;
  const [sheetOpen, setSheetOpen] = useState(false);
  const moreTileLabel = moreLabel ?? t('qa.more');
  const gridRef = useRef<HTMLDivElement>(null);
  // 200%: measured collapse — when a column's width falls under
  // size.quick-action-min the grid is a 2×2 (never 3 columns).
  const [collapsed, setCollapsed] = useState(false);
  // useLayoutEffect: the first check runs BEFORE the browser paints, so
  // a font-scale that was already active at mount (the lab's 200%
  // fixture) never shows a wrong first frame — no 4→2 transition at all.
  useLayoutEffect(() => {
    const node = gridRef.current;
    if (!node || typeof ResizeObserver === 'undefined') return;
    // #35 (DIAGNOSIS-PHONE): the OLD check measured the TILE's width —
    // the tile's width is an OUTPUT of this very decision (4 columns →
    // narrow tiles → collapse to 2 → wide tiles → back to 4…), so the
    // grid flapped 4↔2 frame after frame at 200%. The decision must
    // read a width the decision itself cannot change: the CONTAINER's
    // width (the track's parent), and the column count it implies:
    //   colWidth = (container − (cols−1) × gap) ÷ cols
    // The decision reads only inputs the decision cannot change (the
    // container's width and the label's font), so the outcome is a
    // fixed point — it cannot oscillate.
    const GAP = 8; // layout.chip-gap
    // The full count INCLUDING the «المزيد» tile when present.
    const nTiles = overflow ? visible.length + 1 : visible.length;
    const check = () => {
      const track = node.querySelector('.mds-quick-actions-grid-track') as HTMLElement | null;
      const label = node.querySelector('.mds-quick-actions-tile-label');
      if (!track) return;
      const container = track.parentElement?.clientWidth ?? track.clientWidth;
      const font = parseFloat(getComputedStyle(label ?? track).fontSize);
      const threshold = 4.5 * font; // size.quick-action-min
      // The per-tile width the CONTAINER's arithmetic gives at count c:
      const colWidth = (c: number) => (container - (c - 1) * GAP) / c;
      // The count itself: decided from the container's arithmetic, never
      // from the rendered tile — a fixed point. Collapse when the
      // item-count tile under-runs the threshold; the 2×2 tile is
      // strictly wider, so it restores the minimum and this settles.
      let collapsedNow: boolean;
      if (nTiles <= 2) {
        collapsedNow = false;
      } else {
        collapsedNow = colWidth(nTiles) < threshold;
      }
      setCollapsed(collapsedNow);
    };
    const observer = new ResizeObserver(check);
    // Observe the GRID ROOT (its height changes with the text scale →
    // fires the check immediately when the font flips, before the next
    // paint settles) and the track too — both widths are inputs of the
    // layout, not outputs of this decision, so nothing can oscillate.
    observer.observe(node);
    const track = node.querySelector('.mds-quick-actions-grid-track');
    if (track) observer.observe(track);
    window.addEventListener('resize', check);
    check();
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', check);
    };
  }, [visible.length, overflow]);
  const columns = collapsed ? 2 : visible.length + (overflow ? 1 : 0);
  return (
    <div
      data-ds-check="quick-actions"
      ref={(node) => {
        gridRef.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref && typeof ref === 'object') (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
      }}
      id={id}
      style={style}
      className={[
        'mds-quick-actions-grid',
        rows === 2 ? 'mds-quick-actions-grid--rows-2' : '',
        className,
      ].filter(Boolean).join(' ')}
    >
      <div
        className="mds-quick-actions-grid-track"
        role="group"
        aria-label={groupName}
        style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
      >
        {visible.map((item) => (
          <GridTile key={item.value} item={item} onPress={onPress} categorized={rows === 2} />
        ))}
        {overflow ? (
          <GridTile
            item={{ value: '__more', label: moreTileLabel, icon: null }}
            more={{ count: ordered.length, label: moreTileLabel }}
            moreHref={moreHref}
            categorized={rows === 2}
            onPress={() => setSheetOpen(true)}
          />
        ) : null}
      </div>
      {/* MARKET 2.1.2: with moreHref the «المزيد» tile navigates — no
          «كل العمليات» sheet ever opens for the categories grid. */}
      {sheetOpen && !moreHref ? (
        <Sheet label={t('qa.all_operations')} size="auto" onDismiss={() => setSheetOpen(false)}>
          <QuickActions items={ordered} layout="list" label={groupName} onPress={onPress} />
        </Sheet>
      ) : null}
    </div>
  );
}

function ListRow({ item, onPress }: { item: QuickActionItem; onPress?: (value: string) => void }) {
  const { pressProps } = usePress({ disabled: item.disabled });
  return (
    <li role="listitem">
      <button
        type="button"
        className={[
          'mds-quick-actions-row',
          item.disabled ? 'mds-quick-actions-row--disabled' : '',
        ].join(' ')}
        aria-label={item.fullLabel ?? item.label}
        disabled={item.disabled}
        onClick={item.disabled ? undefined : () => onPress?.(item.value)}
        {...pressProps}
      >
        {item.icon ? <span className="mds-quick-actions-row-icon" aria-hidden="true">{item.icon}</span> : null}
        <span className="mds-quick-actions-row-label">{item.fullLabel ?? item.label}</span>
      </button>
    </li>
  );
}

export function QuickActions({
  items,
  layout = 'row',
  label,
  maxVisible = 4,
  moreLabel,
  rows = 1,
  moreHref,
  onPress,
  className,
  id,
  style,
  ref,
}: QuickActionsProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  if (!items || items.length === 0) {
    // Empty items: nothing renders, no space is reserved (§2.1 item 4).
    return null;
  }
  const groupName = label ?? t('s.quick_actions');
  if (layout === 'grid') {
    return (
      <GridActions
        items={items}
        groupName={groupName}
        maxVisible={maxVisible}
        moreLabel={moreLabel}
        rows={rows}
        moreHref={moreHref}
        onPress={onPress}
        className={className}
        id={id}
        style={style}
        ref={ref}
      />
    );
  }
  if (layout === 'list') {
    return (
      <div
        ref={ref}
        id={id}
        style={style}
        className={['mds-quick-actions-list', className].filter(Boolean).join(' ')}
      >
        <Surface label={groupName}>
          <ul className="mds-quick-actions-rows" role="list" aria-label={groupName}>
            {items.map((item) => (
              <ListRow key={item.value} item={item} onPress={onPress} />
            ))}
          </ul>
        </Surface>
      </div>
    );
  }
  return (
    <div
      data-ds-check="quick-actions"
      ref={ref}
      id={id}
      style={style}
      className={['mds-quick-actions', className].filter(Boolean).join(' ')}
    >
      {/* The scroller bleeds to the screen edges: the negative inline margins
         take the row past the column padding; the inner padding restores the
         16 start so the FIRST chip opens 16 from the right edge (ق1). Plain
         flow — the page scrolls it away like any other row (ق2). */}
      <div
        ref={scrollerRef}
        className="mds-quick-actions-scroller"
        role="toolbar"
        aria-label={groupName}
        aria-orientation="horizontal"
        onKeyDown={onToolbarKeyDown}
      >
        <div className="mds-quick-actions-chips">
          {items.map((item) => (
            <RowChip key={item.value} item={item} onPress={onPress} />
          ))}
        </div>
      </div>
    </div>
  );
}
