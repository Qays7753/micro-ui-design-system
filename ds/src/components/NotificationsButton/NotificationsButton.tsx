/**
 * NotificationsButton — the bell (BRIEF 9.1, 23.23, 23.24(2) +
 * micro-r4/1-notifications §2, batch 0.21.0).
 *
 * - `variant="dot"` (default, unchanged): the 8px `brand-anchor` dot
 *   with its 2px ring of the bar's own background, in the corner
 *   FARTHEST from the icon's center (23.24(2)); the count rides the
 *   accessible name alone.
 * - `variant="count"`† (§2): the 40 tile inside the 48 touch (the bar's
 *   own IconButton pattern — «الشكل كما هو: مربع 40، وجرس 22»), the
 *   count circle 18 `brand-anchor` with a white number — from 1 to 9,
 *   then «9+» — and the bell swings ONCE when a notification arrives
 *   (`motion.bell-swing` 480, from 14° decreasing). The count is what
 *   arrived since the notifications were LAST OPENED — the app clears it
 *   at open, even without presses (§2: «عدد لا يختفي يتعلم الناس
 *   تجاهله»); what still waits rides «يحتاجك».
 * - The reader (23.17): «الإشعارات، 3 جديدة» — the plural of the
 *   notifications batch's own words.
 */
import { useEffect, useRef } from 'react';
import { usePress } from '../../lib/use-press';
import { NotificationsIcon } from '../../icons';
import { t } from '../../i18n/ar';
import { pluralAr } from '../../i18n/plural';
import { pluralNouns } from '../../i18n/ar';
import { getToken } from '../../tokens/tokens';
import type { NotificationsButtonProps } from './NotificationsButton.types';
import './NotificationsButton.css';

export function NotificationsButton({
  value = 0,
  variant = 'dot',
  label,
  onPress,
  className,
  id,
  style,
  ref,
  ...rest
}: NotificationsButtonProps) {
  const { isPressed, pressProps } = usePress({ onPress });

  // §2: the bell swings ONCE when a notification ARRIVES (the value
  // grows) — motion.bell-swing 480 from 14° decreasing. The previous
  // value rides a ref; the one-shot class restarts through the reflow
  // (a re-arrival re-arms it), and the animationend listener drops it.
  // No component state: the swing is the DOM's own one-shot, so nothing
  // re-renders mid-ring. Reduced motion never starts it.
  const prevValue = useRef(value);
  const bellRef = useRef<HTMLSpanElement | null>(null);
  useEffect(() => {
    const arrived = value > prevValue.current;
    prevValue.current = value;
    if (!arrived || variant !== 'count') return;
    const bell = bellRef.current;
    if (!bell) return;
    /* a host with no matchMedia (headless jsdom) has no preference —
       the swing runs; only a REAL reduced-motion preference stops it. */
    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    bell.classList.remove('mds-notifications-bell--swing');
    void bell.offsetWidth; /* restart the one-shot animation */
    bell.classList.add('mds-notifications-bell--swing');
    const drop = () => bell.classList.remove('mds-notifications-bell--swing');
    bell.addEventListener('animationend', drop);
    /* animationend alone can miss (a hidden element never finishes its
       animation) — the token's own ms + slack is the honest floor. */
    const timer = setTimeout(drop, getToken('motion.bell-swing.ms') + 60);
    return () => {
      bell.removeEventListener('animationend', drop);
      clearTimeout(timer);
    };
  }, [value, variant]);

  // 23.17: the count rides the name only when there IS something new;
  // at 0 the dot hides and the name stays plain «الإشعارات». §2's own
  // words for the count variant: «الإشعارات، 3 جديدة» — the dot keeps
  // its unread plural (the 0.20.0 bell, unchanged).
  const counted =
    variant === 'count'
      ? pluralAr(value, pluralNouns.newNotifications)
      : pluralAr(value, pluralNouns.unread);
  const name = label ?? (value > 0 ? t('sr.notificationsCount', { counted }) : t('sr.notifications'));
  // §2: from 1 to 9 the number shows, then «9+».
  const countText = value > 9 ? '9+' : String(value);

  const classes = [
    'mds-notifications-button',
    variant === 'count' ? 'mds-notifications-button--count' : '',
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
      {variant === 'count' ? (
        <>
          {/* §2: مربع 40 داخل لمس 48 — the bar's own IconButton tile
              pattern; the bell 22. */}
          <span className="mds-notifications-tile">
            <span className="mds-notifications-bell" ref={bellRef}>
              <NotificationsIcon />
            </span>
          </span>
          {value > 0 ? (
            <span className="mds-notifications-count" aria-hidden="true">{countText}</span>
          ) : null}
        </>
      ) : (
        <>
          <NotificationsIcon />
          {value > 0 ? <span className="mds-notifications-dot" aria-hidden="true" /> : null}
        </>
      )}
    </button>
  );
}
