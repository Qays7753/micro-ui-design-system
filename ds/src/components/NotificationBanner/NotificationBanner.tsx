/**
 * NotificationBanner.tsx — البطاقة النازلة من الأعلى.
 *
 * - تنزل، وتبقى 5 ثوانٍ، ثم تصعد. سحبها لأعلى يخفيها. وضغطها يفتح شاشتها.
 * - قارئ الشاشة يسمعها، والتركيز لا ينتقل إليها.
 * - متى لا تنزل (لوحة المفاتيح، أو ورقة، أو نموذج مال): قرار التطبيق.
 */
import { useEffect, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { KitGlyph, NotificationMedia, Sentence, names, sentenceText } from '../../lib/notification-kit/index';
import { t } from '../../i18n/ar';
import type { NotificationBannerProps } from './NotificationBanner.types';
import './NotificationBanner.css';

const STAY = 5000;
/** سحبة لأعلى بهذا القدر تكفي. */
const SWIPE = 16;

export function NotificationBanner({
  item,
  hidden = false,
  /* قاعدة المكتبة (ds-copy أ): النص من القاموس عبر t() — نفس نص النموذج. */
  hiddenLabel = t('money.ariaHidden'),
  duration = STAY,
  onOpen,
  onDismiss,
  className,
  ref,
  ...rest
}: NotificationBannerProps) {
  // آخر إشعار يبقى مرسوماً حتى تنتهي حركة الخروج.
  const [last, setLast] = useState(item);
  const [open, setOpen] = useState(false);
  const from = useRef<number | null>(null);
  const swiped = useRef(false);
  const dismiss = useRef(onDismiss);
  const id = item?.id ?? null;

  if (item && item !== last) setLast(item);

  useEffect(() => {
    dismiss.current = onDismiss;
  });

  useEffect(() => {
    // إطاران: تُرسم فوق الشاشة أولاً، ثم تنزل.
    let second = 0;
    const first = requestAnimationFrame(() => {
      second = requestAnimationFrame(() => setOpen(id !== null));
    });
    const timer = id === null ? undefined : setTimeout(() => dismiss.current(id), duration);
    return () => {
      cancelAnimationFrame(first);
      cancelAnimationFrame(second);
      clearTimeout(timer);
    };
  }, [id, duration]);

  const shown = item ?? last;
  const visible = open && item !== null;

  const onPointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    if (from.current === null || !item || from.current - event.clientY <= SWIPE) return;
    from.current = null;
    swiped.current = true;
    onDismiss(item.id);
  };

  return (
    <div
      {...rest}
      ref={ref}
      className={names('mds-notification-banner', visible && 'mds-notification-banner--open', className)}
      role="status"
    >
      {shown ? (
        <button
          type="button"
          className="mds-notification-banner-card"
          tabIndex={visible ? 0 : -1}
          aria-label={[sentenceText(shown.text, hidden, hiddenLabel), shown.context].filter(Boolean).join('. ')}
          onPointerDown={(event) => {
            from.current = event.clientY;
            swiped.current = false;
          }}
          onPointerMove={onPointerMove}
          onPointerUp={() => {
            from.current = null;
          }}
          onPointerCancel={() => {
            from.current = null;
          }}
          onClick={() => {
            if (item && !swiped.current) onOpen(item.id);
          }}
        >
          <NotificationMedia media={shown.media} stamp={shown.stamp} />
          <span className="mds-notification-banner-body" aria-hidden="true">
            <span className="mds-notification-banner-text">
              <Sentence parts={shown.text} hidden={hidden} />
            </span>
            {shown.context ? <span className="mds-notification-banner-context mds-notification-kit-context">{shown.context}</span> : null}
          </span>
          <KitGlyph name="caret-left" className="mds-notification-banner-arrow" />
        </button>
      ) : null}
    </div>
  );
}
