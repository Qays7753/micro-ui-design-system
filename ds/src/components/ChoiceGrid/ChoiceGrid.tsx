/**
 * ChoiceGrid — one choice out of 4-12 icon cells (MANAGE-COMPONENTS-SPECS
 * §2.2).
 *
 * - A `label` above, then a 3-equal-column grid with 8 gaps. Each cell:
 *   min-height 72 (size.choice-cell, ن-ر1), r-md, surface fill, hairline
 *   border; the content centered: icon 24 text-secondary, 4, the label
 *   `label` on at most two lines.
 * - The SELECTED cell: brand-selected-bg, a 2px field-focus border in
 *   brand-text, the icon brand-text, the label label-strong, and the
 *   ✓ (selected 14 bold) at the top END corner offset 6 — the non-color
 *   cue (ق3).
 * - Radiogroup semantics: `role="radiogroup"` named `label`, every cell
 *   `role="radio"` with aria-checked; ←/↑/↓/→ walk the visual order in
 *   RTL and Space selects.
 * - The error line rides under the grid (field-to-help) with the bold
 *   caption in status-problem-fg; the selection is never cleared.
 * - 200%: the cell grows with the label (up to three lines); when the
 *   cell would drop under 88 wide the grid collapses to two columns —
 *   a container query on the wrapper, so it holds inside narrow sheets.
 */
import { useRef } from 'react';
import { FieldErrorIcon, SelectedIcon } from '../../icons';
import { usePress } from '../../lib/use-press';
import type { ChoiceGridItem, ChoiceGridProps } from './ChoiceGrid.types';
import './ChoiceGrid.css';

function Cell({
  item,
  selected,
  disabled,
  onSelect,
}: {
  item: ChoiceGridItem;
  selected: boolean;
  disabled: boolean;
  onSelect?: (value: string) => void;
}) {
  // The native click carries the activation (touch + Space + Enter through
  // one path); usePress only paints the pressed state (no double fire).
  const { pressProps } = usePress({ disabled });
  return (
    <button
      data-ds-check="choice-grid"
      type="button"
      role="radio"
      aria-checked={selected}
      aria-label={item.caption ? `${item.label} — ${item.caption}` : item.label}
      disabled={disabled}
      {...pressProps}
      onClick={disabled ? undefined : () => onSelect?.(item.value)}
      className={[
        'mds-choice-cell',
        selected ? 'mds-choice-cell--selected' : '',
      ].join(' ')}
    >
      <span className="mds-choice-cell-check" aria-hidden="true">
        <SelectedIcon size={14} weight="bold" />
      </span>
      {item.icon ? <span className="mds-choice-cell-icon" aria-hidden="true">{item.icon}</span> : null}
      <span className="mds-choice-cell-label">{item.label}</span>
      {item.caption ? <span className="mds-choice-cell-caption">{item.caption}</span> : null}
    </button>
  );
}

export function ChoiceGrid({
  label,
  items,
  value = null,
  onChange,
  disabled = false,
  error,
  className,
  id,
  style,
  ref,
}: ChoiceGridProps) {
  const groupRef = useRef<HTMLDivElement>(null);
  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const keys = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'];
    if (!keys.includes(event.key)) return;
    const cells = Array.from(
      (groupRef.current ?? event.currentTarget).querySelectorAll<HTMLButtonElement>(
        '.mds-choice-cell',
      ),
    ).filter((cell) => !cell.disabled);
    if (cells.length === 0) return;
    const index = cells.indexOf(document.activeElement as HTMLButtonElement);
    // The visual order in RTL: ← advances, → goes back; the columns read
    // right-to-left so the DOM order already matches the visual rows.
    const delta = event.key === 'ArrowLeft' || event.key === 'ArrowDown' ? 1 : -1;
    const next = cells[(index + delta + cells.length) % cells.length];
    next?.focus();
    event.preventDefault();
  };
  return (
    <div
      ref={ref}
      id={id}
      style={style}
      className={['mds-choice-grid', className].filter(Boolean).join(' ')}
    >
      <div className="mds-choice-grid-label">{label}</div>
      <div
        ref={groupRef}
        className="mds-choice-grid-frame"
        role="radiogroup"
        aria-label={label}
        onKeyDown={onKeyDown}
      >
        <div className="mds-choice-grid-cells">
        {items.map((item) => (
          <Cell
            key={item.value}
            item={item}
            selected={value === item.value}
            disabled={disabled || item.disabled === true}
            onSelect={onChange}
          />
        ))}
        </div>
      </div>
      {error ? (
        <div className="mds-choice-grid-error mds-field-error-row" role="alert">
          <FieldErrorIcon size={16} weight="bold" />
          <span className="mds-type-caption-strong">{error}</span>
        </div>
      ) : null}
    </div>
  );
}
