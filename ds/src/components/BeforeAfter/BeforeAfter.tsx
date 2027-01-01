/**
 * BeforeAfter.tsx — the edit's effect table (MICRO-R3-2 4-edit-movement
 * §1/§3/§7 — القرار 89).
 *
 * - «لا يُحفظ شيء قبل أن ترى أثره» (§1): the two numbers side by side —
 *   what it is now, then what the save makes it — under the table's own
 *   heading («بعد الحفظ» / «بعد الإلغاء» — the app's words).
 * - The ROW (§3): the name (label, text-secondary) at the start, then
 *   the NOW number (caption 15, text-secondary — Money muted), the
 *   becomes arrow (arrow-left 18, aria-hidden decoration pointing at the
 *   END side «بعد الحفظ» as the RTL prototype draws it), and the AFTER
 *   number (18, weight 600): ordinary while it rests above zero, RED
 *   with the «تحت الصفر» badge when it crosses below (V04 — the save
 *   stays available; the badge and the hint line speak, the color alone
 *   never does).
 * - «يتبدل مع كل رقم تكتبه. بلا حركة عدّ» (§3): the app re-renders the
 *   rows with its own computed numbers — the plain swap IS the spec's
 *   word; no counter animation here.
 * - EMPTY rows = «لم تغيّر شيئاً بعد.» (§3) — the table says the idle
 *   line; the save button's own disable is the app's.
 * - Hidden amounts (§3): the EDITED amounts show in the form — the user
 *   opened this very movement — while the BALANCES alone stay «••••»:
 *   `balancesHidden` (or the app-wide hidden context) rests both the NOW
 *   and AFTER columns on Money's own hidden bullets; no number leaks.
 * - The reader (§1.15-7's pattern): a real definition list — dl, dt, dd.
 *   Each Money reads its own dinars («100 دينار») and the arrow stays
 *   aria-hidden decoration; the row reads in DOM order: «الكاش»،
 *   «100 دينار»، «160 دينار» — no doubled sentence.
 * - Composition (§7): KeyValueList's dl/dt/dd pair anatomy and Money's
 *   amount rendering — composed, not copied (ds-dup): the row's own
 *   three-column grid (now → arrow → after) is this file's one shape.
 */
import { t } from '../../i18n/ar';
import type { ArKey } from '../../i18n/ar';
import { BecomesIcon } from '../../icons';
import { Money } from '../Money/index';
import { Skeleton } from '../Skeleton/index';
import { StatusBadge } from '../StatusBadge/index';
import { AmountVisibilityProvider, useAmountVisibility } from '../../lib/amount-visibility';
import type { MoneyInput } from '../../lib/format-money';
import type { BeforeAfterProps, BeforeAfterRow, BeforeAfterText } from './BeforeAfter.types';
import './BeforeAfter.css';

const isText = (side: BeforeAfterRow['now']): side is BeforeAfterText =>
  typeof side === 'object' && side !== null;

export function BeforeAfter({
  heading,
  items,
  balancesHidden = false,
  belowZeroHint,
  state = 'idle',
  className,
  id,
  style,
  ref,
  ...rest
}: BeforeAfterProps) {
  const { hidden: contextHidden } = useAmountVisibility();
  // §3: the balances hide «••••» — the edit's own rule (the app passes it
  // while the app-wide amounts show, because the EDITED amount shows in
  // the form while the BALANCES hide) AND whenever the app-wide hiding is
  // on (the same bullets everywhere a balance shows).
  const balancesAreHidden = balancesHidden || contextHidden;
  const idle = items.length === 0;
  const anyBelow = state === 'idle' && !balancesAreHidden && items.some((r) => !isText(r.after) && (Number(r.after) || 0) < 0);

  return (
    <dl
      ref={ref}
      id={id}
      style={style}
      className={['mds-before-after', className].filter(Boolean).join(' ')}
      data-ds-check="before-after"
      aria-busy={state === 'loading' || undefined}
      {...rest}
    >
      <dt className="mds-before-after-heading mds-type-label-strong">{heading}</dt>
      {state === 'loading' ? (
        <dd className="mds-before-after-loading">
          {/* 23.10: the real shape's own skeleton — a body line for the
              row of numbers, a caption one under it (the row's shape). */}
          <Skeleton variant="body" />
          <Skeleton variant="caption" />
        </dd>
      ) : idle ? (
        /* §3: «لم تغيّر شيئاً بعد.» — the idle line under the heading. */
        <dd className="mds-before-after-idle mds-type-body">{t('beforeAfter.idle' as ArKey)}</dd>
      ) : (
        <dd className={items.some((r) => isText(r.now) || isText(r.after)) ? 'mds-before-after-rows mds-before-after-rows--text' : 'mds-before-after-rows'}>
          {/* §3: الأرصدة وحدها تخفى — عمودا الآن وبعد يرقدان على نقاط
              Money المخفية بمزوّد الإخفاء نفسه (قواعد 23.22 واحدة)،
              ويعملان أيضاً حين يكون إخفاء التطبيق العام مشتعلاً من
              السياق المحيط فيصيران «••••» معه. */}
          {balancesAreHidden ? (
            <AmountVisibilityProvider hidden>
              {items.map((row) => (
                <EffectRow key={row.label} row={row} hidden />
              ))}
            </AmountVisibilityProvider>
          ) : (
            items.map((row) => <EffectRow key={row.label} row={row} hidden={false} />)
          )}
        </dd>
      )}
      {/* V04: the under-zero hint line — once under the table, only when a
          row crossed below zero and the numbers are visible. */}
      {anyBelow && belowZeroHint ? (
        <dd className="mds-before-after-hint mds-type-caption">{belowZeroHint}</dd>
      ) : null}
    </dl>
  );
}

