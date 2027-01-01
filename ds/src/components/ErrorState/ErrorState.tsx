/**
 * ErrorState.tsx — the fetch-failure state (BATCH2-SPECS §1.21).
 *
 * - WITHOUT previous data (no `caption`): in the content's place, shaped
 *   like the LIVE EmptyState (1.7 ت9 removed the centering template-tell,
 *   so the block reads from the start edge on its surface) — the
 *   `offline`/`danger` icon 24 in text-secondary, empty-state-gap, the
 *   body sentence, empty-state-gap, then the secondary «أعد المحاولة»
 *   with the retry icon. NO danger color anywhere (criterion 2).
 * - WITH previous data (`caption` present): the data STAYS (criterion 1)
 *   and only the neutral InlineBanner renders above it —
 *   «تعذّر التحديث · آخر تحديث 10:42 ص» with the «أعد المحاولة» action.
 * - Screen reader (§1.21-7): the standalone sentence announces politely;
 *   the banner rides InlineBanner's own polite role=status.
 * - Motion: the block appears with motion.fade (§1.21-5). 200%: the
 *   sentence breaks; 320: the content max 280.
 */
import { Button } from '../Button/index';
import { InlineBanner } from '../InlineBanner/index';
import { OfflineIcon, RetryIcon } from '../../icons';
import { t } from '../../i18n/ar';
import type { ErrorStateProps } from './ErrorState.types';
import './ErrorState.css';

export function ErrorState({
  label,
  caption,
  leading,
  onRetry,
  state = 'idle',
  className,
  id,
  style,
  ref,
  ...rest
}: ErrorStateProps) {
  const classes = ['mds-error', className].filter(Boolean).join(' ');

  // §1.21-2, with previous data: the banner alone — the data stays (ق1).
  if (caption !== undefined) {
    return (
      <div
        ref={ref}
        id={id}
        style={style}
        className={classes}
        data-ds-check="error-state"
        {...rest}
      >
        <InlineBanner
          /* §1.21-2 «بنبرة neutral»: the neutral color pair rides the
             banner's `locked` tone (the offline pair is problem-colored). */
          tone="locked"
          /* R1/14 (lib-review الدفعة 1، البند 14) والبند 349: الأيقونة
             أيقونة الاتصال كما في الحالة الأخرى للمكوّن نفسه — لا القفل،
             فيظن المستخدم أنه ممنوع. الزوج المحايد يبقى من النغمة. */
          leading={<OfflineIcon />}
          label={`${t('errorState.updateFailed')} · ${caption}`}
          trailing={
            onRetry ? (
              <Button
                variant="text"
                size="sm"
                loading={state === 'loading'}
                /* The banner's own height is the touch zone; the sm text
                   button's visual is 44 (23.3) — the documented exemption
                   pattern of Button sm inside its 48 row. The marker is
                   unconditional: the loading spinner swaps the label, not
                   the geometry, and a state-conditional marker let the
                   scan's loading window strip the documented exemption
                   (ds-small-screen counted a phantom violation). */
                data-ds-exempt=""
                onPress={onRetry}
              >
                {t('errorState.retry')}
              </Button>
            ) : undefined
          }
        />
      </div>
    );
  }

  // §1.21-2, without previous data: the standalone block in the content's
  // place — polite for the screen reader (§1.21-7).
  return (
    <div
      ref={ref}
      id={id}
      style={style}
      className={classes}
      role="status"
      aria-live="polite"
      data-ds-check="error-state"
      {...rest}
    >
      <span className="mds-error-icon" aria-hidden="true">
        {leading ?? <OfflineIcon size={24} />}
      </span>
      <p className="mds-error-sentence">{label ?? t('errorState.offline')}</p>
      {onRetry ? (
        <div className="mds-error-action">
          {/* The error block (icon + sentence + action) is the retry's 48
              touch zone (23.3); the documented Button-sm exemption pattern
              rides here too so no transient demo state can strip it. */}
          <Button
            variant="secondary"
            data-ds-exempt=""
            leading={<RetryIcon size={20} />}
            loading={state === 'loading'}
            onPress={onRetry}
          >
            {t('errorState.retry')}
          </Button>
        </div>
      ) : null}
    </div>
  );
}
