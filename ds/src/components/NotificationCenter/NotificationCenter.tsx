/**
 * NotificationCenter.tsx — the notifications sheet AND page
 * (BATCH2-SPECS §1.23 + micro-r4/1-notifications §1–§7).
 *
 * - `variant="sheet"` (default, unchanged): composes Sheet's `full`
 *   variant with temporal groups of ObjectRow rows — the pinned titles
 *   (23.24(5)), the unread dot and the read transition, exactly as
 *   before. «أمس» items join «سابقاً» (the sheet's own two-group form).
 * - `variant="page"`† (§1, batch 0.21.0): a NORMAL PAGE — no Sheet. The
 *   same press-makes-read machinery, the page's own row anatomy (§4):
 *   the 44 media with the stamp on its corner, the sentence, the context
 *   line, the time at the end with the unread dot under it, the due
 *   badge above the buttons, the buttons themselves (the first filled,
 *   the second gray — a press makes the notification read) and the
 *   result line that replaces them. The groups (§3): «اليوم» ثم «أمس»
 *   ثم «سابقاً» — the newest first, PINNED titles with NO count, and
 *   «اجعل الكل مقروءاً» at the end of the first title when two or more
 *   are unread (the dots disappear together, no confirmation).
 * - States: loading rests the skeletons (the page: five rows, §7/N11);
 *   empty composes the bell drawing and «لا إشعارات بعد» with the app's
 *   role line (§7/N10).
 * - Screen reader: the unread state rides the row's own NAME (§1.23-7)
 *   on both variants; the stamp is decoration (the sentence carries the
 *   news, §4).
 * - 200%: the rows grow (heights are minimums) and the two buttons
 *   stack under each other (§7). 320: the two buttons stay one row
 *   (§10). Hidden amounts: Money nodes inside the line hide with the
 *   page (§1.23-6).
 */
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { EmptyState } from '../EmptyState/index';
import { NotificationsIcon } from '../../icons';
import { ObjectRow } from '../ObjectRow/index';
import { Sheet } from '../Sheet/index';
import { Skeleton } from '../Skeleton/index';
import { Surface } from '../Surface/index';
import { usePress } from '../../lib/use-press';
import { t } from '../../i18n/ar';
import type {
  NotificationAction,
  NotificationItem,
  NotificationCenterProps,
} from './NotificationCenter.types';
import './NotificationCenter.css';

const SHEET_GROUPS = ['today', 'earlier'] as const;
/** §3 — the page's three temporal groups, the spec's own order. */
const PAGE_GROUPS = ['today', 'yesterday', 'earlier'] as const;

/** The skeleton row of the loading state: the mark, the two text lines
 *  and the end bar (23.10 — the content's own shapes). */
function SkeletonRow() {
  return (
    <div className="mds-notification-skel-row">
      <Skeleton variant="mark" />
      <span className="mds-notification-skel-lines">
        <Skeleton variant="body" />
        <Skeleton variant="caption" />
      </span>
      <span className="mds-notification-skel-time">
        <Skeleton variant="caption" />
      </span>
    </div>
  );
}

/** The pinned group title (23.24(5)/§3): label-strong, the border only
 *  while stuck, NO count (§3: «بلا عدد بجانب العنوان») — and the first
 *  title carries «اجعل الكل مقروءاً» when two or more are unread. */
function PageHead({
  title,
  showMarkAll,
  onMarkAllRead,
}: {
  title: string;
  showMarkAll: boolean;
  onMarkAllRead?: () => void;
}) {
  const { isPressed, pressProps } = usePress({ onPress: () => onMarkAllRead?.() });
  return (
    <h3 className="mds-notification-head">
      <span className="mds-notification-head-title mds-type-label-strong">{title}</span>
      {showMarkAll ? (
        <button
          type="button"
          className={
            'mds-notification-mark-all' + (isPressed ? ' mds-notification-mark-all--pressed' : '')
          }
          data-ds-check="notification-mark-all"
          {...pressProps}
        >
          {t('notify.markAllRead')}
        </button>
      ) : null}
    </h3>
  );
}

/** One action button (§4): 40 high inside its 48 touch — the first
 *  filled, the second gray; the press fires it AND makes the
 *  notification read. */
function ActionButton({
  action,
  filled,
  onFire,
}: {
  action: NotificationAction;
  filled: boolean;
  onFire: (action: NotificationAction) => void;
}) {
  const { isPressed, pressProps } = usePress({ onPress: () => onFire(action) });
  const classes = [
    'mds-notification-action',
    filled ? 'mds-notification-action--filled' : 'mds-notification-action--gray',
    isPressed ? 'mds-notification-action--pressed' : '',
  ]
    .filter(Boolean)
    .join(' ');
  return (
    /* §4: 40 high inside its 48 touch — IconButton's own tile pattern:
        the button IS the touch ground, the pill inside is the visual. */
    <button type="button" className={classes} {...pressProps}>
      <span className="mds-notification-action-pill">{action.label}</span>
    </button>
  );
}

