import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ar } from '../../i18n/ar';
import { QuantityStepper } from './QuantityStepper';

/** A controlled harness — the app owns the value (BRIEF 11). */
function StatefulStepper({ initial = 2, ...props }: { initial?: number; min?: number; max?: number }) {
  const [value, setValue] = useState(initial);
  return <QuantityStepper label="الكمية" value={value} onChange={setValue} {...props} />;
}

afterEach(() => {
  vi.useRealTimers();
  cleanup();
});

function press(button: HTMLElement): void {
  fireEvent.pointerDown(button);
  fireEvent.pointerUp(button);
}

describe('QuantityStepper (BATCH2-SPECS §1.6)', () => {
  it('renders the LTR group: minus, field, plus (criterion 1)', () => {
    const { container } = render(<QuantityStepper label="الكمية" value={2} />);
    const group = container.querySelector('.mds-quantity-stepper') as HTMLElement;
    expect(group.getAttribute('dir')).toBe('ltr');
    const order = Array.from(group.children).map((el) => el.tagName.toLowerCase());
    // R2/10: the field rides the value box (an RTL island for the field and
    // its unit) — still the middle child between the two buttons.
    expect(order).toEqual(['button', 'span', 'button']);
    expect(group.children[1].className).toContain('mds-quantity-stepper-valuebox');
    expect(group.querySelector('input')?.closest('.mds-quantity-stepper-valuebox')).not.toBeNull();
    // criterion 1: with dir=ltr the DOM order IS the visual order —
    // «+» (the LAST child) sits visually to the right of «−» (the first).
    expect(group.querySelector('button')).toBe(screen.getByRole('button', { name: ar['quantity.decrease'].text }));
    expect(group.querySelector('button:last-of-type')).toBe(screen.getByRole('button', { name: ar['quantity.increase'].text }));
  });

  it('is a group named by the label with the field named too (§1.6-7)', () => {
    const { container } = render(<QuantityStepper label="الكمية" value={2} />);
    expect(screen.getByRole('group', { name: 'الكمية' })).not.toBeNull();
    const input = container.querySelector('.mds-quantity-stepper-input') as HTMLInputElement;
    expect(input.getAttribute('aria-label')).toBe('الكمية');
  });

  it('starts at min when the app passes no value (§1.6-4)', () => {
    const { container } = render(<QuantityStepper label="الكمية" min={1} />);
    expect((container.querySelector('.mds-quantity-stepper-input') as HTMLInputElement).value).toBe('1');
  });

  it('«−» carries aria-disabled at min, «+» at max (criterion 2, §1.6-4)', () => {
    const { rerender } = render(<QuantityStepper label="الكمية" value={0} min={0} max={2} />);
    const minus = screen.getByRole('button', { name: ar['quantity.decrease'].text });
    expect(minus.getAttribute('aria-disabled')).toBe('true');
    rerender(<QuantityStepper label="الكمية" value={2} min={0} max={2} />);
    const plus = screen.getByRole('button', { name: ar['quantity.increase'].text });
    expect(plus.getAttribute('aria-disabled')).toBe('true');
  });

  it('a quick tap steps once and emits the change (§1.6-5)', () => {
    const onChange = vi.fn();
    render(<QuantityStepper label="الكمية" value={2} min={0} max={10} onChange={onChange} />);
    press(screen.getByRole('button', { name: ar['quantity.increase'].text }));
    expect(onChange).toHaveBeenLastCalledWith(3);
    press(screen.getByRole('button', { name: ar['quantity.decrease'].text }));
    expect(onChange).toHaveBeenLastCalledWith(1);
  });

  it('the held button repeats the step every 100ms (§1.6-5)', () => {
    vi.useFakeTimers();
    const onChange = vi.fn();
    render(<QuantityStepper label="الكمية" value={2} min={0} max={99} onChange={onChange} />);
    const plus = screen.getByRole('button', { name: ar['quantity.increase'].text });
    fireEvent.pointerDown(plus);
    // the long-press threshold fires the first repeat step + the cadence
    vi.advanceTimersByTime(500);
    expect(onChange).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(100);
    expect(onChange).toHaveBeenCalledTimes(2);
    vi.advanceTimersByTime(300);
    expect(onChange).toHaveBeenCalledTimes(5);
    // release stops the cadence
    fireEvent.pointerUp(plus);
    vi.advanceTimersByTime(1000);
    expect(onChange).toHaveBeenCalledTimes(5);
  });

  it('typing accepts in-range values live, out-of-range returns on blur (§1.6-5)', () => {
    const { container } = render(<StatefulStepper initial={2} min={0} max={10} />);
    const input = container.querySelector('.mds-quantity-stepper-input') as HTMLInputElement;
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: '5' } });
    // an in-range typed value commits live (the controlled value follows)
    expect(input.value).toBe('5');
    fireEvent.change(input, { target: { value: '99' } });
    // an out-of-range draft is held in the field but never committed
    expect(input.value).toBe('99');
    fireEvent.blur(input);
    // the blur returns to the bound and the CONTROLLED display follows
    expect(input.value).toBe('10');
  });

  it('disabled never steps (23.2)', () => {
    const onChange = vi.fn();
    render(<QuantityStepper label="الكمية" value={2} min={0} max={10} onChange={onChange} disabled />);
    const plus = screen.getByRole('button', { name: ar['quantity.increase'].text }) as HTMLButtonElement;
    expect(plus.disabled).toBe(true);
    press(plus);
    expect(onChange).not.toHaveBeenCalled();
  });
});

