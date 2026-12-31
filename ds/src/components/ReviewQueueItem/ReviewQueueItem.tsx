/**
 * ReviewQueueItem — one item of the review queue (BATCH2-SPECS §6.1).
 *
 * - The ObjectRow anatomy at row-with-mark: mark 44 (the supplier or
 *   the driver — a string leading renders the letter mark from it, a
 *   node renders itself), title body-strong, caption «<النوع> ·
 *   <المرسِل>», and at the end the age caption in text-secondary with
 *   the dot-unread while unopened.
 * - The empty queue is the app's EmptyState (§6.1 item 4 — «لا شيء
 *   ينتظر المراجعة.», no button); the row never renders it.
 * - After the decision the app unmounts the row with motion.exit
 *   (§6.1 item 5) — the exit is the honest close.
 * - Screen reader (§6.1 item 7): «غير مقروء، طحين أبيض 50 كغ، عرض
 *   جديد · مخبز الأصيل للجملة، منذ 3 ساعة» — the unread word first,
 *   the row's pieces after, «،» between.
 */
import { t } from '../../i18n/ar';
import { ToneProblemIcon } from '../../icons';
import { ObjectRow } from '../ObjectRow/index';
import type { ReviewQueueItemProps } from './ReviewQueueItem.types';
import './ReviewQueueItem.css';

export function ReviewQueueItem({
  label,
  caption,
  age,
  unread = false,
  ageTone = 'neutral',
  leading,
  landed,
  onLandedEnd,
  presence,
  onPresenceEnd,
  onPress,
  disabled,
  className,
  id,
  style,
  ref,
  ...rest
}: ReviewQueueItemProps) {
  const aria = [
    unread ? t('sr.unread') : '',
    label,
    caption,
    age ? t('review.sinceAgo', { duration: age }) : '',
  ]
    .filter(Boolean)
    .join(t('sr.listSeparator'));

  return (
    <ObjectRow
      label={label}
      caption={caption}
      leading={leading}
      trailing={
        <span className="mds-review-queue-item-end">
          {age ? (
            <span
              className={[
                'mds-review-queue-item-age mds-type-caption',
                ageTone === 'problem' ? 'mds-review-queue-item-age--problem' : '',
              ].filter(Boolean).join(' ')}
            >
              {ageTone === 'problem' ? <ToneProblemIcon size={16} /> : null}
              {t('review.sinceAgo', { duration: age })}
            </span>
          ) : null}
          {unread ? <span className="mds-review-queue-item-dot" aria-hidden="true" /> : null}
        </span>
      }
      onPress={onPress}
      disabled={disabled}
      landed={landed}
      onLandedEnd={onLandedEnd}
      presence={presence}
      onPresenceEnd={onPresenceEnd}
      className={['mds-review-queue-item', unread ? 'mds-review-queue-item--unread' : '', className]
        .filter(Boolean)
        .join(' ')}
      id={id}
      style={style}
      ref={ref}
      data-ds-check="review-queue-item"
      aria-label={aria}
      {...rest}
    />
  );
}
