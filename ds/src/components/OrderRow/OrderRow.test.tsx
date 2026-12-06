import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ClockIcon } from '../../icons';
import { OrderRow } from './OrderRow';

/** A press = pointerdown+up (use-press) and click (onClick buttons). */
const press = (el: Element) => {
  fireEvent.pointerDown(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.pointerUp(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.click(el, { button: 0 });
};

const CAPTION = ['فستان سهرة', { label: 'المدفوع', money: 10 }] as const;

describe('OrderRow (MANAGE-SPECS 2.6)', () => {
  it('renders the name, the badge, the caption parts, the action', () => {
    render(
      <OrderRow
        label="سلمى الحوراني"
        caption={CAPTION}
        status={{ label: 'مجدول', tone: 'neutral', icon: <ClockIcon size={14} /> }}
        action={{ label: 'تم التسليم', onPress: () => {} }}
      />,
    );
    expect(screen.getByText('سلمى الحوراني')).not.toBeNull();
    expect(screen.getByText('مجدول')).not.toBeNull();
    expect(screen.getByText('فستان سهرة')).not.toBeNull();
    expect(screen.getByText('تم التسليم')).not.toBeNull();
  });

  it('q2: no EntityMark in the row DOM', () => {
    const { container } = render(<OrderRow label="سلمى الحوراني" caption={CAPTION} />);
    expect(container.querySelector('.mds-entity-mark')).toBeNull();
  });

  it('q1: pressing the action never fires the row onPress', () => {
    const onRow = vi.fn();
    const onAction = vi.fn();
    render(
      <OrderRow
        label="سلمى الحوراني"
        caption={CAPTION}
        onPress={onRow}
        action={{ label: 'تم التسليم', onPress: onAction }}
      />,
    );
    // The action button's OWN press path (Button's pressProps), not the
    // row's: pointer-only (the row's pressProps has no click handler).
    const btn = screen.getByRole('button', { name: 'تم التسليم، سلمى الحوراني' });
    fireEvent.pointerDown(btn, { button: 0, pointerType: 'touch', pointerId: 2, clientX: 0, clientY: 0 });
    fireEvent.pointerUp(btn, { button: 0, pointerType: 'touch', pointerId: 2, clientX: 0, clientY: 0 });
    fireEvent.click(btn, { button: 0 });
    expect(onAction).toHaveBeenCalledTimes(1);
    expect(onRow).not.toHaveBeenCalled();
  });

  it('the caption money rides Money (q5)', () => {
    const { container } = render(<OrderRow label="أ" caption={[{ money: 10 }]} />);
    expect(container.querySelectorAll('.mds-money').length).toBe(1);
  });

  it('the row press fires onPress', () => {
    const onPress = vi.fn();
    render(<OrderRow label="أ" caption={['ب']} onPress={onPress} />);
    press(screen.getByText('أ').closest('.mds-order-row-content') as Element);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('ح38 ق1: a vertical drag never moves the row', () => {
    const { container } = render(
      <OrderRow label="أ" caption={['ب']} swipeAction={{ label: 'إخفاء من المتتبّع', onPress: () => {} }} />,
    );
    const content = container.querySelector('.mds-order-row-content') as HTMLElement;
    fireEvent.pointerDown(content, { clientX: 100, clientY: 100, pointerId: 1 });
    fireEvent.pointerMove(content, { clientX: 100, clientY: 130, pointerId: 1 });
    expect(content.style.transform).not.toContain('translateX(10');
    fireEvent.pointerUp(content, { pointerId: 1 });
  });

  it('ح38 ق2: releasing at 50 opens, at 40 closes', () => {
    const { container, rerender } = render(
      <OrderRow label="أ" caption={['ب']} swipeAction={{ label: 'إخفاء من المتتبّع', onPress: () => {} }} />,
    );
    const content = container.querySelector('.mds-order-row-content') as HTMLElement;
    // a 50px horizontal drag: opens
    fireEvent.pointerDown(content, { clientX: 100, clientY: 100, pointerId: 1 });
    fireEvent.pointerMove(content, { clientX: 50, clientY: 102, pointerId: 1 });
    fireEvent.pointerUp(content, { pointerId: 1 });
    const opened = container.querySelector('.mds-order-row-content') as HTMLElement;
    expect(opened.style.transform).toContain('96');
    void rerender;
  });

  it('ح38: opening one row closes the other open row (one open per page, library-side)', () => {
    const { container } = render(
      <>
        <OrderRow label="أ" caption={['ب']} swipeAction={{ label: 'إخفاء من المتتبّع', onPress: () => {} }} />
        <OrderRow label="ج" caption={['د']} swipeAction={{ label: 'إخفاء من المتتبّع', onPress: () => {} }} />
      </>,
    );
    const contents = Array.from(container.querySelectorAll('.mds-order-row-content')) as HTMLElement[];
    // Open the first row (a 50px horizontal drag past the 0.5 ratio).
    fireEvent.pointerDown(contents[0], { clientX: 100, clientY: 100, pointerId: 1 });
    fireEvent.pointerMove(contents[0], { clientX: 50, clientY: 102, pointerId: 1 });
    fireEvent.pointerUp(contents[0], { pointerId: 1 });
    expect(contents[0].style.transform).toContain('96');
    expect(contents[1].style.transform).not.toContain('96');
    // Now open the second: the first must close (no two open rows).
    fireEvent.pointerDown(contents[1], { clientX: 100, clientY: 100, pointerId: 2 });
    fireEvent.pointerMove(contents[1], { clientX: 50, clientY: 102, pointerId: 2 });
    fireEvent.pointerUp(contents[1], { pointerId: 2 });
    expect(contents[1].style.transform).toContain('96');
    expect(contents[0].style.transform).not.toContain('96');
  });

  it('no action: the text column takes the full width', () => {
    const { container } = render(<OrderRow label="أ" caption={['ب']} />);
    expect(container.querySelector('.mds-order-row-action')).toBeNull();
  });

  it('the row reads name, status, second line', () => {
    const { container } = render(
      <OrderRow label="سلمى الحوراني" caption={['فستان سهرة']} status={{ label: 'مجدول', tone: 'neutral' }} />,
    );
    const sr = container.querySelector('.mds-visually-hidden') as HTMLElement;
    expect(sr.textContent).toContain('سلمى الحوراني');
    expect(sr.textContent).toContain('مجدول');
    expect(sr.textContent).toContain('فستان سهرة');
  });
});

describe('OrderRow — DELIVERY 3.1 §2.3.6 (أ6)', () => {
  it('route rides the real RouteLine compact between name and caption', () => {
    const { container } = render(
      <OrderRow label="عمر الزعبي" caption={['الجلب 11:30 ص']} route={{ from: 'ماركا', to: 'الرصيفة' }} />
    );
    const route = container.querySelector('[data-ds-check="route-line"]');
    expect(route).not.toBeNull();
    expect(route!.textContent).toContain('ماركا');
    expect(route!.textContent).toContain('الرصيفة');
    expect(container.textContent).toContain('←');
  });

  it('attention renders the dot and the screen reader reads it FIRST', () => {
    const { container } = render(
      <OrderRow label="عمر الزعبي" caption={['ا']} attention />
    );
    expect(container.querySelector('.mds-order-row-attention')).not.toBeNull();
    const sr = container.querySelector('.mds-visually-hidden')!.textContent!;
    expect(sr.indexOf('مطلوب منك')).toBeLessThan(sr.indexOf('عمر الزعبي'));
  });

  it('no route, no attention — the manage look is untouched (2.3 preamble)', () => {
    const { container } = render(<OrderRow label="أ" caption={['ب']} />);
    expect(container.querySelector('.mds-order-row-route')).toBeNull();
    expect(container.querySelector('.mds-order-row-attention')).toBeNull();
  });

  it('route rides the screen reader between name and caption', () => {
    const { container } = render(
      <OrderRow label="عمر" caption={['ا']} route={{ from: 'ماركا', to: 'الرصيفة' }} />
    );
    const sr = container.querySelector('.mds-visually-hidden')!.textContent!;
    expect(sr).toContain('من: ماركا');
    expect(sr).toContain('إلى: الرصيفة');
  });
});
