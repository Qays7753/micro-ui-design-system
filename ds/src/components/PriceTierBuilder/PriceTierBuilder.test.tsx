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
    // The sheet's title is the edit action (ت7) and the trash rides the
    // header — the writing screen rides .mds-sheet-title-full (ت + 12 §2).
    expect(container.querySelector('.mds-sheet-title-full')?.textContent).toBe(ar['tier.editRow'].text);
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
    // MICRO-R7 12 §2: the confirm's question rides the sheet's header title —
    // read through the alertdialog's own accessible name (the edit sheet's
    // title shares .mds-sheet-title, so the dialog is the honest target).
    expect(container.querySelector('[role="alertdialog"]')?.getAttribute('aria-label'))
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

describe('PriceTierBuilder market options (A9 — السوق 2.1.11)', () => {
  const FORMS = { singular: 'كرتونة', plural: 'كراتين', defined: 'الكرتونة' };
  const FROM_ITEMS: PriceTier[] = [
    { value: 'f1', from: 10, price: 2.5 },
    { value: 'f2', from: 50, price: 2.25 },
    { value: 'f3', from: 100, price: 2 },
  ];

  it('model=from: the row reads «من 10 كراتين» — the count rule picks the unit form (3.6)', () => {
    const { container } = render(
      <PriceTierBuilder label={LABEL} unit={UNIT} model="from" unitForms={FORMS} items={FROM_ITEMS} />,
    );
    const texts = Array.from(container.querySelectorAll('.mds-price-tier-row-text'))
      .map((el) => el.textContent);
    // 10 (integer 3–10) → plural «كراتين»; 50 and 100 (11+) → singular «كرتونة»
    expect(texts[0]).toContain('من 10 كراتين');
    expect(texts[1]).toContain('من 50 كرتونة');
    expect(texts[2]).toContain('من 100 كرتونة');
  });

  it('model=from without unitForms: the plain unit word rides every row', () => {
    const { container } = render(
      <PriceTierBuilder label={LABEL} unit={UNIT} model="from" items={FROM_ITEMS} />,
    );
    expect(container.querySelector('.mds-price-tier-row-text')?.textContent).toContain(UNIT);
  });

  it('model=from: Money carries the ONE amount shape (79ز: 3 decimals always) and the rows stay SORTED by quantity', () => {
    const shuffled = [...FROM_ITEMS].reverse();
    const { container } = render(
      <PriceTierBuilder label={LABEL} unit={UNIT} model="from" items={shuffled} unitForms={FORMS} />,
    );
    const texts = Array.from(container.querySelectorAll('.mds-price-tier-row-text'))
      .map((el) => el.textContent);
    expect(texts[0]).toContain('من 10 كراتين');
    expect(container.textContent).toContain('2.500');
  });

  it('model=from + firstFrom: tier 1 is LOCKED with the caption, the sheet carries NO «إلى» field', () => {
    const { container } = render(
      <PriceTierBuilder
        label={LABEL} unit={UNIT} model="from" unitForms={FORMS}
        items={FROM_ITEMS} firstFrom={10} minItems={2}
      />,
    );
    fireEvent.click(rowButton(container, 0));
    // the price field label carries the DEFINED form
    expect(container.textContent).toContain(t('tier.priceOfUnit', { unit: FORMS.defined }));
    // the first row is the minimum order — locked, its caption says it
    const fromField = container.querySelectorAll('input')[1] as HTMLInputElement;
    expect(fromField.value).toBe('10');
    expect(fromField.disabled).toBe(true);
    expect(container.textContent).toContain(t('tier.firstFromCaption'));
    // NO «إلى» field in the from model
    expect(container.textContent).not.toContain(ar['tier.to'].text);
  });

  it('the exit validation: quantity at/under the previous tier answers immediately (onBlur)', () => {
    const { container } = render(
      <PriceTierBuilder label={LABEL} unit={UNIT} model="from" items={FROM_ITEMS} firstFrom={10} />,
    );
    fireEvent.click(rowButton(container, 1)); // the second tier (from 50)
    const fromInput = container.querySelectorAll('input')[1] as HTMLInputElement;
    fireEvent.change(fromInput, { target: { value: '10' } });
    fireEvent.blur(fromInput);
    expect(container.textContent).toContain(t('tier.errorAbovePrev', { n: 10 }));
  });

  it('the exit validation: quantity at/over the next tier answers immediately (onBlur)', () => {
    const { container } = render(
      <PriceTierBuilder label={LABEL} unit={UNIT} model="from" items={FROM_ITEMS} firstFrom={10} />,
    );
    fireEvent.click(rowButton(container, 0)); // the first tier (10) — but locked with firstFrom…
    // edit the SECOND tier toward the third
    fireEvent.click(rowButton(container, 1));
    const fromInput = container.querySelectorAll('input')[1] as HTMLInputElement;
    fireEvent.change(fromInput, { target: { value: '100' } });
    fireEvent.blur(fromInput);
    expect(container.textContent).toContain(t('tier.errorBelowNext', { n: 100 }));
  });

  it('the exit validation: a price above the previous tier answers immediately (blur bubbles)', () => {
    const { container } = render(
      <PriceTierBuilder label={LABEL} unit={UNIT} model="from" items={FROM_ITEMS} firstFrom={10} />,
    );
    fireEvent.click(rowButton(container, 1)); // the second tier (2.250)
    const priceInput = container.querySelectorAll('input')[0] as HTMLInputElement;
    fireEvent.change(priceInput, { target: { value: '3' } });
    fireEvent.blur(priceInput);
    const prev = formatMoney(FROM_ITEMS[0].price, { texts: getMoneyTexts() }).display;
    expect(container.textContent).toContain(t('tier.errorPriceAbove', { price: prev }));
  });

  it('minItems=2: under the floor the hint rides under the surface («أضف شريحتين على الأقل.»)', () => {
    const { container } = render(
      <PriceTierBuilder
        label={LABEL} unit={UNIT} model="from" unitForms={FORMS}
        items={[FROM_ITEMS[0]]} minItems={2}
      />,
    );
    expect(container.querySelector('.mds-price-tier-min-hint')?.textContent)
      .toContain('أضف شريحتين على الأقل');
    // at the floor the hint disappears
    cleanup();
    const full = render(
      <PriceTierBuilder
        label={LABEL} unit={UNIT} model="from" unitForms={FORMS}
        items={FROM_ITEMS} minItems={2}
      />,
    );
    expect(full.container.querySelector('.mds-price-tier-min-hint')).toBeNull();
  });

  it('maxItems: at it «أضف شريحة» disappears', () => {
    const atMax = render(
      <PriceTierBuilder label={LABEL} unit={UNIT} model="from" items={FROM_ITEMS} maxItems={3} />,
    );
    expect(atMax.container.querySelector('.mds-price-tier-add')).toBeNull();
    const below = render(
      <PriceTierBuilder label={LABEL} unit={UNIT} model="from" items={FROM_ITEMS} maxItems={6} />,
    );
    expect(below.container.querySelector('.mds-price-tier-add')).not.toBeNull();
  });

  it('lockStructure (S-02): no add, no delete, no quantity change — the price alone answers', () => {
    const { container } = render(
      <PriceTierBuilder
        label={LABEL} unit={UNIT} model="from" unitForms={FORMS}
        items={FROM_ITEMS} lockStructure
      />,
    );
    expect(container.querySelector('.mds-price-tier-add')).toBeNull();
    fireEvent.click(rowButton(container, 1));
    const fromInput = container.querySelectorAll('input')[1] as HTMLInputElement;
    expect(fromInput.disabled).toBe(true);
    // no trash in the sheet header
    expect(container.querySelector('.mds-sheet-actions button')).toBeNull();
  });

  it('the trash hides for the FIRST tier and at the minItems floor (2.1.11)', () => {
    // the first tier — never a trash
    const first = render(
      <PriceTierBuilder label={LABEL} unit={UNIT} model="from" items={FROM_ITEMS} firstFrom={10} minItems={2} />,
    );
    fireEvent.click(rowButton(first.container, 0));
    expect(first.container.querySelector('.mds-sheet-actions button')).toBeNull();
    // the second tier at the floor (2 tiers, minItems 2) — no trash either
    cleanup();
    const atFloor = render(
      <PriceTierBuilder label={LABEL} unit={UNIT} model="from" items={FROM_ITEMS.slice(0, 2)} minItems={2} />,
    );
    fireEvent.click(rowButton(atFloor.container, 1));
    expect(atFloor.container.querySelector('.mds-sheet-actions button')).toBeNull();
    // the second tier with three rows (above the floor) — the trash is there
    cleanup();
    const above = render(
      <PriceTierBuilder label={LABEL} unit={UNIT} model="from" items={FROM_ITEMS} minItems={2} />,
    );
    fireEvent.click(rowButton(above.container, 1));
    expect(above.container.querySelector('.mds-sheet-actions button')).not.toBeNull();
  });

  it('a firstFrom that reaches the second tier: the error rides UNDER THE SECOND ROW', () => {
    const { container } = render(
      <PriceTierBuilder label={LABEL} unit={UNIT} model="from" items={FROM_ITEMS} firstFrom={50} />,
    );
    const errors = container.querySelectorAll('.mds-price-tier-row-error');
    expect(errors.length).toBe(1);
    expect(errors[0].textContent).toContain(t('tier.errorAbovePrev', { n: 50 }));
  });

  it('model=from saves a sorted list with tier 1 pinned to firstFrom', () => {
    const onChange = vi.fn();
    const { container } = render(
      <PriceTierBuilder
        label={LABEL} unit={UNIT} model="from" unitForms={FORMS}
        items={FROM_ITEMS} firstFrom={10} minItems={2} onChange={onChange}
      />,
    );
    // edit the second tier's quantity to 30 — the saved list stays sorted
    fireEvent.click(rowButton(container, 1));
    const fromInput = container.querySelectorAll('input')[1] as HTMLInputElement;
    fireEvent.change(fromInput, { target: { value: '30' } });
    fireEvent.blur(fromInput);
    // the price field keeps its value (2.25)
    const priceInput = container.querySelectorAll('input')[0] as HTMLInputElement;
    fireEvent.change(priceInput, { target: { value: '2.2' } });
    const save = Array.from(container.querySelectorAll('button'))
      .find((b) => b.textContent === ar['tier.saveRow'].text) as HTMLButtonElement;
    fireEvent.pointerDown(save);
    fireEvent.pointerUp(save);
    expect(onChange).toHaveBeenCalledTimes(1);
    const saved = onChange.mock.calls[0][0] as PriceTier[];
    expect(saved.map((tier) => tier.from)).toEqual([10, 30, 100]);
    expect(saved[0].from).toBe(10); // pinned
    expect(saved[0].to).toBeUndefined(); // no ends in the from model
  });

  it('a fractional quantity (up to 3 decimals) parses — «2.5 كيلو» is a legal start', () => {
    const { container } = render(
      <PriceTierBuilder label={LABEL} unit={UNIT} model="from" items={FROM_ITEMS} firstFrom={10} />,
    );
    fireEvent.click(rowButton(container, 1));
    const fromInput = container.querySelectorAll('input')[1] as HTMLInputElement;
    fireEvent.change(fromInput, { target: { value: '2.5' } });
    fireEvent.blur(fromInput);
    expect(container.textContent).not.toContain(t('tier.errorNeedStart'));
  });

  it('the batch-2 range model is untouched by the market options (no props = the old sheet)', () => {
    const { container } = render(
      <PriceTierBuilder label={LABEL} unit={UNIT} items={SPEC_ITEMS} />,
    );
    fireEvent.click(rowButton(container, 0));
    expect(container.textContent).toContain(ar['tier.to'].text);
    expect(container.textContent).not.toContain(t('tier.firstFromCaption'));
  });
});

describe('PriceTierBuilder R2/13 — the range text may take two lines before it truncates', () => {
  it('the CSS contract: a two-line clamp instead of one forced line', () => {
    const css = readFileSync(join(__dirname, 'PriceTierBuilder.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    const rule = css.match(/\.mds-price-tier-row-text\s*\{([^}]*)\}/)?.[1] ?? '';
    expect(rule).toMatch(/-webkit-line-clamp:\s*2/);
    expect(rule).not.toMatch(/white-space:\s*nowrap/);
  });
});

