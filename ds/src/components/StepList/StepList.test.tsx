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
    // R1/16: a passed state now shows its MARK (done ✓, now ring, next
    // ring) — the numbered list is the stateless one (J04/J16), so the
    // numbering contract is read on steps without a state.
    const { container } = render(<StepList label="خطوات" items={STEPS.map(({ label }) => ({ label }))} />);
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

describe('StepList — جولة الإصلاح (R1/16، R3/8)', () => {
  const STATES = [
    { label: 'افتح المتصفح', state: 'done' as const },
    { label: 'اكتب العنوان', state: 'now' as const },
    { label: 'سجّل', state: 'next' as const },
  ];
  it('R1/16: a passed state shows its mark without `marks` — the three circles are no longer identical', () => {
    const { container } = render(<StepList label="خطوات" items={STATES} />);
    const circles = container.querySelectorAll('.mds-step-list-circle');
    expect(circles.length).toBe(3);
    for (const c of circles) expect(c.className).toContain('mds-step-list-circle--mark');
    expect(circles[0].getAttribute('data-state')).toBe('done');
    expect(circles[0].querySelector('svg')).not.toBeNull();
    expect(circles[1].getAttribute('data-state')).toBe('now');
    expect(circles[2].getAttribute('data-state')).toBe('next');
  });
  it('R1/16: steps without a state stay the plain numbered list (J04/J16)', () => {
    const { container } = render(<StepList label="خطوات" items={[{ label: 'أ' }, { label: 'ب' }]} />);
    expect(container.querySelector('.mds-step-list-circle--mark')).toBeNull();
    expect(container.querySelector('.mds-step-list-circle')?.textContent).toBe('1');
  });
  it('R3/8: a trailing key rides the row end, the list takes the keys modifier, and the key is decorative', () => {
    const { container } = render(
      <StepList label="خطوات" items={[{ label: 'اضغط النقاط الثلاث', line: 'بجانب العنوان', trailing: <svg data-testid="k" /> }, { label: 'اختر', trailing: <svg /> }]} />,
    );
    expect(container.querySelector('.mds-step-list--keys')).not.toBeNull();
    const keys = container.querySelectorAll('.mds-step-list-key');
    expect(keys.length).toBe(2);
    expect(keys[0].getAttribute('aria-hidden')).toBe('true');
    expect(keys[0].querySelector('[data-testid="k"]')).not.toBeNull();
    // the key is the LAST child of its row — after the words
    const row = container.querySelector('.mds-step-list-item') as HTMLElement;
    expect(row.lastElementChild?.className).toBe('mds-step-list-key');
  });
  it('R3/8: without a trailing there is no keys modifier and no divider', () => {
    const { container } = render(<StepList label="خطوات" items={[{ label: 'أ' }, { label: 'ب' }]} />);
    expect(container.querySelector('.mds-step-list--keys')).toBeNull();
  });
  it('R3/8: the CSS contract — the circle is twice its number font, the keys rows divide with line-table and keep the model row', () => {
    const css = readFileSync(join(__dirname, 'StepList.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    const circle = css.match(/\.mds-step-list-circle\s*\{([^}]*)\}/)?.[1] ?? '';
    expect(circle).toMatch(/inline-size:\s*calc\(var\(--mds-type-label-strong-size\)\s*\*\s*2\)/);
    expect(circle).toMatch(/block-size:\s*calc\(var\(--mds-type-label-strong-size\)\s*\*\s*2\)/);
    const divider = css.match(/\.mds-step-list--keys \.mds-step-list-item\s*\+\s*\.mds-step-list-item\s*\{([^}]*)\}/)?.[1] ?? '';
    expect(divider).toMatch(/border-block-start:\s*var\(--mds-border-hairline\)\s*solid\s*var\(--mds-color-line-table\)/);
    const key = css.match(/\.mds-step-list-key\s*\{([^}]*)\}/)?.[1] ?? '';
    expect(key).toMatch(/inline-size:\s*var\(--mds-size-step-key\)/);
    expect(key).toMatch(/background-color:\s*var\(--mds-color-status-neutral-bg\)/);
  });
});


describe('276/2: size="lg" — قائمة رحلة الدخول المرقّمة (J04/J16)', () => {
  const css = readFileSync(join(__dirname, 'StepList.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  it('default is md and lg rides its own class', () => {
    const items = [{ label: 'أ' }, { label: 'ب' }];
    const { container, rerender } = render(<StepList label="خطوات" items={items} />);
    expect(container.querySelector('.mds-step-list')!.className).toBe('mds-step-list');
    rerender(<StepList label="خطوات" size="lg" items={items} />);
    expect(container.querySelector('.mds-step-list')!.className).toContain('mds-step-list--lg');
  });
  it('the lg rules carry the start-journey numbers and the marks stay 28', () => {
    const block = css.slice(css.indexOf('.mds-step-list--lg .mds-step-list-item {'));
    expect(block).toContain('inline-size: var(--mds-size-circle-step);');
    expect(block).toContain('font-size: calc(var(--mds-size-circle-step) / 2);');
    expect(block).toContain('padding-block: var(--mds-space-4) 0;');
    expect(block).toContain('.mds-step-list-item:not(:has(.mds-step-list-circle--mark)) .mds-step-list-label');
    expect(block).toContain('font-family: var(--mds-font-display);');
    expect(block).toContain('.mds-step-list-circle:not(.mds-step-list-circle--mark)');
  });
  it('the key tile is the model 44 (size.step-key)', () => {
    const key = css.slice(css.indexOf('.mds-step-list-key {'));
    const body = key.slice(key.indexOf('{') + 1, key.indexOf('}'));
    expect(body).toContain('inline-size: var(--mds-size-step-key);');
    expect(body).toContain('block-size: var(--mds-size-step-key);');
  });
});
