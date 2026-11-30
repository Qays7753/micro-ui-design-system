/**
 * DecisionCard — the reviewer's decision on a listing (BATCH2-SPECS §6.2).
 *
 * - Sheet 92%: the preview node (the app's ListingCard + PriceTierTable,
 *   exactly as the shopper will see it), the «قبل الاعتماد» Surface of
 *   checkable row-plain rows (role=checkbox, the selected icon 20 at the
 *   end — §6.2 item 7), and the ActionBar.
 * - ق1: «اعتمد العرض» stays disabled until EVERY item is checked, with
 *   the reason «أشّر على كل البنود أولاً.» above the bar, bound to the
 *   primary button through aria-describedby.
 * - «ارفض العرض» swaps the CONTENT (motion.fade, no third sheet) to the
 *   reject form: FilterChips (multi) of ready reasons + the TextArea
 *   «سبب الرفض» (required when no chip is chosen — ق2 shows the error)
 *   + «أرسل الرفض».
 */
import { useId, useState } from 'react';
import { t } from '../../i18n/ar';
import { SelectedIcon } from '../../icons';
import { ActionBar } from '../ActionBar/index';
import { FilterChips } from '../FilterChips/index';
import { Section } from '../Section/index';
import { Sheet } from '../Sheet/index';
import { Surface } from '../Surface/index';
import { TextArea } from '../TextArea/index';
import type { DecisionCardProps } from './DecisionCard.types';
import './DecisionCard.css';

export function DecisionCard({
  items,
  preview,
  state = 'idle',
  onDismiss,
  onRetry,
  onChange,
  className,
  id,
  style,
  ref,
  ...rest
}: DecisionCardProps) {
  const [checked, setChecked] = useState<readonly boolean[]>(() => items.checks.map(() => false));
  const [mode, setMode] = useState<'review' | 'reject'>('review');
  const [reasons, setReasons] = useState<readonly string[]>([]);
  const [text, setText] = useState('');
  const [error, setError] = useState(false);
  const reasonId = useId();

  const allChecked = checked.length > 0 && checked.every(Boolean);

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
      label={t('decision.title')}
      onDismiss={onDismiss}
      className={className}
      id={id}
      style={style}
      ref={ref}
      data-ds-check="decision-card"
      {...rest}
    >
      <div className="mds-sheet-body">
        {mode === 'review' ? (
          <div key="review" className="mds-decision-card-review">
            {preview ? <div className="mds-decision-card-preview">{preview}</div> : null}
            <Section label={t('decision.before')}>
              <Surface>
                {items.checks.map((line, i) => (
                  <button
                    key={line}
                    type="button"
                    role="checkbox"
                    aria-checked={checked[i] ?? false}
                    className="mds-decision-card-check"
                    onClick={() => {
                      setChecked((prev) => prev.map((v, j) => (j === i ? !v : v)));
                    }}
                  >
                    <span className="mds-decision-card-check-label mds-type-body">{line}</span>
                    {checked[i] ? (
                      <span className="mds-decision-card-check-icon" aria-hidden="true">
                        <SelectedIcon size={20} />
                      </span>
                    ) : null}
                  </button>
                ))}
              </Surface>
            </Section>
            {!allChecked ? (
              <span id={reasonId} className="mds-decision-card-reason mds-type-caption">
                {t('review.tickAllFirst')}
              </span>
            ) : null}
            <ActionBar
              label={t('review.approve')}
              onPress={approve}
              disabled={!allChecked}
              loading={state === 'sending'}
              describedBy={allChecked ? undefined : reasonId}
              caption={t('review.reject')}
              onRetry={() => {
                onRetry?.();
                setMode('reject');
              }}
            />
          </div>
        ) : (
          <div key="reject" className="mds-decision-card-reject">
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
