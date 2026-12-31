/**
 * AgendaList — items grouped by day (BATCH2-SPECS §3.4).
 *
 * - Per day WITH items: the pinned heading (23.24 (5)) «اليوم · خميس
 *   27/11» with the count at its end, then a Surface of ObjectRow rows
 *   (row-with-mark 72): the customer mark, name, content, and at the end
 *   the time (amount-row digits) with the StatusBadge under it.
 * - Days without items never render (ق1: no heading without rows — the
 *   caller omits them; the component also guards).
 * - Rows keep the app's time order (ق2 asserts the passed order).
 * - Screen reader: the heading is a real heading; each row reads the
 *   shared row pattern (§3.4 item 7).
 * - Empty (no days at all): EmptyState with NO button (§0.2 item 1).
 */
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { t } from '../../i18n/ar';
import { IsolatedText } from '../../lib/isolate';
import { CalendarIcon } from '../../icons';
import { EmptyState } from '../EmptyState/index';
import { ObjectRow } from '../ObjectRow/index';
import { OrderRow } from '../OrderRow/index';
import { Skeleton } from '../Skeleton/index';
import { StatusBadge } from '../StatusBadge/index';
import { Surface } from '../Surface/index';
import type { AgendaDay, AgendaListProps } from './AgendaList.types';
import './AgendaList.css';

