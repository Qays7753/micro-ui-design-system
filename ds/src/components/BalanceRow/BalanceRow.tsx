/**
 * BalanceRow — the manage receivable/payable row (MANAGE-SPECS 2.8).
 *
 * - `layout="row"`: the 72 row with NO mark — the first line the name
 *   body-strong (ellipsized) with the remaining Money amount-row at
 *   the END (no sign, no color, ق2); the second line the caption
 *   «<النوع> · <العمر>».
 * - `layout="sentence"`: the row-plain body line from the manage
 *   template «{name}: {amount} {age}» — the age word WITHOUT the
 *   duplicated «منذ» (the spec's §5.3 proposal, pending the manage
 *   key: the component composes the parts itself, one «منذ» total).
 * - ق1: the age words match the shared table for the same inputs
 *  (formatAge's own Arabic forms — «اليوم»، «أمس»، «منذ 5 أيام»).
 */
import { t } from '../../i18n/ar';
import { MoneyInIcon, MoneyOutIcon } from '../../icons';
import { IsolatedText } from '../../lib/isolate';
import { useAmountVisibility } from '../../lib/amount-visibility';
import { usePress } from '../../lib/use-press';
import { rowMotionAttrs, useRowLandedEnd } from '../../motion/row-motion';
import { EntityMark } from '../EntityMark/index';
import { Money } from '../Money/index';
import type { BalanceRowProps } from './BalanceRow.types';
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

export function BalanceRow({
  label,
  caption,
  amount,
  direction,
  ageDays,
  mode = 'compact',
  layout = 'row',
  mark,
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
  // keeps its shape (filled/hollow) but rests gray.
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

  return (
    <div
      ref={ref}
      id={id}
      style={style}
      className={[
        'mds-balance-row',
        layout === 'row' && mark !== undefined ? 'mds-balance-row--with-mark' : '',
        /* القرار 85 §2.3: the meaning's circle leads the row when the
           host passes no A7 mark — the debt rows previously carried no
           mark at all (القرار 75: «صارت معلومة لا زينة»). */
        layout === 'row' && mark === undefined && direction !== undefined ? 'mds-balance-row--with-circle' : '',
        direction === 'in' ? 'mds-balance-row--in' : '',
        direction === 'out' ? 'mds-balance-row--out' : '',
        isPressed ? 'mds-balance-row--pressed' : '',
        /* §6 (القرار 85 — البند 192): hidden amounts — the circle grays
           with them, its shape intact. */
        amountsHidden ? 'mds-balance-row--amounts-hidden' : '',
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
        /* القرار 85 §3: the debt circle at 28 — FILLED green for «لك»,
           HOLLOW petrol for «عليك», never flipped, no EntityMark around
           it. */
        <span className="mds-balance-row-circle" aria-hidden="true">
          {direction === 'in' ? <MoneyInIcon /> : <MoneyOutIcon />}
        </span>
      ) : null}
      <span className="mds-balance-row-text">
        {/* #139 (مراجعة الهاتف): الرباعية المشتركة mds-truncate (مالكها
            واحد في base.css — انضباط ds-dup) تحمل «…» مع القص، كما في
            توأم LedgerRow — قبلها كان القص صلباً بلا نقاط (43 خلية
            مقيسة). */}
        <span className="mds-balance-row-name mds-type-body-strong mds-clamp-2">{label}</span>
        <span className="mds-balance-row-caption mds-type-caption">
          {/* البند 153: a STRING caption isolates its date/time/phone
              runs with the shared IsolatedText (the ObjectRow contract —
              «يستحق 30/11 · طلب 1175» passes check 21 now); a NODE
              caption passes through untouched (the host's own markup). */}
          {typeof caption === 'string' ? IsolatedText({ text: caption }) : caption}
          {/* C2.4 (#104/5، الفحص 9): الفاصل ملحم بما قبله وبما بعده —
              «طلب · 5» وحدة واحدة تلتف معاً فلا يبدأ «·» سطراً مرسوماً
              ولا ينهيه في أي عرض مضيف. */}
          {caption && ageDays !== undefined ? '\u00A0·\u00A0' : ''}
          {ageDays !== undefined ? ageWords(ageDays) : ''}
        </span>
      </span>
      <span className="mds-balance-row-amount mds-type-amount-row">
        {/* §2.3: the amount takes the circle's color; the sentence
            layout keeps the text color (§2.6). The reader hears the debt
            word the visual omits (§6). */}
        <Money
          value={amount}
          size={mode === 'detailed' ? 'lg' : 'md'}
          direction={layout === 'row' ? direction : undefined}
          srDebt={layout === 'row' && direction !== undefined ? (direction === 'in' ? 'forYou' : 'againstYou') : undefined}
        />
      </span>
    </div>
  );
}
