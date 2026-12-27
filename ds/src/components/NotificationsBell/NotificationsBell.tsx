/**
 * NotificationsBell.tsx — الجرس بمربعه وعدده وحركته.
 *
 * - العدد من 1 إلى 9، ثم «9+». وعند الصفر يصغر ويختفي.
 * - إشعار جديد: الجرس يهتز مرة، من 14 درجة وينقص.
 */
import { useState } from 'react';
import { KitGlyph, names } from '../../lib/notification-kit/index';
import type { NotificationsBellProps } from './NotificationsBell.types';
import './NotificationsBell.css';

export function NotificationsBell({
  count,
  label,
  arrivalKey,
  onPress,
  className,
  ref,
  ...rest
}: NotificationsBellProps) {
  // العدد الأخير يبقى مكتوباً وهو يختفي.
  const [lastCount, setLastCount] = useState(count);
  if (count > 0 && count !== lastCount) setLastCount(count);

  // كم مرة تغيّر المفتاح: كل مرة تعيد رسم الجرس، فتبدأ الهزة من أولها.
  const [arrival, setArrival] = useState({ key: arrivalKey, times: 0 });
  if (arrival.key !== arrivalKey) setArrival({ key: arrivalKey, times: arrival.times + 1 });

  return (
    <button
      {...rest}
      ref={ref}
      type="button"
      className={names('mds-notifications-bell', count > 0 && 'mds-notifications-bell--new', className)}
      aria-label={label}
      onClick={onPress}
    >
      <span className="mds-notifications-bell-tile" aria-hidden="true">
        <span
          key={arrival.times}
          className={names('mds-notifications-bell-swing', arrival.times > 0 && 'mds-notifications-bell-swing--on')}
        >
          <KitGlyph name="bell" className="mds-notifications-bell-icon" />
        </span>
        <span className="mds-notifications-bell-count" dir="ltr">{lastCount > 9 ? '9+' : lastCount}</span>
      </span>
    </button>
  );
}
