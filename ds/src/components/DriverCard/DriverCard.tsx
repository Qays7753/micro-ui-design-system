/**
 * DriverCard — the drivers-guide card, شكل نموذج 13-market ‏S07 حرفياً
 * (دليل السائقين انتقل إلى الثالث 27/12؛ DELIVERY 3.1 §2.1.1 أ9 قبله):
 *
 * - The ObjectCard shell: surface, radius.lg, no border, no shadow.
 * - The SQUARE photo (aspect-ratio 1 — نموذج .im) with the top corners
 *   radius.lg and the bottom 0; the space is reserved by the ratio.
 * - The favorite button OVER the photo: the 32 WHITE circle (نموذج .sv —
 *   surface fill) at inset 8, its 48 touch zone centered on it and
 *   extending into the photo; Heart Regular/Fill 20 in brand-text (نموذج
 *   18 — ليس مقاس رمز؛ أقرب مقاسات الرموز 20 يسري كحكم المنسق نفسه مع
 *   سهم 12→14); registered-with-project owners only, never opens the
 *   file. DIAGNOSIS-PHONE #39 (the repair round): the heart is drawn
 *   ONLY when onFavorite (or favorite — a read-only favorites list) is
 *   passed — a card without them carries NO heart at all (the guest's
 *   guide, DELIVERY 3.3 part 7: «ولا نجمة مفضلين»), and it stays fully
 *   pressable: the press opens the file.
 * - The content padded 12 on the three sides and 8 above (نموذج .tx:
 *   8px 12px 12px); the name label 14/20/500 clamped at TWO lines
 *   (نموذج .tx b — mds-clamp-2 المشترك); then the reputation line
 *   (Star Fill 14 text-primary + «4.8 (23)» caption secondary — سطر
 *   واحد كنص النموذج) — the new driver: the info badge instead; then
 *   the meta caption one line.
 * - routeHint: after space-8, the info StatusBadge «خط ثابت» + the
 *   caption «الثلاثاء 10:00 ص».
 * - isSelf: «أنت» (neutral badge) in the overlay's place; preview: no
 *   press/favorite/focus; loading: the skeleton photo box; failed: the
 *   letter fallback.
 */
import { useState } from 'react';
import { t } from '../../i18n/ar';
import { FavoriteIcon, RatingIcon, RouteIcon } from '../../icons';
import { IsolatedText } from '../../lib/isolate';
import { usePress } from '../../lib/use-press';
import { StatusBadge } from '../StatusBadge/index';
import type { DriverCardProps } from './DriverCard.types';
import './DriverCard.css';

export function DriverCard({
  name,
  photo,
  initial,
  rating,
  meta,
  routeHint,
  favorite = false,
  onFavorite,
  isSelf = false,
  preview = false,
  onPress,
  className,
  id,
  style,
  ref,
  ...rest
}: DriverCardProps) {
  const { isPressed, pressProps } = usePress({ onPress: () => onPress?.(), disabled: preview });
  const [photoState, setPhotoState] = useState<'loading' | 'loaded' | 'failed'>(
    photo ? 'loading' : 'failed'
  );

  const favoriteButton = (
    <button
      type="button"
      className={['mds-driver-card-favorite', favorite ? 'mds-driver-card-favorite--selected' : ''].filter(Boolean).join(' ')}
      aria-pressed={favorite}
      aria-label={t('driver.favoriteOf', { name })}
      onClick={(e) => {
        e.stopPropagation();
        onFavorite?.();
      }}
      {...(onFavorite ? {
        onPointerDown: (e) => e.stopPropagation(),
        onPointerUp: (e) => e.stopPropagation(),
      } : {})}
    >
      <FavoriteIcon size={20} weight={favorite ? 'fill' : 'regular'} aria-hidden="true" />
    </button>
  );

  return (
    <div
      ref={ref}
      id={id}
      style={style}
      className={[
        'mds-driver-card',
        isPressed ? 'mds-driver-card--pressed' : '',
        preview ? 'mds-driver-card--preview' : '',
        className,
      ].filter(Boolean).join(' ')}
      data-ds-check="driver-card"
      {...rest}
      {...pressProps}
    >
      <div className="mds-driver-card-photo" role={photo ? 'img' : undefined} aria-label={photo ? name : undefined}>
        {photo && photoState !== 'failed' ? (
          <img
            src={photo}
            alt=""
            draggable={false}
            className="mds-driver-card-photo-img"
            onLoad={() => setPhotoState('loaded')}
            onError={() => setPhotoState('failed')}
          />
        ) : initial ? (
          <span className="mds-driver-card-photo-initial mds-type-title-section" aria-hidden="true">
            {initial}
          </span>
        ) : null}
        {isSelf ? (
          <span className="mds-driver-card-self">
            <StatusBadge tone="neutral" label={t('driver.self')} />
          </span>
        ) : !preview && (onFavorite || favorite) ? (
          /* #39: no onFavorite (and no favorite) → no heart at all — never
             a dead focusable button. The card itself stays pressable. */
          favoriteButton
        ) : null}
      </div>
      <div className="mds-driver-card-content">
        <span className="mds-driver-card-name mds-type-label mds-clamp-2">{name}</span>
        <span className="mds-driver-card-reputation">
          {rating && 'isNew' in rating && rating.isNew ? (
            <StatusBadge tone="info" label={t('driver.newDriver')} />
          ) : rating && !('isNew' in rating) ? (
            <>
              <RatingIcon size={14} aria-hidden="true" />
              <span className="mds-driver-card-rating mds-type-caption">
                {rating.value} ({rating.count})
              </span>
            </>
          ) : null}
        </span>
        {meta ? <span className="mds-driver-card-meta mds-type-caption">{meta}</span> : null}
        {routeHint ? (
          <span className="mds-driver-card-route-hint">
            <StatusBadge tone="info" label={t('driver.fixedRoute')} icon={<RouteIcon size={14} weight="bold" aria-hidden="true" />} />
            {/* R3 (check 21): the route's time digits isolated LTR. */}
            <span className="mds-driver-card-route-time mds-type-caption">
              {IsolatedText({ text: `${routeHint.day} ${routeHint.time}` })}
            </span>
          </span>
        ) : null}
      </div>
    </div>
  );
}
