/**
 * AskComputedResult — a computed number inside an answer
 * (BATCH2-SPECS §7.5).
 *
 * - Decision 79 (MICRO-POLISH-R2 §6, ف3/ف7/ف21): NO box and NO
 *   «النتيجة» label — the NUMBER FIRST alone in type.number-lg, then
 *   the context sentence under it, then «كيف حُسب؟» as a text button
 *   in brand-text with NO underline (ف21: the element itself presses;
 *   the drawn underline was the old 23.24(9) link look). The number
 *   appears ONCE — the sentence's own amount stays the sentence's
 *   (the sim must not repeat the figure; ف3's exhibit was the box
 *   repeating «294.750 د» under a sentence already carrying it).
 * - ق1: NO source (items) → the component does not render at all.
 * - The link opens the second sheet (sheet-2): «كيف حُسب الرقم»
 *   (ASK-2 §2), the way line, and the source rows.
 * - Screen reader (§7.5 item 7): «<label>، <value>» and the link reads
 *   «كيف حُسب؟ <label>».
 */
import { Fragment, useState } from 'react';
import { t } from '../../i18n/ar';
import { AskPoints } from '../AskPoints/index';
import { AskSection } from '../AskSection/index';
import { Sheet } from '../Sheet/index';
import { Statement } from '../Statement/index';
import { Surface } from '../Surface/index';
import type { AskComputedResultProps } from './AskComputedResult.types';
import './AskComputedResult.css';

/* 167 (ف21 — عزل التواريخ في سطر السياق): caption نص عار يستقبل
 * تواريخ من المضيف («من 23/11 إلى 29/11») — المضيف لا يستطيع حمل
 * JSX في string، فالمكوّن نفسه يعزل مقاطع التاريخ/الوقت داخل
 * bdi dir="ltr" (نفس قرار الفحص 21: أي تاريخ/وقت داخل عزل) — عزل
 * بيانات أي مضيف مستقبلي، لا إصلاح عرض واحد. النص العربي حولها
 * يبقى نصًّا واحدًا متصلًا. */
const DATE_OR_TIME_RE = /(\d{1,2}\/\d{1,2}(?:\/\d{2,4})?|\d{1,2}:\d{2})/g;

