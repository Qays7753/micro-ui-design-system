/**
 * RouteLine — DELIVERY 3.1 §2.1.2 (أ8) + د1.
 *
 * - full: the 20 column at the START (the dots 12, the 2 track line),
   row-gap 12 between the column and the text; each stop's block:
   title body-strong, address caption (≤3 lines), contactLabel line,
   the contact options (ContactBar at the driver side, an IconButton
   call at the owner side — replaced by `contact` when passed); the
   maps link (driver only, space-8 under the block). Between the two
   stops: route-stop-gap 20.
 * - progress: before = the pickup ring border-field with surface
   inside, the delivery ring border.draft; carrying = pickup filled
   brand-anchor, the line brand-anchor, delivery ring; delivered =
   both filled. tone problem = the carrying row's delivery ring turns
   problem-fg.
 * - compact (2.2.12): ONE label line text-primary, both sides
   ellipsized half the line minus the arrow; the arrow is the TEXT
   «←» (U+2190 — never an icon).
 * - provinces: one body line («عمّان ← الزرقاء، المفرق») — no dots,
   no line, no contact.
 * - fullDay: one track-dot filled text-primary + the day label.
 * - The maps link: د1 — when mapLocation is passed the link opens THE
   POINT (maps place api), otherwise 3.1's encoded search query.
 * - The component itself never presses; the contact links and the
   maps link are the interactive elements.
 */
import { t } from '../../i18n/ar';
import { ContactBar } from '../ContactBar/index';
import type { RouteLineProps, RouteStop } from './RouteLine.types';
import './RouteLine.css';

const MAPS_SEARCH = 'https://www.google.com/maps/search/?api=1&query=';
const MAPS_POINT = 'https://www.google.com/maps/search/?api=1&query=';

function stopOf(from: RouteStop | string): RouteStop {
  return typeof from === 'string' ? { title: from } : from;
}

function stopTitle(stop: RouteStop | string | undefined): string {
  return stop ? stopOf(stop).title : '';
}

/** د1's link: the precise point (lat,lng) when passed; the encoded
 *  textual query otherwise. */
export function mapsHref(stop: RouteStop): string {
  if (stop.mapLocation) {
    const { lat, lng } = stop.mapLocation;
    return `${MAPS_POINT}${lat},${lng}`;
  }
  return `${MAPS_SEARCH}${encodeURIComponent(stop.mapQuery || stop.title)}`;
}

export function RouteLine({
  variant = 'full',
  from,
  to,
  progress = 'before',
  tone,
  driver = false,
  fullDayLabel,
  className,
  id,
  style,
  ref,
  ...rest
}: RouteLineProps) {
  const fromStop = stopOf(from);
  const toStop = to ? stopOf(to) : undefined;

  if (variant === 'fullDay') {
    return (
      <div
        ref={ref} id={id} style={style}
        className={['mds-route-line', 'mds-route-line--fullday', className].filter(Boolean).join(' ')}
        data-ds-check="route-line"
        {...rest}
      >
        <span className="mds-route-line-dot mds-route-line-dot--filled" aria-hidden="true" />
        <span className="mds-route-line-fullday-label mds-type-body">{fullDayLabel || t('route.fullDay')}</span>
      </div>
    );
  }

  if (variant === 'provinces') {
    return (
      <div
        ref={ref} id={id} style={style}
        className={['mds-route-line', 'mds-route-line--provinces', className].filter(Boolean).join(' ')}
        data-ds-check="route-line"
        {...rest}
      >
        <span className="mds-route-line-provinces mds-type-body">
          <span className="mds-route-line-province-from mds-one-line">{stopTitle(from)}</span>
          <span className="mds-route-line-arrow" aria-hidden="true">←</span>
          <span className="mds-route-line-province-to mds-one-line">{stopTitle(to)}</span>
        </span>
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div
        ref={ref} id={id} style={style}
        className={['mds-route-line', 'mds-route-line--compact', className].filter(Boolean).join(' ')}
        data-ds-check="route-line"
        {...rest}
      >
        <span className="mds-route-line-compact mds-type-label">
          <span className="mds-route-line-side">{stopTitle(from)}</span>
          <span className="mds-route-line-arrow" aria-hidden="true">←</span>
          <span className="mds-route-line-side">{stopTitle(to)}</span>
        </span>
        <span className="mds-visually-hidden">
          {`${t('route.srFrom')} ${stopTitle(from)} ${t('route.srTo')} ${stopTitle(to)}`}
        </span>
      </div>
    );
  }

  // full — the column + the two stop blocks.
  const problem = tone === 'problem';
  const pickupFilled = progress === 'carrying' || progress === 'delivered';
  const deliveryFilled = progress === 'delivered';
  const deliveryRing = progress === 'before'
    ? 'mds-route-line-dot--ring-draft'
    : problem ? 'mds-route-line-dot--ring-problem' : 'mds-route-line-dot--ring-draft';

  const SEP = t('common.comma');
  const sr = [
    `${t('route.srFrom')} ${fromStop.title}${fromStop.address ? `${SEP} ${fromStop.address}` : ''}`,
    toStop ? `${t('route.srTo')} ${toStop.title}${toStop.address ? `${SEP} ${toStop.address}` : ''}` : '',
    t(progress === 'before' ? 'route.srBefore' : progress === 'carrying' ? 'route.srCarrying' : 'route.srDelivered'),
  ].filter(Boolean).join(SEP);

  const stopBlock = (stop: RouteStop, isDelivery: boolean) => (
    <div className="mds-route-line-stop">
      <span className="mds-route-line-stop-title mds-type-body-strong">{stop.title}</span>
      {stop.address ? <span className="mds-route-line-stop-address mds-type-caption">{stop.address}</span> : null}
      {stop.contactLabel ? (
        <span className="mds-route-line-stop-contact-label mds-type-caption">{stop.contactLabel}</span>
      ) : null}
      {stop.contact && stop.phone && stop.name ? (
        <ContactBar value={stop.phone} label={stop.name} {...stop.contact} />
      ) : null}
      {driver && (stop.mapQuery || stop.mapLocation) ? (
        <a
          className="mds-route-line-maps mds-type-caption"
          href={mapsHref(stop)}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t('route.openMaps', { area: stop.title })}
        </a>
      ) : null}
      {isDelivery ? null : null}
    </div>
  );

  return (
    <div
      ref={ref} id={id} style={style}
      className={['mds-route-line', 'mds-route-line--full', className].filter(Boolean).join(' ')}
      data-ds-check="route-line"
      {...rest}
    >
      <span className="mds-visually-hidden">{sr}</span>
      <div className="mds-route-line-body">
        <div className="mds-route-line-column" aria-hidden="true">
          <span
            className={[
              'mds-route-line-dot',
              pickupFilled ? 'mds-route-line-dot--filled' : 'mds-route-line-dot--ring',
            ].filter(Boolean).join(' ')}
          />
          <span
            className={[
              'mds-route-line-track',
              pickupFilled ? 'mds-route-line-track--active' : '',
            ].filter(Boolean).join(' ')}
          />
          {toStop ? (
            <span
              className={[
                'mds-route-line-dot',
                deliveryFilled ? 'mds-route-line-dot--filled' : deliveryRing,
              ].filter(Boolean).join(' ')}
            />
          ) : null}
        </div>
        <div className="mds-route-line-stops">
          {stopBlock(fromStop, false)}
          {toStop ? stopBlock(toStop, true) : null}
        </div>
      </div>
    </div>
  );
}
