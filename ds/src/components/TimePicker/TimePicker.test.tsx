import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ar } from '../../i18n/ar';
import { formatTimeValue } from '../../lib/format-time';
import { TimePicker } from './TimePicker';

afterEach(() => {
  cleanup();
});

function press(button: HTMLElement): void {
  fireEvent.pointerDown(button);
  fireEvent.pointerUp(button);
}

describe('TimePicker (BATCH2-SPECS §1.9 + ADDENDUM §2.4)', () => {
  it('the field shows the 12-hour form with ص/م, Western tabular digits (criterion 1)', () => {
    const { container } = render(<TimePicker label="وقت التسليم" value={960} />);
    // 960 = 16:00 = 4:00 م
    const text = container.querySelector('.mds-time-field-text') as HTMLElement;
    expect(text.textContent).toBe('4:00 م');
    // criterion 2: no native time input anywhere
    expect(container.querySelector('input')).toBeNull();
  });

  it('ع4: the digits ride the isolation alone and the ص/م letter stays OUTSIDE it', () => {
    const { container } = render(<TimePicker label="وقت التسليم" value={960} />);
    const text = container.querySelector('.mds-time-field-text') as HTMLElement;
    // the whole text still reads «4:00 م»…
    expect(text.textContent).toBe('4:00 م');
    // …but only the digits sit inside the LTR bdi — the letter outside
    const bdi = text.querySelector('bdi[dir="ltr"]') as HTMLElement;
    expect(bdi).not.toBeNull();
    expect(bdi.textContent).toBe('4:00');
    // no direction:ltr CSS on the whole run anymore (the defect's cause)
    const css = readFileSync(join(__dirname, 'TimePicker.css'), 'utf8');
    expect(css).not.toMatch(/\.mds-time-field-text\s*\{[^}]*direction:\s*ltr/s);
  });

  it('the field button is named «<التسمية>، 4:00 مساءً» (§1.9-7)', () => {
    render(<TimePicker label="وقت التسليم" value={960} />);
    expect(
      screen.getByRole('button', { name: ar['timePicker.srName'].text.replace('{label}', 'وقت التسليم').replace('{time}', '4:00 مساءً') }),
    ).not.toBeNull();
  });

  it('empty: the field carries the icon alone, no clear button (§1.9-4)', () => {
    const { container } = render(<TimePicker label="وقت التسليم" />);
    expect(container.querySelector('.mds-time-field-text')?.textContent).toBe('');
    expect(container.querySelector('.mds-icon-button')).toBeNull();
    expect(container.querySelector('svg.mds-time-field-icon')).not.toBeNull();
  });

  it('pressing the field opens the 92% sheet with the §2.4 anatomy', () => {
    const { container } = render(<TimePicker label="وقت التسليم" value={975} />);
    press(screen.getByRole('button', { name: /وقت التسليم/ }));
    // the number-lg draft «4:15 م» centered (the sheet's own value node —
    // the field text carries the same string)
    expect(container.querySelector('.mds-time-sheet-value')?.textContent).toBe('4:15 م');
    // the ص/م segments
    expect(screen.getByRole('button', { name: ar['time.am'].text })).not.toBeNull();
    expect(screen.getByRole('button', { name: ar['time.pm'].text })).not.toBeNull();
    // the hour radiogroup: 12 chips
    const hourGroup = screen.getByRole('radiogroup', { name: ar['time.hour'].text });
    expect(hourGroup.querySelectorAll('[role="radio"]')).toHaveLength(12);
    // the minute radiogroup: 4 chips at step 15
    const minuteGroup = screen.getByRole('radiogroup', { name: ar['time.minutes'].text });
    expect(minuteGroup.querySelectorAll('[role="radio"]')).toHaveLength(4);
    // the apply bar
    expect(screen.getByRole('button', { name: ar['timePicker.apply'].text })).not.toBeNull();
    // no ActionBar with no draft: the draft EXISTS here (from the value)
    expect(container.querySelector('.mds-action-bar')).not.toBeNull();
  });

  it('«—» before any choice, and the apply bar is disabled until one (§2.4)', () => {
    render(<TimePicker label="وقت التسليم" />);
    press(screen.getByRole('button', { name: 'وقت التسليم' }));
    expect(screen.getByText(ar['money.missing'].text)).not.toBeNull();
    const apply = screen.getByRole('button', { name: ar['timePicker.apply'].text }) as HTMLButtonElement;
    expect(apply.disabled).toBe(true);
    // pick an hour and a minute — the draft completes
    press(screen.getByRole('radio', { name: '4' }));
    // ع4: the draft text now splits (bdi digits + the letter outside) —
    // the value node still reads «4:00 ص» as a whole
    expect(document.querySelector('.mds-time-sheet-value')?.textContent).toBe('4:00 ص');
    press(screen.getByRole('radio', { name: '30' }));
    expect(document.querySelector('.mds-time-sheet-value')?.textContent).toBe('4:30 ص');
    expect(apply.disabled).toBe(false);
  });

  it('picking hour + minute + period then applying emits the minutes value (§2.4)', () => {
    const onChange = vi.fn();
    render(<TimePicker label="وقت التسليم" onChange={onChange} />);
    press(screen.getByRole('button', { name: 'وقت التسليم' }));
    press(screen.getByRole('button', { name: ar['time.pm'].text }));
    press(screen.getByRole('radio', { name: '4' }));
    press(screen.getByRole('radio', { name: '30' }));
    press(screen.getByRole('button', { name: ar['timePicker.apply'].text }));
    // 4:30 م = 16:30 = 990 minutes
    expect(onChange).toHaveBeenCalledWith(990);
  });

  it('the clear button emits undefined without opening the sheet (§2.4)', () => {
    const onChange = vi.fn();
    render(<TimePicker label="وقت التسليم" value={960} onChange={onChange} />);
    press(screen.getByRole('button', { name: ar['sr.clear'].text }));
    expect(onChange).toHaveBeenCalledWith(undefined);
    expect(screen.queryByRole('radiogroup', { name: ar['time.hour'].text })).toBeNull();
  });

  it('chips outside [min, max] disable — no valid completion exists with them', () => {
    render(<TimePicker label="وقت التسليم" min={540} max={720} />);
    press(screen.getByRole('button', { name: 'وقت التسليم' }));
    // 5:00 ص..12:00 م (540..720): in ص the hour 1 is impossible (1 ص < 540),
    // hour 5 is possible (5:00 ص = 300? NO — 5:00 ص = 300 < 540!). In ص
    // only 9..11 work (9 ص = 540). Hour 12 ص = 0 — impossible.
    const oneAm = screen.getByRole('radio', { name: '1' }) as HTMLButtonElement;
    expect(oneAm.disabled).toBe(true);
    const nine = screen.getByRole('radio', { name: '9' }) as HTMLButtonElement;
    expect(nine.disabled).toBe(false);
  });

  it('the save-time error shows «اختر الوقت» under the field (§1.9-4)', () => {
    const { rerender } = render(<TimePicker label="وقت التسليم" />);
    expect(screen.queryByText(ar['timePicker.choose'].text)).toBeNull();
    rerender(<TimePicker label="وقت التسليم" state="error" />);
    expect(screen.getByText(ar['timePicker.choose'].text)).not.toBeNull();
  });

  it('formatTimeValue: the spoken form expands ص/م (§1.9-7)', () => {
    expect(formatTimeValue(0).text).toBe('12:00 ص');
    expect(formatTimeValue(0).spoken).toBe('12:00 صباحاً');
    expect(formatTimeValue(720).text).toBe('12:00 م');
    expect(formatTimeValue(720).spoken).toBe('12:00 مساءً');
    expect(formatTimeValue(975).text).toBe('4:15 م');
  });
});

