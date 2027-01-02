/**
 * QuantityStepper.tsx — the integer quantity stepper (BATCH2-SPECS §1.6).
 *
 * - A dir="ltr" group (the number line reads left-to-right even in the RTL
 *   app): minus button, the number field, plus button, 8 between them
 *   (§1.6-2, criterion 1: «+» sits visually to the RIGHT of «−»).
 * - The buttons: size.icon-button circles at r-full with a hairline
 *   surface-edge border, the 20 icon in text-primary, pressed =
 *   surface-pressed (23.2). A quick tap steps once; a HOLD steps once at
 *   the long-press threshold and then repeats every
 *   motion.response-max-ms (100ms — §1.6-5) until release, cancel, or
 *   unmount. The keyboard hold (Enter/Space) rides the same repeat.
 * - The number: a real input, amount-row figures, centered, no border,
 *   inputmode="numeric", its touch floor is size.touch-min wide. Typing is
 *   accepted live; an out-of-range (or non-numeric) value returns to the
 *   bound on blur (§1.6-5). The displayed value is DERIVED from the
 *   controlled prop (a draft exists only while focused — no setState in
 *   an effect anywhere).
 * - «−» disables at min and «+» at max (§1.6-4, criterion 2: aria-disabled)
 *   — impossible steps are visibly off, not silently dropped.
 * - Screen reader (§1.6-7): the group is role="group" named by the label;
 *   the buttons say «إنقاص» and «زيادة». The polite announcement of each
 *   new value is the HOST's live region (the same §1.4-7 pattern).
 * - No texts of its own beyond the screen-reader words — everything else
 *   is the app's label (§1.6-8).
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { t } from '../../i18n/ar';
import { AmountKeypad } from '../AmountKeypad/index';
import type { KeypadKey } from '../AmountKeypad/index';
import { Sheet } from '../Sheet/index';
import { MinusIcon } from '../../icons';
import { PlusIcon } from '../../icons';
import { usePress } from '../../lib/use-press';
import { getToken } from '../../tokens/tokens';
import type { QuantityStepperProps } from './QuantityStepper.types';
import './QuantityStepper.css';

/** The repeat cadence of a held stepper button (§1.6-5). */
const REPEAT_MS: number = getToken('motion.response-max-ms');

