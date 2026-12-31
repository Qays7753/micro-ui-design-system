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
 * - radius="xl" (MICRO-PANEL-2.0 §8, decision 6): the side panel's and the
 *   settings pages' card — radius.xl (24) and no border.
 * - Not interactive by itself; a pressable Surface is the app's choice and
 *   gets the 23.2 press (scale .98 + surface-pressed) through the CSS
 *   classes the lab applies. The base component stays a plain container.
 * - Min content width 320 CAPPED by the container (23.20:
 *   size.surface-min-width through min(…, 100%)) — a surface inside a
 *   narrow container (a 240–280px sheet body) rests at the container's
 *   width instead of overflowing it (VISUAL-REVIEW-B items 1-2).
 */
import { useRef, type PointerEvent as ReactPointerEvent } from 'react';
import { useFlipRows } from '../../motion/use-flip-rows';
import { usePress } from '../../lib/use-press';
import type { SurfaceProps } from './Surface.types';
import './Surface.css';

export function Surface({
  children,
  label,
  trailing,
  focus = false,
  density = 'regular',
  radius = 'lg',
  flip = false,
  onPress,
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
  // البند 154 (ج.1 «رصيدك»): the WHOLE surface follows the press — the
  // shared usePress contract (pointer + scroll-cancel slop), the body's
  // own role="button"/tabIndex (NEVER a wrapping button — its name would
  // swallow the cells' readings), Enter/Space for the keyboard path, and
  // presses STARTING inside a nested interactive entry stop at it.
  const pressable = onPress !== undefined;
  const { isPressed, pressProps } = usePress({ onPress, disabled: false });
  // Walks from the press's TARGET up to the surface ITSELF (exclusive) —
  // the surface is role="button" so a bare closest() would always hit it
  // and strangle every body press; only NESTED interactive entries
  // (a source line's own button) stop the press at them.
  const INTERACTIVE = 'button, a, input, select, textarea, [role="button"]';
  const insideInteractive = (event: ReactPointerEvent<HTMLElement>): boolean => {
    const target = event.target as HTMLElement | null;
    const current = event.currentTarget;
    if (!target || !current || target === current) return false;
    for (let n: HTMLElement | null = target; n && n !== current; n = n.parentElement) {
      if (n.matches(INTERACTIVE)) return true;
    }
    return false;
  };
  const guardedPressProps = pressable
    ? {
        onPointerDown: (event: ReactPointerEvent<HTMLElement>) => {
          if (insideInteractive(event)) return;
          pressProps.onPointerDown(event);
        },
        onPointerMove: pressProps.onPointerMove,
        onPointerUp: pressProps.onPointerUp,
        onPointerCancel: pressProps.onPointerCancel,
      }
    : {};
  const onKeyDown = pressable
    ? (event: React.KeyboardEvent<HTMLDivElement>) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onPress?.();
        }
      }
    : undefined;
  const setEl = (node: HTMLDivElement | null) => {
    flipRef.current = flip ? node : null;
    if (typeof ref === 'function') ref(node);
    else if (ref) (ref as { current: HTMLDivElement | null }).current = node;
  };
  const classes = [
    'mds-surface',
    focus ? 'mds-surface--focus' : '',
    density === 'list' ? 'mds-surface--list' : '',
    radius === 'xl' ? 'mds-surface--radius-xl' : '',
    pressable ? 'mds-surface--pressable' : '',
    isPressed ? 'mds-surface--pressed' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      ref={flip ? setEl : ref}
      id={id}
      style={style}
      className={classes}
      data-ds-check="surface"
      role={pressable ? 'button' : undefined}
      tabIndex={pressable ? 0 : undefined}
      onKeyDown={onKeyDown}
      {...guardedPressProps}
      {...rest}
    >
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
