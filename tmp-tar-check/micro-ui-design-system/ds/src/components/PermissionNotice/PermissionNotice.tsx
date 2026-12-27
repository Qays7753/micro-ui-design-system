/**
 * PermissionNotice.tsx — the permission notice (BATCH2-SPECS §1.22).
 *
 * - A Well carrying the `locked` icon 20 in text-secondary, then 8, then
 *   the `body` sentence in text-secondary — no button, no danger color
 *   (criterion 1), one state, no motion.
 * - The Well IS the anatomy (§1.22-2): the app guarantees it a Surface
 *   ancestor — when the notice stands where no Surface surrounds it, the
 *   app wraps it in one (the spec's own parenthetical «أو على surface
 *   إن لم يكن داخل سطح» rides as the app's composition rule, the
 *   KeyValueList precedent of 23.21's allow-list).
 * - Screen reader (§1.22-7): the sentence reads as plain text — no
 *   announcement role, no live region.
 * - 200%: the sentence breaks; 320: the container's width.
 */
import { LockedIcon } from '../../icons';
import { t } from '../../i18n/ar';
import type { PermissionNoticeProps } from './PermissionNotice.types';
import './PermissionNotice.css';

export function PermissionNotice({
  label,
  leading,
  className,
  id,
  style,
  ref,
  ...rest
}: PermissionNoticeProps) {
  return (
    <div
      ref={ref}
      id={id}
      style={style}
      className={['mds-permission', className].filter(Boolean).join(' ')}
      data-ds-check="permission-notice"
      {...rest}
    >
      <span className="mds-permission-icon" aria-hidden="true">
        {leading ?? <LockedIcon size={20} />}
      </span>
      <p className="mds-permission-sentence">{label ?? t('permissionNotice.sentence')}</p>
    </div>
  );
}
