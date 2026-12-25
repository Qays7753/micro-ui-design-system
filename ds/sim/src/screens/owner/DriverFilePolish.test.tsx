/**
 * O-04 — صفحة السائق (MICRO-POLISH-R2 §4 حرفياً، القرار 79و):
 * الترتيب من أعلى: الهوية (نجمة واحدة)، الحقائق (الاسم فوق القيمة)،
 * الأسعار (صفوف بفاصل رفيع 78ج)، متى وأين، السيارة، الوثائق،
 * التقييمات، ثم ActionBar ثابت («احجز» + اتصال + واتساب) — والهاتف
 * لا يظهر خاماً.
 *
 * - ف6: «السائق 1050» خرج من الرأس (إلى قائمة ⋯ في الشاشة المضيفة).
 * - ف16: نجمة واحدة ورقم 4.1 (لا خمس نجوم مرسومة لتقييم 4.1).
 * - ف17: «يعمل منذ تشرين 2» — اسم الشهر لا 11/2026.
 * - ف3: «التوصيلات 12» وحدها — لا «أكمل 12» المكررة.
 * - ف14: لا قسم «خطوطه الثابتة» المنفصل — الخط الثابت صف سعر.
 * - 79و: ActionBar ثابت والهاتف بلا showNumber.
 */
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { App } from '../../App';
import { SimProvider } from '../../state/store';

afterEach(() => {
  document.body.innerHTML = '';
});
beforeEach(() => window.localStorage.clear());

async function press(el: Element) {
  const target = (el.closest('button') ?? el) as HTMLElement;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  fireEvent.click(target);
}

/** المالك ← التوصيل ← دليل السائقين ← ملف يوسف الخطيب. */
async function openYusufFile() {
  render(
    <SimProvider>
      <App />
    </SimProvider>,
  );
  await press(screen.getByText('ورشة الياسمين للخياطة'));
  await press(screen.getAllByRole('tab').find((b) => b.textContent === 'التوصيل')!);
  await press(await screen.findByRole('button', { name: 'دليل السائقين' }));
  const yusuf = await screen.findByText('يوسف الخطيب');
  await press(yusuf);
  /* 5ب (بند 165 تاريخيًا): طبقة الخروج (screenPresence) تبقى مركّبة
     حتى نهاية مؤقت الحركة، وRTL لا يرشّح aria-hidden في getByText،
     فبطاقة الدليل خلف الملف تُرى للاستعلامات في نافذة الانتقال
     (ورحلة الاختبار كانت تفحص داخلها: «4.1» مرتين). الانتظار
     الصادق: حتى تزول طبقة الخروج — عندها رأس الملف وحده في DOM.
     هذا إصلاح توقيت، والفحص نفسه باقٍ كاملًا. */
  await waitFor(() => {
    expect(document.querySelector('.sim-screen-layer--leaving')).toBeNull();
  });
  await waitFor(() => {
    expect(screen.getAllByText('يوسف الخطيب').length).toBeGreaterThan(0);
  });
}