export function AgendaList({
  items,
  headerFormat = 'legacy',
  pinned,
  initialDate,
  onReachStart,
  mark = true,
  tight = false,
  highlight,
  state = 'idle',
  className,
  id,
  style,
  ref,
  ...rest
}: AgendaListProps) {
  const loading = state === 'loading';
  const days = items.filter((day: AgendaDay) => day.rows.length > 0);
  const scrollRoot = useRef<HTMLDivElement>(null);
  /** DIAGNOSIS #48 (L9): `overscroll-behavior: contain` must ride the
   *  scroll container ONLY when it actually scrolls (the pinned-header
   *  sticky needs it then). A container whose content fits (scrollHeight
   *  === clientHeight) must LET the drag chain reach the page — the
   *  measured, conditional class below gates it. Re-measured on every
   *  layout: prepend (onReachStart) and item changes resize the list. */
  const [scrolls, setScrolls] = useState(false);
  useLayoutEffect(() => {
    const el = scrollRoot.current;
    if (!el) return;
    const measure = () => {
      const does = el.scrollHeight > el.clientHeight + 1;
      setScrolls((prev) => (prev === does ? prev : does));
    };
    measure();
    // The first measure settles the common case; the observer catches the
    // live resizes (prepend growth, item changes). Guarded: jsdom runs the
    // unit suite without ResizeObserver — the first measure alone decides
    // there, which is exactly what the assertions read.
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    Array.from(el.children).forEach((child) => observer.observe(child));
    return () => observer.disconnect();
  }, [days.length, loading]);

  // MANAGE 3.11: the list opens with the initialDate day's heading at
  // the top of the visible region (under pinned).
  useEffect(() => {
    if (!initialDate || !scrollRoot.current) return;
    const target = scrollRoot.current.querySelector(
      `[data-agenda-date="${initialDate}"]`,
    );
    if (target instanceof HTMLElement) {
      scrollRoot.current.scrollTop = target.offsetTop;
    }
  }, [initialDate]);

  // MANAGE 3.11: fires when the scroll nears the top by less than one
  // viewport (the app prepends the earlier days above — and the same
  // scroll handler keeps the user's viewport stable: the app's own
  // scrollTop adjustment rides this callback's contract).
  const onScroll = () => {
    if (!onReachStart || !scrollRoot.current) return;
    if (scrollRoot.current.scrollTop < scrollRoot.current.clientHeight) {
      onReachStart();
    }
  };

  if (loading) {
    return (
      <div className="mds-agenda-list mds-agenda-list--loading" aria-busy="true" id={id} style={style} ref={ref} {...rest}>
        {[0, 1].map((i) => (
          <div className="mds-agenda-list-group" key={i}>
            <span><Skeleton variant="caption" /></span>
            <Surface>
              <ObjectRow label="…" leading={<Skeleton variant="mark" />} value={<Skeleton variant="caption" />} />
              <ObjectRow label="…" leading={<Skeleton variant="mark" />} value={<Skeleton variant="caption" />} />
            </Surface>
          </div>
        ))}
      </div>
    );
  }

  if (days.length === 0) {
    // K6 (Decision 48, row 3): the whole-empty agenda — EmptyState with
    // the calendar mark (the object that will appear here).
    return (
      <EmptyState
        label={t('agenda.emptyAll')}
        icon={<CalendarIcon size={24} />}
      />
    );
  }

  return (
    <div
      ref={ref}
      id={id}
      style={style}
      className={['mds-agenda-list', headerFormat === 'numeric' ? 'mds-agenda-list--numeric' : '', tight ? 'mds-agenda-list--tight' : '', className]
        .filter(Boolean)
        .join(' ')}
      data-ds-check="agenda-list"
      {...rest}
    >
      {/* MANAGE 3.11 (ن-خ27): the pinned Section rides ABOVE the days. */}
      {pinned}
      <div
        className={['mds-agenda-list-scroll', scrolls ? 'mds-agenda-list-scroll--scrolls' : '']
          .filter(Boolean)
          .join(' ')}
        ref={scrollRoot}
        onScroll={onScroll}
      >
      {days.map((day) => (
        <div className="mds-agenda-list-group" key={day.label} data-agenda-date={day.date ?? day.label}>
          {/* نموذج 6-orders (O02، قائمة الطلبات): حين يمرر التطبيق
              العدد بصيغة صريحة (كلمات عربية) نحن في نمط عنوان المجموعة
              نفسه — 48 ارتفاعاً و18/600، و«اليوم» بلونه ونقطته، والعدد
              الكلامي بجانبه بلا فاصلة. دونها (التوصيل والسائقون) يبقى
              العنوان القائم حرفياً. */}
          {day.count !== undefined ? (
            <h4 className="mds-agenda-list-heading mds-agenda-list-heading--day">
              {day.today ? <i className="mds-agenda-list-heading-dot" aria-hidden="true" /> : null}
              <span>
                {day.today ? (
                  <span className="mds-agenda-list-hl">{day.label}</span>
                ) : (
                  IsolatedText({ text: day.label })
                )}
                {day.count ? (
                  <span className="mds-agenda-list-count mds-type-caption">{day.count}</span>
                ) : null}
              </span>
            </h4>
          ) : (
          <h4 className="mds-agenda-list-heading">
            {/* R3 (check 21): the pinned heading («اليوم · 06/12/2026») —
                the date isolated, the word outside. The count rides INSIDE
                the label's own flow (93/check 9, both engines): as a flex
                SIBLING it was a blockified item of its own — the heading's
                innerText split into «اليوم · 06/12/2026» + «، 1», a flagged
                line starting with the separator, while on the drawn row the
                count sat 200px away from its comma (margin-inline-start:
                auto pushed it) — the comma binds the count to the date
                («27/11، 1» — the spec's own «وفي نهايته العدد» is the
                heading TEXT's end), so the count flows right after the
                date in the same inline run: one visual line, one innerText
                line, the comma never apart from what it separates. */}
            <span>
              {/* القرار 21 (#108، نمط highlight نفسه في ObjectRow #51):
                  حين تفتتح الكلمة المُمرّرة تسمية اليوم، تُطلى بـ
                  brand-signal-text — والبقية بعزل LTR كالعادة، والعدد
                  بلا لون. الكلمة في غير الافتتاح لا تُطلى. */}
              {typeof day.label === 'string' && highlight && day.label.startsWith(highlight) ? (
                <>
                  <span className="mds-agenda-list-hl">{highlight}</span>
                  {IsolatedText({ text: day.label.slice(highlight.length) })}
                </>
              ) : (
                IsolatedText({ text: day.label })
              )}
              <span className="mds-agenda-list-count mds-type-caption">
                {t('sr.listSeparator')}{day.rows.length}
              </span>
            </span>
          </h4>
          )}
          {/* الهامش مرة واحدة (أمر المالك، جولة المكوّنات): حشوة الصف
              وحدها — السطح بلا حشوة جانبية وبفواصل القائمة (density=list). */}
          <Surface density="list">
            {day.rows.map((row) => (
              /* المطابقة مع الصورة/أ6: الوقت في نهاية السطر الأول بنفس
                 صيغة ووزن صفوف التقويم — caption ثانوي لا قيمة مالية
                 (16/600 كان يقلب «ص 10:00» بعزل ltr على السطر كله
                 ويثقله) — وR3 يفصل أرقام الوقت في عزلها والصاد/الميم
                 خارجَيه، والشارة تحتها في سطر النهاية الثاني؛
                 layout="share" يبقي وقت السطر الأول فوق النص دائماً
                 (الوصف الطويل كان يُنزله سطراً — طلب 1192). */
              row.detail ? (
                /* أمر المالك (جولة المكوّنات): الطلب صف واحد في كل مكان —
                   OrderRow بخصائصه كما هي (الوقت في عمود النهاية والحالة
                   كلمة تحته، والفاصل «،» في السطر الثاني). */
                <OrderRow key={`${row.label}-${row.time}`} {...row.detail} />
              ) : (
              <ObjectRow
                key={`${row.label}-${row.time}`}
                label={row.label}
                labelEnd={row.labelEnd}
                caption={row.caption}
                value={row.time ? <span className="mds-agenda-list-time">{IsolatedText({ text: row.time })}</span> : undefined}
                layout="share"
                trailing={row.badge ?? (row.tone ? <StatusBadge tone={row.tone} /> : undefined)}
                onPress={row.onPress}
                leading={mark === false ? false : row.label}
              />
              )
            ))}
          </Surface>
        </div>
      ))}
      </div>
    </div>
  );
}