/** The page's own row (§4) — from the start (right in RTL): the 44 media
 *  with the stamp on its corner, the sentence (three lines max) with the
 *  context under it, and the time at the end with the unread dot under
 *  it; the due badge above the buttons, the buttons, or the result line. */
function PageRow({
  item,
  unread,
  onOpen,
  onAction,
}: {
  item: NotificationItem;
  unread: boolean;
  onOpen: (item: NotificationItem) => void;
  onAction: (item: NotificationItem, action: NotificationAction) => void;
}) {
  const { isPressed, pressProps } = usePress({ onPress: () => onOpen(item) });
  const hasMedia = item.media !== undefined;
  return (
    <div
      className={
        'mds-notification-page-row' +
        (unread ? '' : ' mds-notification-page-row--read') +
        (isPressed ? ' mds-notification-page-row--pressed' : '')
      }
      data-ds-row=""
      role="button"
      tabIndex={0}
      /* §4: pressing the notification itself ALWAYS opens its screen —
         with or without buttons. The keyboard path rides the row's own
         keydown (a div with role=button has no implicit activation). */
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onOpen(item);
        }
      }}
      {...pressProps}
    >
      {hasMedia ? (
        <span className="mds-notification-media">
          {item.media}
          {item.stamp ? <span className="mds-notification-stamp" aria-hidden="true">{item.stamp}</span> : null}
        </span>
      ) : null}
      <span className="mds-notification-page-body">
        <span
          className={
            'mds-notification-line' +
            (unread ? ' mds-type-notification-line-strong' : ' mds-type-notification-line')
          }
        >
          {unread ? (
            <span className="mds-visually-hidden">{t('sr.unread')}، </span>
          ) : null}
          {item.label}
        </span>
        {item.context ? <span className="mds-notification-context">{item.context}</span> : null}
      </span>
      {item.time ? <span className="mds-notification-time mds-type-notification-time">{item.time}</span> : null}
      {unread ? <span className="mds-notification-page-dot" aria-hidden="true" /> : null}
      {/* §4: «تبدأ من تحت الجملة» — the due badge, the buttons and the
          result line start under the sentence and span the row's FULL
          width (§10: the two buttons stay one row on 320). */}
      {item.due ? <span className="mds-notification-due">{item.due}</span> : null}
      {item.result ? (
          <span className="mds-notification-result">{item.result}</span>
      ) : item.actions && item.actions.length > 0 ? (
          /* §4: a button's press is the DECISION itself — it never
             opens the row's screen, so the pointer events stay inside
             the actions and never reach the row's own press ground. */
          <span
            className="mds-notification-actions"
            onPointerDown={(e) => e.stopPropagation()}
            onPointerUp={(e) => e.stopPropagation()}
            onPointerCancel={(e) => e.stopPropagation()}
          >
            {item.actions.slice(0, 2).map((action, index) => (
              <ActionButton
                key={index}
                action={action}
                filled={index === 0}
                onFire={(fired) => onAction(item, fired)}
              />
            ))}
          </span>
      ) : null}
    </div>
  );
}