export function QuantityStepper({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  fractional = false,
  unit,
  disabled = false,
  variant = 'round',
  size = 'md',
  total,
  totalLabel,
  className,
  id,
  style,
  ref,
  ...rest
}: QuantityStepperProps) {
  // MANAGE §3.3: min defaults to 1 WITH fractional (the manage list 1.2),
  // 0 without it — the integer default untouched.
  const effMin = min ?? (fractional ? 1 : 0);
  /** The app owns the value; nothing passed = the lower bound (§1.6-4). */
  const current = value ?? effMin;
  // Fractional: «−» disabled when (value − 1) < min (§3.3) — 1.5 with
  // min 1 is the floor. Integer: the standing rule (current ≤ min) —
  // the same predicate for integers (current − 1 < min ≡ current ≤ min).
  const minusDisabled = disabled || (fractional ? current - 1 < effMin : current <= effMin);
  const plusDisabled = disabled || (max !== undefined && current >= max);
  /** The value for display: no trailing zeros — 2.5, never 2.500 (the
   *  quantity is not money, §3.3). */
  const displayValue = (): string => {
    if (!fractional) return String(current);
    return String(parseFloat(current.toFixed(3)));
  };
  /** The keypad sheet of the fractional mode (the value press opens it). */
  const [keypadOpen, setKeypadOpen] = useState(false);
  /** The keypad's own STRING draft — the dot must PERSIST between keys
   *  (a numeric round-trip would eat it: '2.' parses back to 2). */
  const [keypadDraft, setKeypadDraft] = useState<string | null>(null);
  /** Apply one keypad key to the draft (≤3 fraction digits), reporting
   *  every parsable step to the app. */
  const applyKey = (key: KeypadKey) => {
    const draftValue = keypadDraft ?? String(parseFloat(current.toFixed(3)));
    let next: string;
    if (key === 'backspace') {
      // drops the last CHARACTER of the displayed value.
      next = draftValue.slice(0, -1);
    } else {
      next = draftValue + key;
      const parts = next.split('.');
      if (parts.length > 2 || (parts[1] !== undefined && parts[1].length > 3)) return;
    }
    setKeypadDraft(next);
    const parsed = Number.parseFloat(next);
    if (!Number.isFinite(parsed)) return;
    if (parsed < effMin || (max !== undefined && parsed > max)) return;
    onChange?.(parseFloat(parsed.toFixed(3)));
  };

  /** The typing draft lives only while the field is focused; the displayed
   * value is derived, so an out-of-range draft returns to the bound on
   * blur. */
  const [draft, setDraft] = useState<string | null>(null);
  const shown = draft ?? String(current);

  /** The latest step function and value, read by the repeat interval (the
   * interval outlives renders; a captured stale step would freeze the
   * count). The refs are written from an effect — never during render. */
  const repeatTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const stepRef = useRef<(direction: 1 | -1) => void>(() => {});
  const valueRef = useRef<typeof value>(value);
  const stopRepeat = useCallback(() => {
    if (repeatTimer.current !== null) {
      clearInterval(repeatTimer.current);
      repeatTimer.current = null;
    }
  }, []);

  const doStep = useCallback(
    (direction: 1 | -1) => {
      setDraft(null);
      const base = valueRef.current ?? effMin;
      const next = fractional
        ? base + direction
        : base + direction * step;
      if (next < effMin || (max !== undefined && next > max)) return;
      onChange?.(Number.isInteger(next) ? next : Number(next.toFixed(3)));
    },
    [effMin, max, step, onChange, fractional],
  );
  useEffect(() => {
    stepRef.current = doStep;
    valueRef.current = value;
  });

  const startRepeat = useCallback((direction: 1 | -1) => {
    stopRepeat();
    stepRef.current(direction);
    repeatTimer.current = setInterval(() => stepRef.current(direction), REPEAT_MS);
  }, [stopRepeat]);

  // A repeat never survives the component's unmount.
  useEffect(() => stopRepeat, [stopRepeat]);

  const classes = [
    'mds-quantity-stepper',
    disabled ? 'mds-quantity-stepper--disabled' : '',
    total !== undefined ? 'mds-quantity-stepper--with-total' : '',
    variant === 'face' ? 'mds-quantity-stepper--face' : '',
    size === 'lg' ? 'mds-quantity-stepper--lg' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      ref={ref}
      id={id}
      style={style}
      className={classes}
      dir="ltr"
      role="group"
      aria-label={label}
      data-value={current}
      data-ds-check="quantity-stepper"
      {...rest}
    >
      <StepButton
        icon={<MinusIcon size={20} />}
        name={t('quantity.decrease')}
        disabled={minusDisabled}
        face={variant === 'face'}
        step={() => doStep(-1)}
        startRepeat={() => startRepeat(-1)}
        stopRepeat={stopRepeat}
      />
      {fractional ? (
        // MANAGE §3.3 ن-خ17: the value opens the keypad (decimal point,
        // ≤3 places) — no direct typing. The announced value carries the
        // unit («2.5 كغ», §3.3-3).
        <span className="mds-quantity-stepper-valuebox">
          <button
            type="button"
            className="mds-quantity-stepper-value mds-type-amount-row"
            disabled={disabled}
            aria-label={unit ? `${label} ${displayValue()} ${unit}` : `${label} ${displayValue()}`}
            data-ds-check="quantity-value"
            onClick={() => setKeypadOpen(true)}
          >
            {displayValue()}
          </button>
          {unit ? <span className="mds-quantity-stepper-unit mds-type-body">{unit}</span> : null}
        </span>
      ) : (
        /* R2/10 (جولة الإصلاح): the integer field and its unit share the
         * SAME value box as the fractional pair — an RTL island inside the
         * LTR group, so the unit follows the number in Arabic reading
         * («2 كغ», «2.5 كغ») as every amount in Micro does. */
        <span className="mds-quantity-stepper-valuebox">
          <input
            type="text"
            className="mds-quantity-stepper-input mds-type-amount-row"
            inputMode="numeric"
            aria-label={label}
            value={shown}
            disabled={disabled}
            onFocus={() => setDraft(String(current))}
            onChange={(event) => {
              const raw = event.currentTarget.value;
              setDraft(raw);
              const parsed = Number.parseInt(raw, 10);
              if (Number.isFinite(parsed) && parsed >= effMin && (max === undefined || parsed <= max)) {
                onChange?.(parsed);
              }
            }}
            onBlur={() => {
              const parsed = Number.parseInt(draft ?? '', 10);
              const bounded = Number.isFinite(parsed)
                ? Math.min(Math.max(parsed, effMin), max ?? Number.MAX_SAFE_INTEGER)
                : current;
              // a typed value returns to the bound AND snaps to the step grid
              // (§1.6-5 + the step contract)
              const snapped = Math.round(bounded / step) * step;
              const settled = Math.min(Math.max(snapped, effMin), max ?? Number.MAX_SAFE_INTEGER);
              if (settled !== current) onChange?.(settled);
              setDraft(null);
            }}
          />
          {unit ? <span className="mds-quantity-stepper-unit mds-type-body">{unit}</span> : null}
        </span>
      )}
      <StepButton
        icon={<PlusIcon size={20} />}
        name={t('quantity.increase')}
        disabled={plusDisabled}
        face={variant === 'face'}
        step={() => doStep(1)}
        startRepeat={() => startRepeat(1)}
        stopRepeat={stopRepeat}
      />
      {total !== undefined ? (
        /* 13-market S12/S13: the total block at the row's end side (the
         * model's .to) — the label caption over the app's amount node.
         * The slot sits INSIDE the dir=ltr group; CSS lands it on the
         * group's LEFT edge (the RTL screen's end side) exactly where
         * the model puts «المجموع تقريباً». */
        <span className="mds-quantity-stepper-total">
          {totalLabel ? <small className="mds-type-caption">{totalLabel}</small> : null}
          <span className="mds-quantity-stepper-total-value">{total}</span>
        </span>
      ) : null}
      {fractional && keypadOpen ? (
        /* §3.3: the keypad in a sheet — the live-sheets registry stacks it
            at layer.sheet-2 automatically when the stepper rides a sheet. */
        <Sheet
          label={label}
          /* 12-sheet-or-page (الجولة 4 البند 6): لوح الإدخال القصير —
           *  variant="choice" (أبيض، لوحة المفاتيح مباشرة عليه). */
          variant="choice"
          onDismiss={() => {
            setKeypadOpen(false);
            setKeypadDraft(null);
          }}
        >
          <AmountKeypad
            value={keypadDraft ?? String(parseFloat(current.toFixed(3)))}
            onChange={applyKey}
            onLongPress={() => {
              setKeypadDraft(null);
              onChange?.(effMin);
            }}
          />
        </Sheet>
      ) : null}
    </div>
  );
}

