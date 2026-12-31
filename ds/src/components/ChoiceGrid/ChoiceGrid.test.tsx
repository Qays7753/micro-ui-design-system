/**
 * ChoiceGrid tests — MANAGE-COMPONENTS-SPECS §2.2 item 9.
 */
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ChoiceGrid } from './ChoiceGrid';
import type { ChoiceGridItem, ChoiceGridProps } from './ChoiceGrid.types';

/** A stateful harness — the component is controlled, the lab rides state. */
function Harness(props: Omit<ChoiceGridProps, 'value' | 'onChange'> & { onValue?: (v: string) => void }) {
  const [value, setValue] = useState<string | null>(null);
  return (
    <ChoiceGrid
      {...props}
      value={value}
      onChange={(v) => { setValue(v); props.onValue?.(v); }}
    />
  );
}

const ITEMS: ChoiceGridItem[] = [
  { value: 'materials', label: 'مواد وتغليف' },
  { value: 'utilities', label: 'كهرباء ومياه' },
  { value: 'gas', label: 'غاز' },
  { value: 'rent', label: 'إيجار' },
];

afterEach(cleanup);

describe('ChoiceGrid', () => {
  it('ق1: with no value no cell is aria-checked', () => {
    render(<ChoiceGrid label="التصنيف" items={ITEMS} onChange={() => {}} />);
    for (const cell of screen.getAllByRole('radio')) {
      expect(cell.getAttribute('aria-checked')).toBe('false');
    }
  });

  it('ق2: the cell count equals the items length', () => {
    render(<ChoiceGrid label="التصنيف" items={ITEMS} onChange={() => {}} />);
    expect(screen.getAllByRole('radio').length).toBe(4);
  });

  it('the press selects and aria-checked follows', () => {
    const onChange = vi.fn();
    render(<Harness label="التصنيف" items={ITEMS} onValue={onChange} />);
    fireEvent.click(screen.getByRole('radio', { name: 'إيجار' }));
    expect(onChange).toHaveBeenCalledWith('rent');
    expect(screen.getByRole('radio', { name: 'إيجار' }).getAttribute('aria-checked')).toBe('true');
  });

  it('a controlled selection shows only the chosen cell checked', () => {
    render(<ChoiceGrid label="التصنيف" items={ITEMS} value="gas" onChange={() => {}} />);
    expect(screen.getByRole('radio', { name: 'غاز' }).getAttribute('aria-checked')).toBe('true');
    expect(screen.getByRole('radio', { name: 'إيجار' }).getAttribute('aria-checked')).toBe('false');
  });

  it('the error line renders under the grid and never clears the selection', () => {
    render(<ChoiceGrid label="التصنيف" items={ITEMS.slice(0, 2)} value="utilities" error='اختر تصنيفاً' onChange={() => {}} />);
    expect(screen.getByRole('alert').textContent).toContain('اختر تصنيفاً');
    expect(screen.getByRole('radio', { name: 'كهرباء ومياه' }).getAttribute('aria-checked')).toBe('true');
  });

  it('the disabled grid never fires onChange', () => {
    const onChange = vi.fn();
    render(<ChoiceGrid label="التصنيف" items={ITEMS.slice(0, 2)} disabled onChange={onChange} />);
    fireEvent.click(screen.getByRole('radio', { name: 'كهرباء ومياه' }));
    expect(onChange).not.toHaveBeenCalled();
  });

  it('the item caption renders under the label and joins the accessible name', () => {
    render(
      <ChoiceGrid
        label="التصنيف"
        items={[{ value: 'gas', label: 'غاز', caption: 'أنبوبة واحدة تكفي' }]}
        onChange={() => {}}
      />,
    );
    // the visible second line under the label
    expect(document.querySelector('.mds-choice-cell-caption')?.textContent).toBe('أنبوبة واحدة تكفي');
    // aria-label carries both the label and the caption (the button's
    // visible text is shadowed by aria-label, so the caption rides it)
    expect(screen.getByRole('radio', { name: 'غاز — أنبوبة واحدة تكفي' })).toBeTruthy();
  });

  it('B6: شرط عمودين حقيقي في @container (لا var()) ويساوي رمز size.choice-grid-2col-max', () => {
    const css = readFileSync(join(__dirname, 'ChoiceGrid.css'), 'utf8');
    const cond = css.match(/@container \(max-width: ([^)]+)\)/)?.[1] ?? '';
    expect(cond).not.toContain('var(');
    expect(cond).toBe('279px');
    // مربوط بالرمز: إن تغيّر الرمز سقط هذا الاختبار
    const tokens = readFileSync(join(__dirname, '../../tokens/tokens.css'), 'utf8');
    const token = tokens.match(/--mds-size-choice-grid-2col-max:\s*(\d+)px/)?.[1];
    expect(token).toBe('279');
  });
});

