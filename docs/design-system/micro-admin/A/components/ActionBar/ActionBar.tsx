/**
 * ActionBar — the fixed bottom action bar (BRIEF 9.2 + 23.16 + 27.3/27.4).
 *
 * - Fixed to the bottom of the screen (or its sheet): white, 1px
 *   `surface-edge` top border shown ONLY while the content above has
 *   not scrolled to its end (23.16 — the host passes that signal).
 * - ONE primary button filling the remaining width (23.20 width
 *   table: «الزر الأساسي يملأ ما يتبقى بعد الثانوي»), an optional
 *   text secondary (Button variant=text) before it, and the safe-area
 *   inset (27.3: `env(safe-area-inset-bottom)`).
 * - Rides above the keyboard: the bar follows window.visualViewport
 *   (27.4) — when the keyboard shrinks the viewport the bar pins to
 *   the visible bottom, so the active field never covers it. The
 *   real-keyboard behavior stays an owner-device check (D16).
 * - Layer: `layer.bars` (20) — the screen's own bar. A sheet-owned
 *   ActionBar lives inside the sheet's own stacking context (23.15),
 *   which out-stacks layer.bars automatically.
 */
import { useEffect, useRef } from 'react';
import { getToken } from '../../tokens/tokens';
import { useVisualViewport } from '../../lib/use-visual-viewport';
import { Button } from '../Button/index';
import type { ActionBarProps } from './ActionBar.types';
import './ActionBar.css';

export function ActionBar({
  label,
  onPress,
  loading = false,
  saveState,
  onSaveShown,
  disabled = false,
  emphasis = 'primary',
  describedBy,
  caption,
  onRetry,
  leadingContent,
  leading = true,
  trailing,
  choices,
  placement = 'screen',
  guardKey,
  className,
  id,
  style,
  ref,
  ...rest
}: ActionBarProps) {
  // 27.4: the bar follows the visual viewport so it stays above the
  // keyboard. offsetTop + height describe the visible rectangle; the
  // bar's bottom pins to it instead of the layout viewport bottom.
  const viewport = useVisualViewport();

  // MICRO-ADMIN: the guard after an item change (see guardKey).
  const guardUntil = useRef(0);
  const lastKey = useRef(guardKey);
  useEffect(() => {
    if (lastKey.current === guardKey) return;
    lastKey.current = guardKey;
    guardUntil.current = performance.now() + getToken('motion.decision-guard-ms');
  }, [guardKey]);
  const guarded = (press: () => void) => () => {
    if (performance.now() < guardUntil.current) return;
    press();
  };

  // Keyboard covering the layout viewport: pin to the visible bottom.
  // The inset needs no raw fallback: env() evaluates to 0 where no
  // safe-area applies (see ActionBar.css note).
  const keyboardPin =
    placement === 'screen' && viewport.keyboardHeight > 0
      ? {
          bottom: `calc(${viewport.keyboardHeight}px + env(safe-area-inset-bottom))`,
        }
      : undefined;

  const classes = [
    'mds-action-bar',
    leading ? 'mds-action-bar--more' : '',
    placement === 'pane' ? 'mds-action-bar--pane' : '',
    choices ? 'mds-action-bar--choices' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      ref={ref}
      id={id}
      style={{ ...keyboardPin, ...style }}
      className={classes}
      role="group"
      aria-label={label}
      data-ds-check="action-bar"
      {...rest}
    >
      {/* #40 (DIAGNOSIS-PHONE, the repair round): the leading INFO
          block — the booking form's price line (DELIVERY 3.3 O-05: a
          caption then Money compact under it). Plain app-owned content,
          never a button, never focusable; the primary still fills what
          it leaves (23.20). */}
      {leadingContent ? (
        <div className="mds-action-bar-info">{leadingContent}</div>
      ) : null}
      {caption ? (
        onRetry ? (
          <Button variant="text" onPress={onRetry} className="mds-action-bar-secondary">
            {caption}
          </Button>
        ) : (
          /* #40: caption without onRetry is INFORMATION — the text
             Button's own look, but never a focusable dead button
             (the #39 trap). */
          <span className="mds-action-bar-caption">{caption}</span>
        )
      ) : null}
      <Button
        /* «أدواتي» (MICRO-TOOLS-1.0 §1.2 item 1): emphasis=secondary
           swaps the ONE action button's visual weight to Button's
           secondary variant — the leadingContent profit line is the
           hero of that bar, not «احفظ الحساب». Default primary keeps
           every existing bar untouched. */
        variant={emphasis === 'secondary' ? 'secondary' : 'primary'}
        onPress={guardKey === undefined ? onPress : guarded(onPress)}
        loading={loading}
        saveState={saveState}
        onSaveShown={onSaveShown}
        disabled={disabled}
        aria-describedby={describedBy}
        leading={trailing}
        className="mds-action-bar-primary"
      >
        {label}
      </Button>
      {choices?.map((choice) => (
        <Button
          key={choice.label}
          variant={choice.tone === 'problem' ? 'danger' : 'secondary'}
          disabled={choice.disabled || loading}
          onPress={guardKey === undefined ? choice.onPress : guarded(choice.onPress)}
          className="mds-action-bar-choice"
        >
          {choice.label}
        </Button>
      ))}
    </div>
  );
}
