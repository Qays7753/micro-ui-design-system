/**
 * AskTrial — تجربة داخل المحادثة (MICRO-R8، القسم 1، الشكل «تجربة»).
 * اختيار الشيء، ثم الرقم الذي يتغير، ثم طريقة الحساب، ثم النتيجة. لا زر
 * حفظ فيه: التجربة لا تُحفظ.
 */
import { useRef } from 'react';
import { ChevronDownIcon } from '../../icons';
import { FIT_LADDERS, useFitAmount } from '../../lib/fit-amount';
import { AmountField } from '../AmountField/index';
import { Button } from '../Button/index';
import { Money } from '../Money/index';
import { QuantityStepper } from '../QuantityStepper/index';
import { SegmentedControl } from '../SegmentedControl/index';
import type { AskTrialProps } from './AskTrial.types';
import './AskTrial.css';

/** D4: the magnitude of a formatted amount — its leading sign dropped
 *  (U+2212, the hyphen or the plus). Money refuses a signed value with a
 *  direction (decision 85: the value must be ≥ 0), so the loss's number
 *  reaches it unsigned. */
function magnitudeOf(value: string): string {
  return value.trim().replace(/^[\u2212+\-]\s*/, '');
}

export function AskTrial({ label, pick, input, basis, result, action, className, ref, ...rest }: AskTrialProps) {
  /* D10 (ROUND-FIX §9, agent 5 task 2): the result number never leaves the
   * screen at 320 and 200%. Money `size="inherit"` never fits by itself — the
   * host owns the size — so the trial applies the shared fit rule (lib/
   * fit-amount) on the result with Money's own terms: the visual is the
   * extent, the unit gap is the fixed part, and the ladder starts at the
   * result's own number-lg token. Measured before, on 320 at 200%: «1,250.000»
   * ran to −24 at 56px; after: title-section, inside the viewport. */
  const resultRef = useRef<HTMLSpanElement | null>(null);
  useFitAmount({
    content: resultRef,
    ladder: FIT_LADDERS.lg,
    enabled: result.value !== null,
    measure: (el) => el.querySelector<HTMLElement>('.mds-money-visual'),
    fixed: (el) => {
      const visual = el.querySelector<HTMLElement>('.mds-money-visual');
      return visual ? parseFloat(getComputedStyle(visual).columnGap) || 0 : 0;
    },
  });
  return (
    <div
      {...rest}
      ref={ref}
      className={['mds-ask-trial', className].filter(Boolean).join(' ')}
      role="group"
      aria-label={label}
      data-ds-check="ask-trial"
    >
      <button type="button" className="mds-ask-trial-pick" onClick={pick.onPress}>
        <span className="mds-ask-trial-pick-label mds-type-caption">{pick.label}</span>
        <span className="mds-ask-trial-pick-value mds-type-body-strong">{pick.value}</span>
        <ChevronDownIcon size={16} />
      </button>
      {input.kind === 'percent' ? (
        <QuantityStepper
          className="mds-ask-trial-percent"
          label={input.label}
          value={input.value}
          onChange={input.onChange}
          min={input.min ?? 5}
          max={input.max ?? 90}
          step={input.step ?? 5}
          unit="%"
        />
      ) : (
        <AmountField label={input.label} value={input.value} onChange={input.onChange} />
      )}
      {basis ? (
        <SegmentedControl equal label={basis.label} leading={basis.options} value={basis.value} onChange={basis.onChange} />
      ) : null}
      <div className={`mds-ask-trial-result${result.loss ? ' mds-ask-trial-result--loss' : ''}`} role="status">
        <span className="mds-ask-trial-result-label mds-type-label">{result.label}</span>
        <span className="mds-ask-trial-result-value">
          {/* D4 (owner, 31/12/2026): a loss is the WORD «خسارة» (the host's
              `label`) plus the number WITHOUT a minus — Money's `loss`
              direction renders the magnitude unsigned and red. The minus is
              only for a balance below zero (a host that passes no `loss`
              keeps the value's own sign). */}
          <Money size="inherit" ref={resultRef} value={result.loss && result.value !== null ? magnitudeOf(result.value) : result.value} direction={result.loss ? 'loss' : undefined} />
        </span>
        {result.line ? <p className="mds-ask-trial-result-line mds-type-label">{result.line}</p> : null}
      </div>
      {action ? <Button variant="secondary" onPress={action.onPress}>{action.label}</Button> : null}
    </div>
  );
}
