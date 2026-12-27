/**
 * IconButton — the circular icon-only button (BRIEF 23.2, 23.3) + the
 * main-screen bar's tile variant (MAIN-SCREENS-1.1 §1.1, unit ج2).
 *
 * - A 48 circle with no background at rest; pressed it fills with
 *   surface-pressed (23.2: دائرة 48 بخلفية surface-pressed). No hover on
 *   touch, no ripple; the press cancels when the pointer moves more than
 *   8px (lib/use-press).
 * - variant="secondary" (ج2, MAIN-SCREENS §1.1): the bar's tile family —
 *   a size.bar-button (40) square tile (surface + hairline surface-edge +
 *   radius.md) centered inside the SAME 48 touch zone, icon 24 in
 *   text-primary; pressed the tile fills surface-pressed and scales by the
 *   button press scale; the focus ring tracks the tile at radius.md.
 * - The icon renders at 24 and inherits the button color: text-secondary at
 *   rest (plain), text-primary on the secondary tile, disabled-fg when
 *   disabled (23.2).
 * - Focus ring is circular (2px brand-text offset 2, :focus-visible only —
 *   the full radius makes the outline follow the circle); the secondary
 *   ring follows the tile's radius.md instead.
 * - Driver density large widens the touch circle to 56 (23.18, BRIEF 7).
 * - The accessible name comes from `label` — icon-only buttons name
 *   themselves (29.1-م4); ds-a11y enforces it on every button.
 */
import { usePress } from '../../lib/use-press';
import { useDensity } from '../../lib/density';
import type { IconButtonProps } from './IconButton.types';
import './IconButton.css';

export function IconButton({
  label,
  onPress,
  onLongPress,
  disabled = false,
  density,
  variant = 'plain',
  className,
  id,
  style,
  ref,
  children,
  ...rest
}: IconButtonProps) {
  const { isPressed, pressProps } = usePress({ onPress, onLongPress, disabled });
  // أ2 (2.3.3): density is the screen's context — the DensityProvider under
  // the driver interface root carries `large`; an explicit prop wins.
  // (the hook runs unconditionally — the prop only overrides its result.)
  const { density: contextDensity } = useDensity();
  const effectiveDensity = density ?? contextDensity;
  const classes = [
    'mds-icon-button',
    effectiveDensity === 'large' ? 'mds-icon-button--large' : '',
    variant === 'secondary' ? 'mds-icon-button--secondary' : '',
    variant === 'primary' ? 'mds-icon-button--primary' : '',
    isPressed ? 'mds-icon-button--pressed' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    /* ف1: pressProps BEFORE rest — the caller's own onClick (if any) wins
       over the hook's keyboard fallback (one press, one call). */
    <button
      ref={ref}
      id={id}
      style={style}
      data-ds-check="icon-button"
      {...pressProps}
      {...rest}
      type="button"
      className={classes}
      aria-label={label}
      disabled={disabled}
    >
      {variant === 'secondary' || variant === 'primary' ? (
        <span className="mds-icon-button-tile" aria-hidden="true" data-ds-check="icon-button-secondary" />
      ) : null}
      {children}
    </button>
  );
}