export function NotificationCenter({
  items,
  state = 'idle',
  variant = 'sheet',
  onPress,
  onMarkAllRead,
  emptyHint,
  onDismiss,
  className,
  id,
  style,
  ref,
  ...rest
}: NotificationCenterProps) {
  // §1.23-2: the press makes the notification read. The component owns
  // the read transition for the press it receives — `read` (the dot is
  // gone and the title drops to body) and `fading` (the dot is still
  // mounted, playing its opacity exit at motion.quick before it
  // leaves the DOM — criterion 1 keeps its literal reading).
  const [read, setRead] = useState<ReadonlySet<string>>(() => new Set());
  const [fading, setFading] = useState<ReadonlySet<string>>(() => new Set());
  const timers = useRef<Set<ReturnType<typeof setTimeout>>>(new Set());

  useEffect(
    () => () => {
      for (const timer of timers.current) clearTimeout(timer);
    },
    [],
  );

  const markRead = (value: string) => {
    if (read.has(value)) return;
    const nextRead = new Set(read);
    nextRead.add(value);
    setRead(nextRead);
    // The dot's exit at motion.quick — the token read from the
    // computed style (no raw value in the source, the FLIP
    // precedent); reduced motion never starts the fade.
    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced) {
      const nextFading = new Set(fading);
      nextFading.add(value);
      setFading(nextFading);
      const ms =
        typeof document !== 'undefined'
          ? parseFloat(
              getComputedStyle(document.documentElement).getPropertyValue('--mds-motion-duration-xs'),
            ) || 120
          : 120;
      const timer = setTimeout(() => {
        timers.current.delete(timer);
        setFading((cur) => {
          const settled = new Set(cur);
          settled.delete(value);
          return settled;
        });
      }, ms);
      timers.current.add(timer);
    }
  };

  const press = (item: NotificationItem) => {
    if (item.unread === true) markRead(item.value);
    onPress?.(item);
  };

  // §4: a button's press fires it AND makes the notification read — the
  // buttons ride OUTSIDE the row's own press target, never both.
  const fireAction = (item: NotificationItem, action: NotificationAction) => {
    if (item.unread === true) markRead(item.value);
    action.onPress();
  };

  // §3: «اجعل الكل مقروءاً» — the dots disappear together, no
  // confirmation (the component's own rows go read at once).
  const markAllRead = () => {
    const unreadValues = items.filter((item) => item.unread === true).map((item) => item.value);
    if (unreadValues.length === 0) return;
    setRead((cur) => {
      const next = new Set(cur);
      for (const v of unreadValues) next.add(v);
      return next;
    });
    onMarkAllRead?.();
  };

  // The pinned titles read the scroll: the sheet body (Sheet's own
  // scroller) or, for the page variant, the closest scrollable
  // ancestor — the app's screen body or the window. The border appears
  // ONLY while pinned (23.24(5)).
  const contentRef = useRef<HTMLDivElement | null>(null);
  useLayoutEffect(() => {
    if (state === 'loading') return;
    const root = contentRef.current;
    if (!root) return;
    const body =
      (root.closest('.mds-sheet-body') as HTMLElement | null) ??
      (() => {
        let el: HTMLElement | null = root.parentElement;
        while (el) {
          const oy = getComputedStyle(el).overflowY;
          if (oy === 'auto' || oy === 'scroll') return el;
          el = el.parentElement;
        }
        return null;
      })();
    const update = () => {
      const top = body ? body.getBoundingClientRect().top : 0;
      for (const head of root.querySelectorAll<HTMLElement>('.mds-notification-head')) {
        const stuck = body
          ? body.scrollTop > 0 && head.getBoundingClientRect().top <= top + 1
          : head.getBoundingClientRect().top <= 1;
        head.classList.toggle('mds-notification-head--stuck', stuck);
      }
    };
    update();
    const target: HTMLElement | Window = body ?? window;
    target.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      target.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [state, items, variant]);

  const classes = [
    'mds-notification-center',
    variant === 'page' ? 'mds-notification-center--page' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  /* ── §7/N10: the page's empty state — the bell drawing, «لا إشعارات
     بعد», and the app's role line. */
  if (variant === 'page' && state === 'empty') {
    return (
      <div
        ref={ref}
        id={id}
        style={style}
        className={classes}
        data-ds-check="notification-center"
        {...(rest as Record<string, unknown>)}
      >
        <div className="mds-notification-page-empty">
          <NotificationsIcon className="mds-notification-page-empty-mark" aria-hidden="true" />
          <p className="mds-type-label-strong">{t('notify.emptyPage')}</p>
          {emptyHint ? <p className="mds-notification-page-empty-hint">{emptyHint}</p> : null}
        </div>
      </div>
    );
  }

  /* ── §7/N11: loading — the page rests FIVE skeleton rows (the sheet
     keeps its two skeleton groups). */
  if (variant === 'page' && state === 'loading') {
    return (
      <div
        ref={ref}
        id={id}
        style={style}
        className={classes}
        data-ds-check="notification-center"
        {...(rest as Record<string, unknown>)}
      >
        <div aria-busy="true" className="mds-notification-center-content" ref={contentRef}>
          <div className="mds-notification-group">
            <div className="mds-notification-head mds-notification-head--skeleton" aria-hidden="true">
              <Skeleton variant="caption" />
            </div>
            <div className="mds-notification-page-card" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => <SkeletonRow key={i} />)}
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── the PAGE variant (§1/§3/§4): a normal page, no Sheet. */
  if (variant === 'page') {
    const groups = PAGE_GROUPS.map((key) => ({
      key,
      items: items.filter((item) => (item.mode ?? 'today') === key),
    })).filter((group) => group.items.length > 0);
    const unreadLeft = items.filter((item) => item.unread === true && !read.has(item.value)).length;
    return (
      <div
        ref={ref}
        id={id}
        style={style}
        className={classes}
        data-ds-check="notification-center"
        {...(rest as Record<string, unknown>)}
      >
        <div className="mds-notification-center-content" ref={contentRef}>
          {groups.map((group, index) => (
            <section className="mds-notification-group" key={group.key}>
              <PageHead
                title={t(
                  group.key === 'today'
                    ? 'title.today'
                    : group.key === 'yesterday'
                      ? 'notify.yesterday'
                      : 'notify.earlier',
                )}
                showMarkAll={index === 0 && unreadLeft >= 2}
                onMarkAllRead={markAllRead}
              />
              <div className="mds-notification-page-card">
                {group.items.map((item) => {
                  const unread = item.unread === true && !read.has(item.value);
                  return (
                    <PageRow
                      key={item.value}
                      item={item}
                      unread={unread}
                      onOpen={press}
                      onAction={fireAction}
                    />
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    );
  }

  // ── the SHEET variant (default, unchanged): «أمس» joins «سابقاً» —
  // the sheet's own two-group form.
  const groups = SHEET_GROUPS.map((key) => ({
    key,
    items: items.filter(
      (item) => (item.mode === 'yesterday' ? 'earlier' : item.mode ?? 'today') === key,
    ),
  })).filter((group) => group.items.length > 0);

  // §1.23-4: empty — EmptyState with NO button, in the fixed sheet.
  if (state === 'empty') {
    return (
      <Sheet
        label={t('sheet.notificationsTitle')}
        variant="full"
        onDismiss={onDismiss}
        className={classes}
        id={id}
        style={style}
        ref={ref}
        data-ds-check="notification-center"
        {...(rest as Record<string, unknown>)}
      >
        <EmptyState label={t('notify.empty')} />
      </Sheet>
    );
  }

  // Loading: two skeleton groups (23.10) with aria-busy.
  if (state === 'loading') {
    return (
      <Sheet
        label={t('sheet.notificationsTitle')}
        variant="full"
        onDismiss={onDismiss}
        className={classes}
        id={id}
        style={style}
        ref={ref}
        data-ds-check="notification-center"
        {...(rest as Record<string, unknown>)}
      >
        <div aria-busy="true" className="mds-notification-center-content">
          {SHEET_GROUPS.map((key) => (
            <div className="mds-notification-group" key={key}>
              <div className="mds-notification-head mds-notification-head--skeleton" aria-hidden="true">
                <Skeleton variant="caption" />
              </div>
              <Surface aria-hidden="true">
                <SkeletonRow />
                <SkeletonRow />
              </Surface>
            </div>
          ))}
        </div>
      </Sheet>
    );
  }

  return (
    <Sheet
      label={t('sheet.notificationsTitle')}
      variant="full"
      onDismiss={onDismiss}
      className={classes}
      id={id}
      style={style}
      ref={ref}
      data-ds-check="notification-center"
      {...(rest as Record<string, unknown>)}
    >
      <div className="mds-notification-center-content" ref={contentRef}>
        {groups.map((group) => {
          return (
            <section className="mds-notification-group" key={group.key}>
              {/* 23.24(5): the pinned title — canvas full-bleed,
                  label-strong, the count in amount-row at the end, the
                  border only while stuck. The count is the group's OWN
                  items (the reader's expectation over its rows); the
                  unread signal stays on the rows (the dot and the
                  weight) and on the bell (ق2). The count rides INSIDE
                  the h3 so the group reads as one heading. */}
              <h3 className="mds-notification-head">
                <span className="mds-notification-head-title mds-type-label-strong">
                  {t(group.key === 'today' ? 'title.today' : 'notify.earlier')}
                </span>
                <span className="mds-notification-head-count mds-type-amount-row">
                  {group.items.length}
                </span>
              </h3>
              <Surface>
                {group.items.map((item) => {
                  const unread = item.unread === true && !read.has(item.value);
                  const fadingOut = fading.has(item.value);
                  return (
                    /* §1.23-7: the unread state rides the row's own NAME —
                       a visually-hidden prefix inside the title (the
                       DataTable caption pattern), so a Money node inside
                       the line keeps reading its own words in the name. */
                    <ObjectRow
                      key={item.value}
                      leading={item.leading}
                      label={
                        unread ? (
                          <>
                            <span className="mds-visually-hidden">{t('sr.unread')}، </span>
                            {item.label}
                          </>
                        ) : (
                          item.label
                        )
                      }
                      value={unread || fadingOut ? (
                        <span
                          className={
                            'mds-notification-dot' + (fadingOut ? ' mds-notification-dot--out' : '')
                          }
                          aria-hidden="true"
                        />
                      ) : undefined}
                      caption={item.time}
                      className={'mds-notification-row' + (unread ? '' : ' mds-notification-row--read')}
                      onPress={() => press(item)}
                    />
                  );
                })}
              </Surface>
            </section>
          );
        })}
      </div>
    </Sheet>
  );
}
