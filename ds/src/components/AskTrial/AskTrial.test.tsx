import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AskTrial } from './index';

const base = {
  label: 'بكم أبيع؟',
  pick: { label: 'المنتج', value: 'توزيعة عصارية', onPress: vi.fn() },
  result: { label: 'بِع بـ', value: '1.430', line: 'التكلفة 1.100 د' },
};

describe('AskTrial (MICRO-R8)', () => {
  it('الزائد يخبر التطبيق بالنسبة الجديدة، والمكوّن لا يحسب', () => {
    const onChange = vi.fn();
    render(<AskTrial {...base} input={{ kind: 'percent', label: 'النسبة', value: 30, onChange }} />);
    fireEvent.click(screen.getByRole("button", { name: "زيادة" }), { detail: 0 });
    expect(onChange).toHaveBeenCalledWith(35);
    expect(screen.getByRole('status').textContent).toContain('1.430');
  });

  it('طريقة الحساب تظهر حين تُمرر وحدها', () => {
    const { rerender } = render(<AskTrial {...base} input={{ kind: 'percent', label: 'النسبة', value: 30, onChange: vi.fn() }} />);
    expect(screen.queryByText('فوق التكلفة')).toBeNull();
    rerender(
      <AskTrial
        {...base}
        input={{ kind: 'percent', label: 'النسبة', value: 30, onChange: vi.fn() }}
        basis={{ label: 'طريقة الحساب', value: 'cost', onChange: vi.fn(), options: [{ value: 'cost', label: 'فوق التكلفة' }, { value: 'price', label: 'من سعر البيع' }] }}
      />,
    );
    expect(screen.getByText('فوق التكلفة')).toBeTruthy();
  });

  it('التكلفة ناقصة: «—» لا صفر، ومعها الفعل', () => {
    const add = vi.fn();
    render(
      <AskTrial
        {...base}
        input={{ kind: 'percent', label: 'النسبة', value: 30, onChange: vi.fn() }}
        result={{ label: 'بِع بـ', value: null, line: 'لا نعرف تكلفة هذا المنتج.' }}
        action={{ label: 'أضف التكلفة', onPress: add }}
      />,
    );
    expect(screen.getByRole('status').textContent).toContain('—');
    expect(screen.getByRole('status').textContent).not.toContain('0.000');
    fireEvent.click(screen.getByRole('button', { name: 'أضف التكلفة' }));
    expect(add).toHaveBeenCalledTimes(1);
  });

  it('D4: الخسارة كلمة «خسارة» في التسمية ورقم بلا إشارة سالبة (أحمر)', () => {
    const { container } = render(
      <AskTrial
        label="تجربة"
        pick={{ label: 'المنتج', value: 'كيكة', onPress: () => undefined }}
        input={{ kind: 'percent', label: 'النسبة', value: 30, onChange: () => undefined }}
        result={{ label: 'خسارة في الحبة', value: '\u22120.300', loss: true }}
      />,
    );
    expect(screen.getByText('خسارة في الحبة')).toBeTruthy();
    const money = container.querySelector('.mds-money') as HTMLElement;
    // الرقم قدره بلا «−» (الإشارة لباقٍ تحت الصفر فقط)
    expect(money.textContent).not.toContain('\u2212');
    expect(money.textContent).not.toContain('-');
    expect(money.querySelector('.mds-money-value')?.textContent).toContain('0.300');
    // اللون الأحمر من Money باتجاه loss — ومبلغ تحت الدينار يحتفظ بلونه
    // بعد إصلاح R3/2 في Money (ffe9c4fb)
    expect(money.className).toContain('mds-money--loss');
  });

  it('بلا loss: إشارة القيمة تبقى كما مرّرها المضيف (باقٍ تحت الصفر)', () => {
    const { container } = render(
      <AskTrial
        label="تجربة"
        pick={{ label: 'المنتج', value: 'كيكة', onPress: () => undefined }}
        input={{ kind: 'percent', label: 'النسبة', value: 30, onChange: () => undefined }}
        result={{ label: 'الرصيد', value: '\u22120.300' }}
      />,
    );
    const money = container.querySelector('.mds-money') as HTMLElement;
    expect(money.textContent).toContain('\u2212');
    expect(money.className).not.toContain('mds-money--loss');
  });
});

