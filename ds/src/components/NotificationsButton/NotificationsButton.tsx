/**
 * NotificationsButton — الجرس في الشريط العلوي (D9: «عدد على مربع أبيض»).
 *
 * - مربع أبيض 40 داخل منطقة لمس 48، وجرس 22 (micro-r4/1-notifications §2
 *   «الشكل: كما هو: مربع 40، وجرس 22»).
 * - العدد: دائرة 18 ثابتة بلون `brand-anchor` ورقم أبيض، من 1 إلى 9 ثم
 *   «9+». مقاسها بالبكسل من الرموز فلا تكبر مع الخط، ولا تصل إلى الشعار
 *   المجاور على خط 200%.
 * - الصفر: لا عدد، والاسم المقروء «الإشعارات» وحده.
 *
 * جولة الإصلاح 31/12/2026 (ROUND-FIX القسم 7، البند 7): الشكل المعتمد
 * انتقل إلى هذا المكوّن لأنه المستعمل؛ وكانت هنا نقطة 8 بلا رقم
 * (‏23.24(2)) والمحاكي يركّب الجرس بيده. المكوّن `NotificationsBell`
 * (المنقول حرفياً من النموذج، بحركة وصول الإشعار) يبقى كما هو بلا
 * استعمال.
 */
import { usePress } from '../../lib/use-press';
import { NotificationsIcon } from '../../icons';
import { t } from '../../i18n/ar';
import { pluralAr } from '../../i18n/plural';
import { pluralNouns } from '../../i18n/ar';
import type { NotificationsButtonProps } from './NotificationsButton.types';
import './NotificationsButton.css';

/** فوق هذا العدد يُكتب «9+» (micro-r4/1 §2: من 1 إلى 9، ثم «9+»). */
const COUNT_MAX = 9;

export function NotificationsButton({
  value = 0,
  label,
  onPress,
  className,
  id,
  style,
  ref,
  ...rest
}: NotificationsButtonProps) {
  const { isPressed, pressProps } = usePress({ onPress });

  // 23.17: the count rides the name only when there IS something new;
  // at 0 the name stays plain «الإشعارات».
  const counted = pluralAr(value, pluralNouns.unread);
  const name = label ?? (value > 0 ? t('sr.notificationsCount', { counted }) : t('sr.notifications'));

  const classes = [
    'mds-notifications-button',
    isPressed ? 'mds-notifications-button--pressed' : '',
    value > 0 ? 'mds-notifications-button--unread' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      ref={ref}
      id={id}
      style={style}
      type="button"
      className={classes}
      aria-label={name}
      data-ds-check="notifications-button"
      {...rest}
      {...pressProps}
    >
      <span className="mds-notifications-button-tile" aria-hidden="true">
        <NotificationsIcon size={22} className="mds-notifications-button-icon" />
        {value > 0 ? (
          /* البند 253 (13.20): العداد dir="ltr" لأرقامه، والصندوق المطلق
             يحلّ inset-inline-* على اتجاهه هو، فبدايته هنا حافة اليسار —
             موضع النموذج (زاوية المربع العليا اليسرى). */
          <span className="mds-notifications-button-count" dir="ltr">
            {value > COUNT_MAX ? `${COUNT_MAX}+` : value}
          </span>
        ) : null}
      </span>
    </button>
  );
}
