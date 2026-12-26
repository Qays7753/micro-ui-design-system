/**
 * NotificationsButton — the bell (BRIEF 9.1, 23.23, 23.24(2)).
 *
 * The 8px `brand-anchor` unread dot with its 2px ring of the bar's own
 * background, in the corner FARTHEST from the icon's center (23.24(2));
 * the count rides the accessible name alone — the reader hears
 * «الإشعارات، 3 غير مقروءة» (the dot's unread plural).
 *
 * micro-r4/1-notifications §2 (دفعة 0.21.0) — the bell tile with the
 * count circle and the one-swing arrival — moved to its OWN component
 * `NotificationsBell` (micro-r5/2-notifications-search، القرار 91:
 * النسخ أولاً); the `count` variant was deleted from here with it.
 */
import { usePress } from '../../lib/use-press';
import { NotificationsIcon } from '../../icons';
import { t } from '../../i18n/ar';
import { pluralAr } from '../../i18n/plural';
import { pluralNouns } from '../../i18n/ar';
import type { NotificationsButtonProps } from './NotificationsButton.types';
import './NotificationsButton.css';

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
  // at 0 the dot hides and the name stays plain «الإشعارات».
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
      <NotificationsIcon />
      {value > 0 ? <span className="mds-notifications-dot" aria-hidden="true" /> : null}
    </button>
  );
}
