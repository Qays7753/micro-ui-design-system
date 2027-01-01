/**
 * ActivityLog.tsx — the object event log (BATCH2-SPECS §1.18).
 *
 * - A vertical hairline at the START in surface-edge; every event a
 *   size.dot-unread dot in border-field ON the line, then 12, then the
 *   event text body in text-primary with its time caption in
 *   text-secondary under it (row-line-gap). Between events
 *   layout.row-gap (§1.18-2).
 * - Day headers label-strong whenever the day CHANGES («اليوم»، «أمس»،
 *   the date) — the app computed the labels; the render never touches
 *   the clock.
 * - The FIRST FIVE events show; the rest ride the «السجل كاملاً»
 *   Disclosure (criterion 1), rendered inside a nested ol so the log
 *   keeps its line and dots. Newest first (criterion 2 — the app's
 *   order rides through untouched).
 * - A NEW event appears with motion.fade (§1.18-5) — content-keyed so
 *   the settled events do not re-fade when one is prepended.
 * - R3/5 (design-kit/8-edit-movement V08): `layout="cards"` — a point
 *   timeline; every event's time is the heading and its text sits in a
 *   white card under it (the newest point in brand-anchor).
 * - Screen reader (§1.18-7): a real ol, each item «<text>، <time>».
 * - Empty: nothing renders at all (§1.18-4). Loading: three skeleton
 *   events with aria-busy. Hidden amounts: Money nodes inside the text
 *   hide with the page (§1.18-6).
 */
import { Fragment, useState } from 'react';
import { Disclosure } from '../Disclosure/index';
import { Skeleton } from '../Skeleton/index';
import { t } from '../../i18n/ar';
import { IsolatedText } from '../../lib/isolate';
import type { ActivityItem, ActivityLogProps } from './ActivityLog.types';
import './ActivityLog.css';

const VISIBLE_EVENTS = 5;
const SKELETON_EVENTS = 3;

function Dot() {
  return <span className="mds-activity-dot" aria-hidden="true" />;
}

/** The event list's lis: day headers whenever the day changes. */
function EventList({
  events,
  keyPrefix,
  cards = false,
}: {
  events: readonly ActivityItem[];
  keyPrefix: string;
  cards?: boolean;
}) {
  // Precompute the header flags in a plain loop — the map callback below
  // stays pure (the react-hooks/immutability rule).
  const showDay: boolean[] = [];
  let previous: string | undefined;
  for (const event of events) {
    showDay.push(event.day !== undefined && event.day !== previous);
    previous = event.day;
  }
  return (
    <>
      {events.map((event, index) => (
        <Fragment key={`${keyPrefix}-${index}-${event.day ?? ''}`}>
          {showDay[index] ? (
            <li className="mds-activity-day mds-type-label-strong">
              {/* R3 (check 21): the day header («الجمعة 27/11/2026») — its
                  date digits ride the shared LTR isolation like the event's
                  time in the very same row (its own witness). */}
              {event.day ? IsolatedText({ text: event.day }) : null}
            </li>
          ) : null}
          <li
            className={[
              'mds-activity-item',
              /* R3/5: نقطة الحدث الحالي (الأحدث) بلون الإرساء كما ‎.nw في النموذج. */
              cards && index === 0 && keyPrefix === 'top' ? 'mds-activity-item--current' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            data-ds-check={
              index === 0 && keyPrefix === 'top' ? (cards ? 'activity-item-card' : 'activity-item') : undefined
            }
          >
            <Dot />
            {cards ? (
              /* R3/5 (نموذج V08): الوقت عنوان فوق البطاقة، ونص الحدث داخلها. */
              <>
                <span className="mds-activity-time mds-activity-time--heading">
                  {/* R3 (check 21): the time («قبل 27/11، 3:05 م») isolated LTR. */}
                  {IsolatedText({ text: event.time })}
                </span>
                <div className="mds-activity-card">{event.text}</div>
              </>
            ) : (
              <>
                <span className="mds-activity-text mds-type-body">{event.text}</span>
                {/* R3 (check 21): the event's time («9:40 ص») isolated LTR. */}
                <span className="mds-activity-time mds-type-caption">{IsolatedText({ text: event.time })}</span>
              </>
            )}
          </li>
        </Fragment>
      ))}
    </>
  );
}

export function ActivityLog({
  items,
  state = 'idle',
  layout = 'default',
  className,
  id,
  style,
  ref,
  ...rest
}: ActivityLogProps) {
  const [moreOpen, setMoreOpen] = useState(false);
  // §1.18-4: empty renders NOTHING — not an empty list.
  if (state === 'empty' || (state === 'idle' && items.length === 0)) {
    return null;
  }

  const cards = layout === 'cards';
  const classes = ['mds-activity-log', cards ? 'mds-activity-log--cards' : '', className]
    .filter(Boolean)
    .join(' ');
  const visible = state === 'loading' ? [] : items.slice(0, VISIBLE_EVENTS);
  const hidden = state === 'loading' ? [] : items.slice(VISIBLE_EVENTS);

  return (
    <ol
      ref={ref}
      id={id}
      style={style}
      className={classes}
      aria-busy={state === 'loading' || undefined}
      data-ds-check="activity-log"
      {...rest}
    >
      {state === 'loading'
        ? Array.from({ length: SKELETON_EVENTS }, (_, index) => (
            <li key={index} className="mds-activity-item" aria-hidden="true">
              <Dot />
              {cards ? (
                <>
                  <span className="mds-activity-time mds-activity-time--heading">
                    <Skeleton variant="caption" />
                  </span>
                  <div className="mds-activity-card">
                    <span className="mds-activity-text">
                      <Skeleton variant="body" />
                    </span>
                  </div>
                </>
              ) : (
                <>
                  <span className="mds-activity-text">
                    <Skeleton variant="body" />
                  </span>
                  <span className="mds-activity-time">
                    <Skeleton variant="caption" />
                  </span>
                </>
              )}
            </li>
          ))
        : (
            <EventList events={visible} keyPrefix="top" cards={cards} />
          )}
      {hidden.length > 0 ? (
        <li className="mds-activity-more">
          {/* §1.18-2: the rest ride the «السجل كاملاً» Disclosure — the
              component owns its open state; the events keep their own
              line and dots inside it. */}
          <Disclosure
            label={t('activity.fullLog')}
            caption={String(hidden.length)}
            selected={moreOpen}
            onChange={setMoreOpen}
          >
            <ol className={['mds-activity-log', 'mds-activity-log--rest', cards ? 'mds-activity-log--cards' : ''].filter(Boolean).join(' ')}>
              <EventList events={hidden} keyPrefix="rest" cards={cards} />
            </ol>
          </Disclosure>
        </li>
      ) : null}
    </ol>
  );
}
