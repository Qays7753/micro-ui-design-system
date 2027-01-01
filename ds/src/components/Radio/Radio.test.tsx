import { render, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ar } from '../../i18n/ar';
import { Radio } from './Radio';
import { AmountField } from '../AmountField/index';
import { RadioStates } from './Radio.states';

describe('Radio (ADDENDUM §3.2)', () => {
  const items = [
    { value: 'available', label: ar['avail.available'].text },
    { value: 'onRequest', label: ar['avail.onRequest'].text },
    { value: 'unavailable', label: ar['avail.unavailable'].text },
  ];

  it('picks ONE: pressing a row selects it and fires its value (ق1)', () => {
    const onChange = vi.fn();
    const { container } = render(<Radio label="التوافر" items={items} onChange={onChange} />);
    const rows = container.querySelectorAll('.mds-radio-row');
    fireEvent.click(rows[1]);
    expect(onChange).toHaveBeenCalledWith('onRequest');
    expect(RadioStates).toContain('selected');
  });

  it('is a REAL radiogroup of named radios (23.17) with 2-5 options (ق2)', () => {
    const { container } = render(<Radio label="التوافر" items={items} value="available" />);
    const group = container.querySelector('[role="radiogroup"]');
    expect(group).not.toBeNull();
    expect(group?.getAttribute('aria-label')).toBe('التوافر');
    const inputs = container.querySelectorAll('input[type="radio"]');
    expect(inputs.length).toBe(3);
    const checked = container.querySelector('input[type="radio"]:checked') as HTMLInputElement;
    expect(checked.labels?.[0]?.textContent).toContain(ar['avail.available'].text);
  });

  it('styles the circle 20 r-full with the brand dot (§3.2-2)', () => {
    const css = readFileSync(join(__dirname, 'Radio.css'), 'utf8');
    expect(css).toContain('--mds-size-checkbox');
    expect(css).toContain('--mds-radius-full');
    expect(css).toContain('--mds-color-brand-anchor');
    expect(css).toContain('--mds-motion-duration-xs');
  });

  it('keeps 12 between the circle and the label (§3.2: الدائرة ثم 12 ثم التسمية — ملاصقة 0.18.0)', () => {
    // الفجوة في التشريح المشترك: نص صف التحكم (base.css) يركب --mds-space-12 —
    // الرمز القديم ‎--mds-space-3 لم يوجد على سلم المسافات قط فحسبت 0
    // فالتصق نص الخيار بالدائرة (الوكيل الأول 12/2026: قياس ملاصقة 0.18.0).
    const base = readFileSync(join(__dirname, '../../base.css'), 'utf8');
    const block = base.slice(base.indexOf('.mds-control-text'), base.indexOf('}', base.indexOf('.mds-control-text')));
    expect(block).toContain('var(--mds-space-12)');
    expect(block).not.toContain('--mds-space-3');
    const { container } = render(<Radio label="التوافر" items={items} />);
    expect(container.querySelector('.mds-radio-text.mds-control-text')).not.toBeNull();
  });

  it('shows «اختر التسمية» under the surface on error (§3.2-4)', () => {
    const { container } = render(<Radio label="التوافر" items={items} state="error" />);
    expect(container.textContent).toContain('اختر التوافر');
  });

  it('disables the group and single options (§3.2-4)', () => {
    const { container } = render(
      <Radio
        label="التوافر"
        items={[...items.slice(0, 1), { value: 'x', label: 'معطّل', disabled: true }]}
        disabled
      />,
    );
    const inputs = container.querySelectorAll('input[type="radio"]');
    for (const input of Array.from(inputs)) expect((input as HTMLInputElement).disabled).toBe(true);
  });
});


