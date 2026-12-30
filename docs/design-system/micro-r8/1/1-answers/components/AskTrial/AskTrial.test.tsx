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
});
