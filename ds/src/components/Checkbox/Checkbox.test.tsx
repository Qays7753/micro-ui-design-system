import { render, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ar } from '../../i18n/ar';
import { Checkbox } from './Checkbox';
import { CheckboxStates } from './Checkbox.states';

const LABEL = ar['kv.customer'].text;

describe('Checkbox (ADDENDUM §3.1)', () => {
  it('toggles from the WHOLE row and reports the next state (ق1)', () => {
    const onChange = vi.fn();
    const { container } = render(<Checkbox label={LABEL} onChange={onChange} />);
    const row = container.querySelector('.mds-checkbox') as HTMLElement;
    fireEvent.click(row);
    expect(onChange).toHaveBeenCalledWith(true);
    expect(CheckboxStates).toContain('default');
  });

  it('is a REAL input type=checkbox named by its label (ق2, 23.17)', () => {
    const { container } = render(<Checkbox label={LABEL} selected />);
    const input = container.querySelector('input[type="checkbox"]') as HTMLInputElement;
    expect(input).not.toBeNull();
    expect(input.checked).toBe(true);
    expect(input.labels?.length).toBeGreaterThan(0);
    const name = input.labels?.[0]?.textContent ?? '';
    expect(name).toContain(LABEL);
  });

  it('renders the box at size.checkbox with r-xs, hairline rest, brand fill selected (ADDENDUM §3.1-2)', () => {
    const css = readFileSync(join(__dirname, 'Checkbox.css'), 'utf8');
    expect(css).toContain('--mds-size-checkbox');
    expect(css).toContain('--mds-radius-xs');
    expect(css).toContain('--mds-color-brand-anchor');
    expect(css).toContain('--mds-motion-check-draw');
  });

  it('keeps 12 between the box and the label (§3.1: المربع ثم 12 ثم التسمية — ملاصقة 0.18.0)', () => {
    // الفجوة في التشريح المشترك: نص صف التحكم (base.css) يركب --mds-space-12 —
    // الرمز القديم ‎--mds-space-3 لم يوجد على سلم المسافات قط فحسبت 0
    // فالتصق نص الخيار بالمربع (الوكيل الأول 12/2026: قياس ملاصقة 0.18.0).
    const base = readFileSync(join(__dirname, '../../base.css'), 'utf8');
    const block = base.slice(base.indexOf('.mds-control-text'), base.indexOf('}', base.indexOf('.mds-control-text')));
    expect(block).toContain('var(--mds-space-12)');
    expect(block).not.toContain('--mds-space-3');
    const { container } = render(<Checkbox label={LABEL} />);
    expect(container.querySelector('.mds-checkbox-text.mds-control-text')).not.toBeNull();
  });

  it('shows the problem border and the fix-it line on error (ADDENDUM §3.1-4)', () => {
    const { container } = render(<Checkbox label={LABEL} state="error" />);
    expect(container.querySelector('.mds-checkbox--error')).not.toBeNull();
    expect(container.textContent).toContain(ar['checkbox.tickThis'].text);
    const css = readFileSync(join(__dirname, 'Checkbox.css'), 'utf8');
    expect(css).toContain('--mds-color-status-problem-fg');
  });

  it('disables cleanly: box border and label in disabled-fg, still readable (§3.1-4)', () => {
    const { container } = render(<Checkbox label={LABEL} disabled />);
    const input = container.querySelector('input[type="checkbox"]') as HTMLInputElement;
    expect(input.disabled).toBe(true);
    expect(container.querySelector('.mds-checkbox--disabled')).not.toBeNull();
  });

  it('the trailing counter (M-05): the app\'s ready text at the row\'s end, disabled-fg on disabled rows', () => {
    const { container } = render(
      <Checkbox label={LABEL} count="(3)" onChange={() => undefined} />,
    );
    const count = container.querySelector('.mds-checkbox-count');
    expect(count?.textContent).toBe('(3)');
    // caption type rides the row's anatomy
    expect(count?.className).toContain('mds-type-caption');

    const { container: zero } = render(
      <Checkbox label={LABEL} count="(0)" selected={false} disabled />,
    );
    const zeroRow = zero.querySelector('.mds-checkbox--disabled');
    expect(zeroRow?.querySelector('.mds-checkbox-count')?.textContent).toBe('(0)');
  });
});

describe('Checkbox in manage forms (MANAGE §3.14)', () => {
  it('the manage form rule rides Checkbox — f.track checked, f.personal_money unchecked by default', () => {
    // §3.14: inside a form saved by a button it is Checkbox, NEVER
    // Toggle. No change on the component — this pins the usage rule's
    // two manage cases at the component's own level (the real form
    // sheet is composition 4.1).
    const { container } = render(
      <form onSubmit={() => undefined}>
        <Checkbox label={ar['f.track'].text} selected onChange={() => undefined} />
        <Checkbox label={ar['f.personal_money'].text} selected={false} onChange={() => undefined} />
      </form>,
    );
    const boxes = Array.from(
      container.querySelectorAll('input[type="checkbox"]'),
    ) as HTMLInputElement[];
    expect(boxes).toHaveLength(2);
    // «إضافة إلى متتبّع الطلبات» rides checked…
    expect(boxes[0].labels?.[0]?.textContent).toContain(ar['f.track'].text);
    expect(boxes[0].checked).toBe(true);
    // …and «من مالي الشخصي» (the single-box C-03 case) unchecked by default
    expect(boxes[1].labels?.[0]?.textContent).toContain(ar['f.personal_money'].text);
    expect(boxes[1].checked).toBe(false);
    // no toggle switch anywhere in the form
    expect(container.querySelector('.mds-toggle')).toBeNull();
  });

  it('R2/19: سطر الخطأ تحت الحقل لا بجانب الاسم، ومعه أيقونة المشكلة', () => {
    const { container } = render(<Checkbox label="أوافق على الشروط" state="error" onChange={() => {}} />);
    const row = container.querySelector('.mds-checkbox') as HTMLElement;
    const error = row.querySelector('.mds-checkbox-error') as HTMLElement;
    expect(error).toBeTruthy();
    expect(error.querySelector('svg')).toBeTruthy();
    // آخر ولد في الصف — بعد الاسم — والصف يلتفّ والسطر بعرضه كامل
    expect(row.lastElementChild).toBe(error);
    const css = readFileSync(join(__dirname, 'Checkbox.css'), 'utf8');
    expect(css).toMatch(/\.mds-checkbox\s*\{[^}]*flex-wrap:\s*wrap/s);
    expect(css).toMatch(/\.mds-checkbox-error\s*\{[^}]*flex:\s*0 0 100%/s);
    expect(css).toMatch(/\.mds-checkbox-error\s*\{[^}]*display:\s*inline-flex/s);
  });
});

