/**
 * جولة المستخدم — the bell reads: each notification carries its §5.2.9 text
 * (object + new state), the unread dot, and tapping opens the object; the
 * reviewer's bell stays the real EmptyState.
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
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
}

describe('جولة المستخدم — الجرس يقرأ', () => {
  test('جرس المالك: 6 إشعارات بنصوصها، وغير المقروء بنقطة، والضغط يفتح الكائن', async () => {
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('Zman Greens'));
    await press(screen.getByRole('button', { name: 'الإشعارات، 4 غير مقروءة' }));
    // §5.2.9 + عيب جولة التصليح 7هـ: عناوين إنسانية بلا رموز داخلية —
    // مثال BRIEF §12: «وصل عرض سعر من عمر الزعبي» حرفًا (إصلاح سجل #6:
    // بلا مبلغ يركَّب من الحالة الحية فعرض «0 د» بعد قبول العرض).
    expect(screen.getByText('وصل عرض سعر من عمر الزعبي')).toBeTruthy();
    expect(screen.getByText('عرض السعر ينتهي قريبًا')).toBeTruthy();
    expect(screen.getByText('نتيجة حجز التوصيل')).toBeTruthy();
    // النقاط للغير مقروءة (3)
    // نقطة غير المقروء من NotificationCenter الحقيقية
    expect(document.querySelectorAll('.mds-notification-dot').length).toBe(4); // أمر الجولة 3: بلاغ السوق الجديد غير مقروء
    // الضغط على إشعار ت1 يفتح ورقة ت1 ويقرأه
    await press(screen.getByText('وصل عرض سعر من عمر الزعبي'));
    // فلاش-أودِت 1 (سلسلة الأوراق): ورقة الإشعارات تبقى مركّبة تحت ورقة
    //  الكائن — العليا آخر .mds-sheet في DOM.
    // القرار 83 (فحص المكوّنات 25/12/2026): عنوان ورقة التوصيل وجهته
    // بلا رقم داخلي.
    expect([...document.querySelectorAll('.mds-sheet')].at(-1)?.getAttribute('aria-label')).toBe('إلى مرج الحمام');
  });

  test('جرس السائق والمراجع: إشعاراته هو، والمراجع فارغ EmptyState', async () => {
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('عمر الزعبي'));
    await press(screen.getByRole('button', { name: 'الإشعارات، 2 غير مقروءة' }));
    // عيب جولة التصليح 7هـ (تكملة): عناوين السائق إنسانية بلا بادئات
    // الرموز الداخلية (ت3/ت4) — كعناوين المالك نفسها.
    expect(screen.getByText('طلب حجز توصيل جديد')).toBeTruthy();
    expect(screen.getByText('أرفق إثبات التسليم قبل انتهاء المهلة')).toBeTruthy();
  });

  test('جرس المراجع فارغ: EmptyState حقيقية بلا علامة', async () => {
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('مراجعة المنصة'));
    await press(screen.getByRole('button', { name: 'الإشعارات' }));
    expect(screen.getByText('ستظهر الإشعارات هنا.')).toBeTruthy();
    expect(document.querySelector('[data-sim-later="NotificationCenter"]')).toBeNull();
  });
});
