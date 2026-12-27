/**
 * NotificationsScreen.test.tsx — «لا مدخل على main»: مع
 * NOTIFY_ORDERS_NEXT_READY = false (علم main الحقيقي) الجرس يبقى
 * يفتح ورقة NotificationCenter القائمة كما هي، ولا شيء من الصفحة
 * الكاملة يُرسم (عقد الشاشات الجديدة: خلف مفتاح false + اختبار
 * يثبت أن لا مدخل).
 *
 * سلوكيات الصفحة المفتوحة (الأدوار، وافق/تراجع، الحفظ، يحتاجك،
 * رسالة الصباح) في NotificationsScreenReady.test.tsx بعلم مقلوب.
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { App } from '../App';
import { SimProvider } from '../state/store';

afterEach(cleanup);
beforeEach(() => window.localStorage.clear());

async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  // أزرار onClick المباشرة (أزرار إجراء الإشعار) تحتاج النقرة نفسها؛
  // أزرار usePress تتجاهلها كصدى (نمط ds-states نفسه).
  fireEvent.click(target);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
}

describe('NotificationsScreen خلف NOTIFY_ORDERS_NEXT_READY = false (main)', () => {
  test('لا مدخل على main: الجرس يفتح الورقة القائمة ولا شيء من الصفحة يُرسم', async () => {
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('Zman Greens'));
    await press(screen.getByRole('button', { name: 'الإشعارات، 3 غير مقروءة' }));
    // الورقة القائمة كما كانت (جولة المستخدم §5.2.9) — لا صفحة كاملة.
    expect(document.querySelector('.mds-notifications-page')).toBeNull();
    expect(screen.getByText('وصل عرض سعر من عمر الزعبي')).toBeTruthy();
  });
});