/** One stepper button: the bordered circle with its 20 icon. A quick tap
 * steps once (usePress's onPress); a hold starts the repeat cadence. The
 * stop handlers ride AFTER the spread so the release truly stops the
 * cadence (a spread placed last would override them). */
function StepButton({
  icon,
  name,
  disabled,
  face = false,
  step,
  startRepeat,
  stopRepeat,
}: {
  icon: React.ReactNode;
  name: string;
  disabled: boolean;
  face?: boolean;
  step: () => void;
  startRepeat: () => void;
  stopRepeat: () => void;
}) {
  const { isPressed, pressProps } = usePress({
    onPress: step,
    onLongPress: startRepeat,
    disabled,
  });
  const classes = [
    'mds-quantity-stepper-button',
    isPressed ? 'mds-quantity-stepper-button--pressed' : '',
    face ? 'mds-quantity-stepper-button--face' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type="button"
      className={classes}
      aria-label={name}
      aria-disabled={disabled || undefined}
      disabled={disabled}
      onKeyDown={(event) => {
        // The keyboard hold rides the same repeat cadence: the first
        // keydown steps, a held key repeats, keyup stops (the browser's
        // click on keyup hits no onClick — no double step).
        if ((event.key === ' ' || event.key === 'Enter') && !event.repeat) {
          event.preventDefault();
          startRepeat();
        }
      }}
      onKeyUp={(event) => {
        if (event.key === ' ' || event.key === 'Enter') stopRepeat();
      }}
      {...pressProps}
      onPointerUp={(event) => {
        stopRepeat();
        pressProps.onPointerUp(event);
      }}
      onPointerCancel={(event) => {
        stopRepeat();
        pressProps.onPointerCancel(event);
      }}
    >
      {face ? <span className="mds-quantity-stepper-face" aria-hidden="true">{icon}</span> : icon}
    </button>
  );
}
