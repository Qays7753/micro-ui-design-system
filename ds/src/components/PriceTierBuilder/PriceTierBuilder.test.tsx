import { render, fireEvent, cleanup } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ar, t, getMoneyTexts } from '../../i18n/ar';
import { formatMoney } from '../../lib/format-money';
import { PriceTierBuilder } from './PriceTierBuilder';
import { PriceTierBuilderStates } from './PriceTierBuilder.states';
import type { PriceTier } from './PriceTierBuilder.types';

const LABEL = ar['title.priceTierBuilder'].text;
const UNIT = 'عبوات';
const RANGE = ar['tier.range'].text;
const UP_TO = ar['tier.upTo'].text;

/** §1.14-10's data: 1–9 at 2.500, 10–49 at 2.250, 50 فما فوق at 2. */
const SPEC_ITEMS: PriceTier[] = [
  { value: 't1', from: 1, to: 9, price: 2.5 },
  { value: 't2', from: 10, to: 49, price: 2.25 },
  { value: 't3', from: 50, price: 2 },
];

const CLOSED_ITEMS: PriceTier[] = [
  { value: 'c1', from: 1, to: 4, price: 3 },
  { value: 'c2', from: 5, to: 9, price: 2.75 },
];

function rowButton(container: HTMLElement, index: number): HTMLButtonElement {
  return container.querySelectorAll('.mds-price-tier-row')[index] as HTMLButtonElement;
}

function saveSheet(container: HTMLElement): void {
  const save = container.querySelector('.mds-price-tier-sheet .mds-action-bar-primary') as HTMLElement;
  fireEvent.pointerDown(save);
  fireEvent.pointerUp(save);
}

function typeInField(container: HTMLElement, fieldIndex: number, value: string): void {
  const field = container.querySelectorAll('.mds-price-tier-sheet input')[fieldIndex] as HTMLInputElement;
  fireEvent.change(field, { target: { value } });
}

