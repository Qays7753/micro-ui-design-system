import { render, screen } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ar } from '../../i18n/ar';
import { Statement } from './Statement';
import type { StatementSection } from './Statement.types';

const INCOME: readonly StatementSection[] = [
  {
    rows: [
      { mode: 'item', label: 'المبيعات', amount: { value: 1420 } },
      { mode: 'item', label: 'المرتجعات والخصومات', amount: { value: -35 } },
      { mode: 'subtotal', label: 'صافي المبيعات', amount: { value: 1385 } },
      { mode: 'item', label: 'المصاريف', amount: { value: -1073 } },
      { mode: 'total', label: 'صافي الربح', amount: { value: 312 } },
    ],
  },
];

describe('Statement (MANAGE-SPECS 2.11)', () => {
  it('renders the income rows with their kinds and the amounts', () => {
    const { container } = render(<Statement items={INCOME} />);
    expect(screen.getByText('المبيعات')).not.toBeNull();
    expect(screen.getByText('صافي الربح')).not.toBeNull();
    expect(container.querySelectorAll('.mds-money').length).toBe(5);
    expect(container.querySelectorAll('.mds-statement-row--subtotal').length).toBe(1);
    expect(container.querySelectorAll('.mds-statement-row--total').length).toBe(1);
  });

  it('q1: lines ONLY above subtotal and total', () => {
    const css = readFileSync('src/components/Statement/Statement.css', 'utf-8');
    const sub = css.slice(css.indexOf('.mds-statement-row--subtotal'), css.indexOf('}', css.indexOf('.mds-statement-row--subtotal')));
    const tot = css.slice(css.indexOf('.mds-statement-row--total'), css.indexOf('}', css.indexOf('.mds-statement-row--total')));
    const item = css.indexOf('.mds-statement-row--item');
    expect(sub).toContain('border-block-start');
    expect(tot).toContain('border-block-start');
    expect(item).toBe(-1); // no item-specific rule at all
  });

  it('q2: every amount is a Money node', () => {
    const { container } = render(<Statement items={INCOME} />);
    const rows = container.querySelectorAll('.mds-statement-row-amount');
    rows.forEach((r) => {
      expect(r.querySelector('.mds-money')).not.toBeNull();
    });
  });

  it('the negative carries its sign with no color class', () => {
    const { container } = render(<Statement items={INCOME} />);
    const monies = container.querySelectorAll('.mds-money');
    expect(monies[1].textContent).toContain('−');
  });

  it('the negative moneyText string (U+2212) keeps its sign — صفحات لوحة المؤشرات', () => {
    // المحاكاة تمرر مخرجات moneyText (إعادة تركيب أجزاء formatMoney بعلامة
    // الطرح الحقيقية U+2212) في صفوف القائمة — الإشارة يجب أن تبقى في DOM.
    const { container } = render(
      <Statement
        items={[
          {
            rows: [
              { mode: 'item', label: 'المبيعات', amount: { value: '1,200.000' } },
              { mode: 'item', label: 'المرتجعات والخصومات', amount: { value: '−50.000' } },
              { mode: 'total', label: 'صافي الربح', amount: { value: '−370.000' } },
            ],
          },
        ]}
      />,
    );
    const monies = container.querySelectorAll('.mds-money');
    expect(monies[1].textContent).toContain('−'); // U+2212 — الإشارة لا تسقط
    expect(monies[1].textContent).toContain('50.000');
    expect(monies[2].textContent).toContain('−370.000');
  });

  it('a lone total opens its surface with no line above it (لوحة المؤشرات 4.3)', () => {
    // «صافي قيمة المشروع» وحده في سطح: الحد يُخفى حين يكون أول صف في قسمه.
    const css = readFileSync('src/components/Statement/Statement.css', 'utf8');
    expect(css).toContain('.mds-statement .mds-statement-row--total:first-child');
    expect(css).toContain('border-block-start: none');
  });

  it('the unknown amount renders the caption words, not a number', () => {
    render(
      <Statement items={[{ rows: [{ mode: 'item', label: 'المبيعات', amount: { value: 0, unknown: true } }] }]} />,
    );
    expect(screen.getByText(ar['manage.unknownBalance'].text)).not.toBeNull();
  });

  it('the note row: full-width caption, no amount', () => {
    const { container } = render(
      <Statement items={[{ rows: [{ mode: 'note', label: 'بيانات غير مكتملة' }] }]} />,
    );
    expect(container.querySelector('.mds-statement-note')).not.toBeNull();
    expect(container.querySelector('.mds-statement-row-amount')).toBeNull();
  });

  it('each section is a table; total is preceded by «المجموع»', () => {
    const { container } = render(<Statement items={INCOME} />);
    expect(container.querySelector('[role="table"]')).not.toBeNull();
    expect(container.querySelectorAll('[role="row"]').length).toBe(5);
    const totalRow = container.querySelector('.mds-statement-row--total') as HTMLElement;
    expect(totalRow.querySelector('.mds-visually-hidden')?.textContent).toContain(
      ar['manage.srTotal'].text,
    );
  });

  it('loading: skeleton lines; empty: the period words', () => {
    const { container } = render(<Statement items={INCOME} state="loading" />);
    expect(container.querySelector('.mds-statement-skeleton')).not.toBeNull();
    render(<Statement items={INCOME} state="empty" />);
    expect(screen.getByText(ar['manage.emptyPeriod'].text)).not.toBeNull();
  });

  it('indent 1 adds the start indent class', () => {
    const { container } = render(
      <Statement items={[{ rows: [{ mode: 'item', label: 'أ', indent: 1, amount: { value: 5 } }] }]} />,
    );
    expect(container.querySelector('.mds-statement-row--indent')).not.toBeNull();
  });
});


