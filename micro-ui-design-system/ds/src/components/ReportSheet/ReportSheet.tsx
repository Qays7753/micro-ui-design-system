/**
 * ReportSheet — reporting a listing (BATCH2-SPECS §5.5).
 *
 * - Sheet 92%: the title, the reasons surface (radiogroup — one reason
 *   only, ق1), the optional details TextArea, and the ActionBar's
 *   primary send + SaveState.
 * - Sending with no reason: «اختر سبب البلاغ» under the surface; on
 *   success the sheet closes and the app's Toast says «أُرسل البلاغ».
 */
import { useState } from 'react';
import { t } from '../../i18n/ar';
import { SelectedIcon } from '../../icons';
import { ActionBar } from '../ActionBar/index';
import { Sheet } from '../Sheet/index';
import { TextArea } from '../TextArea/index';
import type { ReportSheetProps } from './ReportSheet.types';
import './ReportSheet.css';

export function ReportSheet({
  items,
  value,
  caption,
  successMode = 'toast',
  detailsRequiredFor,
  onDismiss,
  onChange,
  save,
  className,
  id,
  style,
  ref,
  ...rest
}: ReportSheetProps) {
  const [chosen, setChosen] = useState(value ?? -1);
  const [details, setDetails] = useState(caption ?? '');
  const [error, setError] = useState(false);
  const [detailsError, setDetailsError] = useState(false);
  /* §2.1.8 successMode="button": the ✓ draws IN the send button (ح40
   * through ActionBar's saveState) then the SHEET closes — no Toast
   * after it (the market's Decision 12). */
  const [saveState, setSaveState] = useState<'idle' | 'saved'>('idle');

  const detailsRequired = detailsRequiredFor !== undefined && chosen >= 0 && items[chosen] === detailsRequiredFor;

  const send = () => {
    if (chosen < 0) {
      setError(true);
      return;
    }
    if (detailsRequired && details.trim() === '') {
      setDetailsError(true);
      return;
    }
    if (successMode === 'button') {
      onChange?.(chosen, details);
      setSaveState('saved');
      return;
    }
    onChange?.(chosen, details);
  };

  return (
    <Sheet
      label={t('report.title')}
      onDismiss={onDismiss}
      className={className}
      id={id}
      style={style}
      ref={ref}
      data-ds-check="report-sheet"
      {...rest}
    >
      <div className="mds-sheet-body">
        <div
          className="mds-report-sheet-reasons"
          role="radiogroup"
          aria-label={t('report.title')}
        >
          {items.map((reason, i) => (
            <button
              key={reason}
              type="button"
              role="radio"
              aria-checked={chosen === i}
              className="mds-report-sheet-reason"
              onClick={() => { setChosen(i); setError(false); }}
            >
              <span className="mds-report-sheet-reason-label mds-type-body">{reason}</span>
              {chosen === i ? (
                <span className="mds-report-sheet-reason-icon" aria-hidden="true">
                  <SelectedIcon size={20} />
                </span>
              ) : null}
            </button>
          ))}
        </div>
        {error ? (
          <span className="mds-report-sheet-error mds-type-caption" role="alert">
            {t('report.chooseReason')}
          </span>
        ) : null}
        <TextArea
          label={t('report.details')}
          caption={detailsError ? t('report.detailsRequired') : (detailsRequired ? undefined : t('report.detailsOptional'))}
          value={details}
          state={detailsError ? 'error' : undefined}
          onChange={(v) => { setDetails(v); if (detailsError && v.trim() !== '') setDetailsError(false); }}
        />
        {save}
        <ActionBar
          label={t('report.send')}
          onPress={send}
          saveState={saveState}
          onSaveShown={successMode === 'button' ? onDismiss : undefined}
        />
      </div>
    </Sheet>
  );
}
