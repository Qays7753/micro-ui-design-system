import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ar } from '../../i18n/ar';
import { DriverApprovalCard } from './DriverApprovalCard';

const REASONS = ['معلومات غير مكتملة', 'منطقة بعيدة'];

/** A press = pointerdown+up (use-press) and click (onClick buttons). */
const press = (el: Element) => {
  fireEvent.pointerDown(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.pointerUp(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.click(el, { button: 0 });
};

describe('DriverApprovalCard (BATCH2-SPECS §6.3)', () => {
  it('the header: mark 64, the name title-section, the region caption', () => {
    const { container } = render(
      <DriverApprovalCard items={{ reasons: REASONS }} label="يزن القضاة" caption="الزرقاء" onDismiss={() => {}} />,
    );
    expect(screen.getByText('يزن القضاة')).not.toBeNull();
    expect(screen.getByText('الزرقاء')).not.toBeNull();
    const mark = container.querySelector('.mds-entity-mark');
    expect(mark).not.toBeNull();
    expect(mark?.className).toContain('mds-entity-mark--lg');
  });

  it('the driver data node rides inside a Surface (the KeyValueList slot the app passes)', () => {
    const { container } = render(
      <DriverApprovalCard
        items={{ reasons: REASONS }}
        label="يزن القضاة"
        caption="الزرقاء"
        details={<span>بيانات السائق</span>}
        onDismiss={() => {}}
      />,
    );
    expect(container.querySelector('.mds-surface')?.textContent).toContain('بيانات السائق');
  });

  it('ق1: ONE primary button on the bar — «اعتمد السائق»', () => {
    render(
      <DriverApprovalCard items={{ reasons: REASONS }} label="يزن القضاة" caption="الزرقاء" onDismiss={() => {}} />,
    );
    press(screen.getByRole('button', { name: ar['driverReview.approve'].text }));
    // the secondary text action is a text button, not a second primary
    const primary = containerPrimary();
    function containerPrimary(): HTMLElement | null {
      return document.querySelector('.mds-action-bar-primary');
    }
    expect(primary?.textContent).toBe(ar['driverReview.approve'].text);
  });

  it('«ارفض» swaps to the reject form; no reason shows the error (ق2)', () => {
    const onChange = vi.fn();
    render(
      <DriverApprovalCard
        items={{ reasons: REASONS }}
        label="يزن القضاة"
        caption="الزرقاء"
        onDismiss={() => {}}
        onChange={onChange}
      />,
    );
    press(screen.getByRole('button', { name: ar['driverReview.reject'].text }));
    expect(screen.getByText(ar['decision.reason'].text)).not.toBeNull();
    press(screen.getByRole('button', { name: ar['review.sendRejection'].text }));
    expect(screen.getByText(ar['review.writeReason'].text)).not.toBeNull();
    expect(onChange).not.toHaveBeenCalled();
  });

  it('approve fires with the empty payload; a ready reason sends it along', async () => {
    const onChange = vi.fn();
    const { rerender } = render(
      <DriverApprovalCard
        items={{ reasons: REASONS }}
        label="يزن القضاة"
        caption="الزرقاء"
        onDismiss={() => {}}
        onChange={onChange}
      />,
    );
    press(screen.getByRole('button', { name: ar['driverReview.approve'].text }));
    await waitFor(() => expect(onChange).toHaveBeenCalledWith('approve', { reasons: [], text: '' }));
    rerender(
      <DriverApprovalCard
        items={{ reasons: REASONS }}
        label="يزن القضاة"
        caption="الزرقاء"
        onDismiss={() => {}}
        onChange={onChange}
      />,
    );
    press(screen.getByRole('button', { name: ar['driverReview.reject'].text }));
    press(screen.getByRole('button', { name: 'معلومات غير مكتملة' }));
    press(screen.getByRole('button', { name: ar['review.sendRejection'].text }));
    await waitFor(() =>
      expect(onChange).toHaveBeenCalledWith('reject', { reasons: ['معلومات غير مكتملة'], text: '' }));
  });
});
