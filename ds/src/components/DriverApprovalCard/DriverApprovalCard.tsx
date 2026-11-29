/**
 * DriverApprovalCard — the reviewer's decision on a driver
 * (BATCH2-SPECS §6.3).
 *
 * - Sheet 92%: the header (EntityMark 64, the name title-section, the
 *   region caption), the driver's data rows node inside a Surface (the
 *   app composes its KeyValueList — «يُكمَّل بعد الدمج» in the lab), and
 *   the ActionBar: ONE primary «اعتمد السائق» (ق1) + the text «ارفض».
 * - «ارفض» swaps the CONTENT (motion.fade) to the reject form exactly
 *   as DecisionCard's: ready reason chips + the required-if-empty
 *   «سبب الرفض» + «أرسل الرفض» (ق2: no reason shows the error).
 */
import { useState } from 'react';
import { t } from '../../i18n/ar';
import { ActionBar } from '../ActionBar/index';
import { EntityMark } from '../EntityMark/index';
import { FilterChips } from '../FilterChips/index';
import { Sheet } from '../Sheet/index';
import { Surface } from '../Surface/index';
import { TextArea } from '../TextArea/index';
import type { DriverApprovalCardProps } from './DriverApprovalCard.types';
import './DriverApprovalCard.css';

export function DriverApprovalCard({
  items,
  label,
  caption,
  details,
  leading,
  state = 'idle',
  onDismiss,
  onRetry,
  onChange,
  className,
  id,
  style,
  ref,
  ...rest
}: DriverApprovalCardProps) {
  const [mode, setMode] = useState<'review' | 'reject'>('review');
  const [reasons, setReasons] = useState<readonly string[]>([]);
  const [text, setText] = useState('');
  const [error, setError] = useState(false);

  const approve = () => {
    onChange?.('approve', { reasons: [], text: '' });
  };

  const sendReject = () => {
    if (reasons.length === 0 && !text.trim()) {
      setError(true);
      return;
    }
    setError(false);
    onChange?.('reject', { reasons, text });
  };

  return (
    <Sheet
      label={t('driver.title')}
      onDismiss={onDismiss}
      className={className}
      id={id}
      style={style}
      ref={ref}
      data-ds-check="driver-approval-card"
      {...rest}
    >
      <div className="mds-sheet-body">
        {mode === 'review' ? (
          <div key="review" className="mds-driver-approval-card-review">
            <div className="mds-driver-approval-card-head">
              <EntityMark size="lg" value={typeof leading === 'string' ? leading : undefined}>
                {typeof leading === 'string' ? undefined : leading}
              </EntityMark>
              <span className="mds-driver-approval-card-head-text">
                <span className="mds-driver-approval-card-name mds-type-title-section">{label}</span>
                {caption ? <span className="mds-driver-approval-card-region mds-type-caption">{caption}</span> : null}
              </span>
            </div>
            {details ? <Surface>{details}</Surface> : null}
            <ActionBar
              label={t('driverReview.approve')}
              onPress={approve}
              loading={state === 'sending'}
              caption={t('driverReview.reject')}
              onRetry={() => {
                onRetry?.();
                setMode('reject');
              }}
            />
          </div>
        ) : (
          <div key="reject" className="mds-driver-approval-card-reject">
            <FilterChips
              label={t('review.reject')}
              leading={items.reasons.map((reason) => ({ value: reason, label: reason }))}
              value={reasons as string[]}
              onChange={(next) => {
                setReasons(next);
                setError(false);
              }}
            />
            <TextArea
              label={t('decision.reason')}
              caption={error ? t('review.writeReason') : t('decision.reasonOptional')}
              value={text}
              state={error ? 'error' : 'idle'}
              onChange={(v) => {
                setText(v);
                if (v.trim()) setError(false);
              }}
            />
            <ActionBar
              label={t('review.sendRejection')}
              onPress={sendReject}
              loading={state === 'sending'}
            />
          </div>
        )}
      </div>
    </Sheet>
  );
}
