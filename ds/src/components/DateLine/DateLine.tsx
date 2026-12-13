/**
 * DateLine — a financial movement's date (MANAGE-COMPONENTS-SPECS §2.4).
 *
 * - Collapsed: a row-plain button — the calendar icon 20 text-secondary,
 *   8, the text `body` («التاريخ: اليوم» when value === today, else
 *   «التاريخ: {date}» via formatDateParts), and at the END the expand
 *   icon that rotates 180° when open. The WHOLE row is the hit area.
 * - Open: the MonthGrid (single) at the sheet's full width under the row,
 *   `max` = today — the days after it never answer (ق1). Picking a day
 *   folds the grid and updates the text.
 * - `hidden` leaves NOTHING in the DOM (ق3); the value rides app state.
 * - Screen reader: the row button carries aria-expanded and a name of the
 *   visible text plus the date in words («التاريخ: اليوم، 28 تشرين الثاني
 *   2026») with the Shami month names from sr.month.*.
 * - The fold motion: the dedicated ح39 tokens land with the motion
 *   addendum («يُكمَّل بعد الدمج» — REPORT-B); until then the grid folds
 *   without animation and the icon rotates on the press duration.
 */
import { useState } from 'react';
import { t } from '../../i18n/ar';
import { IsolatedText } from '../../lib/isolate';
import { CalendarIcon, ExpandIcon, FieldErrorIcon } from '../../icons';
import { MonthGrid } from '../MonthGrid/index';
import { formatDateParts } from '../../lib/format-period';

/** The component's contract is ISO (§2.4); the library's date strings are
 *  DD/MM/YYYY — the boundary convert lives here. */
function isoToParts(iso: string): { year: number; month: number; day: number } | undefined {
  const m = /^(-?\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return undefined;
  const [, y, mo, d] = m;
  const year = Number.parseInt(y, 10);
  const month = Number.parseInt(mo, 10);
  const day = Number.parseInt(d, 10);
  if (!Number.isFinite(year) || !Number.isFinite(month) || !Number.isFinite(day)) return undefined;
  return { year, month, day };
}
import type { DateLineProps } from './DateLine.types';
import './DateLine.css';

export function DateLine({
  value,
  today,
  onChange,
  hidden = false,
  disabled = false,
  error,
  className,
  id,
  style,
  ref,
}: DateLineProps) {
  const [open, setOpen] = useState(false);
  if (hidden) {
    // ق3: nothing in the DOM — the app keeps the state.
    return null;
  }
  const sameDay = value === today;
  const parts = isoToParts(value);
  const text = sameDay ? t('t.date_today') : t('t.date_value', { date: parts ? formatDateParts(parts) : value });
  // The library dates ride DD/MM/YYYY — the grid gets the converted forms.
  const libDate = parts ? formatDateParts(parts) : value;
  const libToday = (() => {
    const p = isoToParts(today);
    return p ? formatDateParts(p) : today;
  })();
  const monthWord = parts ? t(`sr.month.${parts.month}` as never) : '';
  const inWords = parts ? `${parts.day} ${monthWord} ${parts.year}` : value;
  return (
    <div
      data-ds-check="date-line"
      ref={ref}
      id={id}
      style={style}
      className={[
        'mds-date-line',
        error ? 'mds-date-line--error' : '',
        className ?? '',
      ].filter(Boolean).join(' ')}
    >
      <button
        type="button"
        className={['mds-date-line-row', disabled ? 'mds-date-line-row--disabled' : ''].join(' ')}
        aria-expanded={open}
        aria-label={[text, inWords].filter(Boolean).join(t('sr.listSeparator'))}
        disabled={disabled}
        onClick={() => !disabled && setOpen((o) => !o)}
      >
        <span className="mds-date-line-icon" aria-hidden="true">
          <CalendarIcon size={20} weight="regular" />
        </span>
        {/* R3 (check 21): the line's date («التاريخ: 20/11/2026»)
            isolated digits, the word outside. */}
        <span className="mds-date-line-text">{IsolatedText({ text })}</span>
        <span
          className={['mds-date-line-chevron', open ? 'mds-date-line-chevron--open' : ''].join(' ')}
          aria-hidden="true"
        >
          <ExpandIcon size={20} weight="bold" />
        </span>
      </button>
      {error ? (
        <div className="mds-date-line-error mds-field-error-row" role="alert">
          <FieldErrorIcon size={16} weight="bold" />
          <span className="mds-type-caption-strong">{error}</span>
        </div>
      ) : null}
      {open ? (
        <div className="mds-date-line-grid">
          <MonthGrid
            mode="single"
            month={parts ? `${String(parts.month).padStart(2, '0')}/${parts.year}` : `${value.slice(5, 7)}/${value.slice(0, 4)}`}
            value={libDate}
            max={libToday}
            onChange={(v) => {
              if (typeof v === 'string') {
                onChange?.(v);
                setOpen(false);
              }
            }}
          />
        </div>
      ) : null}
    </div>
  );
}