describe('Statement القرار 85 (§2.4)', () => {
  it('row directions color the amounts — in green, out petrol, loss red, none ordinary', () => {
    const { container } = render(
      <Statement
        items={[
          {
            title: 'قائمة الدخل',
            rows: [
              { mode: 'item', label: 'المبيعات', amount: { value: '720.000', direction: 'in' } },
              { mode: 'item', label: 'المصاريف', amount: { value: '445.250', direction: 'out' } },
              { mode: 'total', label: 'خسارتك', amount: { value: '140.000', direction: 'loss' } },
              { mode: 'total', label: 'المركز المالي', amount: { value: '678.000' } },
            ],
          },
        ]}
      />,
    );
    const moneys = container.querySelectorAll('.mds-statement-row-amount .mds-money');
    expect(moneys[0]?.classList.contains('mds-money--in')).toBe(true);
    expect(moneys[1]?.classList.contains('mds-money--out')).toBe(true);
    expect(moneys[2]?.classList.contains('mds-money--loss')).toBe(true);
    expect(moneys[3]?.classList.contains('mds-money--in')).toBe(false);
  });
});

describe('Statement leading — «كيف حُسبت» operation signs (R7 2/08 §4 Q12–Q15, ROUND-FIX B7)', () => {
  const sheet: StatementSection = {
    rows: [
      { mode: 'item', label: 'نقد', leading: '', amount: { value: '42.000' } },
      { mode: 'item', label: 'حساب', leading: '+', amount: { value: '10.000' } },
      { mode: 'item', label: 'لك', leading: '+', amount: { value: '5.000', direction: 'in' } },
      { mode: 'item', label: 'عليك', leading: '−', amount: { value: '3.000', direction: 'out' } },
      { mode: 'subtotal', label: 'يبقى لك', leading: '=', amount: { value: '54.000' } },
    ],
  };

  it('each sign leads its name in a slot the reader does not hear; the row reads name then amount', () => {
    const { container } = render(<Statement items={[sheet]} />);
    const signs = Array.from(container.querySelectorAll('.mds-statement-row-leading'));
    expect(signs.map((s) => s.textContent)).toEqual(['', '+', '+', '−', '=']);
    expect(signs.every((s) => s.getAttribute('aria-hidden') === 'true')).toBe(true);
    const rows = Array.from(container.querySelectorAll('.mds-statement-row'));
    expect(rows[1].querySelector('.mds-statement-row-label')?.textContent).toBe('+حساب');
    // the reader text keeps the name and the amount only
    expect(screen.getAllByText('حساب')).toHaveLength(1);
    expect(signs[4].closest('.mds-statement-row')?.className).toContain('mds-statement-row--subtotal');
    const css = readFileSync(join(__dirname, 'Statement.css'), 'utf8');
    const rule = css.slice(css.indexOf('.mds-statement-row-leading {'));
    const body = rule.slice(0, rule.indexOf('}'));
    expect(body).toContain('inline-size: var(--mds-space-20)');
    expect(body).toContain('color: var(--mds-color-text-secondary)');
  });

  it('a row without leading renders no slot', () => {
    const { container } = render(<Statement items={[{ rows: [{ mode: 'item', label: 'نقد', amount: { value: 1 } }] }]} />);
    expect(container.querySelector('.mds-statement-row-leading')).toBeNull();
  });
});
