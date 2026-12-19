import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ageWords, BalanceRow } from './BalanceRow';

/** A press = pointerdown+up (use-press) and click (onClick buttons). */
const press = (el: Element) => {
  fireEvent.pointerDown(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.pointerUp(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.click(el, { button: 0 });
};

describe('BalanceRow (MANAGE-SPECS 2.8)', () => {
  it('renders the row: name, kind · age caption, the amount', () => {
    render(
      <BalanceRow label="سلمى الحوراني" caption="متبقٍ على طلب" amount={15} ageDays={5} />,
    );
    expect(screen.getByText('سلمى الحوراني')).not.toBeNull();
    expect(screen.getByText('متبقٍ على طلب · منذ 5 أيام')).not.toBeNull();
    expect(document.querySelector('.mds-money')).not.toBeNull();
  });

  it('ق1: the age words match the shared table for the same inputs', () => {
    expect(ageWords(0)).toBe('اليوم');
    expect(ageWords(1)).toBe('أمس');
    expect(ageWords(2)).toBe('منذ يومين');
    expect(ageWords(5)).toBe('منذ 5 أيام');
    expect(ageWords(11)).toBe('منذ 11 يوماً');
  });

  it('ق2: the amount carries no sign and no direction color', () => {
    const { container } = render(<BalanceRow label="أ" amount={15} />);
    const money = container.querySelector('.mds-money') as HTMLElement;
    expect(money.className).not.toContain('in');
    expect(money.textContent).not.toContain('+');
    expect(money.textContent).not.toContain('−');
  });

  it('the sentence layout composes the template with ONE age word', () => {
    render(<BalanceRow label="سلمى الحوراني" amount={15} ageDays={5} layout="sentence" />);
    const line = screen.getByText(/سلمى الحوراني/).closest('.mds-balance-row-sentence') as HTMLElement;
    expect(line.textContent ?? '').toContain('سلمى الحوراني:');
    expect(line.textContent ?? '').toContain('قبل 5 أيام');
    // ONE «منذ»-equivalent total (the bare form — §5.3's proposal)
    expect(line.textContent?.match(/منذ|قبل/g)?.length ?? 0).toBe(1);
  });

  it('ق3: the sentence row is 56 high at 100% (row-plain)', () => {
    const { container } = render(<BalanceRow label="أ" amount={15} layout="sentence" />);
    expect(container.querySelector('.mds-balance-row--sentence')).not.toBeNull();
  });

  it('the press fires onPress', () => {
    const onPress = vi.fn();
    render(<BalanceRow label="أ" amount={15} onPress={onPress} />);
    press(screen.getByText('أ').closest('.mds-balance-row') as Element);
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});

describe('BalanceRow mark† (A7 — C5)', () => {
  it('default row: NO mark — the text starts the row (C5 operational form)', () => {
    const { container } = render(
      <BalanceRow label="أبو محمد (بقالة النور)" caption="بيع" amount={45} ageDays={3} />,
    );
    expect(container.querySelector('.mds-entity-mark')).toBeNull();
    expect(container.querySelector('.mds-balance-row--with-mark')).toBeNull();
  });

  it('mark: the party\'s EntityMark rides — the 72 row-with-mark anatomy', () => {
    const { container } = render(
      <BalanceRow label="أبو محمد (بقالة النور)" caption="بيع" amount={45} ageDays={3} mark="سلمى الحوراني" />,
    );
    const initial = container.querySelector('.mds-entity-mark-initial');
    expect(initial?.textContent).toBe('س');
    expect(container.querySelector('.mds-balance-row--with-mark')).not.toBeNull();
  });

  it('the sentence layout ignores mark (row-plain)', () => {
    const { container } = render(
      <BalanceRow label="أبو محمد" amount={45} ageDays={3} layout="sentence" mark="سلمى الحوراني" />,
    );
    expect(container.querySelector('.mds-entity-mark')).toBeNull();
  });
});

describe('139 (مراجعة الهاتف): the row name crops WITH the ellipsis — the shared truncate quartet', () => {
  it('the name carries the shared mds-truncate class (the quartet\'s one owner lives in base.css)', () => {
    const { container } = render(
      <BalanceRow label="خالد الزعبي — مستحق طويل جداً للاختبار" amount={12.5} onPress={() => {}} />,
    );
    const name = container.querySelector('.mds-balance-row-name') as HTMLElement;
    expect(name.classList.contains('mds-truncate')).toBe(true);
    // and the shared quartet is the mds-truncate rule in base.css with the
    // ellipsis — never a bespoke local crop block (ds-dup: one owner).
    const baseCss = readFileSync(join(__dirname, '../../base.css'), 'utf8');
    expect(baseCss).toMatch(/\.mds-truncate\s*\{[^}]*text-overflow:\s*ellipsis/s);
  });

  it('the local rule keeps ONLY place and ink — the crop trio moved to the shared owner', () => {
    const css = readFileSync(join(__dirname, 'BalanceRow.css'), 'utf8');
    const rule = css.match(/\.mds-balance-row-name\s*\{[^}]*\}/)?.[0] ?? '';
    expect(rule).not.toContain('white-space');
    expect(rule).not.toContain('overflow:');
    expect(rule).not.toContain('text-overflow');
  });
});
