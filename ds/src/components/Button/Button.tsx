/**
 * Button — the action button (BRIEF 9.3, 23.2, 23.3).
 *
 * - Variants: primary (brand-anchor, white text), secondary
 *   (brand-selected-bg, brand-anchor text), text (brand-text), danger
 *   (status-problem-fg text — it fills inside ConfirmSheet only, 9.3).
 * - md = 52 high, radius 16, padding-inline 20, min-width 96; sm = 44 high
 *   with radius 12 and compact padding — the 48 touch zone comes from the
 *   container row it sits in (23.3: ارتفاع 44 داخل منطقة لمس 48).
 * - Press: background swap + scale(.96) on primary/secondary, surface-pressed
 *   without scale on text/danger (23.2). No hover on touch, no ripple; the
 *   press cancels when the pointer moves more than 8px (lib/use-press).
 * - Focus ring 2px brand-text offset 2, :focus-visible only (23.2, 23.3).
 * - Loading: the 20 spinner replaces the icon, width unchanged, aria-busy;
 *   the caller owns the ongoing-form label (23.3, 23.24(1)). The spinner
 *   appears ONLY after motion.pending-delay (addendum 1.7 ت11: a pending
 *   that resolves inside 300ms never flashes an indicator — the state
 *   jumps straight to its result; aria-busy and the disabled-while-loading
 *   are immediate, only the VISUAL indicator waits).
 */
import { usePress } from '../../lib/use-press';
import { useEffect, useRef } from 'react';
import { usePendingDelay } from '../../lib/use-pending-delay';
import { SelectedIcon } from '../../icons';
import { t } from '../../i18n/ar';
import { tokens } from '../../tokens/tokens';
import type { ButtonProps } from './Button.types';
import './Button.css';

export function Button({
  variant = 'primary',
  mode = 'surface',
  size = 'md',
  loading = false,
  saveState = 'idle',
  onSaveShown,
  leading,
  trailing,
  onPress,
  onLongPress,
  disabled = false,
  className,
  id,
  style,
  ref,
  children,
  ...rest
}: ButtonProps) {
  // MANAGE §3.4: the save lifecycle's sending rides the SAME pending
  // delay as loading (ت11: the spinner waits; the press-disable and
  // aria-busy are immediate) — and its early transition is the delay's
  // own short-circuit: a saved arriving before 300 never spins.
  const sending = saveState === 'sending';
  const busy = loading || sending;
  const { isPressed, pressProps } = usePress({
    onPress,
    onLongPress,
    disabled: disabled || busy,
  });
  const showSpinner = usePendingDelay(busy);
  const saved = saveState === 'saved';
  // ح25: onSaveShown fires once the saved state has HELD for the
  // save-hold token (save-hold-reduced under reduced motion — the check
  // lands instantly there, so the hold carries the perception).
  const onSaveShownRef = useRef(onSaveShown);
  useEffect(() => {
    onSaveShownRef.current = onSaveShown;
  }, [onSaveShown]);
  useEffect(() => {
    if (!saved) return;
    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ms = reduced
      ? tokens.motion['save-hold-reduced'].ms
      : tokens.motion['save-hold'].ms;
    const timer = setTimeout(() => onSaveShownRef.current?.(), ms);
    return () => clearTimeout(timer);
  }, [saved]);
  const classes = [
    'mds-button',
    `mds-button--${variant}`,
    `mds-button--${size}`,
    mode === 'canvas' ? 'mds-button--on-canvas' : '',
    isPressed ? 'mds-button--pressed' : '',
    sending ? 'mds-button--saving' : '',
    saved ? 'mds-button--saved' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      ref={ref}
      id={id}
      style={style}
      {...rest}
      {...pressProps}
      type="button"
      className={classes}
      disabled={disabled}
      aria-busy={busy || undefined}
    >
      {showSpinner && !sending ? (
        <span className="mds-button-spinner" aria-hidden="true" />
      ) : leading ? (
        <span className="mds-button-icon">{leading}</span>
      ) : null}
      <span className="mds-button-label">{children}</span>
      {trailing ? <span className="mds-button-icon">{trailing}</span> : null}
      {sending && showSpinner ? (
        /* ح24: the spinner replaces the LABEL — the label keeps its box
            (hidden) so the width never moves (criterion 1). */
        <span className="mds-button-savefx" aria-hidden="true">
          <span className="mds-button-spinner" />
        </span>
      ) : null}
      {saved ? (
        /* ح25: ✓ (the selected icon 20 Bold, the button's own text color)
            revealed by the check-draw clip — left to right, never
            mirrored; reduced motion lands it complete. The polite
            announcement rides sr.saved. */
        <>
          <span className="mds-button-savefx" aria-hidden="true">
            <SelectedIcon size={20} className="mds-button-check" />
          </span>
          <span className="mds-visually-hidden" role="status">
            {t('sr.saved')}
          </span>
        </>
      ) : null}
    </button>
  );
}
