/**
 * PlaceLine — the market's place line (MICRO-MARKET-2.0 §1.3, S01).
 *
 * - The START tool of the market row: the place («كل الأردن» with
 *   `map-pin` 20 in brand-text and a caret 14 in text-secondary) that
 *   opens the city choice (M-08). The choice changes and saves the whole
 *   page — the app owns the word and the saving; the library draws the
 *   line and fires the press.
 * - It sits in `ToolRow`'s `start` slot (the market row and the orders row
 *   are one ToolRow composition — the spec's «التنفيذ»); the line itself
 *   is this component (ROUND-FIX §9: the approved shape leaves the
 *   simulator's hand-drawn `sim-next-toolrow__city` and enters the library).
 * - Measured on the approved model at 360 (design-kit/13-market `.cy`):
 *   118.5×48, the word 16/24 weight 600 in text-primary, the pin 20, the
 *   caret 14, the gaps 6 (the scale has 4 and 8 — 4, as the simulator
 *   drew it), the inline padding 4.
 * - Press: the button press scale (the model's `button:active` 0.97 =
 *   motion.press-scale.tile); the press rides usePress (one activation
 *   path — touch, mouse, keyboard and reader alike).
 */
import { usePress } from '../../lib/use-press';
import { ExpandIcon, MapPinIcon } from '../../icons';
import type { PlaceLineProps } from './PlaceLine.types';
import './PlaceLine.css';

export function PlaceLine({ label, onPress, className, id, style, ref, ...rest }: PlaceLineProps) {
  const { isPressed, pressProps } = usePress({ onPress });
  const classes = ['mds-place-line', isPressed ? 'mds-place-line--pressed' : '', className]
    .filter(Boolean)
    .join(' ');

  return (
    /* ف1: pressProps BEFORE rest — the caller's own onClick (if any) wins
       over the hook's keyboard fallback (one press, one call). */
    <button
      ref={ref}
      id={id}
      style={style}
      data-ds-check="place-line"
      {...pressProps}
      {...rest}
      type="button"
      className={classes}
    >
      <MapPinIcon size={20} className="mds-place-line-pin" />
      <span className="mds-place-line-label">{label}</span>
      <ExpandIcon size={14} className="mds-place-line-caret" />
    </button>
  );
}
