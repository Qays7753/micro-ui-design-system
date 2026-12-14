/**
 * DriverJobCard — one task at the driver (BATCH2-SPECS §4.8).
 *
 * - The «إلى <المنطقة>» title-section heading, then 8: LocationSlot
 *   «من» and «إلى», then surface-to-surface: the ContactBar to the
 *   owner (driver density), then 16: JobTrack, then 16: the stage area —
 *   quoting: the app's AmountField «سعرك» + its ONE primary «أرسل
 *   العرض»; active: EvidenceSlot (if required) then the app's
 *   slide-to-confirm; blocked: the secondary «لم أستطع التسليم»;
 *   awaiting-owner: the IssueProposalCard driver copy instead (§4.8
 *   item 4). ق2: at most one primary-or-slide element shows.
 * - ق1: every touch target ≥ touch-driver (CSS floors).
 * - Screen reader: the title is a real heading; stage changes announce
 *   politely (the app's live region, 23.17).
 */
import { t } from '../../i18n/ar';
import { ContactBar } from '../ContactBar/index';
import { JobTrack } from '../JobTrack/index';
import { LocationSlot } from '../LocationSlot/index';
import { Skeleton } from '../Skeleton/index';
import { rowMotionAnimationEnd, rowMotionAttrs, useRowLandedEnd } from '../../motion/row-motion';
import type { DriverJobCardProps } from './DriverJobCard.types';
import './DriverJobCard.css';

export function DriverJobCard({
  label,
  origin,
  destination,
  owner,
  phone,
  items,
  value,
  stage = 'active',
  evidence = false,
  action,
  quote,
  proposal,
  state = 'idle',
  landed,
  onLandedEnd,
  presence,
  onPresenceEnd,
  className,
  id,
  style,
  ref,
  ...rest
}: DriverJobCardProps) {
  // ح26 (A10): the ladder's landing light (the addendum §2.2) — the
  // timer owns onLandedEnd at hold+fade exactly (ق1).
  useRowLandedEnd(landed, onLandedEnd);
  const loading = state === 'loading';

  if (loading) {
    return (
      <div className="mds-driver-job mds-driver-job--loading" aria-busy="true" id={id} style={style} ref={ref} {...rest}>
        <span><Skeleton variant="body" /></span>
        <span><Skeleton variant="caption" /></span>
        <span><Skeleton variant="body" /></span>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      id={id}
      style={style}
      className={['mds-driver-job', className].filter(Boolean).join(' ')}
      data-ds-check="driver-job-card"
      {...rowMotionAttrs({ id, landed, presence })}
      onAnimationEnd={rowMotionAnimationEnd(onPresenceEnd)}
      {...rest}
    >
      <h3 className="mds-driver-job-title">{`${t('delivery.to')} ${label}`}</h3>
      <LocationSlot label={t('delivery.fromWord')} value={origin} />
      <LocationSlot label={t('delivery.to')} value={destination} />
      <ContactBar value={phone} label={owner} density="large" />
      <JobTrack items={items} value={value} />
      {stage === 'awaiting-owner' && proposal ? (
        <div className="mds-driver-job-action">{proposal}</div>
      ) : (
        <div className="mds-driver-job-action">
          {stage === 'quoting' ? quote : null}
          {/* §4.8 item 2: active with a required proof shows the evidence
              slot BEFORE the slide — the app passes it through `evidence`. */}
          {stage === 'active' && evidence ? evidence : null}
          {action /* active: the slide; blocked: the report button — the app's nodes */}
        </div>
      )}
    </div>
  );
}
