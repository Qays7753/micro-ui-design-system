/**
 * Radio — the single-choice group (ADDENDUM §3.2, BRIEF 9.4).
 *
 * - The group's label (label 14/20) sits 8 above a Surface whose rows are
 *   size.row-plain: the circle (size.checkbox 20, r-full) → 12 → the label
 *   (body 16/26, wraps at 200%). The WHOLE row presses (ق1 walk-order).
 * - A REAL <input type="radio"> per row (named by its label, 23.17); the
 *   styled circle is decoration: unfocused = border-field hairline,
 *   selected = focus border in brand-anchor + the inner dot
 *   (size.dot-unread) in brand-anchor, appearing with motion.quick.
 * - error: nothing chosen at submit → «اختر <التسمية>» under the surface.
 * - The group is a real radiogroup named by its label; the arrows walk.
 * - The reveal (ن-خ24) is ح39 (A10, القرار 43): the ITEM clips through the
 *   measured inset (the addendum's 3.7(1) exception — the grid-template
 *   sweep that animated a layout property left with it), the content
 *   fades in duration.sm after the ladder's 80 pre-show delay, and the
 *   rows AFTER it flip FLIP-style (data-flip-key + useFlipRows on the
 *   group) so the layout's instant change reads as a slide. The element
 *   exists only while selected (ق1) — «لا طي بعدها»: a deselect drops it
 *   instantly, no fold round.
 */
import { useId, useRef } from 'react';
import { t } from '../../i18n/ar';
import { ToneProblemIcon } from '../../icons';
import { IsolatedText } from '../../lib/isolate';
import { useFlipRows } from '../../motion/use-flip-rows';
import { useExpandInPlace } from '../../motion/use-expand-in-place';
import type { RadioOption, RadioProps } from './Radio.types';
import './Radio.css';

/** One option's box — its own component so each item owns its ح39 round
 * (hooks in a map are legal one per component, never in a loop). */
function RadioRow({
  item,
  selected,
  disabled,
  groupName,
  onChange,
}: {
  item: RadioOption;
  selected: boolean;
  disabled: boolean;
  groupName: string;
  onChange?: (value: string) => void;
}) {
  const itemRef = useRef<HTMLDivElement | null>(null);
  const open = selected && item.reveal !== undefined;
  // ح39: grow only — the reveal never folds back (لا طي بعدها).
  const { phase, clipStyle } = useExpandInPlace({
    open,
    containerRef: itemRef,
    collapsible: false,
  });
  return (
    <div
      className="mds-radio-item"
      data-ds-check="radio"
      data-ds-expand={phase}
      data-flip-key={item.value}
      style={clipStyle}
      ref={itemRef}
    >
      <label className="mds-control-row mds-radio-row">
        <input
          type="radio"
          className="mds-radio-input mds-sr-input"
          name={groupName}
          checked={selected}
          disabled={disabled || item.disabled}
          onChange={() => onChange?.(item.value)}
        />
        <span className="mds-radio-circle" aria-hidden="true">
          <span className="mds-radio-dot" />
        </span>
        <span className="mds-radio-text mds-control-text">
          {/* R3 (check 21): the option's label («الهوية — تنتهي
              01/05/2027») — its date digits ride the shared LTR
              isolation; the Arabic words stay outside it. */}
          <span className="mds-radio-row-label mds-type-body">{IsolatedText({ text: item.label })}</span>
          {item.caption ? (
            <span className="mds-radio-caption mds-type-caption">{item.caption}</span>
          ) : null}
        </span>
      </label>
      {/* ن-خ24: the reveal is OUTSIDE the label element (a field
          inside a label would toggle the radio on its own press)
          and IN THE DOM ONLY while its item is the chosen one
          (criterion 1); its entrance IS the ح39 round. */}
      {open ? (
        <div className="mds-radio-reveal">
          <div className="mds-radio-reveal-content" data-ds-expand-content="">{item.reveal}</div>
        </div>
      ) : null}
    </div>
  );
}

export function Radio({
  label,
  items,
  value,
  onChange,
  disabled = false,
  state = 'idle',
  className,
  id,
  style,
  ref,
  ...rest
}: RadioProps) {
  const groupName = useId();
  // ح39: what follows a growing reveal flips FLIP-style (its own measure
  // over the keyed rows — the same tool the flip Surface runs).
  const surfaceRef = useRef<HTMLDivElement | null>(null);
  useFlipRows(surfaceRef);
  const classes = [
    'mds-radio',
    disabled ? 'mds-radio--disabled' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div ref={ref} id={id} style={style} className={classes} data-ds-check="radio" {...rest}>
      {/* R3 (check 21): the group's label («الهوية — تنتهي 01/05/2027»
          — the driver docs review shape) — its date digits ride the
          shared LTR isolation; the aria-label keeps the raw string. */}
      <span className="mds-radio-label mds-type-label">{IsolatedText({ text: label })}</span>
      <div className="mds-radio-surface" role="radiogroup" aria-label={label} ref={surfaceRef}>
        {items.map((item) => (
          <RadioRow
            key={item.value}
            item={item}
            selected={item.value === value}
            disabled={disabled}
            groupName={groupName}
            onChange={onChange}
          />
        ))}
      </div>
      {state === 'error' ? (
        // R2/19 (31/12/2026): سطر خطأ واحد لكل الحقول — معه أيقونة المشكلة كما في TextField.
        <span className="mds-radio-error mds-field-error-row" role="alert">
          <ToneProblemIcon size={14} />
          {t('radio.choose').replace('{label}', label)}
        </span>
      ) : null}
    </div>
  );
}