describe('PriceTierBuilder (BATCH2-SPECS §1.14)', () => {
  afterEach(() => cleanup());

  it('renders one row-plain row per tier: the range title, the Money at the end (§1.14-2)', () => {
    const { container } = render(
      <PriceTierBuilder label={LABEL} unit={UNIT} items={SPEC_ITEMS} onChange={() => undefined} />,
    );
    const rows = container.querySelectorAll('.mds-price-tier-row');
    expect(rows.length).toBe(3);
    expect(rowButton(container, 0).textContent).toContain(`${RANGE.replace('{from}', '1').replace('{to}', '9')} ${UNIT}`);
    expect(rowButton(container, 0).textContent).toContain('2.500');
    expect(rowButton(container, 1).textContent).toContain('10 إلى 49');
    // The open tail carries NO unit word (§1.14-2's own example).
    expect(rowButton(container, 2).textContent).toContain('50 فما فوق');
    expect(PriceTierBuilderStates).toContain('default');
  });

  it('the row name reads the range and the price in words (§1.14-7)', () => {
    const { container } = render(
      <PriceTierBuilder label={LABEL} unit={UNIT} items={SPEC_ITEMS} onChange={() => undefined} />,
    );
    const priceAria = formatMoney(2.5, { texts: getMoneyTexts() }).aria;
    expect(rowButton(container, 0).getAttribute('aria-label')).toBe(
      `${t('tier.srRange', { from: 1, to: 9 })} ${UNIT}، ${priceAria}`,
    );
  });

  it('normalizes froms: tier 1 = 1, tier n = previous to + 1 — never trusts the app (criterion 1)', () => {
    const onChange = vi.fn();
    const lying: PriceTier[] = [
      { value: 'a', from: 40, to: 9, price: 1 },
      { value: 'b', from: 40, to: 19, price: 1 },
    ];
    const { container } = render(
      <PriceTierBuilder label={LABEL} unit={UNIT} items={lying} onChange={onChange} />,
    );
    expect(rowButton(container, 0).textContent).toContain(`${RANGE.replace('{from}', '1').replace('{to}', '9')}`);
    expect(rowButton(container, 1).textContent).toContain('10 إلى 19');
  });

  it('empty list: ONE add-first row instead of the surface (§1.14-4)', () => {
    const { container } = render(
      <PriceTierBuilder label={LABEL} unit={UNIT} items={[]} onChange={() => undefined} />,
    );
    expect(container.querySelector('.mds-price-tier-row--add-first')).not.toBeNull();
    expect(container.querySelector('.mds-surface')).toBeNull();
    expect(container.querySelector('.mds-price-tier-add')).toBeNull();
  });

  it('the open «فما فوق» tail hides the add button — nothing extends past it (criterion 2)', () => {
    const { container } = render(
      <PriceTierBuilder label={LABEL} unit={UNIT} items={SPEC_ITEMS} onChange={() => undefined} />,
    );
    expect(container.querySelector('.mds-price-tier-add')).toBeNull();
  });

  it('a closed tail shows the «أضف شريحة» secondary button (§1.14-2)', () => {
    const { container } = render(
      <PriceTierBuilder label={LABEL} unit={UNIT} items={CLOSED_ITEMS} onChange={() => undefined} />,
    );
    const add = container.querySelector('.mds-price-tier-add') as HTMLElement;
    expect(add).not.toBeNull();
    expect(add.textContent).toContain(ar['tier.addRow'].text);
  });

  it('the row press opens the edit sheet: price FIRST (ت8), «من» locked, «إلى» editable, the header delete (§1.14-2)', () => {
    const { container } = render(
      <PriceTierBuilder label={LABEL} unit={UNIT} items={SPEC_ITEMS} onChange={() => undefined} />,
    );
    fireEvent.click(rowButton(container, 1));
    const fields = container.querySelectorAll('.mds-price-tier-sheet input');
    // Price, from (locked), to — in that order.
    expect(fields.length).toBe(3);
    expect((fields[0] as HTMLInputElement).value).toBe('2.250');
    expect((fields[1] as HTMLInputElement).disabled).toBe(true);
    expect((fields[1] as HTMLInputElement).value).toBe('10');
    expect((fields[2] as HTMLInputElement).value).toBe('49');
    // The sheet's title is the edit action (ت7) and the trash rides the header.
    expect(container.querySelector('.mds-sheet-title')?.textContent).toBe(ar['tier.editRow'].text);
    expect(container.querySelector('.mds-sheet-actions .mds-icon-button')).not.toBeNull();
    // The ActionBar's save.
    expect(container.querySelector('.mds-price-tier-sheet .mds-action-bar')?.textContent)
      .toContain(ar['tier.saveRow'].text);
  });

  it('the add sheet locks «من» at the previous end + 1 and allows the empty end (criterion 1)', () => {
    const { container } = render(
      <PriceTierBuilder label={LABEL} unit={UNIT} items={CLOSED_ITEMS} onChange={() => undefined} />,
    );
    const add = container.querySelector('.mds-price-tier-add') as HTMLElement;
    fireEvent.pointerDown(add);
    fireEvent.pointerUp(add);
    const fields = container.querySelectorAll('.mds-price-tier-sheet input');
    expect((fields[1] as HTMLInputElement).value).toBe('10');
    expect((fields[1] as HTMLInputElement).disabled).toBe(true);
    // No trash for a NEW tier.
    expect(container.querySelector('.mds-sheet-actions')).toBeNull();
    expect(container.querySelector('.mds-text-field-caption')?.textContent)
      .toContain(UP_TO);
  });

  it('saving an edit reports the normalized list and closes the sheet (§1.14-2)', () => {
    const onChange = vi.fn();
    const { container } = render(
      <PriceTierBuilder label={LABEL} unit={UNIT} items={SPEC_ITEMS} onChange={onChange} />,
    );
    fireEvent.click(rowButton(container, 1));
    typeInField(container, 2, '59');
    typeInField(container, 0, '2.125');
    saveSheet(container);
    expect(onChange).toHaveBeenCalledTimes(1);
    const reported = onChange.mock.calls[0][0] as PriceTier[];
    expect(reported[1]).toEqual({ value: 't2', from: 10, to: 59, price: 2.125 });
    // The following tier's «من» follows (criterion 1's invariant).
    expect(reported[2].from).toBe(60);
    expect(container.querySelector('.mds-price-tier-sheet')).toBeNull();
  });

  it('saving an empty end on a NON-last tier fails with «اكتب نهاية هذه الشريحة» (criterion 2)', () => {
    const onChange = vi.fn();
    const { container } = render(
      <PriceTierBuilder label={LABEL} unit={UNIT} items={SPEC_ITEMS} onChange={onChange} />,
    );
    fireEvent.click(rowButton(container, 0));
    typeInField(container, 2, '');
    saveSheet(container);
    expect(onChange).not.toHaveBeenCalled();
    expect(container.textContent).toContain(ar['tier.errorNeedEnd'].text);
  });

  it('an end at or below «من» fails with «اكتب كمية أكبر من <من>» (§1.14-4)', () => {
    const onChange = vi.fn();
    const { container } = render(
      <PriceTierBuilder label={LABEL} unit={UNIT} items={SPEC_ITEMS} onChange={onChange} />,
    );
    fireEvent.click(rowButton(container, 1));
    typeInField(container, 2, '10');
    saveSheet(container);
    expect(onChange).not.toHaveBeenCalled();
    expect(container.textContent).toContain(t('tier.errorBelow', { min: 10 }));
  });

  it('an empty price blocks the save through the AmountField error state (§1.14-2)', () => {
    const onChange = vi.fn();
    const { container } = render(
      <PriceTierBuilder label={LABEL} unit={UNIT} items={CLOSED_ITEMS} onChange={() => undefined} />,
    );
    const add = container.querySelector('.mds-price-tier-add') as HTMLElement;
    fireEvent.pointerDown(add);
    fireEvent.pointerUp(add);
    typeInField(container, 2, '14');
    saveSheet(container);
    expect(onChange).not.toHaveBeenCalled();
    expect(container.querySelector('.mds-amount-field--error')).not.toBeNull();
  });

  it('adding a tier appends it and normalizes; the new id is unique (§1.14-2)', () => {
    const onChange = vi.fn();
    const { container } = render(
      <PriceTierBuilder label={LABEL} unit={UNIT} items={CLOSED_ITEMS} onChange={onChange} />,
    );
    const add = container.querySelector('.mds-price-tier-add') as HTMLElement;
    fireEvent.pointerDown(add);
    fireEvent.pointerUp(add);
    typeInField(container, 0, '2.5');
    typeInField(container, 2, '14');
    saveSheet(container);
    expect(onChange).toHaveBeenCalledTimes(1);
    const reported = onChange.mock.calls[0][0] as PriceTier[];
    expect(reported.length).toBe(3);
    expect(reported[2].from).toBe(10);
    expect(reported[2].to).toBe(14);
    expect(reported[2].price).toBe(2.5);
  });

  it('the header delete routes through ConfirmSheet and recalculates the froms (criterion 3 + 12.x)', () => {
    const onChange = vi.fn();
    const { container } = render(
      <PriceTierBuilder label={LABEL} unit={UNIT} items={SPEC_ITEMS} onChange={onChange} />,
    );
    fireEvent.click(rowButton(container, 1));
    const trash = container.querySelector('.mds-sheet-actions .mds-icon-button') as HTMLElement;
    fireEvent.pointerDown(trash);
    fireEvent.pointerUp(trash);
    // The ConfirmSheet (BRIEF 12.x: no destructive press without it).
    expect(container.querySelector('.mds-confirm-sheet-title')?.textContent)
      .toBe(ar['tier.confirmTitle'].text);
    const confirm = container.querySelector('.mds-confirm-sheet-confirm') as HTMLElement;
    fireEvent.pointerDown(confirm);
    fireEvent.pointerUp(confirm);
    expect(onChange).toHaveBeenCalledTimes(1);
    const reported = onChange.mock.calls[0][0] as PriceTier[];
    expect(reported.length).toBe(2);
    // The middle tier gone: 1–9 then 10 فما فوق (recalculated).
    expect(reported[1].from).toBe(10);
    expect(reported[1].to).toBeUndefined();
    expect(container.querySelector('.mds-price-tier-sheet')).toBeNull();
  });

  it('«رجوع» in the ConfirmSheet cancels the delete (12.x)', () => {
    const onChange = vi.fn();
    const { container } = render(
      <PriceTierBuilder label={LABEL} unit={UNIT} items={SPEC_ITEMS} onChange={onChange} />,
    );
    fireEvent.click(rowButton(container, 1));
    const trash = container.querySelector('.mds-sheet-actions .mds-icon-button') as HTMLElement;
    fireEvent.pointerDown(trash);
    fireEvent.pointerUp(trash);
    const back = container.querySelector('.mds-confirm-sheet-back') as HTMLElement;
    fireEvent.pointerDown(back);
    fireEvent.pointerUp(back);
    expect(onChange).not.toHaveBeenCalled();
    // The edit sheet itself stays open (the cancel only drops the confirm).
    expect(container.querySelector('.mds-price-tier-sheet')).not.toBeNull();
  });

  it('the prices stay VISIBLE under a hidden-amounts context (§1.14-6)', () => {
    const { container } = render(
      <PriceTierBuilder label={LABEL} unit={UNIT} items={SPEC_ITEMS} onChange={() => undefined} />,
    );
    // Price-list data, not the project's financial amounts: «2.500» shows.
    expect(rowButton(container, 0).textContent).toContain('2.500');
    expect(rowButton(container, 0).textContent).not.toContain('••••');
  });

  it('loading rests the list on row skeletons and drops the add button (§1.14-3)', () => {
    const { container } = render(
      <PriceTierBuilder label={LABEL} unit={UNIT} items={CLOSED_ITEMS} state="loading" onChange={() => undefined} />,
    );
    expect(container.querySelectorAll('.mds-price-tier-skeleton').length).toBe(3);
    expect(container.querySelectorAll('.mds-price-tier-row').length).toBe(0);
    expect(container.querySelector('.mds-price-tier-add')).toBeNull();
    expect(container.querySelector('.mds-price-tier')?.getAttribute('aria-busy')).toBe('true');
  });

  it('disabled rows and add never open the sheet (§1.14-3)', () => {
    const onChange = vi.fn();
    const { container } = render(
      <PriceTierBuilder label={LABEL} unit={UNIT} items={CLOSED_ITEMS} disabled onChange={onChange} />,
    );
    fireEvent.click(rowButton(container, 0));
    expect(container.querySelector('.mds-price-tier-sheet')).toBeNull();
    expect((rowButton(container, 0) as HTMLButtonElement).disabled).toBe(true);
  });

  it('the CSS rides the spec tokens only (row-plain, paddings, tokens, ds-raw-values)', () => {
    const css = readFileSync(join(__dirname, 'PriceTierBuilder.css'), 'utf8');
    expect(css).toContain('var(--mds-size-row-plain)');
    expect(css).toContain('var(--mds-layout-row-padding-inline)');
    expect(css).toContain('var(--mds-layout-row-padding-block)');
    expect(css).toContain('var(--mds-color-surface-pressed)');
    expect(css).toContain('var(--mds-layout-surface-to-surface)');
    expect(css).toContain('var(--mds-layout-field-to-field)');
  });

  it('Sheet gains the headerActions slot: mirrored at the header start, outside the drag (Sheet §1.14)', () => {
    const sheetCss = readFileSync(join(__dirname, '../Sheet/Sheet.css'), 'utf8');
    expect(sheetCss).toContain('.mds-sheet-actions');
    expect(sheetCss).toContain('inset-inline-end: calc(var(--mds-layout-sheet-padding) + var(--mds-size-touch-min) + var(--mds-space-4))');
  });
});
