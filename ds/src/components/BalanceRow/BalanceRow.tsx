/**
 * BalanceRow — the manage receivable/payable row (MANAGE-SPECS 2.8;
 * MICRO-R7 06-rows §1/§3).
 *
 * - `layout="row"`: the ObjectRow anatomy, all shape from ObjectRow.css
 *   (the shared owner) — the circle 40 filled in the direction's color
 *   (in green / out petrol — both FILLED, the difference lives in the
 *   arrow and the color) with the white arrow 20; the name ONE line
 *   inside SlideName (what fits stays, what is longer fades at its edge
 *   and walks); the caption under it; and at the end the remaining
 *   Money amount-row with small fils (below one dinar: all one size)
 *   and under it the `trailing` slot — the age («منذ 7 أيام») or the
 *   overdue word («متأخر 5 أيام» riding waiting, computed from the due
 *   date by the host).
 * - `layout="sentence"`: unchanged — the row-plain body line from the
 *   manage template «{name}: {amount} {age}».
 * - ق1: the age words match the shared table for the same inputs
 *  (formatAge's own Arabic forms — «اليوم»، «أمس»، «منذ 5 أيام»).
 * - §6 (القرار 85 — البند 192): with the amounts hidden the circle
 *   keeps its shape and rests gray (--muted).
 */
import type { ReactNode } from 'react';
import { t } from '../../i18n/ar';
import { moneyIconFor, debtHandMeaning } from '../../lib/money-icons';
import { IsolatedText } from '../../lib/isolate';
import { useAmountVisibility } from '../../lib/amount-visibility';
import { usePress } from '../../lib/use-press';
import { rowMotionAttrs, useRowLandedEnd } from '../../motion/row-motion';
import { EntityMark } from '../EntityMark/index';
import { Money } from '../Money/index';
import { SlideName } from '../SlideName/index';
import type { MoneyInput } from '../../lib/format-money';
import type { BalanceRowProps, BalanceRowTrailing } from './BalanceRow.types';
import './BalanceRow.css';

/** The age words for whole days (ق1 — the shared table, through the
 *  dictionary keys). */
export function ageWords(days: number): string {
  if (days <= 0) return t('manage.ageToday');
  if (days === 1) return t('manage.ageYesterday');
  if (days === 2) return t('manage.ageTwoDays');
  if (days < 11) return t('manage.ageDays', { days: String(days) });
  return t('manage.ageDaysAcc', { days: String(days) });
}

/** The age words with NO «منذ» (the sentence template's own, §5.3). */
function ageBare(days: number): string {
  if (days <= 0) return t('manage.ageToday');
  if (days === 1) return t('manage.ageYesterday');
  if (days === 2) return t('manage.ageBeforeTwoDays');
  if (days < 11) return t('manage.ageBeforeDays', { days: String(days) });
  return t('manage.ageBeforeDaysAcc', { days: String(days) });
}

/** 06-rows §3: المبلغ الأقل من دينار بلا fils-small — يظهر 0.450 كله
 *  بحجم واحد؛ دينار فأكثر يركّب الفلس الصغير (75% في الصف). */
function filsOf(value: MoneyInput): 'default' | 'small' {
  const n =
    value === null || value === undefined
      ? 0
      : Math.abs(typeof value === 'number' ? value : Number.parseFloat(String(value)));
  return Number.isFinite(n) && n >= 1 ? 'small' : 'default';
}

/** The trailing slot's status class — the words ObjectRow.css paints
 *  (waiting/problem/neutral); everything else rides neutral's strong
 *  weight with no color change. */
function trailingClass(trailing: BalanceRowTrailing): string {
  if (typeof trailing !== 'object' || trailing === null || !('tone' in trailing)) return '';
  const tone = trailing.tone;
  return tone === 'waiting' || tone === 'problem'
    ? `mds-object-row-time--${tone}`
    : 'mds-object-row-time--neutral';
}

/* ROUND-FIX D2: a debt row is money still owed or due — the hand, from
   the one source (lib/money-icons): «لك» hand-arrow-down, «عليك»
   hand-arrow-up. Declared outside render (react-hooks/static-components). */
function debtHand(dir: 'in' | 'out') {
  const HandIcon = moneyIconFor(debtHandMeaning(dir));
  return <HandIcon size={20} />;
}

