/**
 * DataTable.tsx — the batch-2 data table (BATCH2-SPECS §1.16).
 *
 * - The ONLY place with `line-table` hairlines (BRIEF 5.2: inside tables
 *   only): below the header row and BETWEEN data rows — never vertical
 *   lines between columns, never after the last row.
 * - Lives inside its own Surface with zero padding, so the hairlines run
 *   edge to edge; cells pad themselves 12 block / 16 inline (the row
 *   padding tokens), so a numeric row (amount-row line 24) stands at 48
 *   (§1.16-2's arithmetic).
 * - Column headers ride items[0] as plain strings (§1.16-8: from the
 *   app) and render label-strong in text-secondary.
 * - A column whose data cells are ALL numbers or Money nodes is NUMERIC:
 *   end-aligned (left in LTR) with tabular digits (§1.16-2 + BRIEF 5.3).
 *   Numbers ride LTR isolation inside a bdi.
 * - Wider than its container: horizontal scroll with the first column
 *   STICKY (23.16) on a surface background; its 1px line-table END
 *   hairline appears only while the table is scrolled, and the next
 *   column shows at least 24px (the host's content width discipline).
 * - Loading: 3 skeleton rows (aria-busy). Empty: one «—» row. Motion:
 *   none (§1.16-5).
 * - Screen reader (§1.16-7): a real table, th scope="col", a visually
 *   hidden caption from `label`.
 */
import { isValidElement, useState } from 'react';
import { Money } from '../Money/index';
import { Skeleton } from '../Skeleton/index';
import { Surface } from '../Surface/index';
import type { DataTableCell, DataTableProps, DataTableRow } from './DataTable.types';
import './DataTable.css';

const MISSING = '—';
const SKELETON_ROWS = 3;

/** A cell is numeric-shape when it is a plain number or a Money node
 * (§1.16-2: the end-aligned tabular column). */
function isNumericCell(cell: DataTableCell): boolean {
  if (typeof cell === 'number') return true;
  return isValidElement(cell) && cell.type === Money;
}

/** A column is numeric when EVERY data cell in it is numeric-shape —
 * text in the column keeps it start-aligned. */
function numericColumns(rows: readonly DataTableRow[]): boolean[] {
  const width = rows.reduce((max, row) => Math.max(max, row.length), 0);
  const numeric: boolean[] = [];
  for (let col = 0; col < width; col += 1) {
    let all = true;
    for (const row of rows) {
      const cell = row[col];
      if (cell === undefined || cell === null || cell === '') {
        // The missing «—» cell does not break the column's alignment.
        continue;
      }
      if (!isNumericCell(cell)) {
        all = false;
        break;
      }
    }
    numeric.push(all);
  }
  return numeric;
}

function Cell({ cell, numeric }: { cell: DataTableCell; numeric: boolean }) {
  // The column's alignment class rides every cell of a numeric column —
  // numbers, Money nodes, and the missing «—» keep the column's rhythm.
  const cellClass = numeric
    ? 'mds-data-table-cell mds-data-table-cell--numeric'
    : 'mds-data-table-cell';
  if (cell === undefined || cell === null || cell === '') {
    // BRIEF 8: the missing value is «—», never a zero.
    return <td className={`${cellClass} mds-data-table-cell--missing`}>{MISSING}</td>;
  }
  if (typeof cell === 'number') {
    // 0.2-3: digits in LTR isolation with equal-width digits; the numeric
    // column rides the shared amount-row quartet (BRIEF 5.3: numbers
    // below 20 are Plex tabular). The ds-tabular probe marker stays
    // reserved for the lab's equal-width 111/888 pair.
    return (
      <td className={cellClass}>
        <bdi dir="ltr" className="mds-data-table-number mds-type-amount-row">
          {cell}
        </bdi>
      </td>
    );
  }
  if (typeof cell === 'string') {
    return (
      <td className={cellClass}>
        <bdi dir="auto" className="mds-data-table-text">{cell}</bdi>
      </td>
    );
  }
  if (typeof cell === 'object' && cell !== null && 'money' in cell) {
    // القرار 85 §2.4: a cell that IS an amount with its meaning — the
    // months table's «موجب أخضر، سالب أحمر و«−»» — through Money.
    return (
      <td className={cellClass}>
        <Money value={cell.money} direction={cell.direction} />
      </td>
    );
  }
  return <td className={cellClass}>{cell}</td>;
}

