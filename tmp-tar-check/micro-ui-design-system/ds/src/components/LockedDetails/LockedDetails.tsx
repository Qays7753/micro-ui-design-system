/**
 * LockedDetails.tsx — the locked details block (BATCH2-SPECS §1.20).
 *
 * - For the UNSIGNED visitor, in place of the price, the tiers, and
 *   the contact. NEVER for project permissions (PermissionNotice).
 * - The full form (`md`, the details): the skeleton rectangles in the
 *   shapes of what will appear — a price line 160×32, or three table
 *   rows, or two buttons — STATIC, no pulse (the skeleton here is not
 *   a loading state); over them the `locked` icon 20 in
 *   text-secondary, then 8, then the `body` sentence in text-primary,
 *   then `layout.empty-state-gap`, then the GoogleSignInSlot (§1.25).
 * - The compact form (`sm`, in ListingCard): the price-line shape and
 *   the locked icon 16 only — no sentence, no button.
 * - Screen reader (§1.20-7): the full form reads «السعر وطرق التواصل
 *   تظهر بعد تسجيل الدخول»; the compact «السعر يظهر بعد تسجيل
 *   الدخول».
 * - Motion (§1.20-5): after sign-in the app replaces the block with
 *   the real content at motion.fade — the component itself is static.
 * - 200% (§1.20-6): the sentence breaks. 320: the container's width.
 */
import { GoogleSignInSlot } from '../GoogleSignInSlot/index';
import { LockedIcon } from '../../icons';
import { t } from '../../i18n/ar';
import type { LockedDetailsProps } from './LockedDetails.types';
import './LockedDetails.css';

export function LockedDetails({
  size = 'md',
  className,
  id,
  style,
  ref,
  ...rest
}: LockedDetailsProps) {
  const classes = [
    'mds-locked',
    size === 'sm' ? 'mds-locked--sm' : 'mds-locked--md',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  // §1.20-2, the compact form (in ListingCard): the price-line shape
  // and the locked icon 16 only — the block carries its own sr name.
  if (size === 'sm') {
    return (
      <div
        ref={ref}
        id={id}
        style={style}
        className={classes}
        role="img"
        aria-label={t('lockedDetails.srCompact')}
        data-ds-check="locked-details"
        {...rest}
      >
        <span className="mds-locked-shape mds-locked-shape--price" aria-hidden="true" />
        <LockedIcon size={16} className="mds-locked-icon" />
      </div>
    );
  }

  // §1.20-2, the full form (in the details): the static shapes, the
  // icon 20 over them, the sentence, then the GoogleSignInSlot.
  return (
    <div
      ref={ref}
      id={id}
      style={style}
      className={classes}
      data-ds-check="locked-details"
      {...rest}
    >
      <div className="mds-locked-shapes" aria-hidden="true">
        {/* §1.20-2's own list: a price line, three table rows, or two
            buttons — the app composes its real shapes; the component
            carries the spec's canonical trio so the block always shows
            what the visitor is missing. */}
        <span className="mds-locked-shape mds-locked-shape--price" />
        <span className="mds-locked-shape mds-locked-shape--row" />
        <span className="mds-locked-shape mds-locked-shape--row" />
        <span className="mds-locked-shape mds-locked-shape--row" />
        <span className="mds-locked-buttons">
          <span className="mds-locked-shape mds-locked-shape--button" />
          <span className="mds-locked-shape mds-locked-shape--button" />
        </span>
      </div>
      <div className="mds-locked-over">
        <LockedIcon size={20} className="mds-locked-icon" />
        <p className="mds-locked-sentence">{t('lockedDetails.sentence')}</p>
        {/* §1.20-7: the screen reader carries its own sentence — the
            state, not the call to action. */}
        <span className="mds-visually-hidden">{t('lockedDetails.srFull')}</span>
        <div className="mds-locked-slot">
          <GoogleSignInSlot />
        </div>
      </div>
    </div>
  );
}
