/**
 * AskTrial — تجربة داخل المحادثة (MICRO-R8، القسم 1، الشكل «تجربة»).
 * اختيار الشيء، ثم الرقم الذي يتغير، ثم طريقة الحساب، ثم النتيجة. لا زر
 * حفظ فيه: التجربة لا تُحفظ.
 */
import { ChevronDownIcon } from '../../icons';
import { AmountField } from '../AmountField/index';
import { Button } from '../Button/index';
import { Money } from '../Money/index';
import { QuantityStepper } from '../QuantityStepper/index';
import { SegmentedControl } from '../SegmentedControl/index';
import type { AskTrialProps } from './AskTrial.types';
import './AskTrial.css';

export function AskTrial({ label, pick, input, basis, result, action, className, ref, ...rest }: AskTrialProps) {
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
          <Money size="inherit" value={result.value} />
        </span>
        {result.line ? <p className="mds-ask-trial-result-line mds-type-label">{result.line}</p> : null}
      </div>
      {action ? <Button variant="secondary" onPress={action.onPress}>{action.label}</Button> : null}
    </div>
  );
}
