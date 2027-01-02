/**
 * RecordTable.tsx — MICRO-ADMIN: records in columns.
 *
 * - One DOM for both shapes: a real table from 1024 up, and below it the
 *   same rows laid as two lines (grid areas). The roles are written out
 *   because `display` strips a table's own semantics in some engines.
 * - The record's name is the button: one stop per row for the keyboard and
 *   the screen reader. The rest of the row answers the pointer too, unless
 *   the press landed on something with its own answer (a link, a button).
 * - Sorting on the phone rides one button and the choice sheet: there are
 *   no headers to press there.
 * - The app owns the order, the pages and every word of the data.
 */
import { useState, type MouseEvent, type ReactNode } from 'react';
import { ChevronDownIcon, SelectedIcon, SortIcon } from '../../icons';
import { t } from '../../i18n/ar';
import { Button } from '../Button/index';
import { EmptyState } from '../EmptyState/index';
import { ErrorState } from '../ErrorState/index';
import { ObjectRow } from '../ObjectRow/index';
import { Sheet } from '../Sheet/index';
import { Skeleton } from '../Skeleton/index';
import { Surface } from '../Surface/index';
import type { RecordTableColumn, RecordTableProps, RecordTableRow, RecordTableSort } from './RecordTable.types';
import './RecordTable.css';

const SKELETON_ROWS = 6;
const ORDER_WORDS = {
  text: { asc: 'recordTable.textAsc', desc: 'recordTable.textDesc' },
  number: { asc: 'recordTable.numberAsc', desc: 'recordTable.numberDesc' },
  date: { asc: 'recordTable.dateAsc', desc: 'recordTable.dateDesc' },
} as const;

const orderWord = (column: RecordTableColumn, direction: RecordTableSort['direction']) =>
  t(ORDER_WORDS[column.variant ?? 'text'][direction]);

/** The first press on a header: names from the start of the alphabet,
 *  numbers and dates from the biggest and the newest. */
const firstDirection = (column: RecordTableColumn): RecordTableSort['direction'] =>
  (column.variant ?? 'text') === 'text' ? 'asc' : 'desc';

const isUnknown = (cell: ReactNode) => cell === null || cell === undefined || cell === '';

export function RecordTable({
  label,
  columns,
  items,
  onOpen,
  sort,
  onSort,
  total,
  more,
  state = 'idle',
  emptyLabel,
  emptyAction,
  errorLabel,
  onRetry,
  className,
  ref,
  ...rest
}: RecordTableProps) {
  const [sorting, setSorting] = useState(false);
  const root = {
    ref,
    className: ['mds-record-table', className].filter(Boolean).join(' '),
    'data-ds-check': 'record-table',
    ...rest,
  };

  if (state === 'error') {
    return (
      <div {...root}>
        <ErrorState label={errorLabel} onRetry={onRetry} />
      </div>
    );
  }
  if (state === 'idle' && items.length === 0) {
    return (
      <div {...root}>
        <EmptyState label={emptyLabel} trailing={emptyAction} />
      </div>
    );
  }

  const first = state === 'loading' && items.length === 0;
  const sortable = onSort ? columns.filter((c) => c.sortable) : [];
  const sorted = sort ? columns.find((c) => c.key === sort.key) : undefined;
  const nextSort = (column: RecordTableColumn): RecordTableSort => ({
    key: column.key,
    direction:
      sort?.key === column.key ? (sort.direction === 'asc' ? 'desc' : 'asc') : firstDirection(column),
  });

  return (
    <div {...root} aria-busy={state === 'loading' || undefined}>
      {sortable.length ? (
        <Button variant="text" className="mds-record-table-sort" disabled={first} leading={<SortIcon size={20} />} onPress={() => setSorting(true)}>
          {sorted && sort ? `${sorted.label}: ${orderWord(sorted, sort.direction)}` : t('recordTable.sort')}
        </Button>
      ) : null}
      <Surface className="mds-record-table-surface">
        <table role="table" aria-label={label} className={state === 'loading' && !first ? 'mds-record-table-table mds-record-table-table--waiting' : 'mds-record-table-table'}>
          <thead role="rowgroup" className="mds-record-table-heads">
            <tr role="row">
              {columns.map((column) => (
                <Head
                  key={column.key}
                  column={column}
                  direction={sort?.key === column.key ? sort.direction : undefined}
                  onSort={onSort && column.sortable && !first ? () => onSort(nextSort(column)) : undefined}
                />
              ))}
            </tr>
          </thead>
          <tbody role="rowgroup">
            {first
              ? Array.from({ length: SKELETON_ROWS }, (_, row) => (
                  <tr key={row} className="mds-record-table-row mds-record-table-row--skeleton" aria-hidden="true">
                    {columns.map((column) => (
                      <td key={column.key} className={cellClass(column)}>
                        <Skeleton variant={column.phone === 'detail' || column.phone === 'note' ? 'caption' : 'body'} />
                      </td>
                    ))}
                  </tr>
                ))
              : items.map((item) => <Row key={item.id} item={item} columns={columns} onOpen={onOpen} />)}
          </tbody>
        </table>
      </Surface>
      {first ? null : <Foot shown={items.length} total={total} more={more} />}
      {sorting && onSort ? (
        <Sheet variant="choice" label={t('recordTable.sort')} onDismiss={() => setSorting(false)}>
          {sortable.flatMap((column) =>
            (firstDirection(column) === 'asc' ? (['asc', 'desc'] as const) : (['desc', 'asc'] as const)).map((direction) => {
              const chosen = sort?.key === column.key && sort.direction === direction;
              return (
                <ObjectRow
                  key={`${column.key}-${direction}`}
                  label={column.label}
                  caption={orderWord(column, direction)}
                  selected={chosen}
                  trailing={chosen ? <SelectedIcon size={20} className="mds-sheet-check" /> : undefined}
                  onPress={() => {
                    setSorting(false);
                    if (!chosen) onSort({ key: column.key, direction });
                  }}
                />
              );
            }),
          )}
        </Sheet>
      ) : null}
    </div>
  );
}