describe('Radio reveal (MANAGE §3.8 — PLAN-MANAGE MA3.8)', () => {
  const payItems = [
    { value: 'full', label: 'المبلغ كاملاً' },
    { value: 'part', label: 'جزء', reveal: <AmountField label="المبلغ" /> },
    { value: 'none', label: 'لا شيء' },
  ];

  it('ق1: the reveal is in the DOM ONLY while its item is selected', () => {
    const { container, rerender } = render(
      <Radio label="هل استلمت دفعة؟" items={payItems} value="full" onChange={() => {}} />,
    );
    expect(container.querySelector('.mds-radio-reveal')).toBeNull();
    rerender(<Radio label="هل استلمت دفعة؟" items={payItems} value="part" onChange={() => {}} />);
    expect(container.querySelector('.mds-radio-reveal')).not.toBeNull();
    expect(container.querySelector('.mds-radio-reveal .mds-amount-field')).not.toBeNull();
    rerender(<Radio label="هل استلمت دفعة؟" items={payItems} value="none" onChange={() => {}} />);
    expect(container.querySelector('.mds-radio-reveal')).toBeNull();
  });

  it('the reveal rides OUTSIDE the label (a field press must not toggle the radio)', () => {
    const { container } = render(
      <Radio label="هل استلمت دفعة؟" items={payItems} value="part" onChange={() => {}} />,
    );
    const reveal = container.querySelector('.mds-radio-reveal') as HTMLElement;
    expect(reveal.closest('label')).toBeNull();
  });

  it('the reveal start inset is 36 in tokens (the row padding + the circle)', () => {
    const css = readFileSync(join(__dirname, 'Radio.css'), 'utf8');
    expect(css).toContain('padding-inline: calc(var(--mds-layout-row-padding-inline) + var(--mds-size-checkbox))');
  });

  it('ح39 (A10): the growth is the measured clip — the layout sweep is gone', () => {
    const css = readFileSync(join(__dirname, 'Radio.css'), 'utf8');
    expect(css).not.toContain('grid-template-rows: 0fr');
    expect(css).not.toContain('grid-template-rows: 1fr');
    expect(css).not.toContain('max-height:');
    const motionCss = readFileSync(join(__dirname, '../../motion/motion.css'), 'utf8');
    expect(motionCss).toContain("[data-ds-expand='growing'] [data-ds-expand-content]");
    expect(motionCss).toContain("[data-ds-expand-arrow]");
  });

  it('ح39 (A10): selecting an item runs the growing round — no fold on deselect (لا طي بعدها)', () => {
    const { container, rerender } = render(
      <Radio label="هل استلمت دفعة؟" items={payItems} value="full" onChange={() => {}} />,
    );
    const items = container.querySelectorAll('.mds-radio-item');
    // the FLIP keys ride every row (what follows a growing reveal flips).
    expect(items[0].getAttribute('data-flip-key')).toBe('full');
    expect(items[1].getAttribute('data-flip-key')).toBe('part');
    rerender(<Radio label="هل استلمت دفعة؟" items={payItems} value="part" onChange={() => {}} />);
    const grown = container.querySelectorAll('.mds-radio-item')[1] as HTMLElement;
    expect(grown.getAttribute('data-ds-expand')).toBe('growing');
    const content = grown.querySelector('[data-ds-expand-content]') as HTMLElement;
    expect(content.className).toContain('mds-radio-reveal-content');
    // a deselect lands instantly — never a shrinking phase on the reveal.
    rerender(<Radio label="هل استلمت دفعة؟" items={payItems} value="none" onChange={() => {}} />);
    const dropped = container.querySelectorAll('.mds-radio-item')[1] as HTMLElement;
    expect(dropped.getAttribute('data-ds-expand')).toBe('collapsed');
    expect(container.querySelector('.mds-radio-reveal')).toBeNull();
  });

  it('the selection really moves (the row press still works with a reveal present)', () => {
    const onChange = vi.fn();
    const { container } = render(
      <Radio label="هل استلمت دفعة؟" items={payItems} value="full" onChange={onChange} />,
    );
    const part = container.querySelectorAll('input[type="radio"]')[1] as HTMLInputElement;
    part.click();
    expect(onChange).toHaveBeenCalledWith('part');
  });

  it('R3 (DIAGNOSIS #106): the GROUP label with a date isolates its digits LTR («الهوية — تنتهي 01/05/2027» — the docs review shape)', () => {
    const { container } = render(
      <Radio
        label="الهوية — تنتهي 01/05/2027"
        items={[
          { value: 'accepted', label: 'مقبولة' },
          { value: 'rejected', label: 'مرفوضة' },
        ]}
      />,
    );
    const group = container.querySelector('.mds-radio-label');
    const bdi = group?.querySelector('bdi.mds-isolated-value');
    expect(bdi?.getAttribute('dir')).toBe('ltr');
    expect(bdi?.textContent).toBe('01/05/2027');
    expect(group?.textContent).toContain('الهوية — تنتهي ');
    // the radiogroup's accessible name keeps the raw string
    expect(container.querySelector('[role="radiogroup"]')?.getAttribute('aria-label'))
      .toBe('الهوية — تنتهي 01/05/2027');
  });

  it('R3 (DIAGNOSIS #106): an option label with a date isolates its digits LTR the same way', () => {
    const { container } = render(
      <Radio
        label="التوثيق"
        items={[
          { value: 'id', label: 'الهوية — تنتهي 01/05/2027' },
          { value: 'license', label: 'رخصة القيادة — تنتهي 30/09/2027' },
        ]}
        onChange={() => {}}
      />,
    );
    const row = Array.from(container.querySelectorAll('.mds-radio-row-label'))
      .find((el) => el.textContent?.includes('الهوية'));
    const bdi = row?.querySelector('bdi.mds-isolated-value');
    expect(bdi?.getAttribute('dir')).toBe('ltr');
    expect(bdi?.textContent).toBe('01/05/2027');
    expect(row?.textContent).toContain('الهوية — تنتهي ');
  });

  it('R2/19: سطر خطأ المجموعة يحمل أيقونة المشكلة كما في TextField', () => {
    const { container } = render(<Radio label="طريقة الدفع" items={[{ value: "cash", label: "نقد" }]} state="error" onChange={() => {}} />);
    const error = container.querySelector('.mds-radio-error') as HTMLElement;
    expect(error).toBeTruthy();
    expect(error.querySelector('svg')).toBeTruthy();
    // البند 308 (ds-dup): السطر من النمط المشترك mds-field-error-row في base.css
    // (display flex، فجوة 4، لون المشكلة) — وRadio.css لا يكرّر الكتلة.
    expect(error.classList.contains('mds-field-error-row')).toBe(true);
    expect(error.getAttribute('role')).toBe('alert');
    const base = readFileSync(join(__dirname, '../../base.css'), 'utf8');
    expect(base).toMatch(/\.mds-field-error-row\s*\{[^}]*display:\s*flex[^}]*gap:\s*var\(--mds-space-4\)/s);
    const css = readFileSync(join(__dirname, 'Radio.css'), 'utf8');
    expect(css).not.toMatch(/\.mds-radio-error\s*\{[^}]*display:/s);
  });
});

