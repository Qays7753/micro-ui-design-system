/**
 * FundPicker.tsx — the fund picker (ADDENDUM §3.5, as amended by the
 * library review R2/3 — ROUND-FIX A3).
 *
 * - The FORM follows the fund count (criterion 1):
 *   - ONE fund: a size.row-plain line with NO picker — the icon 20 at the
 *     start, «من:» (or «إلى:» with `in`) in label text-secondary, the name
 *     body-strong. The press opens the funds sheet (the one row).
 *   - 2-4 funds (R2/3): FULL-WIDTH ROWS in a radiogroup — the icon, the
 *     name FIRST (it wraps, it never truncates), the balance Money at the
 *     END of the row, the ✓ on the chosen one. The review measured the
 *     chip row: on the 200% font the name vanished and only an icon and
 *     an amount stayed; on 100% the second name was cut and its balance
 *     ran off the screen. The rows are the sheet's own rows (ObjectRow),
 *     so the fund reads the same inline and in the sheet.
 *   - 5+ funds: a TextField-look field (the shared picker anatomy)
 *     showing the chosen fund, opening a sheet of size.row-plain rows:
 *     the icon, the name, the balance Money at the end.
 * - TRANSFER is the host's composition: two pickers, the second marking
 *   the from-fund disabled — the row reads «هذا صندوق المصدر» and cannot
 *   be chosen (criterion 2).
 * - Saving with no choice (more than one fund): «اختر الصندوق» under the
 *   rows with the error icon (§3.5-4, R2/19).
 * - Motion: the selection rides the rows' own motion; the transfer
 *   switch is the host's fade (§3.5-5).
 * - Screen reader (§3.5-7): a radiogroup; a row reads «درج الكاش،
 *   الرصيد 271 دينار و250 فلس» — the balance's words through
 *   formatMoney (hidden amounts hide them, §3.5-6).
 */
import { useId, useState } from 'react';
import { t } from '../../i18n/ar';
import { getMoneyTexts } from '../../i18n/ar';
import { formatMoney } from '../../lib/format-money';
import { useAmountVisibility } from '../../lib/amount-visibility';
import { usePress } from '../../lib/use-press';
import { Money } from '../Money/index';
import { ObjectRow } from '../ObjectRow/index';
import { SelectedIcon, FieldErrorIcon } from '../../icons';
import { Sheet } from '../Sheet/index';
import type { FundOption, FundPickerProps } from './FundPicker.types';
import './FundPicker.css';