describe('TimePicker quick (MICRO-R8)', () => {
  it('ضغطة واحدة تختار الساعة وتغلق اللوح', () => {
    const onChange = vi.fn();
    render(<TimePicker quick label="وقت التسليم" onChange={onChange} />);
    fireEvent.click(screen.getByRole('button', { name: 'أضف وقتاً' }));
    fireEvent.click(screen.getByRole('radio', { name: '9:00 صباحاً' }));
    expect(onChange).toHaveBeenCalledWith(540);
    expect(screen.queryByRole('radio')).toBeNull();
  });
  it('جولة المكوّنات: لمسة حقيقية على الساعة تغلق اللوح ولا تعيد فتحه — النقر المعاد توجيهه بعد الإغلاق لا يفتح', () => {
    const onChange = vi.fn();
    render(<TimePicker quick label="وقت التسليم" onChange={onChange} />);
    const trigger = screen.getByRole('button', { name: 'أضف وقتاً' });
    fireEvent.click(trigger);
    const chip = screen.getByRole('radio', { name: '9:00 صباحاً' });
    fireEvent.pointerDown(chip, { pointerId: 1, pointerType: 'touch' });
    fireEvent.pointerUp(chip, { pointerId: 1, pointerType: 'touch' });
    expect(onChange).toHaveBeenCalledWith(540);
    expect(screen.queryByRole('radio')).toBeNull();
    // المتصفح يوجّه نقر ما بعد اللمس إلى ما تحت الإصبع بعد حذف الرقاقة:
    // زر الحقل نفسه (detail 1). بـonClick خام كان يعيد فتح اللوح.
    const after = screen.getByRole('button', { name: 'أضف وقتاً' });
    fireEvent.click(after, { detail: 1 });
    expect(screen.queryByRole('radio')).toBeNull();
  });
  it('«وقت آخر»: لا يُعتمد قبل الضغط على زر الوقت', () => {
    const onChange = vi.fn();
    render(<TimePicker quick label="وقت التسليم" onChange={onChange} />);
    fireEvent.click(screen.getByRole('button', { name: 'أضف وقتاً' }));
    fireEvent.change(screen.getByLabelText('وقت آخر', { selector: 'input' }), { target: { value: '09:15' } });
    expect(onChange).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: /9:15/ }));
    expect(onChange).toHaveBeenCalledWith(555);
  });
});

