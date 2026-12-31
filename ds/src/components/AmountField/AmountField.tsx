/**
 * AmountField — the amount input (ADDENDUM §1.3, BRIEF 9.4).
 *
 * - Height size.amount-field (72), r-md, surface, the border.field hairline,
 *   horizontal padding chip-padding (§1.3-2). The digits render
 *   amount-input 32/40/500 tabular inside a dir=ltr isolation, START
 *   aligned; the unit «د» sits FIXED at the end as body-strong
 *   text-secondary — never removable, never in the label (ق5).
 * - Starts EMPTY (rule 15/§1.3-4) — no placeholder (ق2).
 * - inputmode=decimal, enterkeyhint=next, NO type=number (23.24(10)); the
 *   entry normalizes per ADDENDUM §1.3-5 (Arabic-Indic → western, «٫»/«,» →
 *   «.», ≤3 fraction digits, no thousand separators while typing).
 * - On blur the value displays MONEY-formatted without the unit
 *   («1,280.500» — the thousands grouping, ADDENDUM §1.4); on focus it
 *   returns to the raw digits (§1.3-5).
 * - If the digits outgrow amount-input: one step down to number-lg
 *   (23.20, ADDENDUM 2.1), then the field scrolls horizontally — never
 *   clipping (ق6: «1,250,000.125» fits at 320 unfclipped).
 * - ROUND-FIX A1 (R2/2): the step-down is decided by the field's WIDTH,
 *   not by counting characters — the shared fit rule (lib/fit-amount)
 *   steps the typed digits down the type scale until the whole amount
 *   sits in the box with its «د» (on the 200% font «1,245.750» hid its
 *   last digit behind a 183px scroll at 360). The 13-character rule stays
 *   as the floor; past the last step the field still scrolls, never clips.
 * - error: the problem border + the solution caption («اكتب المبلغ
 *   بالأرقام» / «اكتب مبلغاً أكبر من صفر», §1.3-4); draft leaves the field
 *   unchanged (the badge rides SaveState).
 */
import { useCallback, useRef, useState } from 'react';
import { FIT_LADDERS, inputTextWidth, useFitAmount } from '../../lib/fit-amount';
import { normalizeAmount } from '../../lib/normalize-amount';
import { formatMoney } from '../../lib/format-money';
import { getMoneyTexts } from '../../i18n/ar';
import type { AmountFieldProps } from './AmountField.types';
import { FieldErrorIcon } from '../../icons';
import './AmountField.css';

export function AmountField({
  label,
  caption,
  value = '',
  onChange,
  disabled = false,
  state = 'idle',
  draft = false,
  className,
  id,
  style,
  ref,
  useSystemKeyboard = true,
  allowZero = false,
  placeholder,
  mode = 'auto',
  ...rest
}: AmountFieldProps) {
  const [focused, setFocused] = useState(false);
  const classes = [
    'mds-amount-field',
    disabled ? 'mds-amount-field--disabled' : '',
    state === 'error' ? 'mds-amount-field--error' : '',
    draft ? 'mds-amount-field--draft' : '',
    mode === 'on-dark' ? 'mds-amount-field--on-dark' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  // §1.3-5: raw digits while focused; on blur the Money grouping without
  // the unit — 79(ز)/ف2: ALWAYS 3 fraction digits («2.5» → «2.500») with
  // the thousands grouping, through formatMoney's ONE rule; on focus it
  // returns to the raw digits (§1.3-5).
  const display = focused || value === ''
    ? value
    : (() => {
        const r = formatMoney(value, { texts: getMoneyTexts() });
        return r.int + r.frac;
      })();

  // MANAGE §3.2: «−» is refused at typing AND pasting — a raw value
  // carrying a negative sign refuses the whole change (ق1: pasting «−5»
  // leaves the value empty), never partially stripping it. And with
  // allowZero=false (the default, ن-خ16) a zero-only value is refused
  // the same way — the app's error state carries the wording
  // («اكتب مبلغاً أكبر من صفر», §1.3-4).
  /* A1: the input's text (scrollWidth is its natural width) fits the field
   * box beside the fixed unit; the caller's ref rides the same node. */
  const inputRef = useRef<HTMLInputElement | null>(null);
  const setInput = useCallback((node: HTMLInputElement | null) => {
    inputRef.current = node;
    if (typeof ref === 'function') ref(node);
    else if (ref) ref.current = node;
  }, [ref]);
  useFitAmount({
    content: inputRef,
    ladder: FIT_LADDERS.input,
    unit: (el) => el.parentElement?.querySelector(':scope > .mds-amount-field-unit') ?? null,
    box: (el) => el.closest('.mds-amount-field-box'),
    natural: inputTextWidth,
    enabled: !disabled,
  });

  const isZeroOnly = (normalized: string): boolean => {
    if (normalized === '' || !/^[0.]+$/.test(normalized)) return false;
    return !allowZero;
  };
  const handleChange = (raw: string) => {
    if (raw.includes('-') || raw.includes('−')) return;
    const normalized = normalizeAmount(raw);
    if (isZeroOnly(normalized)) return;
    onChange?.(normalized);
  };

  return (
    <div id={id} style={style} className={classes} data-ds-check="amount-field" {...rest}>
      <span className="mds-amount-field-label mds-type-label">{label}</span>
      <div className="mds-amount-field-box">
        <input
          ref={setInput}
          className={[
            'mds-amount-field-input',
            // ADDENDUM 2.1: past 13 characters the type drops in ONE step to
            // number-lg — the shared .mds-number-lg class (base.css), exactly
            // the Money/HeroSurface drop (23.20).
            display.length > 13 ? 'mds-number-lg' : '',
          ]
            .filter(Boolean)
            .join(' ')}
          inputMode={useSystemKeyboard ? 'decimal' : 'none'}
          enterKeyHint="next"
          value={display}
          placeholder={placeholder}
          disabled={disabled}
          aria-label={label}
          aria-invalid={state === 'error' || undefined}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          data-long={display.length > 13 ? 'true' : undefined}
          onChange={(e) => handleChange(e.target.value)}
        />
        <span className="mds-amount-field-unit">{getMoneyTexts().unit}</span>
      </div>
      {state === 'error' && caption ? (
        /* R2/19 (ROUND-FIX ب8): ONE error line for every field — under
           the field, with the icon (TextArea's anatomy). */
        <span className="mds-amount-field-help mds-amount-field-help--error">
          <FieldErrorIcon size={16} />
          <span>{caption}</span>
        </span>
      ) : caption ? (
        <span className="mds-amount-field-help">{caption}</span>
      ) : null}
    </div>
  );
}
