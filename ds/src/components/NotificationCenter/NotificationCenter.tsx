/**
 * NotificationCenter — the notifications sheet (BATCH2-SPECS §1.23 +
 * micro-r4/1-notifications, decisions 87–90).
 *
 * The bell (NotificationsButton) opens it — the always-92%-full Sheet
 * with the temporal groups of ObjectRow notifications:
 * «أمس» joins «سابقاً» — the sheet's own two-group form (§3).
 *
 * micro-r4/1 §1–§7 (دفعة 0.21.0) — the page form — moved to its OWN
 * component `NotificationsPage` (micro-r5/2-notifications-search،
 * القرار 91: النسخ أولاً); the `page` variant was deleted from here with
 * it. The sheet keeps everything it always had, unchanged.
 *
 * - States: loading rests the two skeleton groups (23.10); empty composes
 *   EmptyState with no button (§1.23-4).
 * - §1.23-2: a row press opens the target object and makes the
 *   notification read — the dot plays its opacity exit at motion.quick.
 * - 23.24(5): the pinned group titles read the scroll (Sheet's own body
 *   scroller) — label-strong, canvas full-bleed, the border only while
 *   stuck.
 */
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { EmptyState } from '../EmptyState/index';
import { ObjectRow } from '../ObjectRow/index';
import { Sheet } from '../Sheet/index';
import { Skeleton } from '../Skeleton/index';
import { Surface } from '../Surface/index';
import { t } from '../../i18n/ar';
import type { NotificationItem, NotificationCenterProps } from './NotificationCenter.types';
import './NotificationCenter.css';

const SHEET_GROUPS = ['today', 'earlier'] as const;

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

export function NotificationCenter({
  items,
  state = 'idle',
  onPress,
  onDismiss,
  className,
  id,
  style,
  ref,
  ...rest
}: NotificationCenterProps) {
  // §1.23-2: the press makes the notification read. The component owns
  // the read transition for the press it receives — `read` (the dot is
  //  gone and the title drops to body) and `fading` (the dot is still
  //  mounted, playing its opacity exit at motion.quick before it
  //  leaves the DOM — criterion 1 keeps its literal reading).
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

  // The pinned titles read the scroll: the sheet body (Sheet's own
  // scroller). The border appears ONLY while pinned (23.24(5)).
  const contentRef = useRef<HTMLDivElement | null>(null);
  useLayoutEffect(() => {
    if (state === 'loading') return;
    const root = contentRef.current;
    if (!root) return;
    const body = root.closest('.mds-sheet-body') as HTMLElement | null;
    const update = () => {
      if (!body) return;
      const top = body.getBoundingClientRect().top;
      for (const head of root.querySelectorAll<HTMLElement>('.mds-notification-head')) {
        const stuck = body.scrollTop > 0 && head.getBoundingClientRect().top <= top + 1;
        head.classList.toggle('mds-notification-head--stuck', stuck);
      }
    };
    update();
    body?.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      body?.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [state, items]);

  const classes = ['mds-notification-center', className].filter(Boolean).join(' ');

  // ── the SHEET (its only form): «أمس» joins «سابقاً» — the sheet's
  //    own two-group form.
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