export function DataTable({
  label,
  items,
  state = 'idle',
  className,
  id,
  style,
  ref,
  ...rest
}: DataTableProps) {
  const [scrolled, setScrolled] = useState(false);
  const classes = [
    'mds-data-table',
    /* The scrolled modifier rides the sticky column's END hairline only
     * while the table is horizontally scrolled (23.16). */
    scrolled ? 'mds-data-table--scrolled' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  // items[0] is the header row (plain strings); the rest are data rows.
  // During loading the headers may still be known (they are the app's
  // static labels) — they render, while the DATA rests on skeletons.
  const hasHeaders = items.length > 0;
  const headers = hasHeaders ? items[0] : [];
  const dataRows: readonly DataTableRow[] =
    state === 'loading' || state === 'empty' ? [] : items.slice(1);
  const numeric = numericColumns(dataRows);
  const empty = state === 'empty' || (state === 'idle' && items.length <= 1);
  /* Skeletons need a plausible width even when nothing is known: three
   * cells; the empty row spans what is known (one cell when nothing is). */
  const skeletonColumns = Math.max(headers.length, 3);
  const emptySpan = headers.length > 0 ? headers.length : 1;
  /* The measure probe rides the first data row only when the row is
   * entirely numeric — the one DETERMINISTIC rhythm (48 = the amount-row
   * line 24 + 2×12); text rows wrap with their content, so they carry
   * no fixed-height probe. */
  const probeRow =
    dataRows.length > 0 && dataRows[0].every((cell) => isNumericCell(cell));

  return (
    <div
      ref={ref}
      id={id}
      style={style}
      className={classes}
      aria-busy={state === 'loading' || undefined}
      data-ds-check="data-table"
      {...rest}
    >
      <Surface className="mds-data-table-surface">
        <div
          className="mds-data-table-scroll"
          onScroll={(event) => setScrolled(event.currentTarget.scrollLeft !== 0)}
        >
          <table className="mds-data-table-table">
            {/* §1.16-7: the caption is visually hidden — the table's name. */}
            <caption className="mds-visually-hidden">{label}</caption>
            {hasHeaders ? (
              <thead>
                <tr>
                  {headers.map((header) => (
                    <th key={String(header)} scope="col" className="mds-data-table-head mds-type-label-strong">
                      <bdi dir="auto">{String(header)}</bdi>
                    </th>
                  ))}
                </tr>
              </thead>
            ) : null}
            <tbody>
              {state === 'loading'
                ? Array.from({ length: SKELETON_ROWS }, (_, row) => (
                    <tr key={row} className="mds-data-table-row" aria-hidden="true">
                      {Array.from({ length: skeletonColumns }, (_, col) => (
                        <td key={col} className="mds-data-table-cell">
                          <Skeleton variant="body" />
                        </td>
                      ))}
                    </tr>
                  ))
                : empty
                  ? (
                      <tr className="mds-data-table-row">
                        <td
                          colSpan={emptySpan}
                          className="mds-data-table-cell mds-data-table-cell--missing"
                          data-ds-check="data-table-empty"
                        >
                          {MISSING}
                        </td>
                      </tr>
                    )
                  : dataRows.map((row, index) => (
                      <tr
                        key={`${index}-${row.map((cell) => (typeof cell === 'object' ? '' : String(cell))).join('→')}`}
                        className="mds-data-table-row"
                        data-ds-check={index === 0 && probeRow ? 'data-table-row' : undefined}
                      >
                        {row.map((cell, col) => (
                          <Cell key={col} cell={cell} numeric={numeric[col] ?? false} />
                        ))}
                      </tr>
                    ))}
            </tbody>
          </table>
        </div>
      </Surface>
    </div>
  );
}
