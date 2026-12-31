/**
 * LineItemRow tests — MANAGE-COMPONENTS-SPECS §2.5 item 9.
 */
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { LineItemRow } from './LineItemRow';
import { t } from '../../i18n/ar';

function Harness(props: {
  locked?: boolean;
  onEdit?: () => void;
  onLockedPress?: () => void;
  error?: string;
  caption?: string;
}) {
  const [qty, setQty] = useState(1);
  return (
    <LineItemRow
      label="فستان سهرة"
      quantity={qty}
      unit="قطعة"
      caption={props.caption}
      onQuantityChange={setQty}
      onEdit={props.onEdit}
      locked={props.locked}
      onLockedPress={props.onLockedPress}
      error={props.error}
    />
  );
}

afterEach(cleanup);

describe('LineItemRow', () => {
  it('ق2: no delete button exists in the row', () => {
    render(<Harness onEdit={() => {}} />);
    const text = document.querySelector('.mds-line-item-row')!.textContent ?? '';
    expect(text).not.toContain('حذف');
    expect(document.querySelectorAll('[aria-label*="حذف"]').length).toBe(0);
  });

  it('ق1: locked carries no input and presses onLockedPress once', () => {
    const onLockedPress = vi.fn();
    const onEdit = vi.fn();
    render(<Harness locked onLockedPress={onLockedPress} onEdit={onEdit} />);
    expect(document.querySelector('.mds-quantity-stepper')).toBeNull();
    expect(document.querySelector('input')).toBeNull();
    const main = document.querySelector('.mds-line-item-row-main') as HTMLElement;
    fireEvent.pointerDown(main);
    fireEvent.pointerUp(main);
    expect(onLockedPress).toHaveBeenCalledTimes(1);
    expect(onEdit).not.toHaveBeenCalled();
  });

  it('ق3: the editor press does not reach onEdit', () => {
    const onEdit = vi.fn();
    render(<Harness onEdit={onEdit} />);
    const editor = document.querySelector('.mds-line-item-row-editor') as HTMLElement;
    fireEvent.pointerDown(editor);
    fireEvent.pointerUp(editor);
    expect(onEdit).not.toHaveBeenCalled();
  });

  it('the row press and the edit icon each report onEdit once', () => {
    const onEdit = vi.fn();
    render(<Harness onEdit={onEdit} />);
    const main = document.querySelector('.mds-line-item-row-main') as HTMLElement;
    fireEvent.pointerDown(main);
    fireEvent.pointerUp(main);
    expect(onEdit).toHaveBeenCalledTimes(1);
    const icon = screen.getByRole('button', { name: 'تعديل، فستان سهرة' });
    // IconButton rides usePress (pointer events, BRIEF 23.2).
    fireEvent.pointerDown(icon);
    fireEvent.pointerUp(icon);
    expect(onEdit).toHaveBeenCalledTimes(2);
  });

  it('the quantity steps through the library stepper and the SR name carries the row', () => {
    render(<Harness caption="25 د" />);
    const plus = screen.getByRole('button', { name: 'زيادة' });
    fireEvent.click(plus);
    expect(document.querySelector('.mds-line-item-row')!.textContent).toContain('2');
    const main = document.querySelector('.mds-line-item-row-main') as HTMLElement;
    expect(main.getAttribute('aria-label') ?? main.textContent).toContain('فستان سهرة');
  });

  it('the error line renders under the row', () => {
    render(<Harness error="الكمية غير صالحة." />);
    expect(screen.getByRole('alert').textContent).toContain('الكمية غير صالحة');
  });
});

describe('R2/18 (جولة الإصلاح 31/12/2026): المعطّل لا يكرر اسم الصنف', () => {
  it('سطر الكمية في الصف المقفل يذكر الكمية والقراءة فقط بلا إعادة الاسم', () => {
    render(<Harness locked />);
    const label = (document.querySelector('.mds-line-item-row-label') as HTMLElement).textContent as string;
    const qty = document.querySelector('.mds-line-item-row-qtytext') as HTMLElement;
    expect(label).toBeTruthy();
    expect(qty.textContent).toContain(t('lineItem.quantity'));
    expect(qty.textContent).toContain(t('sr.read_only'));
    expect(qty.textContent).not.toContain(label!);
  });
});
