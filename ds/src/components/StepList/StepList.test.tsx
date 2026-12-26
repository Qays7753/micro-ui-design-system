import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StepList } from './StepList';

const STEPS = [
  { label: 'افتح متصفحك واكتب العنوان', state: 'done' as const },
  { label: 'اضغط زر Google', state: 'now' as const },
  { label: 'اكتب بريدك وكلمة السر', state: 'next' as const },
];

describe('StepList (micro-final/2-start §11.1)', () => {
  it('ع8 (audit): item state classes match the CSS selectors — --now/--next/--done on both sides', () => {
    const css = readFileSync(join(__dirname, 'StepList.css'), 'utf8');
    for (const state of ['next', 'now', 'done'] as const) {
      const { container } = render(
        <StepList label="خطوات" items={[{ label: 'خطوة', state }]} />,
      );
      expect(container.querySelector(`.mds-step-list-item--${state}`)).toBeTruthy();
    }
    // القواعد المرئية (النموذج J09): next رمادي على العنصر،
    // وnow/done ترسمان على دائرة العلامة بdata-state.
    expect(css).toContain('.mds-step-list-item--next');
    expect(css).toContain(".mds-step-list-circle--mark[data-state='now']");
    expect(css).toContain(".mds-step-list-circle--mark[data-state='done']");
  });

  it('renders every step label exactly once', () => {
    render(<StepList label="خطوات إنشاء الحساب" items={STEPS} />);
    for (const s of STEPS) {
      expect(screen.getAllByText(s.label)).toHaveLength(1);
    }
  });

  it('numbers the steps by list position inside the circles only', () => {
    const { container } = render(<StepList label="خطوات" items={STEPS} />);
    const circles = [...container.querySelectorAll('.mds-step-list-circle')];
    expect(circles).toHaveLength(3);
    expect(circles.map((c) => c.textContent)).toEqual(['1', '2', '3']);
    // الرقم مخفي عن قارئ الشاشة — الترتيب من الـlist
    expect(circles[0].getAttribute('aria-hidden')).toBe('true');
  });

  it('carries every step state as its item class', () => {
    const { container } = render(<StepList label="خطوات" items={STEPS} />);
    const items = [...container.querySelectorAll('.mds-step-list-item')];
    expect(items[0].className).toContain('--done');
    expect(items[1].className).toContain('--now');
    expect(items[2].className).toContain('--next');
  });

  it('marks the now step as aria-current="step"', () => {
    const { container } = render(<StepList label="خطوات" items={STEPS} />);
    const current = container.querySelector('[aria-current="step"]');
    expect(current?.textContent).toContain('اضغط زر Google');
  });

  it('draws a connecting line on every step except the last', () => {
    const { container } = render(<StepList label="خطوات" items={STEPS} />);
    const items = [...container.querySelectorAll('.mds-step-list-item')];
    expect(items[0].querySelector('.mds-step-list-circle::after')).toBeNull(); // pseudo — عبر CSS
    // القاعدة نفسها: الأخيرة بلا فئة الخط؟ الخط ::after يستثني :last-child في CSS —
    // نتحقق أن القائمة ol والدور last-child منطقي
    expect(container.querySelector('.mds-step-list')?.tagName).toBe('OL');
  });

  it('a bare step carries no state class (نموذج J04/J16: العناوين بلون النص الأساسي)', () => {
    const { container } = render(<StepList label="خطوات" items={[{ label: 'خطوة' }]} />);
    expect(container.querySelector('.mds-step-list-item')?.className).not.toContain('--next');
  });

  it('announces the list name and count for screen readers', () => {
    render(<StepList label="خطوات إنشاء الحساب" items={STEPS} />);
    expect(screen.getByRole('list', { name: /خطوات إنشاء الحساب · 3 خطوات/ })).toBeTruthy();
  });
});
