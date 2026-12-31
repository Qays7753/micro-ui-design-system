/**
 * Button — the action button (BRIEF 9.3, 23.2, 23.3).
 *
 * - Variants: primary (brand-anchor, white text), secondary
 *   (brand-selected-bg, brand-anchor text), text (brand-text), danger
 *   (status-problem-fg text — it fills inside ConfirmSheet only, 9.3).
 * - md = 52 high, radius 12 (radius.md, 1.7), padding-inline 20, min-width 96; sm = 44 high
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
 * - Save (MANAGE §3.4): onSaveShown lands at motion.check-draw +
 *   motion.save-hold (300 + 200 = 500) from the saved arrival — §6.1's
 *   own order: the check draws COMPLETE, then the hold carries the
 *   perception; reduced motion holds save-hold-reduced alone (the check
 *   lands complete). The show shot is the SAVE GESTURE'S, not the
 *   instance's: a screen that rebuilds its content in response to the
 *   save (unmounting the button mid-hold) does NOT cancel it — the
 *   close commitment still fires once; a FAILED save cancels it.
 */
import { usePress } from '../../lib/use-press';
import { useEffect, useRef } from 'react';
import { usePendingDelay } from '../../lib/use-pending-delay';
import { useDensity } from '../../lib/density';
import { SelectedIcon } from '../../icons';
import { t } from '../../i18n/ar';
import { tokens } from '../../tokens/tokens';
import type { ButtonProps } from './Button.types';
import './Button.css';

export function Button({
  variant = 'primary',
  mode = 'auto',
  stretch = false,
  tone,
  size = 'md',
  density,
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
  const onSaveShownRef = useRef(onSaveShown);
  useEffect(() => {
    onSaveShownRef.current = onSaveShown;
  }, [onSaveShown]);

  // ح40 §6.1 (DIAGNOSIS-PHONE #11, resolved by the SPEC — the reason
  // written here): §6.1's order is the check drawing COMPLETE first
  // (motion.check-draw 300), and ONLY THEN the save hold
  // (motion.save-hold 200) — onSaveShown lands at 500 from the saved
  // arrival (the sim's own §6.1 wrapper measured 501/504 on this exact
  // contract), so the owner always sees the whole ✓ before the sheet
  // starts leaving; the library's old 200-from-landing fired the close
  // while the check was still mid-draw and the sheet's unmount cut the
  // draw in half. Under reduced motion the check lands complete in the
  // first frame, so the hold alone carries the perception —
  // motion.save-hold-reduced (500) single-phase.
  //
  // The shot belongs to the SAVE GESTURE, not to the mounted instance
  // (DIAGNOSIS-PHONE #12): a screen that rebuilds its content in
  // response to the save itself detaches the button before the hold
  // completes — the shot STILL fires once (the sheet's close
  // commitment is never orphaned by an unmount), a StrictMode remount
  // never schedules a second shot for the same landed gesture, and a
  // FAILED save superseding the gesture cancels the pending shot (#7's
  // documented sequence). README documents the contract and the
  // warning.
  const shotRef = useRef<{ timer: number | null; fired: boolean }>({ timer: null, fired: true });
  useEffect(() => {
    if (!saved) return;
    // One shot per landed saved: a re-effect for the same landed
    // gesture (StrictMode's double run) never schedules a second —
    // the surviving shot owns the gesture.
    if (shotRef.current.timer !== null && !shotRef.current.fired) return;
    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // A8/F5.5: check-draw/save-hold keep their names and values but the
    // ladder carries them as bare numbers (addendum §8.1) — no .ms leaf.
    const holdMs = reduced
      ? tokens.motion['save-hold-reduced']
      : tokens.motion['save-hold'];
    const ms = reduced ? holdMs : tokens.motion['check-draw'] + holdMs;
    const shot: { timer: number | null; fired: boolean } = { timer: null, fired: false };
    shot.timer = window.setTimeout(() => {
      shot.fired = true;
      shotRef.current = { timer: null, fired: true };
      onSaveShownRef.current?.();
    }, ms);
    shotRef.current = shot;
    // Deliberately NO unmount cleanup — the gesture's shot outlives the
    // instance (#12); a failed save cancels it in its own effect below.
  }, [saved]);
  useEffect(() => {
    // #7's failed sequence: a failure superseding the gesture cancels
    // the pending shot — no ✓ ever announces a failed save.
    if (saveState === 'failed' && shotRef.current.timer !== null && !shotRef.current.fired) {
      window.clearTimeout(shotRef.current.timer);
      shotRef.current = { timer: null, fired: true };
    }
  }, [saveState]);
  // أ2 (2.3.3): density is the screen's context — the DensityProvider
  // under the driver interface root carries `large`; an explicit prop
  // wins (the same axis IconButton/ContactBar already carry as props).
  const screenDensity = useDensity().density;
  const effectiveDensity = density ?? screenDensity;
  const classes = [
    'mds-button',
    `mds-button--${variant}`,
    `mds-button--${size}`,
    effectiveDensity === 'large' ? 'mds-button--large' : '',
    mode === 'surface' ? 'mds-button--on-surface' : '',
    stretch ? 'mds-button--stretch' : '',
    mode === 'canvas' ? 'mds-button--on-canvas' : '',
    mode === 'focus' ? 'mds-button--on-focus' : '',
    mode === 'on-dark' && variant === 'text' ? 'mds-button--on-dark' : '',
    tone === 'filled' && variant === 'danger' ? 'mds-button--tone-filled' : '',
    tone === 'anchor' && (variant === 'secondary' || variant === 'text') ? 'mds-button--tone-anchor' : '',
    isPressed ? 'mds-button--pressed' : '',
    sending ? 'mds-button--saving' : '',
    saved ? 'mds-button--saved' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    /* ف1: pressProps BEFORE rest — the caller's own onClick (if any) is
       the single activation path for that instance and must win over the
       hook's keyboard fallback (one press, one call). */
    <button
      ref={ref}
      id={id}
      style={style}
      data-ds-check="button"
      {...pressProps}
      {...rest}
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
