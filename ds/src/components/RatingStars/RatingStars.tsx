/**
 * RatingStars — DELIVERY 3.1 §2.1.4 (أ7).
 *
 * - input: a radiogroup named «التقييم» — five 48×48 buttons, the 32
 *   rating star centered in each; star 1 at the START (the right in
 *   RTL — ق1), the chosen and everything before it Star Fill
 *   text-primary, the rest Star Regular border-field (ق2: 3:1 contrast
 *   on surface). Press draws the 48 surface-pressed circle (IconButton's
 *   pattern); no disabled state (the sheet is open or gone).
 * - display: five 14 icons, badge-icon-gap apart — Fill for filled,
 *   Bold for empty, no buttons; «4 من 5» on the screen reader.
 * - The word: label-strong text-primary after space-8; its place is
 *   EMPTY (kept, announced) when value is unset.
 */
import { t } from '../../i18n/ar';
import { RatingIcon } from '../../icons';
import { usePress } from '../../lib/use-press';
import type { RatingStarsLabels, RatingStarsProps } from './RatingStars.types';
import './RatingStars.css';

function labelOf(labels: RatingStarsLabels, n: number): string {
  return labels[`w${n}` as keyof RatingStarsLabels] ?? '';
}

const DEFAULT_LABELS: RatingStarsLabels = {
  w1: t('rating.w1'),
  w2: t('rating.w2'),
  w3: t('rating.w3'),
  w4: t('rating.w4'),
  w5: t('rating.w5'),
};

export function RatingStars({
  mode = 'display',
  value = 0,
  onChange,
  labels = DEFAULT_LABELS,
  className,
  id,
  style,
  ref,
  ...rest
}: RatingStarsProps) {
  const { isPressed, pressProps } = usePress({ onPress: () => {}, disabled: false });
  const stars = [1, 2, 3, 4, 5];

  if (mode === 'display') {
    return (
      <div
        ref={ref}
        id={id}
        style={style}
        className={['mds-rating-stars', 'mds-rating-stars--display', className].filter(Boolean).join(' ')}
        data-ds-check="rating-stars"
        role="img"
        aria-label={t('rating.displayOf', { value: String(value) })}
        {...rest}
      >
        {stars.map((n) => (
          <RatingIcon key={n} size={14} weight={n <= value ? 'fill' : 'bold'} aria-hidden="true" />
        ))}
      </div>
    );
  }

  const word = value >= 1 && value <= 5 ? labelOf(labels, value) : '';

  return (
    <div
      ref={ref}
      id={id}
      style={style}
      className={['mds-rating-stars', 'mds-rating-stars--input', className].filter(Boolean).join(' ')}
      data-ds-check="rating-stars"
      role="radiogroup"
      aria-label={t('rating.groupName')}
      {...rest}
    >
      <div className="mds-rating-stars-row">
        {stars.map((n) => {
          const filled = n <= value;
          return (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={value === n}
              className={['mds-rating-stars-star', isPressed ? 'mds-rating-stars-star--pressed' : ''].filter(Boolean).join(' ')}
              aria-label={t('rating.starOf', { value: String(n), label: labelOf(labels, n) })}
              onClick={() => onChange?.(n)}
              {...pressProps}
            >
              <RatingIcon
                size={32}
                weight={filled ? 'fill' : 'regular'}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>
      <span className="mds-rating-stars-word mds-type-label-strong" role="status">{word || '\u200f'}</span>
    </div>
  );
}
