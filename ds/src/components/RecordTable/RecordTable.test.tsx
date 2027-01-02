import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { RecordTable } from './RecordTable';
import { RecordTableStates } from './RecordTable.states';
import type { RecordTableColumn, RecordTableProps } from './RecordTable.types';

const columns: RecordTableColumn[] = [
  { key: 'name', label: 'الاسم', sortable: true, phone: 'title' },
  { key: 'views', label: 'المشاهدات', variant: 'number', sortable: true, phone: 'note', phoneLabel: true },
  { key: 'since', label: 'سجّل في', variant: 'date' },
];
const items = [
  { id: 'a', cells: { name: 'سامر', views: 12, since: '01/02/2026' } },
  { id: 'b', cells: { name: 'هالة', views: null, since: <a href="#x">رابط</a> } },
];
const setup = (over: Partial<RecordTableProps> = {}) => {
  const onOpen = vi.fn();
  const onSort = vi.fn();
  render(<RecordTable label="الناس" columns={columns} items={items} onOpen={onOpen} onSort={onSort} emptyLabel="لا أحد" {...over} />);
  return { onOpen, onSort };
};
const tap = (el: Element) => fireEvent.click(el, { detail: 0 });

describe('RecordTable (MICRO-ADMIN)', () => {
  it('is a named table, its roles written out', () => {
    setup();
    const table = screen.getByRole('table', { name: 'الناس' });
    expect(within(table).getAllByRole('columnheader')).toHaveLength(3);
    expect(within(table).getAllByRole('row')).toHaveLength(3);
    expect(RecordTableStates).toContain('idle');
  });

  it('one press opens once, from the name or from the row', () => {
    const { onOpen } = setup();
    fireEvent.click(screen.getByRole('button', { name: 'سامر' }));
    expect(onOpen.mock.calls).toEqual([['a']]);
    fireEvent.click(screen.getByText('01/02/2026'));
    expect(onOpen).toHaveBeenCalledTimes(2);
  });

  it('a link inside the row keeps its own press', () => {
    const { onOpen } = setup();
    fireEvent.click(screen.getByText('رابط'));
    expect(onOpen).not.toHaveBeenCalled();
  });

  it('a disabled row and a read-only table never open', () => {
    const { onOpen } = setup({ items: [{ ...items[0]!, disabled: true }] });
    fireEvent.click(screen.getByText('01/02/2026'));
    expect(onOpen).not.toHaveBeenCalled();
    expect((screen.getByRole('button', { name: 'سامر' }) as HTMLButtonElement).disabled).toBe(true);
  });

  it('without onOpen there is no button in the row', () => {
    render(<RecordTable label="ن" columns={columns} items={items} emptyLabel="لا" />);
    expect(screen.queryAllByRole('button')).toHaveLength(0);
  });

  it('the unknown value is «—» with a word, never a zero', () => {
    setup();
    expect(screen.getByText('—')).not.toBeNull();
    expect(screen.getByText('غير معروف')).not.toBeNull();
  });

  it('a header starts names at أ and numbers at the biggest, then turns', () => {
    const { onSort } = setup();
    fireEvent.click(screen.getByRole('button', { name: 'الاسم' }));
    expect(onSort).toHaveBeenLastCalledWith({ key: 'name', direction: 'asc' });
    fireEvent.click(screen.getByRole('button', { name: 'المشاهدات' }));
    expect(onSort).toHaveBeenLastCalledWith({ key: 'views', direction: 'desc' });
  });

  it('says the current order to the reader and turns it', () => {
    const { onSort } = setup({ sort: { key: 'views', direction: 'desc' } });
    const head = screen.getAllByRole('columnheader')[1]!;
    expect(head.getAttribute('aria-sort')).toBe('descending');
    fireEvent.click(within(head).getByRole('button'));
    expect(onSort).toHaveBeenLastCalledWith({ key: 'views', direction: 'asc' });
  });

  it('the phone sorts from one sheet, in words', () => {
    const { onSort } = setup({ sort: { key: 'views', direction: 'desc' } });
    tap(screen.getByRole('button', { name: 'المشاهدات: الأكثر أولاً' }));
    const sheet = screen.getByRole('dialog');
    tap(within(sheet).getByText('من أ إلى ي').closest('button')!);
    expect(onSort).toHaveBeenCalledWith({ key: 'name', direction: 'asc' });
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('counts what shows, loads more, and keeps the rows when that fails', () => {
    const onPress = vi.fn();
    const { rerender } = render(<RecordTable label="ن" columns={columns} items={items} emptyLabel="لا" total="100+" more={{ onPress }} />);
    expect(screen.getByRole('status').textContent).toBe('2 من 100+');
    tap(screen.getByRole('button', { name: 'حمّل المزيد' }));
    expect(onPress).toHaveBeenCalledTimes(1);
    rerender(<RecordTable label="ن" columns={columns} items={items} emptyLabel="لا" total="100+" more={{ onPress, state: 'error' }} />);
    expect(screen.getByText('سامر')).not.toBeNull();
    expect(screen.getByRole('status').textContent).toBe('لم يُحمَّل الباقي.');
  });

  it('first loading is skeletons; a new order keeps the rows', () => {
    const { container, rerender } = render(<RecordTable label="ن" columns={columns} items={[]} emptyLabel="لا" state="loading" />);
    expect(container.querySelectorAll('.mds-record-table-row--skeleton').length).toBeGreaterThan(0);
    expect(screen.queryByText('لا')).toBeNull();
    rerender(<RecordTable label="ن" columns={columns} items={items} emptyLabel="لا" state="loading" />);
    expect(screen.getByText('سامر')).not.toBeNull();
    expect(container.querySelector('[aria-busy="true"]')).not.toBeNull();
  });

  it('empty and error speak in the app words', () => {
    const onRetry = vi.fn();
    const { rerender } = render(<RecordTable label="ن" columns={columns} items={[]} emptyLabel="لا أحد هنا" />);
    expect(screen.getByText('لا أحد هنا')).not.toBeNull();
    rerender(<RecordTable label="ن" columns={columns} items={[]} emptyLabel="لا أحد هنا" state="error" errorLabel="لم تُحمَّل" onRetry={onRetry} />);
    expect(screen.getByText('لم تُحمَّل')).not.toBeNull();
    tap(screen.getByRole('button'));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
