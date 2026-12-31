import { cleanup, fireEvent, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { normalizeAmount } from '../../lib/normalize-amount';
import { AmountField } from './AmountField';
import { AmountFieldStates } from './AmountField.states';

describe('normalizeAmount (ADDENDUM §1.3-5)', () => {
  it('converts Arabic-Indic digits and the Arabic decimal (ق3)', () => {
    expect(normalizeAmount('١٢٫٥')).toBe('12.5');
  });
  it('refuses the FOURTH fraction digit (ق4)', () => {
    expect(normalizeAmount('1.2505')).toBe('1.250');
  });
  it('drops separators and stray characters, refuses a second dot', () => {
    expect(normalizeAmount('1,280.500')).toBe('1.280');
    expect(normalizeAmount('12..5')).toBe('12.5');
    expect(normalizeAmount('-35')).toBe('35');
  });
  it('starts EMPTY and collapses leading zeros (ق2, rule 15)', () => {
    expect(normalizeAmount('')).toBe('');
    expect(normalizeAmount('00')).toBe('0');
    expect(normalizeAmount('05')).toBe('5');
  });
});

describe('AmountField (ADDENDUM §1.3)', () => {
  it('starts empty with no placeholder (ق2)', () => {
    const { container } = render(<AmountField label="المبلغ" />);
    const input = container.querySelector('input') as HTMLInputElement;
    expect(input.value).toBe('');
    expect(input.placeholder).toBe('');
    expect(AmountFieldStates).toContain('default');
  });

  it('the unit «د» rides the box, NEVER the label (ق5)', () => {
    const { container } = render(<AmountField label="المبلغ" />);
    expect(container.querySelector('.mds-amount-field-label')?.textContent).not.toContain('د');
    expect(container.querySelector('.mds-amount-field-unit')?.textContent).toBe('د');
  });

  it('blurs to the Money grouping without the unit (ADDENDUM §1.4)', () => {
    const { container, rerender } = render(<AmountField label="المبلغ" />);
    rerender(<AmountField label="المبلغ" value="1280.500" />);
    const input = container.querySelector('input') as HTMLInputElement;
    // not focused → the grouped display «1,280.500»
    expect(input.value).toBe('1,280.500');
  });

  it('drops to number-lg in ONE step past 13 rendered chars (ADDENDUM 2.1)', () => {
    const { container } = render(<AmountField label="المبلغ" value="12500000.125" />);
    const input = container.querySelector('input') as HTMLInputElement;
    expect(input.getAttribute('data-long')).toBe('true');
  });

  it('keeps the digits visible while typing even when the context hides amounts (23.22)', () => {
    // the component never reads the hidden context — the writer's digits stay
    const css = readFileSync(join(__dirname, 'AmountField.tsx'), 'utf8');
    expect(css).not.toContain('useAmountVisibility');
  });
});

describe('AmountField MANAGE (MANAGE-COMPONENTS-SPECS §3.2, PLAN-MANAGE MA3)', () => {
  afterEach(() => cleanup());

  it('criterion 1: pasting «−5» is refused entirely — the value stays empty (ق1)', () => {
    const onChange = vi.fn();
    const { container } = render(<AmountField label="المبلغ" onChange={onChange} />);
    const input = container.querySelector('input') as HTMLInputElement;
    fireEvent.change(input, { target: { value: '−5' } });
    fireEvent.change(input, { target: { value: '-5' } });
    expect(onChange).not.toHaveBeenCalled();
    // a partial sign inside a larger entry is refused too.
    fireEvent.change(input, { target: { value: '12-3' } });
    expect(onChange).not.toHaveBeenCalled();
  });

  it('criterion 2: blur renders the detailed form — «2.5» → «2.500» (ق2)', () => {
    const { container } = render(<AmountField label="المبلغ" value="2.5" />);
    const input = container.querySelector('input') as HTMLInputElement;
    fireEvent.blur(input);
    expect(input.value).toBe('2.500');
  });

  it('criterion 3: the fourth fraction digit is refused (ق3)', () => {
    const onChange = vi.fn();
    const { container } = render(<AmountField label="المبلغ" onChange={onChange} />);
    const input = container.querySelector('input') as HTMLInputElement;
    fireEvent.change(input, { target: { value: '1.2345' } });
    expect(onChange).toHaveBeenLastCalledWith('1.234');
  });

  it('allowZero=false refuses a zero-only entry; true accepts it (ن-خ16)', () => {
    const onChange = vi.fn();
    const { container } = render(<AmountField label="المبلغ" onChange={onChange} />);
    const input = container.querySelector('input') as HTMLInputElement;
    fireEvent.change(input, { target: { value: '0' } });
    expect(onChange).not.toHaveBeenCalled();
    fireEvent.change(input, { target: { value: '0.000' } });
    expect(onChange).not.toHaveBeenCalled();
    const { container: c2 } = render(<AmountField label="المبلغ" onChange={onChange} allowZero />);
    const input2 = c2.querySelector('input') as HTMLInputElement;
    fireEvent.change(input2, { target: { value: '0' } });
    expect(onChange).toHaveBeenLastCalledWith('0');
    // zero with a fraction is NOT zero — always accepted.
    fireEvent.change(input, { target: { value: '0.5' } });
    expect(onChange).toHaveBeenLastCalledWith('0.5');
  });
});

describe('AmountField — the error line carries the icon; mode="on-dark" (ROUND-FIX ب8 R2/19 · ج2 item 272)', () => {
  it('R2/19: the error caption is one line under the field WITH the icon (TextArea\'s anatomy)', () => {
    const { container } = render(<AmountField label="المبلغ" value="" caption="اكتب المبلغ" state="error" onChange={() => undefined} />);
    const help = container.querySelector('.mds-amount-field-help--error') as HTMLElement;
    expect(help).not.toBeNull();
    expect(help.querySelector('svg')).not.toBeNull();
    expect(help.textContent).toContain('اكتب المبلغ');
    const css = readFileSync(join(__dirname, 'AmountField.css'), 'utf8');
    const block = css.slice(css.indexOf('.mds-amount-field-help--error {'));
    expect(block.slice(0, block.indexOf('}'))).toContain('display: inline-flex');
  });

  it('an ordinary caption carries no icon', () => {
    const { container } = render(<AmountField label="المبلغ" value="5" caption="بالدينار" onChange={() => undefined} />);
    expect(container.querySelector('.mds-amount-field-help svg')).toBeNull();
  });

  it('mode="on-dark": the label and the help take the anchor\'s inks, the box is unchanged', () => {
    const { container } = render(<AmountField label="كم معك الآن؟" value="120" caption="الدينار فقط" mode="on-dark" onChange={() => undefined} />);
    expect(container.querySelector('.mds-amount-field--on-dark')).not.toBeNull();
    const css = readFileSync(join(__dirname, 'AmountField.css'), 'utf8');
    expect(css).toMatch(/\.mds-amount-field--on-dark \.mds-amount-field-label\s*\{[^}]*var\(--mds-color-on-anchor\)/s);
    expect(css).toMatch(/\.mds-amount-field--on-dark \.mds-amount-field-help\s*\{[^}]*var\(--mds-color-on-anchor-secondary\)/s);
  });
});