describe('QuantityStepper MANAGE (MANAGE-COMPONENTS-SPECS §3.3, PLAN-MANAGE MA3)', () => {
  afterEach(() => cleanup());

  it('criterion 1: from 2.5 «+» gives 3.5 and «−» gives 1.5; from 1.5 «−» is disabled (ق1)', () => {
    const onChange = vi.fn();
    const { container } = render(
      <QuantityStepper label="الكمية" value={2.5} fractional onChange={onChange} />,
    );
    // The stepper's buttons in order: minus, the VALUE button, plus.
    const buttons = container.querySelectorAll('button');
    const minus = buttons[0] as HTMLButtonElement;
    const plus = buttons[buttons.length - 1] as HTMLButtonElement;
    expect(minus.disabled).toBe(false);
    fireEvent.pointerDown(plus); fireEvent.pointerUp(plus);
    expect(onChange).toHaveBeenLastCalledWith(3.5);
    fireEvent.pointerDown(minus); fireEvent.pointerUp(minus);
    expect(onChange).toHaveBeenLastCalledWith(1.5);
    // From 1.5 with min 1: 1.5 − 1 = 0.5 < 1 → «−» disabled.
    const { container: c2 } = render(
      <QuantityStepper label="الكمية" value={1.5} fractional onChange={onChange} />,
    );
    const b2 = c2.querySelectorAll('button');
    expect((b2[0] as HTMLButtonElement).disabled).toBe(true);
    expect((b2[b2.length - 1] as HTMLButtonElement).disabled).toBe(false);
  });

  it('criterion 2: the keypad accepts «2.75» (ق2) — the value press opens it', () => {
    // A stateful host (the controlled contract — each key builds on the
    // value the app has already stored).
    function Host() {
      const [qty, setQty] = useState(2);
      return <QuantityStepper label="الكمية" value={qty} fractional onChange={setQty} />;
    }
    const { container } = render(<Host />);
    const valueBtn = container.querySelector('[data-ds-check="quantity-value"]') as HTMLButtonElement;
    fireEvent.click(valueBtn);
    expect(container.querySelector('.mds-keypad')).not.toBeNull();
    const press = (label: string) => {
      const key = Array.from(container.querySelectorAll('.mds-keypad-key'))
        .find((k) => k.textContent?.trim() === label) as HTMLButtonElement;
      fireEvent.pointerDown(key); fireEvent.pointerUp(key);
    };
    press('.'); press('7'); press('5');
    expect(container.querySelector('[data-ds-check="quantity-value"]')?.textContent).toBe('2.75');
  });

  it('criterion 3: without fractional the old behaviour exactly (ق3)', () => {
    const onChange = vi.fn();
    const { container } = render(
      <QuantityStepper label="الكمية" value={2} min={0} onChange={onChange} />,
    );
    expect(container.querySelector('.mds-quantity-stepper-input')).not.toBeNull();
    expect(container.querySelector('.mds-quantity-stepper-value')).toBeNull();
    expect(container.querySelector('.mds-keypad')).toBeNull();
    const minus = container.querySelectorAll('button')[0] as HTMLButtonElement;
    const plus = container.querySelectorAll('button')[1] as HTMLButtonElement;
    fireEvent.pointerDown(plus); fireEvent.pointerUp(plus);
    expect(onChange).toHaveBeenLastCalledWith(3);
    expect(minus.disabled).toBe(false);
    const { container: c0 } = render(
      <QuantityStepper label="الكمية" value={0} min={0} onChange={onChange} />,
    );
    expect((c0.querySelectorAll('button')[0] as HTMLButtonElement).disabled).toBe(true);
  });

  it('the unit rides with the value and announces together (ن-خ18, §3.3-3)', () => {
    const { container } = render(
      <QuantityStepper label="الكمية" value={2.5} fractional unit="كغ" />,
    );
    const unitEl = container.querySelector('.mds-quantity-stepper-unit');
    expect(unitEl?.textContent).toBe('كغ');
    const valueBtn = container.querySelector('[data-ds-check="quantity-value"]') as HTMLButtonElement;
    expect(valueBtn.getAttribute('aria-label')).toBe('الكمية 2.5 كغ');
    expect(valueBtn.textContent).toBe('2.5');
    const css = readFileSync(join(__dirname, 'QuantityStepper.css'), 'utf8');
    expect(css).toContain('.mds-quantity-stepper-unit');
  });

  it('no trailing zeros: 2.500 renders 2.5 (the quantity is not money, §3.3)', () => {
    const { container } = render(
      <QuantityStepper label="الكمية" value={2.5} fractional unit="كغ" />,
    );
    expect(container.querySelector('[data-ds-check="quantity-value"]')?.textContent).toBe('2.5');
  });
});

