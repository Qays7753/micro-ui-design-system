import type { ComponentType } from 'react';
import type { IconSize } from '../../tokens/tokens';
/**
 * InlineBanner — the network / permissions / info strip (BRIEF 517,
 * 658, 23.23, 23.17, 1649) + the manage alert cards (MANAGE §3.6).
 *
 * Icon + text on the light tone pair — never a fully-colored surface.
 * Sticks to the top of the content (517). Polite role=status (23.17).
 *
 * placement="inline" (MANAGE §3.6 ن-خ21): a Surface in the page flow —
 * the alert cards of «مشروعي الآن» — with up to two actions under the
 * text (ن-خ22): the first secondary sm, the second text.
 */
import { AvailabilityIcon, ClockIcon, DangerIcon, InfoIcon, LockedIcon, OfflineIcon } from '../../icons';
import { IsolatedText } from '../../lib/isolate';
import { Button } from '../Button/index';
import type { InlineBannerAction, InlineBannerProps, InlineBannerTone } from './InlineBanner.types';
import './InlineBanner.css';

/* conf98 جولة التطابق: أيقونة نغمة done (ToneDoneIcon bold)
 * بجانب أيقونات regular — سجل واحد ب ComponentType كما في
 * نمط TabBar's icon (كل أيقونة تُسند بنوعها المحدد). */
type BannerIcon = ComponentType<{
  size?: IconSize;
  weight?: never;
  className?: string;
}>;
const ICONS = {
  offline: OfflineIcon as unknown as BannerIcon,
  locked: LockedIcon as unknown as BannerIcon,
  info: InfoIcon as unknown as BannerIcon,
  waiting: ClockIcon as unknown as BannerIcon,
  problem: DangerIcon as unknown as BannerIcon,
  /* النموذج J13: أيقونة done دائرة بعلامة (CheckCircle). */
  done: AvailabilityIcon as unknown as BannerIcon,
} satisfies Partial<Record<InlineBannerTone, BannerIcon>>;

export function InlineBanner({
  tone,
  label,
  placement = 'pinned',
  size = 'md',
  actions,
  trailing,
  leading,
  className,
  id,
  style,
  ref,
  ...rest
}: InlineBannerProps) {
  /* neutral بلا أيقونة (كما كان) — السجل Partial فالنغمة
   * المفقودة undefined. */
  const Icon = (ICONS as Partial<Record<InlineBannerTone, BannerIcon>>)[tone];

  // ن-خ22: at most TWO actions — more warns in development and is cut
  // (criterion 2: never more than two buttons).
  let shown: InlineBannerAction[] | undefined = actions;
  if (actions && actions.length > 2) {
    if (process.env.NODE_ENV !== 'production') {
      // eslint-disable-next-line no-console -- the spec's own dev warning (§3.6 ن-خ22)
      console.warn('InlineBanner: at most two actions render (MANAGE 3.6) — the rest are cut.');
    }
    shown = actions.slice(0, 2);
  }

  const classes = [
    'mds-inline-banner',
    `mds-inline-banner--${tone}`,
    placement === 'inline' ? 'mds-inline-banner--inline' : '',
    size === 'sm' ? 'mds-inline-banner--sm' : '',
    shown && shown.length > 0 ? 'mds-inline-banner--actions' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  /* البند 349: `leading` يضع أيقونة مستقلة عن النغمة (مثلًا أيقونة
     الاتصال مع الزوج المحايد في «تعذّر التحديث» فوق بيانات سابقة). */
  const iconNode = leading ?? (Icon ? <Icon /> : null);
  // R3 (check 21): the banner's label may carry a time («آخر تحديث
  // 10:42 ص») — string labels ride the shared LTR isolation.
  const textNode = (
    <span className="mds-inline-banner-text">
      {typeof label === 'string' ? IsolatedText({ text: label }) : label}
    </span>
  );

  if (!shown || shown.length === 0) {
    // The exact pre-§3.6 DOM: icon, text, trailing as direct children.
    return (
      <div
        ref={ref}
        id={id}
        style={style}
        className={classes}
        role="status"
        data-ds-check="inline-banner"
        {...rest}
      >
        {iconNode}
        {textNode}
        {trailing ? <span className="mds-inline-banner-action">{trailing}</span> : null}
      </div>
    );
  }

  // With actions the banner gains the actions block UNDER the text
  // (ن-خ22): the icon+text ride their own row, then the buttons from the
  // start a layout.row-gap below.
  return (
    <div
      ref={ref}
      id={id}
      style={style}
      className={classes}
      role="status"
      data-ds-check="inline-banner"
      {...rest}
    >
      <div className="mds-inline-banner-row">
        {iconNode}
        {textNode}
        {trailing ? <span className="mds-inline-banner-action">{trailing}</span> : null}
      </div>
      <div className="mds-inline-banner-actions">
        {shown.map((action, i) => (
          <Button
            key={action.label}
            // ن-خ22: the FIRST is secondary sm; every one after it is a
            // text button (criterion 3: the second is ALWAYS text).
            variant={i === 0 ? 'secondary' : 'text'}
            size="sm"
            onPress={action.onPress}
            /* The 44 sm visual inside the actions row — the documented
               exemption pattern of Button sm (23.3): the row the button
               sits in is the touch context. */
            data-ds-exempt=""
          >
            {action.label}
          </Button>
        ))}
      </div>
    </div>
  );
}
