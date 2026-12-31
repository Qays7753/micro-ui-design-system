import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fireEvent, render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { MoneyQuad } from './MoneyQuad';
import type { MoneyQuadCell } from './MoneyQuad.types';

const ICON = <svg aria-hidden="true" viewBox="0 0 16 16" />;

const cell = (over: Partial<MoneyQuadCell> = {}): MoneyQuadCell => ({
  label: 'قطعة',
  icon: ICON,
  value: '25.000',
  ...over,
});

const quad = (
  items: readonly [MoneyQuadCell, MoneyQuadCell, MoneyQuadCell, MoneyQuadCell],
  centerOver: Record<string, unknown> = {},
  rootOver: Record<string, unknown> = {},
) =>
  render(
    <MoneyQuad
      items={items}
      center={{ label: 'يبقى لك', value: '1,057.250', onPress: () => undefined, ...centerOver }}
      {...rootOver}
    />,
  );

describe('MoneyQuad (MICRO-R7 2/08-your-money — النقطة 8)', () => {
  it('أربع قطع بترتيبها وأصناف معناها، والوسط كلمته ورقمه (Q01)', () => {
    const { container } = quad([
      cell({ label: 'الكاش', tone: 'plain' }),
      cell({ label: 'الحساب', tone: 'plain' }),
      cell({ label: 'لك', tone: 'in' }),
      cell({ label: 'عليك', tone: 'out' }),
    ]);
    const cells = Array.from(container.querySelectorAll('.mds-money-quad-cell'));
    expect(cells.map((c) => (c.querySelector('.mds-money-quad-name')?.textContent ?? ''))).toEqual(['الكاش', 'الحساب', 'لك', 'عليك']);
    for (const c of cells) expect(c.textContent).toContain('25.000');
    expect(cells[0]!.className).toContain('mds-money-quad-cell--plain');
    expect(cells[2]!.className).toContain('mds-money-quad-cell--in');
    expect(cells[3]!.className).toContain('mds-money-quad-cell--out');
    const center = container.querySelector('.mds-money-quad-center')!;
    expect(center.textContent).toContain('يبقى لك');
    expect(center.textContent).toContain('1,057');
  });

  it('حجم الرقم واحد في الأربع ويحدده أطولها، والوسط بحجمه (قسم 5: 4 خانات ثم 5–6 ثم 7 فأكثر)', () => {
    const four = quad([
      cell({ value: '892.750' }),
      cell({ value: '1,379.000' }),
      cell({ value: '257.500' }),
      cell({ value: '1,472.000' }),
    ]);
    expect(four.container.querySelector('.mds-money-quad-grid')!.className).toContain('mds-money-quad-grid--step-1');
    const six = quad([
      cell({ value: '892.750' }),
      cell({ value: '13,379.000' }),
      cell({ value: '257.500' }),
      cell({ value: '1,472.000' }),
    ]);
    expect(six.container.querySelector('.mds-money-quad-grid')!.className).toContain('mds-money-quad-grid--step-2');
    const nine = quad([
      cell({ value: '892.750' }),
      cell({ value: '1,337,379.000' }),
      cell({ value: '257.500' }),
      cell({ value: '1,472.000' }),
    ]);
    expect(nine.container.querySelector('.mds-money-quad-grid')!.className).toContain('mds-money-quad-grid--step-3');
    // المربع يبقى مربعاً بسبع خانات (Q03) — الوسط درجته من رقمه وحده
    expect(nine.container.querySelector('.mds-money-quad-center')!.className).toContain('mds-money-quad-center--step-1');
    const bigCenter = quad(
      [cell(), cell(), cell(), cell()],
      { value: '10,557.250' },
    );
    expect(bigCenter.container.querySelector('.mds-money-quad-center')!.className).toContain('mds-money-quad-center--step-2');
  });

  it('غير المعروف «—» لا صفر — في القطعة وفي الوسط (Q07)', () => {
    const { container } = quad([
      cell({ value: '892.750' }),
      cell({ value: null }),
      cell({ value: '257.500' }),
      cell({ value: '1,472.000' }),
    ]);
    const cells = Array.from(container.querySelectorAll('.mds-money-quad-cell'));
    expect(cells[1]!.textContent).toContain('—');
    expect(cells[1]!.textContent).not.toContain('0');
  });

  it('below: كلمة الوسط بلون التنبيه (صنف الوسط — W02 «ينقصك»)', () => {
    const { container } = quad(
      [cell(), cell(), cell(), cell()],
      { label: 'ينقصك', value: '414.500' },
      { below: true },
    );
    const center = container.querySelector('.mds-money-quad-center')!;
    expect(center.className).toContain('mds-money-quad-center--below');
  });

  it('القطعة بلا onPress ساكنة ليست زراً، وبها زر يضغط (قسم 4: قائمة غير موجودة لا تُفتح)', () => {
    const onPress = vi.fn();
    const { container } = quad([
      cell({ label: 'الكاش', onPress }),
      cell({ label: 'الحساب' }),
      cell({ label: 'لك', value: '0.000' }),
      cell({ label: 'عليك', value: '0.000' }),
    ]);
    const cells = Array.from(container.querySelectorAll('.mds-money-quad-cell'));
    expect(cells[0]!.tagName).toBe('BUTTON');
    expect(cells[1]!.tagName).toBe('DIV');
    expect(cells[2]!.tagName).toBe('DIV');
    expect(cells[3]!.tagName).toBe('DIV');
    fireEvent.click(cells[0]!);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('الوسط يضغط دائماً (لوح الحساب — قسم 4)', () => {
    const onPress = vi.fn();
    const { container } = quad([cell(), cell(), cell(), cell()], { onPress });
    fireEvent.click(container.querySelector('.mds-money-quad-center')!);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('tone="add": خانة «أضف الحساب» المتقطعة بلا مبلغ (عقد المستودع فوق النموذج — Q10)', () => {
    const { container } = quad([
      cell({ label: 'الكاش' }),
      cell({ label: 'أضف الحساب', tone: 'add' }),
      cell({ label: 'لك', value: '0.000' }),
      cell({ label: 'عليك', value: '0.000' }),
    ]);
    const add = container.querySelector('.mds-money-quad-cell--add')!;
    expect(add).not.toBeNull();
    expect(add.querySelector('.mds-money-quad-name')?.textContent).toBe('أضف الحساب');
    // الإطار والكلمة وحدهما — لا مبلغ في الخانة كما في النموذج
    expect(add.querySelector('[data-ds-check="money"]')).toBeNull();
  });

  it('التحميل: أسطر هيكلية في القطع والوسط ساكن فارغ (Q11)', () => {
    const { container } = render(
      <MoneyQuad
        loading
        items={[cell(), cell(), cell(), cell()]}
        center={{ label: 'يبقى لك', value: null, onPress: () => undefined }}
      />,
    );
    expect(container.querySelector('.mds-money-quad')!.className).toContain('mds-money-quad--loading');
    // كل قطعة سطرا هيكل — لا Money ولا أرقام في الDOM
    expect(container.querySelectorAll('.mds-money-quad-cell .mds-skeleton').length).toBe(8);
    expect(container.querySelector('.mds-money-quad-center')!.textContent).toBe('');
    expect(container.querySelector('.mds-money-quad-center')!.tagName).toBe('DIV');
    expect(container.textContent).not.toMatch(/\d/);
  });

  it('التحميل بلا ألوان معنى: «لك» و«عليك» لا تُلوَّنان قبل وصول الرقمين، والوسط يحتفظ بمكانه (R4/5)', () => {
    // The review's picture (lib-review/4 §5): the approved Q11 paints all
    // four cells plain; the library painted «لك» green and «عليك» petrol
    // while loading, and on the 200% font the empty centre (a padded div,
    // content-box) ran 360px wide in a 328px row.
    const { container } = render(
      <MoneyQuad
        loading
        items={[cell({ tone: 'plain' }), cell({ tone: 'plain' }), cell({ tone: 'in', label: 'لك' }), cell({ tone: 'out', label: 'عليك' })]}
        center={{ label: 'يبقى لك', value: null, onPress: () => undefined }}
      />,
    );
    const cells = Array.from(container.querySelectorAll('.mds-money-quad-cell'));
    expect(cells).toHaveLength(4);
    cells.forEach((c) => {
      expect(c.className).toContain('mds-money-quad-cell--plain');
      expect(c.className).not.toMatch(/mds-money-quad-cell--(in|out|add)\b/);
    });
    const css = readFileSync(join(__dirname, 'MoneyQuad.css'), 'utf8');
    // the centre box counts its padding (the loaded centre is a button; the
    // loading one is a div) — 100% stays the row's width on the big font
    const centreBlock = css.slice(css.indexOf('.mds-money-quad-center {'));
    expect(centreBlock.slice(0, centreBlock.indexOf('}'))).toContain('box-sizing: border-box');
    // in the stacked layout the empty centre keeps the loaded centre's two lines
    const narrow = css.slice(css.indexOf('@container (inline-size < 17rem)'));
    expect(narrow).toContain('.mds-money-quad--loading .mds-money-quad-center {');
    expect(narrow).toContain('min-block-size: calc(');
  });

  it('CSS: حالة الإخفاء من Money — القيمة المخفية «••••» (Q06 عقد المكوّن: يمرر فقط)', () => {
    // العقد: MoneyQuad يمرر القيمة كما هي؛ تعبئة «••••» عقد Money تحت
    // AmountVisibilityProvider — يُثبت في شاشة المالية، لا هنا. هنا
    // نثبت أن المكوّن لا ينسخ نص القيمة خارج Money.
    const { container } = quad([cell(), cell(), cell(), cell()]);
    const moneys = container.querySelectorAll('[data-ds-check="money"]');
    expect(moneys.length).toBe(5);
  });
});