describe('O-04 صفحة السائق (MICRO-POLISH-R2 §4، القرار 79و)', () => {
  it('ف6/ف16: الرأس بلا «السائق 1050» وبنجمة واحدة لا خمس', async () => {
    await openYusufFile();
    /* ف6: الرقم الداخلي خرج من الرأس — «السائق 1050» لا يظهر في
       الصفحة إطلاقًا (انتقل إلى قائمة ⋯). */
    expect(screen.queryByText(/السائق 1050/)).toBeNull();
    /* ف16: نجمة واحدة مرسومة (رمز Star Fill)، لا خمس (RatingStars
       يرسم خمسًا — لا يجوز في الرأس). */
    /* ف16 في رأس الكيان: لا mds-rating-stars داخل الرأس — نجمة
       واحدة .sim-driverfile-star (صفوف التقييمات المكتوبة تحتفظ
       بنجوم مراجعيها: 5 مرسومة تعني 5 فعلًا). */
    expect(
      document.querySelectorAll('.sim-entity-header .mds-rating-stars').length,
    ).toBe(0);
    expect(document.querySelectorAll('.sim-entity-header .sim-driverfile-star').length).toBe(1);
    /* ف16 يقيس رأس الملف: نجمته ورقمه — لا يبحث في الصفحة كلها، فالدليل
       خلف الملف يبقى مركّباً لحظة خروجه (ds-motion) وبطاقاته تحمل 4.1
       أيضاً (سقوط متقلب موثق: الشجرة نفسها عند 12a6f830 و31b797df
       أعطت 613/614 مرة و614/614 أخرى بسباق انفصال الشاشة لا بعيب
       شاشة). القياس على عنصر الرأس نفسه أضيق لا أضعف: النجمة الواحدة
       والرقم 4.1 و(6 تقييمات) كلها ف16. */
    const ratingNum = document.querySelector('.sim-entity-header__ratingnum') as HTMLElement;
    expect(ratingNum).not.toBeNull();
    expect(ratingNum.textContent).toBe('4.1');
    expect(screen.getByText(/\(6 تقييمات\)/)).toBeTruthy();
  });

  it('ف3/ف17: الحقائق — الإكمال نسبة و«يعمل منذ» باسم الشهر، لا «أكمل» المكررة', async () => {
    await openYusufFile();
    /* ف3: «التوصيلات 12» وحدها — «أكمل 12» حُذفت (الرقم نفسه
       مرتين لا يقول شيئًا). */
    expect(screen.queryByText('أكمل')).toBeNull();
    expect(screen.getByText('الإكمال')).toBeTruthy();
    expect(screen.getByText('100%')).toBeTruthy();
    /* ف17: «يعمل منذ» — التاريخ باسم الشهر، لا «11/2026» بخط
       الأرقام. */
    expect(screen.getByText('يعمل منذ')).toBeTruthy();
    expect(screen.getByText(/تشرين 2/)).toBeTruthy();
    expect(screen.queryByText('11/2026')).toBeNull();
  });

  it('ف14: لا قسم «خطوطه الثابتة» — الأسعار صفوف والسطر الشارح تحت الصندوق', async () => {
    await openYusufFile();
    expect(screen.queryByText('خطوطه الثابتة')).toBeNull();
    expect(screen.queryByText(/لا خطوط ثابتة لديه/)).toBeNull();
    expect(screen.getByText('الأسعار')).toBeTruthy();
    /* §4: السطر الشارح تحت صندوق الأسعار — أحد الفرعين حسب
       بيانات السائق (يوسف بلا خطوط ثابتة: «حسب الطلب»). */
    expect(
      screen.getByText(/لطريق آخر يحدد السائق السعر عند الحجز|يوصّل حسب الطلب، والسعر يُتفق عليه عند الحجز/),
    ).toBeTruthy();
  });

  it('79و: ActionBar — «احجز» بلا اسم + اتصال + واتساب، والهاتف لا يظهر خاماً', async () => {
    await openYusufFile();
    const booking = screen.getAllByRole('button', { name: /^احجز$/ }).at(-1)!;
    expect(booking).toBeTruthy();
    expect(screen.queryByText(/احجز يوسف/)).toBeNull();
    expect(screen.getByRole('link', { name: /اتصل/ })).toBeTruthy();
    expect(screen.getByRole('link', { name: /واتساب/ })).toBeTruthy();
    /* 79و: الرقم لا يظهر خامًا في الصفحة (بلا سطر أرقام مرسوم). */
    expect(screen.queryByText(/079/)).toBeNull();
  });

  it('79و: «السائق 1050» يصل عبر قائمة ⋯ في الشريط الفرعي (رقم السائق 1050)', async () => {
    await openYusufFile();
    /* ف6: الرقم الداخلي إلى قائمة ⋯ — لا يزال متاحًا حيث يُتوقع
       (O-04 عند المالك: القرار نفسه: «رقم السائق 1050»). */
    await press(document.querySelector('.mds-context-bar-more')!);
    const item = await screen.findByText('رقم السائق 1050');
    expect(item).toBeTruthy();
  });
});