export function FundPicker({
  label,
  items,
  value,
  direction = 'out',
  onChange,
  disabled = false,
  state = 'idle',
  className,
  id,
  style,
  ref,
  ...rest
}: FundPickerProps) {
  const [sheetOpen, setSheetOpen] = useState(false);
  const errorId = useId();
  /* البند 210 (فحص المكوّنات 25/12/2026): حُذف الصنف الجذري الميت
     mds-fund-picker--error — الشكل الحي لخطأ الحفظ هو سطر
     .mds-fund-picker-error وحده أسفل الصف، وentry الحارس حُذف معه. */
  const classes = [
    'mds-fund-picker',
    disabled ? 'mds-fund-picker--disabled' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');
  const showError = state === 'error' && items.length > 1 && value === undefined;

  return (
    <div ref={ref} id={id} style={style} className={classes} data-count={items.length} data-ds-check="fund-picker" {...rest}>
      {items.length === 1 ? (
        <SingleFundRow fund={items[0]} direction={direction} disabled={disabled} onOpen={() => setSheetOpen(true)} />
      ) : items.length <= 4 ? (
        <RowsForm label={label} items={items} value={value} disabled={disabled} onChange={onChange} invalid={showError} />
      ) : (
        <FieldForm
          label={label}
          fund={items.find((item) => item.value === value)}
          disabled={disabled}
          onOpen={() => setSheetOpen(true)}
        />
      )}
      {showError ? (
        /* R2/19: one error line for every field — under the field, with
           the icon (TextArea's anatomy). */
        <span id={errorId} className="mds-fund-picker-error mds-type-caption" data-ds-check="field-error">
          <FieldErrorIcon size={16} />
          <span>{t('fund.choose')}</span>
        </span>
      ) : null}
      {sheetOpen ? (
        <FundSheet
          label={label}
          items={items}
          value={value}
          onPick={(next) => {
            onChange?.(next);
            setSheetOpen(false);
          }}
          onDismiss={() => setSheetOpen(false)}
        />
      ) : null}
    </div>
  );
}

/** The ONE-fund row: no picker, the icon, «من:», the name (§3.5-2). */
function SingleFundRow({
  fund,
  direction,
  disabled,
  onOpen,
}: {
  fund: FundOption;
  direction: 'in' | 'out' | 'transfer';
  disabled: boolean;
  onOpen: () => void;
}) {
  const { isPressed, pressProps } = usePress({ onPress: onOpen, disabled });
  const classes = [
    'mds-fund-single',
    isPressed ? 'mds-fund-single--pressed' : '',
  ]
    .filter(Boolean)
    .join(' ');
  return (
    <button type="button" className={classes} disabled={disabled} {...pressProps}>
      <span className="mds-fund-single-icon" aria-hidden="true">{fund.leading}</span>
      <span className="mds-fund-single-prefix mds-type-label">{t(direction === 'in' ? 'fund.to' : 'fund.from')}</span>
      <span className="mds-fund-single-name mds-type-body-strong">{fund.label}</span>
    </button>
  );
}

/** The accessible name of a fund row: «درج الكاش، الرصيد 271 دينار و250
 *  فلس» — the balance's words (hidden amounts hide them, §3.5-6); a
 *  disabled transfer row appends «هذا صندوق المصدر» (§3.5-2). */
function fundRowName(fund: FundOption, hidden: boolean): string {
  let name = fund.label;
  if (fund.balance !== undefined) {
    const balance = formatMoney(fund.balance, { hidden, texts: getMoneyTexts() });
    name = t('fund.srChip', { name, balance: balance.aria });
  }
  if (fund.disabled) {
    name = t('fund.srChipDisabled', { name });
  }
  return name;
}

/** The 2-4 form (R2/3, ROUND-FIX A3): full-width rows — the name first and
 *  whole (it wraps under the width pressure of the 200% font; ObjectRow's
 *  `wrap` layout drops the end column under the text when the two do not
 *  fit side by side), the balance at the end of the row, the ✓ on the
 *  chosen row. The rows are the sheet's own, so a fund reads the same
 *  inline and in the sheet. */
function RowsForm({
  label,
  items,
  value,
  disabled,
  onChange,
  invalid,
}: {
  label: string;
  items: readonly FundOption[];
  value: string | undefined;
  disabled: boolean;
  invalid: boolean;
  onChange?: (value: string) => void;
}) {
  const { hidden } = useAmountVisibility();
  return (
    <div className="mds-fund-rows-form">
      <span className="mds-fund-rows-label mds-type-label">{label}</span>
      <div
        className="mds-fund-rows"
        role="radiogroup"
        aria-label={label}
        aria-invalid={invalid || undefined}
      >
        {items.map((fund) => {
          const chosen = fund.value === value;
          const off = disabled || fund.disabled;
          return (
            <ObjectRow
              key={fund.value}
              className="mds-fund-row"
              /* §3.5-7's radio semantics ride the row's own root button —
                 ObjectRow forwards its rest to the root; the two radio
                 attributes are spread so the row's props stay its own. */
              {...({ role: 'radio', 'aria-checked': chosen } as Record<string, unknown>)}
              aria-label={fundRowName(fund, hidden)}
              label={fund.label}
              leading={fund.leading}
              layout="wrap"
              value={fund.balance !== undefined ? <Money value={fund.balance} /> : undefined}
              trailing={chosen ? <SelectedIcon size={20} className="mds-fund-row-selected" /> : undefined}
              selected={chosen}
              disabled={off}
              /* The press stays on the row even when disabled: ObjectRow
                 keeps its root a button and the button carries `disabled`. */
              onPress={() => onChange?.(fund.value)}
            />
          );
        })}
      </div>
    </div>
  );
}

/** The 5+ form's field: the shared picker anatomy with the fund's icon
 *  and name. */
function FieldForm({
  label,
  fund,
  disabled,
  onOpen,
}: {
  label: string;
  fund: FundOption | undefined;
  disabled: boolean;
  onOpen: () => void;
}) {
  const { isPressed, pressProps } = usePress({ onPress: onOpen, disabled });
  const classes = [
    'mds-text-field-input',
    'mds-picker-field-box',
    isPressed ? 'mds-picker-field-box--pressed' : '',
  ]
    .filter(Boolean)
    .join(' ');
  return (
    <span className="mds-fund-field">
      <span className="mds-fund-field-label mds-type-label">{label}</span>
      <span className="mds-picker-field-row">
        <button type="button" className={classes} aria-label={label} disabled={disabled} {...pressProps}>
          {fund ? (
            <>
              <span className="mds-fund-field-icon" aria-hidden="true">{fund.leading}</span>
              <span className="mds-fund-field-name mds-type-body">{fund.label}</span>
            </>
          ) : (
            <span className="mds-fund-field-name mds-fund-field-name--empty" />
          )}
        </button>
      </span>
    </span>
  );
}

/** The funds sheet: row-plain rows — the icon, the name, the balance
 *  Money at the end (§3.5-2); the selected row carries the check. */
function FundSheet({
  label,
  items,
  value,
  onPick,
  onDismiss,
}: {
  label: string;
  items: readonly FundOption[];
  value: string | undefined;
  onPick: (value: string) => void;
  onDismiss: () => void;
}) {
  return (
    <Sheet label={label} onDismiss={onDismiss}>
      <div className="mds-fund-sheet-rows" role="listbox" aria-label={label}>
        {items.map((fund) => {
          const disabled = fund.disabled;
          return (
            <ObjectRow
              key={fund.value}
              label={fund.label}
              leading={fund.leading}
              value={fund.balance !== undefined ? <Money value={fund.balance} /> : undefined}
              trailing={fund.value === value ? <SelectedIcon size={20} className="mds-fund-row-selected" /> : undefined}
              disabled={disabled}
              onPress={disabled ? undefined : () => onPick(fund.value)}
            />
          );
        })}
      </div>
    </Sheet>
  );
}
