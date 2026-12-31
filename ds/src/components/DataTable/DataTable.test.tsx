import { render, cleanup } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Money } from '../Money/index';
import { DataTable } from './DataTable';
import { DataTableStates } from './DataTable.states';

const TIERS = [
  ['من كمية', 'إلى كمية', 'السعر'],
  [1, 9, <Money key="a" value="2.500" />],
  [10, 49, <Money key="b" value="2.250" />],
  [50, undefined, <Money key="c" value="2.000" />],
];

describe('DataTable (BATCH2-SPECS §1.16)', () => {
  afterEach(() => cleanup());

  it('renders a real table: caption from label + th scope="col" (§1.16-7)', () => {
    const { container } = render(<DataTable label="شرائح السعر" items={TIERS} />);
    const table = container.querySelector('table');
    expect(table).not.toBeNull();
    const caption = table?.querySelector('caption.mds-visually-hidden');
    expect(caption?.textContent).toBe('شرائح السعر');
    const heads = table?.querySelectorAll('th');
    expect(heads?.length).toBe(3);
    expect(heads?.[0].getAttribute('scope')).toBe('col');
    expect(heads?.[0].textContent).toBe('من كمية');
    expect(DataTableStates).toContain('default');
  });

  it('items[0] is the header row; data rows follow in order (§1.16-3/8)', () => {
    const { container } = render(<DataTable label="شرائح السعر" items={TIERS} />);
    const rows = container.querySelectorAll('tbody tr');
    expect(rows.length).toBe(3);
    // The header strings never render inside the body.
    expect(container.querySelector('tbody')?.textContent).not.toContain('من كمية');
  });

  it('numeric columns align END with tabular digits; text starts at the start (§1.16-2, criterion 2)', () => {
    const { container } = render(<DataTable label="شرائح السعر" items={TIERS} />);
    const firstRow = container.querySelectorAll('tbody tr')[0];
    const cells = firstRow.querySelectorAll('td');
    expect(cells[0].className).toContain('mds-data-table-cell--numeric');
    expect(cells[2].className).toContain('mds-data-table-cell--numeric');
    const number = cells[0].querySelector('bdi');
    expect(number?.getAttribute('dir')).toBe('ltr');
    expect(number?.className).toContain('mds-type-amount-row');
    const css = readFileSync(join(__dirname, 'DataTable.css'), 'utf8');
    expect(css).toContain('.mds-data-table-cell--numeric');
    expect(css).toContain('text-align: end');
  });

  it('a text column keeps start alignment even when others are numeric (§1.16-2)', () => {
    const items = [
      ['الصنف', 'الكمية'],
      ['طحين أبيض 50 كغ', 12],
    ];
    const { container } = render(<DataTable label="البنود" items={items} />);
    const cells = container.querySelectorAll('tbody td');
    expect(cells[0].className).not.toContain('mds-data-table-cell--numeric');
    expect(cells[1].className).toContain('mds-data-table-cell--numeric');
  });

  it('the first column is sticky on a surface background (criterion 3, BRIEF 23.16)', () => {
    const css = readFileSync(join(__dirname, 'DataTable.css'), 'utf8');
    expect(css).toContain('position: sticky');
    expect(css).toContain('inset-inline-start: 0');
    expect(css).toContain('background-color: var(--mds-color-surface)');
    // The sticky END hairline rides the --scrolled modifier only (23.16).
    expect(css).toContain('.mds-data-table--scrolled');
    expect(css).toContain('border-inline-end: var(--mds-border-hairline) solid var(--mds-color-line-table)');
  });

  it('NO vertical hairlines in any cell — line-table rides rows only (criterion 1)', () => {
    const css = readFileSync(join(__dirname, 'DataTable.css'), 'utf8');
    expect(css).not.toContain('border-left');
    expect(css).not.toContain('border-right');
    // Rows separate BETWEEN rows: block-start on adjacent rows, the header
    // alone carries the block-end hairline (§1.16-2).
    expect(css).toContain('.mds-data-table-row + .mds-data-table-row .mds-data-table-cell');
    expect(css).toContain('border-block-end: var(--mds-border-hairline) solid var(--mds-color-line-table)');
  });

  it('the surface carries ZERO padding so the hairlines run edge to edge (§1.16-2)', () => {
    const css = readFileSync(join(__dirname, 'DataTable.css'), 'utf8');
    expect(css).toContain('.mds-surface.mds-data-table-surface');
    expect(css).toContain('padding: 0');
  });

  it('cells ride the row padding tokens: 12 block / 16 inline (§1.16-2)', () => {
    const css = readFileSync(join(__dirname, 'DataTable.css'), 'utf8');
    expect(css).toContain('padding: var(--mds-layout-row-padding-block) var(--mds-layout-row-padding-inline)');
  });

  it('a missing cell renders «—», never a zero (BRIEF 8)', () => {
    const { container } = render(<DataTable label="شرائح السعر" items={TIERS} />);
    const lastRow = container.querySelectorAll('tbody tr')[2];
    const missing = lastRow.querySelectorAll('td')[1];
    expect(missing.textContent).toBe('—');
    expect(missing.className).toContain('mds-data-table-cell--missing');
  });

  it('Money cells render composed nodes (§1.16-2, 0.2-2)', () => {
    const { container } = render(<DataTable label="شرائح السعر" items={TIERS} />);
    expect(container.querySelectorAll('tbody .mds-money').length).toBe(3);
  });

  it('loading rests 3 skeleton rows with aria-busy and no real content (§1.16-4)', () => {
    const { container } = render(<DataTable label="شرائح السعر" items={TIERS} state="loading" />);
    expect(container.querySelectorAll('tbody tr').length).toBe(3);
    expect(container.querySelectorAll('.mds-skeleton').length).toBeGreaterThan(0);
    expect(container.querySelector('[aria-busy="true"]')).not.toBeNull();
    expect(container.textContent).not.toContain('طحين');
    expect(container.textContent).not.toContain('2.500');
  });

  it('empty renders ONE «—» row (§1.16-4)', () => {
    const { container } = render(
      <DataTable label="شرائح السعر" items={[['من كمية', 'إلى كمية', 'السعر']]} state="empty" />,
    );
    expect(container.querySelectorAll('tbody tr').length).toBe(1);
    const row = container.querySelector('tbody tr');
    expect(row?.querySelectorAll('td').length).toBe(1);
    expect(row?.textContent).toBe('—');
    const cell = row?.querySelector('td');
    expect(cell?.getAttribute('colspan')).toBe('3');
  });

  it('a header-only items list without state also rests on the empty row (§1.16-4)', () => {
    const { container } = render(<DataTable label="جدول" items={[['أ', 'ب']]} />);
    expect(container.querySelector('tbody td')?.textContent).toBe('—');
  });

  it('string cells isolate their direction in a bdi (0.2-3 discipline)', () => {
    const items = [
      ['الصنف'],
      ['طحن أبيض'],
    ];
    const { container } = render(<DataTable label="البنود" items={items} />);
    const bdi = container.querySelector('tbody td bdi');
    expect(bdi?.getAttribute('dir')).toBe('auto');
  });
});