export function BalanceRow({
  label,
  caption,
  amount,
  direction,
  ageDays,
  mode = 'compact',
  layout = 'row',
  mark,
  trailing,
  landed,
  onLandedEnd,
  onPress,
  className,
  id,
  style,
  ref,
  ...rest
}: BalanceRowProps) {
  const { isPressed, pressProps } = usePress({ onPress: () => onPress?.(), disabled: false });
  // §6 (القرار 85 — البند 192): with the amounts hidden the debt circle
  // keeps its shape (filled in / out) but rests gray.
  const { hidden: amountsHidden } = useAmountVisibility();
  // ح26 (البند 153 — the light DebtCard carried): the shared ladder and
  // timer; the light itself lives in motion.css keyed by data-ds-landed.
  useRowLandedEnd(landed, onLandedEnd);

  if (layout === 'sentence') {
    return (
      <div
        ref={ref}
        id={id}
        style={style}
        className={['mds-balance-row', 'mds-balance-row--sentence', isPressed ? 'mds-balance-row--pressed' : '', className]
          .filter(Boolean)
          .join(' ')}
        data-ds-check="balance-row"
        /* القرار 75(أ): the list-row marker for the Surface list hairline. */
        data-ds-row=""
        {...rowMotionAttrs({ landed })}
        {...rest}
        {...pressProps}
      >
        <span className="mds-balance-row-sentence mds-type-body">
          {label}: <Money value={amount} /> {ageDays !== undefined ? ageBare(ageDays) : ''}
        </span>
      </div>
    );
  }

  /* 06-rows §3: the trailing slot under the amount — `trailing` wins
     over `ageDays`; a plain string rides the slot isolated (the dates
     LTR, R3/check 21), an object paints its tone word, a node passes
     through untouched. */
  const tail: BalanceRowTrailing | null =
    trailing !== undefined && trailing !== null && trailing !== ''
      ? trailing
      : ageDays !== undefined
        ? ageWords(ageDays)
        : null;
  const hasTail = tail !== null && tail !== undefined && tail !== '';
  const hasCaption = caption !== undefined && caption !== null && caption !== '';

  return (
    <div
      ref={ref}
      id={id}
      style={style}
      className={[
        'mds-balance-row',
        'mds-object-row',
        /* The circle 40 lead (the divider starts after it — ObjectRow.css);
           the A7 mark leads with the shared --mark class instead. */
        layout === 'row' && mark === undefined && direction !== undefined ? 'mds-object-row--circle' : '',
        mark !== undefined ? 'mds-object-row--mark' : '',
        /* 06-rows §1: a row with no second line centers (R06 — the row
           with neither caption nor trailing rides --single). */
        !hasCaption && !hasTail ? 'mds-object-row--single' : '',
        direction === 'in' ? 'mds-balance-row--in' : '',
        direction === 'out' ? 'mds-balance-row--out' : '',
        isPressed ? 'mds-object-row--pressed' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      data-ds-check="balance-row"
      /* القرار 75(أ): the list-row marker for the Surface list hairline. */
      data-ds-row=""
      {...rowMotionAttrs({ landed })}
      {...rest}
      {...pressProps}
    >
      {/* A7 (`mark`†): the party's EntityMark when the host opts in — the
          72 row-with-mark anatomy; NO mark stays the default (C5). */}
      {layout === 'row' && mark !== undefined ? <EntityMark value={mark} /> : null}
      {layout === 'row' && mark === undefined && direction !== undefined ? (
        /* 06-rows §1: the circle 40 filled in the direction's color with
           the white icon 20. ROUND-FIX D2 (amending decision 85): a debt
           row is money still OWED or DUE, so it carries the HAND —
           hand-arrow-down for «لك» (in, green), hand-arrow-up for «عليك»
           (out, petrol); the arrow is for money that moved (MovementRow).
           With the amounts hidden the shape stays and rests gray
           (--muted). The icon comes from the one source (lib/money-icons). */
        <span
          className={`mds-row-circle mds-row-circle--${amountsHidden ? 'muted' : direction}`}
          aria-hidden="true"
        >
          {debtHand(direction ?? 'out')}
        </span>
      ) : null}
      <span className="mds-object-row-text">
        {/* 06-rows §1: the name is ONE line always — inside SlideName it
            stays when it fits, and walks when it is longer. */}
        <span className="mds-object-row-title mds-type-body-strong">
          <SlideName>{label}</SlideName>
        </span>
        {hasCaption ? (
          <span className="mds-object-row-caption mds-type-caption">
            {/* البند 153: a STRING caption isolates its date/time/phone
                runs with the shared IsolatedText (the ObjectRow
                contract — «يستحق 30/11 · طلب 1175» passes check 21); a
                NODE caption passes through untouched (the host's own
                markup). */}
            {typeof caption === 'string' ? IsolatedText({ text: caption }) : (caption as ReactNode)}
          </span>
        ) : null}
      </span>
      <span className="mds-object-row-end">
        <span className="mds-object-row-value mds-type-amount-row">
          {/* §2.3: the amount takes the circle's color. The reader hears
              the debt word the visual omits (§6). */}
          <Money
            value={amount}
            size={mode === 'detailed' ? 'lg' : 'md'}
            direction={direction}
            fils={filsOf(amount)}
            srDebt={direction !== undefined ? (direction === 'in' ? 'forYou' : 'againstYou') : undefined}
          />
        </span>
        {/* 06-rows §3: the trailing slot under the amount — the age or the
            overdue word; nothing renders when neither exists. */}
        {hasTail ? (
          typeof tail === 'string' ? (
            <span className="mds-object-row-time mds-type-caption">{IsolatedText({ text: tail })}</span>
          ) : (
            <span className={['mds-object-row-time mds-type-caption', trailingClass(tail)].filter(Boolean).join(' ')}>
              {typeof tail === 'object' && 'label' in tail ? tail.label : (tail as ReactNode)}
            </span>
          )
        ) : null}
      </span>
    </div>
  );
}
