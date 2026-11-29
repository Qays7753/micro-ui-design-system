import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ar } from '../../i18n/ar';
import { DecisionCard } from './DecisionCard';

const ITEMS = {
  checks: ['الصور مطابقة للمنتج', 'السعر منطقي', 'لا محتوى مضللًا'],
  reasons: ['سعر غير صحيح', 'محتوى مضلل', 'منتج مقلد'],
};

/** A press = pointerdown+up (use-press) and click (onClick buttons). */
const press = (el: Element) => {
  fireEvent.pointerDown(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.pointerUp(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.click(el, { button: 0 });
};

describe('DecisionCard (BATCH2-SPECS §6.2)', () => {
  it('the check rows are checkboxes with the selected icon at the end (§6.2 item 2)', () => {
    const { container } = render(<DecisionCard items={ITEMS} onDismiss={() => {}} />);
    const boxes = screen.getAllByRole('checkbox');
    expect(boxes.length).toBe(3);
    press(boxes[0]);
    expect(boxes[0].getAttribute('aria-checked')).toBe('true');
    expect(container.querySelectorAll('.mds-decision-card-check-icon').length).toBe(1);
  });

  it('ق1: the primary stays disabled until EVERY check is on, with the reason above', () => {
    const { container } = render(<DecisionCard items={ITEMS} onDismiss={() => {}} />);
    const primary = screen.getByRole('button', { name: ar['review.approve'].text });
    expect(primary.hasAttribute('disabled')).toBe(true);
    // the reason line exists and is bound through aria-describedby
    expect(screen.getByText(ar['review.tickAllFirst'].text)).not.toBeNull();
    expect(primary.getAttribute('aria-describedby')).not.toBeNull();
    // check them all — the reason leaves, the primary enables
    for (const box of screen.getAllByRole('checkbox')) press(box);
    expect(screen.queryByText(ar['review.tickAllFirst'].text)).toBeNull();
    expect(primary.hasAttribute('disabled')).toBe(false);
    expect(primary.getAttribute('aria-describedby')).toBeNull();
    void container;
  });

  it('«ارفض العرض» swaps the content to the reject form (no third sheet)', () => {
    const { container } = render(<DecisionCard items={ITEMS} onDismiss={() => {}} />);
    press(screen.getByRole('button', { name: ar['review.reject'].text }));
    expect(container.querySelector('.mds-decision-card-reject')).not.toBeNull();
    expect(container.querySelector('.mds-decision-card-review')).toBeNull();
    // the ready reasons are multi-select chips (FilterChips buttons)
    expect(screen.getByRole('button', { name: 'سعر غير صحيح' })).not.toBeNull();
  });

  it('ق2: sending the rejection with no reason shows the error', () => {
    const onChange = vi.fn();
    render(<DecisionCard items={ITEMS} onDismiss={() => {}} onChange={onChange} />);
    press(screen.getByRole('button', { name: ar['review.reject'].text }));
    press(screen.getByRole('button', { name: ar['review.sendRejection'].text }));
    expect(screen.getByText(ar['review.writeReason'].text)).not.toBeNull();
    expect(onChange).not.toHaveBeenCalled();
  });

  it('a ready reason or free text sends the rejection with its payload', async () => {
    const onChange = vi.fn();
    render(<DecisionCard items={ITEMS} onDismiss={() => {}} onChange={onChange} />);
    press(screen.getByRole('button', { name: ar['review.reject'].text }));
    // choose a ready reason chip (FilterChips multi)
    press(screen.getByRole('button', { name: 'محتوى مضلل' }));
    press(screen.getByRole('button', { name: ar['review.sendRejection'].text }));
    await waitFor(() =>
      expect(onChange).toHaveBeenCalledWith('reject', { reasons: ['محتوى مضلل'], text: '' }));
  });

  it('the approve press fires with the empty payload', async () => {
    const onChange = vi.fn();
    render(<DecisionCard items={ITEMS} onDismiss={() => {}} onChange={onChange} />);
    for (const box of screen.getAllByRole('checkbox')) press(box);
    press(screen.getByRole('button', { name: ar['review.approve'].text }));
    await waitFor(() => expect(onChange).toHaveBeenCalledWith('approve', { reasons: [], text: '' }));
  });
});
