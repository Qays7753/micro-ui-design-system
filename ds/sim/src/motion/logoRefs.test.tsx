/**
 * logoRefs.test.tsx — جولة MICRO-R8 (الوكيل الأول، البند 2): هدف فتح
 * الشعار الحي (motion/logoRefs.ts) يجد شعار الشريط في كل سيناريو على
 * مفاتيح main: المالك رمز زر «اسأل»، والسائق والمورد والمراجع الشعار
 * الساكن BarLogo، والزائر شعار GuestShell. قبل هذا كان الفتح (LogoGate)
 * يقرأ مرجعاً فارغاً حين يبدأ (يُركَّب بعده) والشعار الساكن لا يحمل
 * مرجعاً أصلاً — فلا هدف ولا إخفاء لشعار الشريط (عيب 0.20.6).
 * رصد القياس بالمتصفح: reports/r8-logo-flight.
 */
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { App } from '../App';
import { askMarkLive, askMarkRef, guestMarkLive } from './logoRefs';

afterEach(cleanup);
beforeEach(() => window.localStorage.clear());

async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  fireEvent.click(target);
  await new Promise((r) => setTimeout(r, 120));
}

describe('هدف الفتح الحي — شعار الشريط في كل سيناريو', () => {
  test('المالك: رمز زر «اسأل» في شريط ContextBar، وهو نفسه ما يمسكه askMarkRef', async () => {
    render(<App />);
    await press(screen.getByText('Zman Greens'));
    const inAsk = document.querySelector('.mds-ask-button .mds-micro-logo');
    expect(inAsk).not.toBeNull();
    expect(askMarkLive.current).toBe(inAsk);
    expect(askMarkRef.current).toBe(inAsk);
  });

  test('السائق والمراجع: الشعار الساكن BarLogo (بلا زر «اسأل»)', async () => {
    render(<App />);
    await press(screen.getByText('عمر الزعبي'));
    expect(document.querySelector('.mds-ask-button')).toBeNull();
    expect(askMarkLive.current?.closest('.sim-bar-logo')).not.toBeNull();
    cleanup();
    window.localStorage.clear();
    render(<App />);
    await press(screen.getByText('مراجعة المنصة'));
    expect(document.querySelector('.mds-ask-button')).toBeNull();
    expect(askMarkLive.current?.closest('.sim-bar-logo')).not.toBeNull();
  });

  test('الزائر: شعار GuestShell', async () => {
    render(<App />);
    await press(screen.getByText('بلا حساب'));
    expect(guestMarkLive.current?.classList.contains('mds-guest-mark')).toBe(true);
  });
});
