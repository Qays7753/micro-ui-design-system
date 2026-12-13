/**
 * Surface — the primary container (BRIEF 9.2).
 *
 * - r-lg radius (24), 1px surface-edge border, NO shadow (9.2: بلا ظل —
 *   the separation is the border + spacing, never elevation).
 * - Padding 16 on phone, 20 on tablet (breakpoint.tablet-min media query).
 * - Optional header: `title-card` title + one trailing action (23.21: a
 *   secondary/text button; the primary button never lives inside a Surface).
 * - List mode (density="list"): vertical padding 8, inline padding 0 — the
 *   rows carry their own 16 (23.1(5)).
 * - Not interactive by itself; a pressable Surface is the app's choice and
 *   gets the 23.2 press (scale .98 + surface-pressed) through the CSS
 *   classes the lab applies. The base component stays a plain container.
 * - Min content width 320 CAPPED by the container (23.20:
 *   size.surface-min-width through min(…, 100%)) — a surface inside a
 *   narrow container (a 240–280px sheet body) rests at the container's
 *   width instead of overflowing it (VISUAL-REVIEW-B items 1-2).
 */
import { useRef } from 'react';
import { useFlipRows } from '../../motion/use-flip-rows';
import type { SurfaceProps } from './Surface.types';
import './Surface.css';

export function Surface({
  children,
  label,
  trailing,
  focus = false,
  density = 'regular',
  flip = false,
  className,
  id,
  style,
  ref,
  ...rest
}: SurfaceProps) {
  // ح14/ح15 (A10): the FLIP container ref — kept null when `flip` is off
  // so the measure never runs (an ordinary list pays nothing).
  const flipRef = useRef<HTMLDivElement | null>(null);
  useFlipRows(flipRef);
  const setEl = (node: HTMLDivElement | null) => {
    flipRef.current = flip ? node : null;
    if (typeof ref === 'function') ref(node);
    else if (ref) (ref as { current: HTMLDivElement | null }).current = node;
  };
  const classes = [
    'mds-surface',
    focus ? 'mds-surface--focus' : '',
    density === 'list' ? 'mds-surface--list' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div ref={flip ? setEl : ref} id={id} style={style} className={classes} data-ds-check="surface" {...rest}>
      {label || trailing ? (
        <div className="mds-surface-header">
          {label ? <h3 className="mds-surface-title">{label}</h3> : null}
          {trailing ? <div className="mds-surface-action">{trailing}</div> : null}
        </div>
      ) : null}
      {children}
    </div>
  );
}
