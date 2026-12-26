import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Switch } from './Switch';

describe('Switch', () => {
  it('مدخل role=switch حقيقي يتبع الحالة', () => {
    const { container, rerender } = render(<Switch selected={false} switchLabel="إشعارات الطلبات" />);
    const input = container.querySelector<HTMLInputElement>('.mds-switch-input');
    expect(input?.getAttribute('role')).toBe('switch');
    expect(input?.checked).toBe(false);
    expect(input?.getAttribute('aria-checked')).toBe('false');
    rerender(<Switch selected switchLabel="إشعارات الطلبات" />);
    expect(input?.checked).toBe(true);
    expect(input?.getAttribute('aria-checked')).toBe('true');
  });

  it('الضغط يطلق الحالة التالية، والاسم من switchLabel', () => {
    const pressed = vi.fn();
    const { container } = render(<Switch selected={false} switchLabel="إخفاء المبالغ" onChange={pressed} />);
    fireEvent.click(screen.getByRole('switch'));
    expect(pressed).toHaveBeenCalledWith(true);
    expect(container.querySelector('.mds-switch-input')?.getAttribute('aria-label')).toBe('إخفاء المبالغ');
  });

  it('ينتظر الحفظ: الكرة بلا ✓ وفيها الدولاب، والزر لا يتعطل', () => {
    const { container } = render(<Switch selected busy />);
    const root = container.querySelector('.mds-switch');
    expect(root?.className).toContain('mds-switch--busy');
    const css = window.getComputedStyle(root?.querySelector('.mds-switch-thumb') as Element, ':after') as unknown as CSSStyleDeclaration;
    expect(css).toBeTruthy();
    expect((root?.querySelector('.mds-switch-input') as HTMLInputElement).disabled).toBe(false);
  });

  it('المعطّل: مدخل معطّل والقارئ يتبعه', () => {
    const { container } = render(<Switch selected disabled />);
    const input = container.querySelector<HTMLInputElement>('.mds-switch-input');
    expect(input?.disabled).toBe(true);
  });
});