function cellClass(column: RecordTableColumn) {
  return [
    'mds-record-table-cell',
    column.variant === 'number' ? 'mds-record-table-cell--number' : '',
    column.phone ? `mds-record-table-cell--${column.phone}` : 'mds-record-table-cell--laptop',
  ]
    .filter(Boolean)
    .join(' ');
}

function Head({ column, direction, onSort }: { column: RecordTableColumn; direction: RecordTableSort['direction'] | undefined; onSort: (() => void) | undefined }) {
  return (
    <th
      role="columnheader"
      scope="col"
      aria-sort={direction ? (direction === 'asc' ? 'ascending' : 'descending') : undefined}
      className={column.variant === 'number' ? 'mds-record-table-head mds-record-table-head--number mds-type-label-strong' : 'mds-record-table-head mds-type-label-strong'}
    >
      {onSort ? (
        <button type="button" className={direction ? 'mds-record-table-order mds-record-table-order--on' : 'mds-record-table-order'} onClick={onSort}>
          {column.label}
          {direction ? (
            <>
              <ChevronDownIcon size={16} className={direction === 'asc' ? 'mds-record-table-arrow mds-record-table-arrow--asc' : 'mds-record-table-arrow'} />
              <span className="mds-visually-hidden">{orderWord(column, direction)}</span>
            </>
          ) : (
            <SortIcon size={16} className="mds-record-table-arrow" />
          )}
        </button>
      ) : (
        column.label
      )}
    </th>
  );
}

function Row({ item, columns, onOpen }: { item: RecordTableRow; columns: readonly RecordTableColumn[]; onOpen: ((id: string) => void) | undefined }) {
  const opens = onOpen !== undefined && !item.disabled;
  const onRow = (e: MouseEvent<HTMLTableRowElement>) => {
    if ((e.target as Element).closest('a, button, input, label')) return;
    // Selecting a phone number or a name with the mouse is not a press.
    if (window.getSelection?.()?.toString()) return;
    onOpen?.(item.id);
  };
  return (
    <tr
      role="row"
      className={[
        'mds-record-table-row',
        opens ? 'mds-record-table-row--opens' : '',
        item.selected ? 'mds-record-table-row--current' : '',
        item.disabled ? 'mds-record-table-row--disabled' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      aria-current={item.selected ? 'true' : undefined}
      onClick={opens ? onRow : undefined}
    >
      {columns.map((column, i) => {
        const cell = item.cells[column.key];
        const body = isUnknown(cell) ? (
          <>
            <span className="mds-record-table-unknown" aria-hidden="true">—</span>
            <span className="mds-visually-hidden">{t('recordTable.unknown')}</span>
          </>
        ) : (
          cell
        );
        const name = i === 0;
        return (
          <td key={column.key} role="cell" className={cellClass(column)}>
            {column.phoneLabel ? <span className="mds-record-table-phone-label">{column.label} </span> : null}
            {name && onOpen ? (
              <button type="button" className="mds-record-table-name mds-type-body-strong" disabled={item.disabled} onClick={() => onOpen(item.id)}>
                {body}
              </button>
            ) : name ? (
              <span className="mds-record-table-name mds-type-body-strong">{body}</span>
            ) : (
              body
            )}
          </td>
        );
      })}
    </tr>
  );
}

function Foot({ shown, total, more }: { shown: number; total: string | undefined; more: RecordTableProps['more'] }) {
  if (!more && !total) return null;
  const failed = more?.state === 'error';
  return (
    <div className="mds-record-table-foot">
      <p className="mds-record-table-count mds-type-caption" role="status">
        {failed ? (
          t('recordTable.moreFailed')
        ) : more && total ? (
          <>
            <bdi>{shown}</bdi> {t('recordTable.of')} <bdi dir="ltr">{total}</bdi>
          </>
        ) : (
          <>
            {t('recordTable.all')} <bdi dir="ltr">{total ?? shown}</bdi>
          </>
        )}
      </p>
      {more ? (
        <Button variant="secondary" loading={more.state === 'loading'} onPress={more.onPress}>
          {failed ? t('errorState.retry') : t('recordTable.more')}
        </Button>
      ) : null}
    </div>
  );
}