describe('TimePicker — جولة المكوّنات (أمر المالك، البند 3): خيار العرض الطبيعي', () => {
  it('naturalWidth: الحقل بعرض محتواه — صنف على الجذر وقاعدة في CSS المكوّن', () => {
    const { container, rerender } = render(<TimePicker label="وقت التسليم" value={960} />);
    expect(container.querySelector('.mds-time-field--natural-width')).toBeNull();
    rerender(<TimePicker label="وقت التسليم" value={960} naturalWidth />);
    expect(container.querySelector('.mds-time-field.mds-time-field--natural-width')).not.toBeNull();
    const css = readFileSync(join(__dirname, 'TimePicker.css'), 'utf8');
    expect(css).toMatch(/\.mds-time-field--natural-width \{\s*inline-size: auto;\s*\}/);
  });
});

describe('R2/19 (جولة الإصلاح 31/12/2026): سطر الخطأ تحت الحقل ومعه الأيقونة', () => {
  it('خطأ الحقل يحمل النمط المشترك mds-field-error-row وأيقونة الخطأ', () => {
    const css = readFileSync(join(__dirname, 'TimePicker.css'), 'utf8');
    const tsx = readFileSync(join(__dirname, 'TimePicker.tsx'), 'utf8');
    expect(tsx).toContain('mds-time-field-error mds-field-error-row');
    expect(tsx).toContain('<FieldErrorIcon size={16} weight="bold" />');
    expect(tsx).toContain('mds-type-caption-strong');
    expect(css).not.toMatch(/\.mds-time-field-error \{[^}]*color:/);
  });
});
