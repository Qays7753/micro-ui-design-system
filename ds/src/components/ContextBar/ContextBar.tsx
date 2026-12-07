/**
 * ContextBar — the top context bar (BRIEF 9.1, 23.16, 27.3 + MAIN-SCREENS-1.1
 * §1.2, unit ج4).
 *
 * - 56 (size.context-bar), `canvas` background; a 1px `surface-edge`
 *   BOTTOM hairline appears ONLY while content scrolled under it
 *   (23.16 — the host passes the signal through `caption`).
 * - Composition slots: leading = the account box ProjectSwitcher
 *   appearance="bar" (main screens) or a back IconButton (sub screens);
 *   trailing = the bell then AskButton — Ask is the LAST element in the
 *   corner and the bell sits just inside it [confirmed order in 9.1].
 * - variant="main" (ج4): the main screens' bar — the start slot grows so
 *   the box fills every remaining width, the touch boxes sit FLUSH (the
 *   visual 8 between tiles is the pair of 4 tile insets — §1.1/§1.5),
 *   the tablet margin rides the wide screens, and NO PageHeader rides
 *   the main screens (§1.2).
 * - layer.bars (23.15); the top safe area rides the padding (27.3).
 */
import type { ContextBarProps } from './ContextBar.types';
import './ContextBar.css';

export function ContextBar({
  leading,
  trailing,
  variant = 'sub',
  caption = false,
  label,
  className,
  id,
  style,
  ref,
  children,
  ...rest
}: ContextBarProps) {
  const classes = [
    'mds-context-bar',
    variant === 'main' ? 'mds-context-bar--main' : '',
    caption ? 'mds-context-bar--scrolled' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      ref={ref}
      id={id}
      style={style}
      className={classes}
      role="banner"
      aria-label={label}
      data-ds-check="context-bar"
      {...rest}
    >
      <div className="mds-context-bar-start">{leading ?? children}</div>
      <div className="mds-context-bar-end">{trailing}</div>
    </div>
  );
}