function isolateCaption(caption: string) {
  const parts = caption.split(DATE_OR_TIME_RE);
  return parts.map((part, i) =>
    DATE_OR_TIME_RE.test(part) ? (
      <bdi key={i} dir="ltr">{part}</bdi>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

/** ASK-2: كيف حُسب الرقم. المحتوى نفسه في الورقة، وفي المحادثة مع `open`. */
function Working({ items }: Pick<AskComputedResultProps, 'items'>) {
  const { lines, rows, count, onMore, incomplete } = items;
  return (
    <>
      {lines?.length ? <Statement items={lines} /> : null}
      {rows.length ? (
        <AskSection
          label={count === undefined ? t('ask.operations') : t('ask.operationsCount', { count })}
          layout="list"
          more={onMore ? { label: t('ask.showAll'), onPress: onMore } : undefined}
        >
          {rows}
        </AskSection>
      ) : null}
      {incomplete?.length ? (
        <AskSection label={t('ask.mayMiss')}>
          <AskPoints label={t('ask.mayMiss')} items={incomplete} />
        </AskSection>
      ) : null}
    </>
  );
}

export function AskComputedResult({
  label,
  value,
  word,
  action,
  direction,
  items,
  trailing,
  variant = 'big',
  className,
  id,
  style,
  ref,
  ...rest
}: AskComputedResultProps) {
  const [open, setOpen] = useState(false);
  // ق1: a number without a source is never shown (9.11).
  if (!items) return null;

  /* ASK-2: خطوات أو ناقص = الشكل الجديد للورقة؛ وبدونهما الورقة كما كانت. */
  const full = variant !== 'big' || Boolean(items.lines ?? items.incomplete);
  const how = (
    <button
      type="button"
      className="mds-ask-computed-link mds-type-label-strong"
      aria-label={t('sr.howCalculated', { label })}
      onClick={() => setOpen(true)}
    >
      {t('ask.howCalculated')}
    </button>
  );
  const number = (
    <span className="mds-ask-computed-value mds-number-lg">
      <bdi className={direction !== undefined ? `mds-ask-computed-value--${direction}` : undefined} dir="ltr">{value}</bdi>
      {trailing ? <span className="mds-ask-computed-unit">{trailing}</span> : null}
    </span>
  );
  const sheet = open ? (
    <Sheet label={t('ask.numberSource')} onDismiss={() => setOpen(false)}>
      {full ? (
        /* ASK-2: `Sheet` يضع المحتوى في `mds-sheet-body` بنفسه، فلا غلاف ثانٍ. */
        <>
          {variant === 'link' && value !== undefined ? (
            <div className="mds-ask-computed-head">
              <span className="mds-type-label-strong">{label}</span>
              {number}
              <span className="mds-ask-computed-way mds-type-caption">{isolateCaption(items.caption)}</span>
            </div>
          ) : (
            <span className="mds-ask-computed-way mds-type-caption">{isolateCaption(items.caption)}</span>
          )}
          <Working items={items} />
        </>
      ) : (
        <>
          <span className="mds-ask-computed-way mds-type-caption">{isolateCaption(items.caption)}</span>
          <Surface>{items.rows}</Surface>
        </>
      )}
    </Sheet>
  ) : null;

  if (variant === 'link') {
    return (
      <>
        <div ref={ref} id={id} style={style} className={['mds-ask-computed-only-link', className].filter(Boolean).join(' ')} data-ds-check="ask-computed-result" {...rest}>
          {how}
        </div>
        {sheet}
      </>
    );
  }

  return (
    <>
      {/* 79 (§6): الرقم أولًا بلا صندوق ولا عنوان «النتيجة» (ف3/ف7) —
          ثم جملة السياق caption، ثم «كيف حُسب؟» نصي بلون brand-text
          بلا خط تحته (ف21). */}
      <div
        ref={ref}
        id={id}
        style={style}
        className={['mds-ask-computed', className].filter(Boolean).join(' ')}
        data-ds-check="ask-computed-result"
        {...rest}
      >
        <div className="mds-ask-computed-row">
          {/* ع5 (التصليح 0.20.0): المبلغ يُرسم كما يرسمه Money نفسه —
              الأرقام وحدها داخل عزل LTR، والوحدة عنصر أخ خارج العزل
              فيضعها اتجاه السطر يسار الرقم («د 1,280» لا «1,280 د»)،
              بفجوة الوحدة الرمزية نفسها وبنمط وحدة Money (§5: بلون
              text-secondary ووزن 400 — الوحدة لا تلوّن أبدًا). ع5 وُجد
              لأن العزل كان يحيط بالرقم ومعه الوحدة فتنعكس جهتها؛
              والعزل هنا للرقم وحده. */}
          <span className="mds-ask-computed-value mds-number-lg">
            {word ? (
              <span className="mds-ask-computed-word">{word}</span>
            ) : (
              <bdi
                className={direction !== undefined ? `mds-ask-computed-value--${direction}` : undefined}
                dir="ltr"
              >
                {value}
              </bdi>
            )}
            {trailing && !word ? <span className="mds-ask-computed-unit">{trailing}</span> : null}
          </span>
          {/* §2.3: «كيف حُسب؟» في النهاية — on the number's own row, at the
              end side, between the hairlines. */}
          {word ? (
            action ? (
              <button type="button" className="mds-ask-computed-link mds-type-label-strong" onClick={action.onPress}>
                {action.label}
              </button>
            ) : null
          ) : variant === 'open' ? null : how}
        </div>
        {items.caption ? (
          <p className="mds-ask-computed-context mds-type-caption">{isolateCaption(items.caption)}</p>
        ) : null}
      </div>
      {variant === 'open' ? <Working items={items} /> : null}
      {sheet}
    </>
  );
}
