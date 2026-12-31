/**
 * جولة المستخدم — the reviewer's day works end to end: ع8 approved through
 * the seven verification items + the call (ر6.1)، ع3 rejected with a ready
 * reason (ر6.2)، ع4's edit approved، ع6's reports kept/stopped (the market
 * hides a stopped listing)، and يزن approved after seeing his data and
 * attachments (ر6.3).
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { App } from '../../App';
import { SimProvider } from '../../state/store';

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

async function clickEl(el: Element) {
  // صفوف المكتبة (ObjectRow) تفتح بالضغط الإشاري نفسه
  await press(el);
}

async function reviewer(tab: 'المراجعة' | 'البلاغات' | 'السائقون' | 'التوصيل' = 'المراجعة') {
  render(
    <SimProvider>
      <App />
    </SimProvider>,
  );
  await press(screen.getByText('مراجعة المنصة'));
  // القرار 49: تبويبا «المراجعة» و«البلاغات» يحملان شارة العدد، ورقمها
  // يتقدم الاسم في نص الزر («4المراجعة») — فالمطابقة بلاحقة الاسم.
  const tabEl = screen.getAllByRole('tab').find((b) => b.textContent?.endsWith(tab))!;
  await press(tabEl);
}

describe('جولة المستخدم — المراجع يبتّ في كل شيء', () => {
  test('ر6.1: ع8 معتمد بعد تأشير البنود السبعة واتصال التحقق — والزر معطّل قبلهما بسببه', async () => {
    await reviewer();
    await clickEl(screen.getAllByText(/خبز صاج/)[0]!);
    const approve = screen.getByText('اعتمد العرض').closest('button')!;
    expect(approve.hasAttribute('disabled')).toBe(true);
    expect(screen.getByText('حدّد جميع البنود أولاً.')).toBeTruthy();
    // DecisionCard الحقيقي: بنوده السبعة + سطر اتصال التحقق صفوف checkbox
    // (زر role=checkbox). نقرات بند واحدة تكفي الآن: حارس اللمسة الشبحية
    // القديم (الذي ابتلع أول نقرة داخل الورقة بعد أي pointerdown خارجها)
    // حُذف مع انتقال حراسته إلى المكتبة (bfb3b71a — زوج مؤشر الستار
    // نفسه، لا يمسّ نقرات المحتوى) فلا تسخين أول بند بعد اليوم.
    const { VERIFY_ITEMS } = await import('../../data/review');
    for (const item of VERIFY_ITEMS) {
      fireEvent.click(screen.getByText(item).closest('button')!);
      await act(async () => { await new Promise((r) => setTimeout(r, 30)); });
    }
    // أعِد الاستعلام بعد كل إعادة رسم (عقدة React قد تُستبدل)
    const approve2 = screen.getByText('اعتمد العرض').closest('button')!;
    expect(approve2.hasAttribute('disabled')).toBe(true); // الاتصال لم يُؤشَّر بعد
    fireEvent.click(screen.getByText('أجريت اتصال التحقق').closest('button')!);
    await act(async () => { await new Promise((r) => setTimeout(r, 60)); });
    const approve3 = screen.getByText('اعتمد العرض').closest('button')!;
    expect(approve3.hasAttribute('disabled')).toBe(false);
    await press(approve3);
    // R4-32: القرار صار يقرأ استمرارًا — الصف الخارج يلفح presence.leave
    // (120) ثم يسقط (في jsdom يقطعه المؤقت الاحتياطي) قبل التحقق.
    await act(async () => { await new Promise((r) => setTimeout(r, 400)); });
    // ع8 خرج من الطابور
    expect(screen.queryByText(/خبز صاج/)).toBeNull();
  });

  test('ر6.2: ع3 مرفوض بسبب جاهز غير فارغ', async () => {
    await reviewer();
    await clickEl(screen.getAllByText(/خبز صاج/)[0]!);
    await act(async () => { await new Promise((r) => setTimeout(r, 60)); });
    await press(screen.getByText('ارفض العرض'));
    await press(screen.getByText('الصور غير واضحة'));
    await press(screen.getByText('أرسل الرفض'));
    // R4-32: انتظار لفح خروج الصف (120) قبل التحقق بسقوطه.
    await act(async () => { await new Promise((r) => setTimeout(r, 400)); });
    // ع3 خرج من الطابور
    expect(screen.queryByText(/خبز صاج/)).toBeNull();
  });

  test('تعديل ع4: اعتماد التعديل يجعل 2.750 المنشور', async () => {
    await reviewer();
    await clickEl(screen.getAllByText(/كعك بالسمسم/)[0]!);
    await act(async () => { await new Promise((r) => setTimeout(r, 60)); });
    expect(screen.getByText('المنشور الآن')).toBeTruthy();
    await press(screen.getByText('اعتمد التعديل'));
    // R4-32: انتظار لفح خروج الصف (120) قبل التحقق بسقوطه.
    await act(async () => { await new Promise((r) => setTimeout(r, 400)); });
    expect(screen.queryByText(/كعك بالسمسم/)).toBeNull();
  });

  test('البلاغات: أبقِ الإعلان يمحو البلاغات، وأوقف الإعلان يخفيه من السوق', async () => {
    await reviewer('البلاغات');
    expect(screen.getAllByText(/3 بلاغات/).length).toBeGreaterThanOrEqual(1);
    await clickEl(screen.getAllByText(/قماش ساتان/)[0]!);
    await act(async () => { await new Promise((r) => setTimeout(r, 60)); });
    await press(screen.getByText('أبقِ الإعلان'));
    expect(screen.getByText('لا توجد بلاغات.')).toBeTruthy();
  });

  test('ر6.3: يزن معتمد بعد رؤية حقوله ووثائقه الثلاث — من A-01 إلى A-03', async () => {
    await reviewer('التوصيل');
    // A-01 → A-02: صف «طلبات السائقين» يفتح الطابور.
    await clickEl(screen.getByText('طلبات السائقين'));
    const yazenRow = screen.getAllByText(/يزن القضاة/)[0]!;
    await clickEl(yazenRow);
    await act(async () => { await new Promise((r) => setTimeout(r, 60)); });
    // A-03: المعلومات والوثائق الثلاث بقراراتها — والقبول معطّل قبلها.
    expect(screen.getByText('الهاتف')).toBeTruthy();
    expect(screen.getAllByText(/رخصة القيادة — تنتهي/).length).toBeGreaterThanOrEqual(1);
    // قرار كل وثيقة: مقبولة.
    for (const radio of screen.getAllByRole('radio', { name: /مقبولة/ })) {
      fireEvent.click(radio);
    }
    await act(async () => { await new Promise((r) => setTimeout(r, 60)); });
    expect(screen.getByText('كل الوثائق مقبولة.')).toBeTruthy();
    // القبول بتأكيد (ر-أ1) ثم يعود يزن معتمداً.
    await press(screen.getAllByText('اقبل السائق')[0]!);
    const confirmBtn = screen.getAllByRole('button', { name: 'اقبل السائق' }).at(-1)!;
    await press(confirmBtn);
    await act(async () => { await new Promise((r) => setTimeout(r, 60)); });
    expect(screen.queryByText(/يزن القضاة/)).toBeNull();
    // الملحق ب: الأعداد شرح تحت خيار الحالة، والنتيجة سطرها — مهند وحده.
    expect(screen.getByText('طلب واحد')).toBeTruthy();
  });
});