/** One effect row: name at the start, now → arrow → after at the end. */
function EffectRow({ row, hidden }: { row: BeforeAfterRow; hidden: boolean }) {
  // MICRO-ADMIN: words sit one above the other, each named — a long
  // sentence never squeezes beside its own replacement.
  if (isText(row.now) || isText(row.after)) {
    const words = (side: BeforeAfterRow['now']) => (isText(side) ? side.text : String(side ?? ''));
    return (
      <div className="mds-before-after-row mds-before-after-row--text">
        <dt className="mds-before-after-name mds-type-label">{row.label}</dt>
        <dd className="mds-before-after-side mds-before-after-side--was">
          <span className="mds-before-after-word mds-type-caption">{t('beforeAfter.was' as ArKey)}</span>
          <span className="mds-type-body">{words(row.now)}</span>
        </dd>
        <dd className="mds-before-after-side">
          <span className="mds-before-after-word mds-type-caption">{t('beforeAfter.now' as ArKey)}</span>
          <span className="mds-type-body-strong">{words(row.after)}</span>
        </dd>
      </div>
    );
  }
  return <MoneyRow label={row.label} now={row.now} after={row.after} hidden={hidden} />;
}

function MoneyRow({ hidden, ...row }: { label: string; now: MoneyInput; after: MoneyInput; hidden: boolean }) {
  const afterNum = Number(row.after);
  const below = !hidden && Number.isFinite(afterNum) && afterNum < 0;
  return (
    <div className="mds-before-after-row" data-below={below ? '' : undefined}>
      <dt className="mds-before-after-name mds-type-label">{row.label}</dt>
      <dd className="mds-before-after-values">
        {/* §3: NOW — 15 caption, text-secondary (Money muted carries the
            rest color; the hidden bullets come from the wrapping provider). */}
        <Money value={row.now} muted size="inherit" className="mds-before-after-now" />
        {/* R3/6 (ROUND-FIX ب6): the arrow sits WITH the second number —
            inside the after group — so on the 200% font both drop to the
            next line together and the arrow is never left alone at the
            end of the first line. */}
        {/* §3: AFTER — 18/600 (Money md 16/600: the spec's 18 is not on
            Money's own ladder — it jumps 16→28, and 28 overflows the
            row at 320×200% measured 49px, breaking ف18 «no cut amount»;
            16 carries the spec's own WEIGHT and the nearest lower size —
            the same documented ladder deviation as the arrow's 16/18).
            Below zero renders red (Money's own «−») with the «تحت الصفر»
            badge beside it (V04). */}
        <span className="mds-before-after-after">
          {/* ROUND-FIX د6: the arrow and the number stay ONE nowrap unit;
              the badge is its sibling and drops under it when the line
              cannot host it (at 320/200% it escaped the card by 32). */}
          <span className="mds-before-after-after-num">
            <BecomesIcon size={16} className="mds-before-after-arrow" />
            <Money value={row.after} size="inherit" className="mds-before-after-after-money" />
          </span>
          {below ? <StatusBadge tone="problem" label={t('beforeAfter.belowZero' as ArKey)} /> : null}
        </span>
      </dd>
    </div>
  );
}