describe('DataTable القرار 85 (§2.4)', () => {
  it('the money cell object renders through Money in the meaning color — positives green, negatives red', () => {
    const { container } = render(
      <DataTable
        label="أشهر"
        items={[
          ['الشهر', 'الربح'],
          ['10/2026', { money: '320.000', direction: 'in' }],
          // توضيح 1: the loss is a POSITIVE value — «خسارتك 140.000» red, no sign.
          ['11/2026', { money: '140.000', direction: 'loss' }],
        ]}
      />,
    );
    const moneys = container.querySelectorAll('.mds-data-table-cell .mds-money');
    expect(moneys).toHaveLength(2);
    expect(moneys[0]?.classList.contains('mds-money--in')).toBe(true);
    expect(moneys[1]?.classList.contains('mds-money--loss')).toBe(true);
  });

  it('R3/12: خليتا طرف العمود المثبت تتبعان استدارة البطاقة', () => {
    const css = readFileSync(join(__dirname, 'DataTable.css'), 'utf8');
    expect(css).toMatch(/tr:first-child > :first-child\s*\{[^}]*border-start-start-radius:\s*calc\(var\(--mds-radius-lg\) - var\(--mds-border-hairline\)\)/s);
    expect(css).toMatch(/tr:last-child > :first-child\s*\{[^}]*border-end-start-radius:\s*calc\(var\(--mds-radius-lg\) - var\(--mds-border-hairline\)\)/s);
  });
});

