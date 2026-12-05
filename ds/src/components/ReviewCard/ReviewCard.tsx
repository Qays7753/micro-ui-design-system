/**
 * ReviewCard — one element's review after an interruption
 * (MANAGE-COMPONENTS-SPECS §2.9).
 *
 * - Open: a Surface — the header (the title `body-strong` with Money at
 *   its end when an amount arrives, the caption `caption` in
 *   text-secondary under it), then the button row: 2-3 secondary `sm`
 *   buttons of EQUAL width with 8 between — no primary, equal weight.
 * - Collapsed (the app passed `value`): a row-plain row inside the
 *   surface — the title `body` in text-secondary with the result
 *   `caption-strong` in text-primary at the end; with `onReopen` the row
 *   presses and reopens. NO badges, NO warning colors, NO counter (ق4).
 * - `saveState="sending"`: the chosen button rides the Button's own
 *   `loading` spinner and everything disables; `failed` re-enables with
 *   the ready error line under the row in caption-strong
 *   status-problem-fg. (The unified saveState/ح40 lands with MA3 —
 *   «يُكمَّل بعد الدمج»; the existing Button loading carries the visual.)
 * - Motion: the fold/open ح39 (its tokens land with the motion addendum —
 *   the swap is instantaneous until then); the buttons ح02.
 * - 200%: a label breaking past two lines turns the buttons into ONE
 *   full-width column with 8 between (a container query on the card).
 * - Screen reader: `role="group"` named by the title; after the fold the
 *   «<العنوان>، <النتيجة>» announcement rides aria-live polite; no count.
 */
import { t } from '../../i18n/ar';
import { Money } from '../Money/index';
import { Button } from '../Button/index';
import { FieldErrorIcon } from '../../icons';
import { usePress } from '../../lib/use-press';
import type { ReviewCardProps } from './ReviewCard.types';
import './ReviewCard.css';

export function ReviewCard({
  label,
  caption,
  amount,
  choices,
  value = null,
  resultLabel,
  onChoose,
  onReopen,
  saveState = 'idle',
  className,
  id,
  style,
  ref,
}: ReviewCardProps) {
  // The pressed paint only — the native click carries the reopen (one
  // activation path, no double fire).
  const { pressProps } = usePress({});
  const collapsed = value !== null;
  const sending = saveState === 'sending';
  return (
    <div
      ref={ref}
      id={id}
      style={style}
      className={['mds-review-card', className ?? ''].filter(Boolean).join(' ')}
    >
      <div className="mds-surface mds-review-card-surface" role="group" aria-label={label}>
        {collapsed ? (
          <div
            className={[
              'mds-review-card-collapsed',
              onReopen ? 'mds-review-card-collapsed--pressable' : '',
            ].join(' ')}
            role={onReopen ? 'button' : undefined}
            aria-label={[label, resultLabel].filter(Boolean).join(t('sr.listSeparator'))}
            aria-disabled={!onReopen || undefined}
            {...(onReopen ? pressProps : {})}
            onClick={onReopen}
          >
            <span className="mds-review-card-collapsed-label">{label}</span>
            <span className="mds-review-card-collapsed-result">{resultLabel}</span>
            <span className="mds-visually-hidden" aria-live="polite">
              {[label, resultLabel].filter(Boolean).join(t('sr.listSeparator'))}
            </span>
          </div>
        ) : (
          <>
            <div className="mds-review-card-header">
              <span className="mds-review-card-title">{label}</span>
              {amount ? (
                <Money value={amount.value} className="mds-review-card-amount" />
              ) : null}
            </div>
            {caption ? (
              <div className="mds-review-card-caption">{caption}</div>
            ) : null}
            <div className="mds-review-card-buttons" role="group">
              {choices.map((choice) => {
                const chosen = sending && choice.value === value;
                return (
                  <Button
                    data-ds-check="review-card"
                    key={choice.value}
                    variant="secondary"
                    size="sm"
                    data-ds-exempt=""
                    className="mds-review-card-button"
                    loading={chosen || undefined}
                    disabled={sending || undefined}
                    onPress={sending ? undefined : () => onChoose?.(choice.value)}
                  >
                    {choice.label}
                  </Button>
                );
              })}
            </div>
            {saveState === 'failed' ? (
              <div className="mds-review-card-error mds-field-error-row" role="alert">
                <FieldErrorIcon size={16} weight="bold" />
                <span className="mds-type-caption-strong">{t('manage.failedSave')}</span>
              </div>
            ) : null}
          </>
        )}
      </div>
    </div>
  );
}
