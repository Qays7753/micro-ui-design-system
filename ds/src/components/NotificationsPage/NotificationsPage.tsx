/**
 * NotificationsPage.tsx — صفحة الإشعارات: مجموعات بالوقت، وحالاتها.
 *
 * - عنوان المجموعة يثبت أثناء التمرير.
 * - إشعار يصل وأنت نازل: القائمة لا تقفز، ويظهر زر «إشعار جديد».
 * - دخول الصفحة وخروجها من التطبيق، بحركة الشاشات الموجودة في المكتبة.
 */
import { useId, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react';
import { KitGlyph, names } from '../../lib/notification-kit/index';
import { NotificationRow } from '../NotificationRow/index';
import bellArt from './art/bell-empty.svg?raw';
import type { NotificationsPageProps } from './NotificationsPage.types';
import { Button } from '../Button/index';
import { getToken } from '../../tokens/tokens';
import './NotificationsPage.css';

/** تحت هذا التمرير يُعدّ المستخدم في أعلى القائمة. */
/* البند 351: العتبة من الرمز (‏layout.notifications-near-top) لا رقمًا يدويًا. */
const NEAR_TOP: number = getToken('layout.notifications-near-top');
/** نثبّت الموضع بأنفسنا، بالطريقة نفسها في كل متصفح (Safari لا يعرفها). */
const KEEP_STILL = { overflowAnchor: 'none' } as const;
const SKELETON_ROWS = [0, 1, 2, 3, 4];

export function NotificationsPage({
  title,
  backLabel,
  end,
  state = 'ready',
  groups,
  notices = [],
  above,
  offline = false,
  hidden = false,
  loadingTitle,
  emptyTitle,
  emptyText,
  markAllText,
  newItemText,
  footer,
  returnedId,
  unreadLabel,
  hiddenLabel,
  onBack,
  onOpen,
  onAction,
  onMarkAllRead,
  onNoticeAction,
  scrollRef,
  className,
  ref,
  ...rest
}: NotificationsPageProps) {
  const titleId = useId();
  const listRef = useRef<HTMLDivElement>(null);
  const seen = useRef<{ first: string | null; height: number }>({ first: null, height: 0 });
  const [hasNew, setHasNew] = useState(false);
  useImperativeHandle(scrollRef, () => listRef.current as HTMLDivElement, []);
  const shown = groups.filter((group) => group.items.length > 0);
  const first = state === 'ready' ? (shown[0]?.items[0]?.id ?? null) : null;
  const unread = shown.reduce((sum, group) => sum + group.items.filter((item) => item.unread).length, 0);

  // إشعار جديد في الأعلى: التمرير ينزل بقدره، فلا يتحرك ما تقرأه.
  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const before = seen.current;
    const isNew =
      before.first !== null &&
      first !== null &&
      before.first !== first &&
      shown.some((group) => group.items.some((item) => item.id === before.first));
    if (isNew && list.scrollTop > NEAR_TOP) {
      list.scrollTop += list.scrollHeight - before.height;
      setHasNew(true);
    }
    seen.current = { first, height: list.scrollHeight };
  }, [first, shown]);

  const goToTop = () => {
    setHasNew(false);
    const calm = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    listRef.current?.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
  };

  return (
    <section {...rest} ref={ref} className={names('mds-notifications-page', className)} aria-labelledby={titleId}>
      <header className="mds-notifications-page-bar">
        <button type="button" className="mds-notifications-page-back" aria-label={backLabel} onClick={onBack}>
          <span className="mds-notifications-page-tile">
            <KitGlyph name="arrow-right" className="mds-notifications-page-back-icon" />
          </span>
        </button>
        <h1 id={titleId} className="mds-notifications-page-title">
          {title}
        </h1>
        {end}
      </header>
      <div
        ref={listRef}
        className="mds-notifications-page-list"
        style={KEEP_STILL}
        aria-busy={state === 'loading'}
        onScroll={(event) => {
          if (hasNew && event.currentTarget.scrollTop <= NEAR_TOP) setHasNew(false);
        }}
      >
        {notices.map((notice) => (
          <div key={notice.id} className="mds-notifications-page-notice">
            <span className="mds-notifications-page-notice-icon">
              <KitGlyph name={notice.icon} className="mds-notifications-page-notice-glyph" />
            </span>
            <div className="mds-notifications-page-notice-body">
              <p className="mds-notifications-page-notice-title">{notice.title}</p>
              <p className="mds-notifications-page-notice-text">{notice.text}</p>
              {notice.actionText ? (
                /* R1 (جولة الإصلاح 31/12/2026): زر تنبيه الإشعار من مكوّن
                   Button (‏primary) — كان مرسوماً باليد بلون مربوط
                   بالبترولي لا باسم «الزر الأساسي». الصنف يبقى لموضعه. */
                <Button
                  size="sm"
                  variant="primary"
                  className="mds-notifications-page-notice-action"
                  onPress={() => onNoticeAction?.(notice.id)}
                >
                  {notice.actionText}
                </Button>
              ) : null}
            </div>
          </div>
        ))}

        {above}

        {state === 'loading' ? (
          <>
            <div className="mds-notifications-page-day">
              <h2 className="mds-notifications-page-day-title">{loadingTitle}</h2>
            </div>
            <ul className="mds-notifications-page-group" aria-hidden="true">
              {SKELETON_ROWS.map((row) => (
                <li key={row} className="mds-notifications-page-skeleton mds-notification-kit-row">
                  <span className="mds-notifications-page-skeleton-photo" />
                  <span className="mds-notifications-page-skeleton-lines" />
                </li>
              ))}
            </ul>
          </>
        ) : null}

        {state === 'empty' ? (
          <div className="mds-notifications-page-empty">
            <span
              className="mds-notifications-page-art"
              aria-hidden="true"
              dangerouslySetInnerHTML={{ __html: bellArt }}
            />
            <p className="mds-notifications-page-empty-title">{emptyTitle}</p>
            <p className="mds-notifications-page-empty-text">{emptyText}</p>
          </div>
        ) : null}

        {state === 'ready' ? (
          <>
            {shown.map((group, index) => (
              <section key={group.id} aria-labelledby={`${titleId}-${group.id}`}>
                <div className="mds-notifications-page-day">
                  <h2 id={`${titleId}-${group.id}`} className="mds-notifications-page-day-title">
                    {group.title}
                  </h2>
                  {index === 0 && unread > 1 ? (
                    <button type="button" className="mds-notifications-page-mark" onClick={onMarkAllRead}>
                      {markAllText}
                    </button>
                  ) : null}
                </div>
                <ul className="mds-notifications-page-group" role="list">
                  {group.items.map((item) => (
                    <NotificationRow
                      key={item.id}
                      item={item}
                      hidden={hidden}
                      offline={offline}
                      returned={returnedId === item.id}
                      unreadLabel={unreadLabel}
                      hiddenLabel={hiddenLabel}
                      onOpen={onOpen}
                      onAction={onAction}
                    />
                  ))}
                </ul>
              </section>
            ))}
            <p className="mds-notifications-page-footer">{footer}</p>
          </>
        ) : null}
      </div>
      {hasNew ? (
        <button type="button" className="mds-notifications-page-new" onClick={goToTop}>
          {newItemText}
        </button>
      ) : null}
    </section>
  );
}
