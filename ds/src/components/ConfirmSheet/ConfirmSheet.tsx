/**
 * ConfirmSheet — the confirm sheet (BRIEF 9.3, 23.24).
 *
 * - A Sheet at heart (23.11 chrome: handle, canvas, elevation) with the
 *   ConfirmSheet composition ONLY: centered danger icon (WarningCircle
 *   24) + centered title 22/30/600 + centered result sentence + TWO
 *   buttons — the filled red destructive action and «رجوع».
 * - #50 (DIAGNOSIS-PHONE, Decision 34): `destructive={false}` = the
 *   non-destructive confirmation («وافق» على سعر أو موعد جديد — P11:
 *   the sheet names the thing and its amount): the action button is
 *   `primary` (never a status color) and the head carries NO danger
 *   icon — the destructive shape stays the default, untouched.
 * - DIAGNOSIS-PHONE #41 (the repair round): the question renders ONCE —
 *   the centered title is the composition's own (9.3); the inner
 *   Sheet's header title is REPLACED with an empty header (header={null}),
 *   while the label still names the alertdialog through the sheet's
 *   aria-label (the accessible name never depends on a painted title).
 * - role="alertdialog" with initial focus on «رجوع» (1284): destructive
 *   actions must never be the default focus — and the non-destructive
 *   confirmation keeps the same focus (a confirm sheet never previews
 *   its answer).
 * - No drag-to-confirm, no fields, no lists (23.24).
 */
import { useEffect, useRef } from 'react';
import { DangerIcon } from '../../icons';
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
  onPress,
  onDismiss,
  className,
  id,
  style,
  ref,
  ...rest
}: ConfirmSheetProps) {
  const backRef = useRef<HTMLButtonElement | null>(null);

  // 1284: opening a ConfirmSheet focuses «رجوع» — never the destructive
  // button.
  useEffect(() => {
    backRef.current?.focus();
  }, []);

  return (
    <div
      ref={ref}
      id={id}
      style={style}
      className={['mds-confirm-sheet', className].filter(Boolean).join(' ')}
      {...rest}
    >
      <Sheet
        label={label}
        /* #41 (DIAGNOSIS-PHONE, the repair round): the inner sheet's
           header renders NOTHING — the question used to paint twice
           (the sheet's own title line above the confirm head's centered
           title). The centered title below is the ONE. The label keeps
           naming the dialog through the sheet's aria-label. */
        header={null}
        onDismiss={onDismiss}
        className="mds-confirm-sheet__sheet"
        role="alertdialog"
        data-ds-check="confirm-sheet"
      >
        <div className="mds-confirm-sheet-head">
          {destructive ? (
            <span className="mds-confirm-sheet-icon">
              <DangerIcon />
            </span>
          ) : null}
          <h2 className="mds-confirm-sheet-title mds-type-title-section">{label}</h2>
          <p className="mds-confirm-sheet-sentence">{caption}</p>
        </div>
        <div className="mds-confirm-sheet-actions">
          <Button
            ref={backRef as never}
            variant="secondary"
            className="mds-confirm-sheet-back"
            onPress={onDismiss}
          >
            {/* «أدواتي» (MICRO-TOOLS-1.0 §1.2 item 2): the host names the
                dismiss when «رجوع» reads backwards for its flow (U3 item
                4: «تابع التعديل» on the unsaved-exit confirm); omitted =
                the default «رجوع» below. The 1284 a11y contract (the
                dismiss button keeps the initial focus) is unchanged
                either way. */}
            {dismissLabel ?? t('button.back')}
          </Button>
          {/* #50: the non-destructive confirmation binds another party —
              primary, never a status color (P11), and the head above
              carries no danger icon. */}
          <Button
            variant={destructive ? 'danger' : 'primary'}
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