/* D10 (ROUND-FIX §9, agent 5 task 2): the result number never leaves the
 * screen at 320 and 200%. jsdom has no layout, so the measured widths of the
 * real defect stand in: on a 320 screen at the 200% font (32px root) the run
 * «1,250.000 د» is 312px wide at number-lg 56 and sticks 24px out of the
 * viewport on the left (probe 1/1/2027, chromium and webkit). */
describe('AskTrial — D10: نتيجة أوسع من الشاشة تنزل درجة ولا تخرج منها', () => {
  const RUN_200 = { left: -24, right: 288, width: 312 };
  const SIZES_200: Record<string, string> = {
    '--mds-type-number-lg-size': '1.75rem',
    '--mds-type-title-section-size': '1.375rem',
    '--mds-type-title-card-size': '1.125rem',
    '--mds-type-amount-row-size': '1rem',
    '--mds-type-label-strong-size': '0.875rem',
    '--mds-type-caption-strong-size': '0.8125rem',
  };

  function stubLayout(run: { left: number; right: number; width: number }) {
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
      const r = this.classList.contains('mds-money-visual') ? run : { left: 0, right: 0, width: 0 };
      return { left: r.left, right: r.right, width: r.width, top: 0, bottom: 0, height: 0, x: r.left, y: 0, toJSON: () => ({}) } as DOMRect;
    });
    vi.stubGlobal('getComputedStyle', (el: Element) => ({
      fontSize: el.classList?.contains('mds-money') ? '56px' : '32px',
      paddingLeft: '0px',
      paddingRight: '0px',
      borderLeftWidth: '0px',
      borderRightWidth: '0px',
      overflowX: 'visible',
      columnGap: '6px',
      marginInlineStart: '0px',
      getPropertyValue: (name: string) => SIZES_200[name] ?? '',
    }));
    Object.defineProperty(document.documentElement, 'clientWidth', { configurable: true, value: 320 });
  }

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    Object.defineProperty(document.documentElement, 'clientWidth', { configurable: true, value: 0 });
  });

  it('«1,250.000» على 320 وخط 200%: تنزل إلى title-section كرمزين، لا كقيمة خام', () => {
    stubLayout(RUN_200);
    const { container } = render(<AskTrial {...base} input={{ kind: 'percent', label: 'النسبة', value: 30, onChange: () => undefined }} result={{ label: 'بِع بـ', value: '1,250.000' }} />);
    const money = container.querySelector('.mds-ask-trial-result-value .mds-money') as HTMLElement;
    expect(money.style.getPropertyValue('--mds-fit-size')).toBe('var(--mds-type-title-section-size)');
    expect(money.style.getPropertyValue('--mds-fit-line')).toBe('var(--mds-type-title-section-line)');
  });

  it('نتيجة تتسع في الشاشة تبقى على حجمها (لا خاصية)', () => {
    stubLayout({ left: 100, right: 320, width: 220 });
    const { container } = render(<AskTrial {...base} input={{ kind: 'percent', label: 'النسبة', value: 30, onChange: () => undefined }} result={{ label: 'بِع بـ', value: '1,250.000' }} />);
    const money = container.querySelector('.mds-ask-trial-result-value .mds-money') as HTMLElement;
    expect(money.style.getPropertyValue('--mds-fit-size')).toBe('');
  });

  it('نتيجة ناقصة («—») لا تُقاس', () => {
    stubLayout(RUN_200);
    const { container } = render(<AskTrial {...base} input={{ kind: 'percent', label: 'النسبة', value: 30, onChange: () => undefined }} result={{ label: 'بِع بـ', value: null, line: 'لا نعرف تكلفة هذا المنتج.' }} />);
    const money = container.querySelector('.mds-ask-trial-result-value .mds-money') as HTMLElement;
    expect(money.style.getPropertyValue('--mds-fit-size')).toBe('');
  });
});