describe('QuantityStepper variant="face" + total (13-market S12)', () => {
  it('the face variant wraps each icon in the 40 radius-md white face', () => {
    const { container } = render(<QuantityStepper label="الكمية" value={2} min={2} step={2} variant="face" />);
    expect(container.querySelectorAll('.mds-quantity-stepper-face').length).toBe(2);
    expect(container.querySelector('.mds-quantity-stepper-face')?.className).toContain('mds-quantity-stepper-face');
    const css = readFileSync(join(__dirname, 'QuantityStepper.css'), 'utf8');
    expect(css).toContain('.mds-quantity-stepper-face');
    expect(css).toContain('.mds-quantity-stepper-total');
  });

  it('FIX-LIBRARY 41/75 (S12 .qt): the face variant has its own root class with no gap, a total makes the row fill its card, and lg sizes the total figure 20/500', () => {
    const { container } = render(
      <QuantityStepper label="الكمية" value={2} min={2} step={2} variant="face" size="lg" total={<span>17.000 د</span>} />,
    );
    const root = container.querySelector('.mds-quantity-stepper');
    expect(root?.className).toContain('mds-quantity-stepper--face');
    expect(root?.className).toContain('mds-quantity-stepper--with-total');
    const css = readFileSync(join(__dirname, 'QuantityStepper.css'), 'utf8');
    expect(css).toMatch(/\.mds-quantity-stepper--face\s*\{\s*gap:\s*0;/);
    expect(css).toMatch(/\.mds-quantity-stepper--with-total\s*\{\s*display:\s*flex;/);
    expect(css).toMatch(/\.mds-quantity-stepper--lg \.mds-quantity-stepper-total-value \.mds-money\s*\{[^}]*--mds-type-number-md-size/);
  });

  it('the total slot renders the app label over the app amount node', () => {
    const { container } = render(
      <QuantityStepper
        label="الكمية"
        value={2}
        min={2}
        step={2}
        variant="face"
        totalLabel="المجموع تقريباً"
        total={<b>17.000 د</b>}
      />,
    );
    expect(screen.getByText('المجموع تقريباً')).not.toBeNull();
    expect(screen.getByText('17.000 د')).not.toBeNull();
    expect(container.querySelector('.mds-quantity-stepper-total')).not.toBeNull();
    expect(container.querySelector('.mds-quantity-stepper--with-total')).not.toBeNull();
  });

  it('stepping updates the total through the app (onChange drives it)', async () => {
    function Harness() {
      const [qty, setQty] = useState(2);
      return (
        <QuantityStepper
          label="الكمية"
          value={qty}
          min={2}
          step={2}
          variant="face"
          totalLabel="المجموع تقريباً"
          total={<span data-testid="total">{`${qty * 8500} د`}</span>}
          onChange={setQty}
        />
      );
    }
    render(<Harness />);
    expect(screen.getByTestId('total').textContent).toBe('17000 د');
    fireEvent.click(screen.getByRole('button', { name: ar['quantity.increase'].text }));
    expect(screen.getByTestId('total').textContent).toBe('34000 د');
  });
});

describe('QuantityStepper R2/10 — the value and its unit, and the total, read in Arabic direction', () => {
  it('the integer field and its unit sit in ONE value box (the box carries the Arabic direction)', () => {
    const { container } = render(<QuantityStepper value={3} unit="كغ" onChange={() => {}} label="الكمية" min={0} />);
    const box = container.querySelector('.mds-quantity-stepper-valuebox') as HTMLElement;
    expect(box).not.toBeNull();
    // the number first, the unit after it — inside the box the reading is RTL
    expect(box.children[0].className).toContain('mds-quantity-stepper-input');
    expect(box.children[1].textContent).toBe('كغ');
  });
  it('the fractional value box keeps the same order', () => {
    const { container } = render(<QuantityStepper value={2.5} step={0.5} fractional unit="كغ" onChange={() => {}} label="الكمية" min={0} />);
    const box = container.querySelector('.mds-quantity-stepper-valuebox') as HTMLElement;
    expect(box.children[0].className).toContain('mds-quantity-stepper-value');
    expect(box.children[1].textContent).toBe('كغ');
  });
  it('the CSS contract: valuebox and total are RTL islands inside the LTR group; the total keeps the model placement', () => {
    const css = readFileSync(join(__dirname, 'QuantityStepper.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    const box = css.match(/\.mds-quantity-stepper-valuebox\s*\{([^}]*)\}/)?.[1] ?? '';
    expect(box).toMatch(/direction:\s*rtl/);
    const total = css.match(/\.mds-quantity-stepper-total\s*\{([^}]*)\}/)?.[1] ?? '';
    expect(total).toMatch(/direction:\s*rtl/);
    expect(total).toMatch(/margin-inline-start:\s*auto/);
    expect(total).toMatch(/text-align:\s*end/);
    expect(total).not.toMatch(/margin-inline-end:\s*auto/);
  });
});


describe('276/7: size="lg" — عدّاد تفاصيل الإعلان (13-market S12)', () => {
  it('default is md and lg rides its own class; the number is number-md in a 44 box', () => {
    const css = readFileSync(join(__dirname, 'QuantityStepper.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    const { container, rerender } = render(<QuantityStepper label="الكمية" value={1} onChange={() => {}} />);
    expect(container.querySelector('.mds-quantity-stepper')!.className).not.toContain('mds-quantity-stepper--lg');
    rerender(<QuantityStepper label="الكمية" value={1} size="lg" onChange={() => {}} />);
    expect(container.querySelector('.mds-quantity-stepper')!.className).toContain('mds-quantity-stepper--lg');
    const block = css.slice(css.indexOf('.mds-quantity-stepper--lg .mds-quantity-stepper-input {'));
    const body = block.slice(block.indexOf('{') + 1, block.indexOf('}'));
    expect(body).toContain('inline-size: var(--mds-size-stepper-value);');
    expect(body).toContain('font-size: var(--mds-type-number-md-size);');
    expect(body).toContain('font-weight: var(--mds-type-number-md-weight);');
    expect(css).toContain('.mds-quantity-stepper--lg .mds-quantity-stepper-total-value {');
  });
});
