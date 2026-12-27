/**
 * ChartBalance.tsx — الميزان: نصف حلقة، أخضرها ما دخل، وبتروليها ما خرج.
 *
 * - حصة كل لون = رقمه ÷ (دخل + خرج). تساويا: يلتقيان عند العلامة في الأعلى.
 * - مبلغ قليل جداً يبقى نقطة ظاهرة. ومبلغ صفر أو سالب بلا لون.
 * - عند تغيّر الرقمين يتحرك الطرفان من مكانهما. أول فتح بلا حركة.
 * - مخفي، أو أحد الرقمين ناقص: الميزان رمادي كله. لا يظهر أيهما أكبر.
 */
import { useId } from 'react';
import { ChartFigure, HIDDEN_LABEL, MISSING_LABEL, names } from '../../lib/chart-kit/index';
import { StepArrow } from './ChartBalance.icons';
import type { ChartBalanceProps, ChartBalanceSide } from './ChartBalance.types';
import './ChartBalance.css';

const RADIUS = 92;
/** طول نصف الحلقة. */
const LENGTH = Math.PI * RADIUS;
/** طرفان مدوّران (18) والفراغ بينهما (4). */
const GAP = 22;
const DOT = 0.1;

/** طول كل لون على نصف الحلقة. صفر: لا يظهر. */
function arcsOf(income: number, expense: number): { income: number; expense: number } {
  if (income <= 0 && expense <= 0) return { income: 0, expense: 0 };
  if (expense <= 0) return { income: LENGTH, expense: 0 };
  if (income <= 0) return { income: 0, expense: LENGTH };
  const share = expense / (income + expense);
  const out = Math.min(LENGTH - GAP - DOT, Math.max(DOT, share * LENGTH - GAP / 2));
  return { income: LENGTH - out - GAP, expense: out };
}

/** الفرق يصغر إن طال، كي لا يلمس الحلقة. */
const textStep = (text: string): number => (text.length <= 9 ? 1 : text.length <= 10 ? 2 : 3);

const arcStyle = (length: number, color?: string) => ({
  strokeDasharray: `${length.toFixed(1)} 999`,
  opacity: length > 0 ? 1 : 0,
  ...(color ? { stroke: color } : null),
});

export function ChartBalance({
  title,
  caption,
  income,
  expense,
  center,
  emptyText,
  hiddenCenterLabel,
  hidden = false,
  hiddenLabel = HIDDEN_LABEL,
  missingLabel = MISSING_LABEL,
  previous,
  next,
  className,
  ref,
  ...rest
}: ChartBalanceProps) {
  const titleId = useId();
  const unknown = income.value === null || expense.value === null;
  const empty = !unknown && income.value === 0 && expense.value === 0;
  const arcs = hidden || unknown ? { income: 0, expense: 0 } : arcsOf(income.value ?? 0, expense.value ?? 0);
  const words = { hidden, hiddenLabel, missingLabel, smallFils: true };

  const side = (kind: 'income' | 'expense', data: ChartBalanceSide) => (
    <div className="mds-chart-balance-side">
      <dt className="mds-chart-balance-name">
        <span
          className={`mds-chart-balance-swatch mds-chart-balance-swatch--${kind}`}
          style={data.color ? { backgroundColor: data.color } : undefined}
          aria-hidden="true"
        />
        {data.name}
      </dt>
      <dd
        className={`mds-chart-kit-number mds-chart-balance-amount mds-chart-balance-amount--step-${
          hidden ? 1 : textStep(data.text)
        }`}
      >
        <ChartFigure text={data.text} unit={data.unit} missing={data.value === null} {...words} />
      </dd>
    </div>
  );

  return (
    <section
      {...rest}
      ref={ref}
      className={names('mds-chart-kit-card', 'mds-chart-balance', hidden && 'mds-chart-balance--hidden', className)}
      aria-labelledby={titleId}
    >
      <header className="mds-chart-balance-header">
        <div>
          <h2 id={titleId} className="mds-chart-balance-title">
            {title}
          </h2>
          {caption ? <p className="mds-chart-balance-caption">{caption}</p> : null}
        </div>
        {previous || next ? (
          <div className="mds-chart-balance-steps">
            {previous ? (
              <button
                type="button"
                className="mds-chart-balance-step"
                aria-label={previous.label}
                disabled={previous.disabled}
                onClick={previous.onPress}
              >
                <StepArrow side="right" />
              </button>
            ) : null}
            {next ? (
              <button
                type="button"
                className="mds-chart-balance-step"
                aria-label={next.label}
                disabled={next.disabled}
                onClick={next.onPress}
              >
                <StepArrow side="left" />
              </button>
            ) : null}
          </div>
        ) : null}
      </header>
      <div className="mds-chart-balance-scale">
        <svg className="mds-chart-balance-art" viewBox="0 0 220 126" aria-hidden="true" focusable="false">
          <path className="mds-chart-balance-track" d="M18 112a92 92 0 0 1 184 0" />
          <path
            className="mds-chart-balance-arc mds-chart-balance-arc--expense"
            d="M18 112a92 92 0 0 1 184 0"
            style={arcStyle(arcs.expense, expense.color)}
          />
          <path
            className="mds-chart-balance-arc mds-chart-balance-arc--income"
            d="M202 112a92 92 0 0 0 -184 0"
            style={arcStyle(arcs.income, income.color)}
          />
          <rect className="mds-chart-balance-half" x="109" y="0" width="2" height="6" rx="1" />
        </svg>
        <div className={names('mds-chart-balance-center', empty && !hidden && 'mds-chart-balance-center--empty')} aria-live="polite">
          {empty && !hidden ? (
            <p className="mds-chart-balance-word">{emptyText}</p>
          ) : (
            <>
              <p className="mds-chart-balance-word">{hidden ? hiddenCenterLabel : center.label}</p>
              <p
                className={`mds-chart-kit-number mds-chart-balance-difference mds-chart-balance-difference--step-${
                  hidden ? 1 : textStep(center.text ?? '')
                }`}
                style={center.color && !hidden ? { color: center.color } : undefined}
              >
                <ChartFigure
                  text={center.text ?? ''}
                  unit={center.unit}
                  missing={!hidden && (unknown || center.text === null)}
                  {...words}
                />
              </p>
            </>
          )}
        </div>
      </div>
      <dl className="mds-chart-balance-sides">
        {side('income', income)}
        {side('expense', expense)}
      </dl>
    </section>
  );
}
