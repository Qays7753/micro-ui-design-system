import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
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
    // اللون الأحمر يأتي من Money باتجاه loss؛ ومبلغ تحت الدينار يفقد
    // لون الاتجاه في Money اليوم (R3/2 — صاحب Money، ROUND-FIX B4)،
    // فاللون يُقاس هناك حين يُصلح، وهنا يُقاس الرقم بلا إشارة.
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

