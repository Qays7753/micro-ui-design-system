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
import { useRef } from 'react';
import { t } from '../../i18n/ar';
import { Surface } from '../Surface/index';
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
