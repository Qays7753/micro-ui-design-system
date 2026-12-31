/**
 * ConfirmSheet — the confirm sheet (BRIEF 9.3, 23.24, MICRO-R7
 * 12-sheet-or-page §2).
 *
 * - A Sheet with variant="choice" FROM INSIDE (12 §2: «ConfirmSheet يصير
 *   variant="choice" من داخله، فتتغير كل التأكيدات معاً»): the white
 *   short sheet whose question is the SHEET'S OWN header title (once —
 *   #41's one-question contract rides the header now), the result
 *   sentence is `.mds-sheet-message`, and the TWO buttons stack in
 *   `.mds-sheet-buttons` — **الآمن أولاً، ثم الآخر** (12 §2): the safe
 *   action (the dismiss) first, the consequential action under it.
 * - #50 (DIAGNOSIS-PHONE, Decision 34): `destructive={false}` = the
 *   non-destructive confirmation («وافق» على سعر أو موعد جديد — P11:
 *   the sheet names the thing and its amount): the action button is
 *   `primary` (never a status color). The destructive action keeps the
 *   filled red allowed only here (9.3).
 * - role="alertdialog" with initial focus on the SAFE button (1284:
 *   destructive actions must never be the default focus — and the
 *   non-destructive confirmation keeps the same focus; a confirm sheet
 *   never previews its answer).
 * - No drag-to-confirm, no fields, no lists (23.24).
 */
import { useEffect, useRef } from 'react';
import { Button } from '../Button/index';
import { Sheet } from '../Sheet/index';
import { t } from '../../i18n/ar';
import type { ConfirmSheetProps } from './ConfirmSheet.types';
import './ConfirmSheet.css';

export function ConfirmSheet({
  label,
  caption,
  value,
  destructive = true,
  dismissLabel,
  placement = 'bottom',
  onPress,
  onDismiss,
  className,
  id,
  style,
  ref,
  ...rest
}: ConfirmSheetProps) {
  const safeRef = useRef<HTMLButtonElement | null>(null);

  // 1284: opening a ConfirmSheet focuses the SAFE button (the dismiss) —
  // never the consequential action, destructive or not.
  useEffect(() => {
    safeRef.current?.focus();
  }, []);

  return (
    <div
      ref={ref}
      id={id}
      style={style}
      /* ROUND-FIX D3: the destructive shape names itself — its button
         pair stays stacked in EVERY placement (ConfirmSheet.css keeps
         Sheet's centered side-by-side pair for the non-destructive
         confirmation only). */
      className={['mds-confirm-sheet', destructive ? 'mds-confirm-sheet--destructive' : '', className]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      <Sheet
        label={label}
        /* MICRO-R7 12 §2: the confirm rides the choice anatomy — the
           question IS the sheet's header title (rendered once, #41), the
           body carries the sentence and the stacked button pair. */
        variant="choice"
        placement={placement}
        onDismiss={onDismiss}
        className="mds-confirm-sheet__sheet"
        role="alertdialog"
        data-ds-check="confirm-sheet"
      >
        <p className="mds-sheet-message mds-type-body">{caption}</p>
        <div className="mds-sheet-buttons">
          {/* الآمن أولاً (12 §2): the dismiss — «رجوع» by default, the
              host's word when «رجوع» reads backwards for its flow
              («تابع التعديل», U3 item 4). 1284's initial focus lands
              here. */}
          <Button
            ref={safeRef as never}
            variant="secondary"
            className="mds-confirm-sheet-back"
            onPress={onDismiss}
          >
            {dismissLabel ?? t('button.back')}
          </Button>
          {/* #50: the non-destructive confirmation binds another party —
              primary, never a status color (P11). The destructive action
              keeps the filled red allowed only inside ConfirmSheet (9.3). */}
          <Button
            variant={destructive ? 'danger' : 'primary'}
            tone="filled"
            className="mds-confirm-sheet-confirm"
            onPress={onPress}
          >
            {value}
          </Button>
        </div>
      </Sheet>
    </div>
  );
}
