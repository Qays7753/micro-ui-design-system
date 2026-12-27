/**
 * NotificationCenter.tsx — the notifications sheet (BATCH2-SPECS §1.23).
 *
 * - Composes Sheet (the new `full` variant: ت6's always-92% list —
 *   creation sheets, AskPanel and NotificationCenter — with the detail
 *   anatomy kept: canvas with white Surfaces). The title is the spec's
 *   «الإشعارات» (sheet.notificationsTitle).
 * - Temporal groups with PINNED titles (23.24(5)): canvas background
 *   full-bleed over the body's gutters, label-strong title with the
 *   group's OWN item count in amount-row at the end (the reader's
 *   expectation over its rows — the unread signal stays on the rows
 *   and the bell), and a 1px surface-edge bottom border that appears
 *   ONLY while the title is pinned (a passive scroll listener on the
 *   sheet's own body toggles the class; the listener dies with the
 *   component). The group the app assigned rides the item's `mode`;
 *   groups with no items render nothing.
 * - Each group: a Surface of ObjectRow rows (composition, not
 *   redrawing) — the mark (party EntityMark or type icon), the text
 *   (the sentence keeps the width it needs — the time rides the
 *   caption line under it, the 2.1أ mock's approved layout), and the
 *   unread dot alone in the end column's first line, top-aligned so
 *   its line shares the title's own baseline (23.4's baseline rule
 *   for a one-line end column against a two-line text column).
 * - A press opens the target object (the app's job through onPress)
 *   and makes the notification read: the component owns the read
 *   transition — the dot extinguishes with motion.quick (the opacity
 *   token read from the computed style; reduced motion extinguishes
 *   it at once), then the element leaves the DOM (criterion 1: no dot
 *   in a read row), and the title drops to body weight.
 * - States: loading rests two skeleton groups (23.10 — the header bars
 *   and row shapes of the content); empty composes EmptyState with NO
 *   button (§1.23-4) — the sentence alone in the fixed sheet.
 * - Screen reader (§1.23-7): the unread state rides the row's own
 *   NAME — a visually-hidden prefix inside the title (the DataTable
 *   caption pattern), so a Money node inside the line keeps reading
 *   its own words in the name. Criterion 2 (the bell's count equals
 *   the dots) is the app's composition rule — the lab garden wires
 *   the bell to the same items.
 * - 200%: the rows grow (23.4 heights are minimums). 320: as the rows.
 *   Hidden amounts: Money nodes inside the line hide with the page
 *   (§1.23-6).
 */
import { useEffect, useRef, useState } from 'react';
import { EmptyState } from '../EmptyState/index';
import { ObjectRow } from '../ObjectRow/index';
import { Sheet } from '../Sheet/index';
import { Skeleton } from '../Skeleton/index';
import { Surface } from '../Surface/index';
import { t } from '../../i18n/ar';
import type {
  NotificationItem,
  NotificationCenterProps,
} from './NotificationCenter.types';
import './NotificationCenter.css';

const GROUP_KEYS = ['today', 'earlier'] as const;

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

  const press = (item: NotificationItem) => {
    if (item.unread === true && !read.has(item.value)) {
      const nextRead = new Set(read);
      nextRead.add(item.value);
      setRead(nextRead);
      // The dot's exit at motion.quick — the token read from the
      // computed style (no raw value in the source, the FLIP
      // precedent); reduced motion never starts the fade.
      const reduced =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!reduced) {
        const nextFading = new Set(fading);
        nextFading.add(item.value);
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
            settled.delete(item.value);
            return settled;
          });
        }, ms);
        timers.current.add(timer);
      }
    }
    onPress?.(item);
  };

  // The sheet body is Sheet's own scroller; the pinned titles read it
  // through the closest ancestor and toggle their stuck class in a
  // passive listener (23.24(5): the border ONLY while pinned).
  const contentRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (state === 'loading') return;
    const root = contentRef.current;
    if (!root) return;
    const body = root.closest('.mds-sheet-body') as HTMLElement | null;
    if (!body) return;
    const update = () => {
      const top = body.getBoundingClientRect().top;
      for (const head of root.querySelectorAll<HTMLElement>('.mds-notification-head')) {
        const stuck = body.scrollTop > 0 && head.getBoundingClientRect().top <= top + 1;
        head.classList.toggle('mds-notification-head--stuck', stuck);
      }
    };
    update();
    body.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      body.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [state, items]);

  const classes = ['mds-notification-center', className].filter(Boolean).join(' ');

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
          {GROUP_KEYS.map((key) => (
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

  // The groups in the spec's order («اليوم» then «سابقاً»); a group
  // with no items renders nothing — no header, no surface.
  const groups = GROUP_KEYS.map((key) => ({
    key,
    items: items.filter((item) => (item.mode ?? 'today') === key),
  })).filter((group) => group.items.length > 0);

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
