/**
 * Toggle — the instant setting row (ADDENDUM §1.7, BRIEF 9.4).
 *
 * - A row of size.row-plain with the row padding: the label (body 16/26)
 *   + optional caption, and at the END the switch.
 * - The button at the end is the Switch drawing ITSELF (1-toggle §4 —
 *   Switch's own types: «هذه هي رسمته التي يحملها»): the same
 *   .mds-switch-track/.mds-switch-thumb/check contract and the same CSS
 *   (Switch.css — input:checked + track), so a standalone Switch and the
 *   row's switch read as ONE control in every state — including ON+disabled:
 *   the track grays to handle with a white thumb and a faded check
 *   (the model's .on.di). The row carries the model's row contract itself:
 *   ONE label, ONE input right before the track — never a nested control.
 * - A REAL role="switch" input (checkbox input visually hidden) named by
 *   the label; aria-checked follows (ق2).
 * - The WHOLE row presses (ق1): the thumb grows under the finger and the
 *   track darkens for the press instant (the row-scoped copy of the
 *   model's label:active rules — Toggle.css).
 * - 200%: the label wraps, the switch stays vertically centered.
 */
import type { ToggleProps } from './Toggle.types';
import './Toggle.css';

export function Toggle({
  label,
  caption,
  selected = false,
  onChange,
  disabled = false,
  className,
  id,
  style,
  ref,
  ...rest
}: ToggleProps) {
  const classes = [
    // .mds-control-row (base.css): the whole row is the switch's press zone.
    'mds-control-row',
    'mds-toggle',
    selected ? 'mds-toggle--selected' : '',
    disabled ? 'mds-toggle--disabled' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <label ref={ref} id={id} style={style} className={classes} data-ds-check="toggle" {...rest}>
      <span className="mds-toggle-text mds-control-text">
        <span className="mds-toggle-label mds-type-body">{label}</span>
        {caption ? <span className="mds-toggle-caption mds-type-caption">{caption}</span> : null}
      </span>
      {/* The model's row contract (1-toggle §3): the text, then the input,
          then the drawing — the input directly precedes the track so
          Switch.css's input:checked + .mds-switch-track drives the same
          drawing the standalone Switch rides. */}
      <input
        type="checkbox"
        className="mds-toggle-input mds-switch-input mds-sr-input"
        role="switch"
        checked={selected}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
        aria-checked={selected}
      />
      <span className="mds-switch-track" aria-hidden="true">
        <span className="mds-switch-thumb">
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 256 256" focusable="false">
            <path d="M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,0,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" />
          </svg>
        </span>
      </span>
    </label>
  );
}
