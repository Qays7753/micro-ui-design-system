import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ar } from '../../i18n/ar';
import { ObjectCard } from '../ObjectCard/index';
import { AskNavResult } from './AskNavResult';

/** A press = pointerdown+up (use-press) and click (onClick buttons). */
const press = (el: Element) => {
  fireEvent.pointerDown(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.pointerUp(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.click(el, { button: 0 });
};

// The card in its PASSIVE form (ObjectCard without onPress — the
// sanctioned non-nested composition; OrderCard stays a button of its own).
const CARD = (
  <ObjectCard label="طلب 1175" caption="سلمى الحوراني · فستان سهرة × 2" value={45} />
);

describe('AskNavResult (BATCH2-SPECS §7.7)', () => {
  it('the whole card is ONE link named by the object (ق1, §7.7 item 7)', () => {
    render(<AskNavResult label="طلب 1175">{CARD}</AskNavResult>);
    const link = screen.getByRole('link');
    expect(link.getAttribute('aria-label')).toBe('طلب 1175');
    expect(link.querySelector('.mds-object-card')).not.toBeNull();
  });

  it('ق1: the link name never starts with «افتح»', () => {
    render(<AskNavResult label="طلب 1175">{CARD}</AskNavResult>);
    expect(screen.getByRole('link').getAttribute('aria-label')?.startsWith('افتح')).toBe(false);
  });

  it('ق2: no button inside the card (the action-less card)', () => {
    render(<AskNavResult label="طلب 1175">{CARD}</AskNavResult>);
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('the press opens the object sheet (the app onPress)', () => {
    const onPress = vi.fn();
    render(<AskNavResult label="طلب 1175" onPress={onPress}>{CARD}</AskNavResult>);
    press(screen.getByRole('link'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('the deleted object: dimmed + «لم يعد موجوداً», no press', () => {
    const onPress = vi.fn();
    const { container } = render(
      <AskNavResult label="طلب 1175" gone onPress={onPress}>{CARD}</AskNavResult>,
    );
    expect(screen.getByText(ar['ask.gone'].text)).not.toBeNull();
    expect(container.querySelector('.mds-ask-nav-result--gone')).not.toBeNull();
    press(screen.getByRole('link'));
    expect(onPress).not.toHaveBeenCalled();
  });

  it('ASK-2: الحالة شارة وتُقرأ مع الاسم، وكلمة الفتح ظاهرة بلا زر ثانٍ', () => {
    const onPress = vi.fn();
    render(<AskNavResult label="طلب 1175" status={{ label: 'قيد التجهيز', tone: 'info' }} openLabel="فتح الطلب" onPress={onPress}>{CARD}</AskNavResult>);
    const link = screen.getByRole('link', { name: 'طلب 1175، قيد التجهيز' });
    expect(link.querySelector('.mds-status-badge')).not.toBeNull();
    expect(screen.getByText('فتح الطلب')).not.toBeNull();
    expect(screen.queryByRole('button')).toBeNull();
    press(link);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('ASK-2: المحذوف بلا حالة ولا كلمة فتح', () => {
    const { container } = render(<AskNavResult label="طلب 1175" gone status={{ label: 'محذوف', tone: 'neutral' }} openLabel="فتح الطلب">{CARD}</AskNavResult>);
    expect(container.querySelector('.mds-status-badge')).toBeNull();
    expect(screen.queryByText('فتح الطلب')).toBeNull();
  });
});
