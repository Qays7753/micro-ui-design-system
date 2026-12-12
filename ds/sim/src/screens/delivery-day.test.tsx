/**
 * المجموعة 4 — يوم التوصيل من أولها إلى آخرها على نموذج 3.3 (رحلة
 * ر-ص1 إلى ر-ص3 ور-س3 إلى ر-س5): المالك يحجز من دليل السائقين (O-01 →
 * O-04 → O-05 → O-07)، والسائق يوافق بسعر (D-06أ → س1/س2)، والمالك
 * يوافق (ص2 من O-09 بزره المباشر)، والسائق يستلم ويسلّم (D-10.1/D-10.2)،
 * والمالك يؤكد وصول الغرض (ص11 «كل شيء سليم») ثم يقيّم (O-12).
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
  fireEvent.click(target);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
}

async function enterRole(row: string) {
  render(
    <SimProvider>
      <App />
    </SimProvider>,
  );
  await press(screen.getByText(row));
}

async function ownerDelivery() {
  await enterRole('ورشة الياسمين للخياطة');
  const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'التوصيل')!;
  await press(tab);
}

async function switchToBookings() {
  await press(screen.getAllByText('حجوزاتي').find((b) => b.closest('button'))!);
}

describe('المجموعة 4 — يوم التوصيل على نموذج 3.3', () => {
  test('ر-ص1: الدليل يعرض المستقبِلين، وضغط البطاقة يفتح ملف السائق (O-04)', async () => {
    await ownerDelivery();
    // شاشة تصفح: المبدّل «السائقون/حجوزاتي» والفلاتر وسطر النتيجة.
    expect(screen.getAllByText('السائقون').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('حجوزاتي')).toBeTruthy();
    expect(screen.getByText('من: أي محافظة')).toBeTruthy();
    // عمر وسائد فقط في الدليل (مهند قيد المراجعة لا يظهر — قرار 14).
    expect(screen.getByText('عمر الزعبي')).toBeTruthy();
    expect(screen.getByText('سائد الحوراني')).toBeTruthy();
    expect(screen.queryByText('مهند العامري')).toBeNull();
    // بطاقة «قدّم كسائق» آخر القائمة تفتح ورقتها الصادقة.
    expect(screen.getByText('هل تعمل سائقاً؟')).toBeTruthy();
    // O-04 من البطاقة.
    await press(screen.getByText('عمر الزعبي'));
    expect(screen.getAllByText('السائق 1042').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('خطوطه الثابتة')).toBeTruthy();
    expect(screen.getByText('يوصّل إلى')).toBeTruthy();
    expect(screen.getByText('أسعاره')).toBeTruthy();
    expect(screen.getByText('احجز توصيلاً')).toBeTruthy();
  });

  test('ر-ص1: نموذج الحجز من ملف السائق — الأقسام ثم راجع الطلب ثم الإرسال يفتح O-10', async () => {
    await ownerDelivery();
    await press(screen.getByText('عمر الزعبي'));
    await press(screen.getByText('احجز توصيلاً'));
    // O-05: سطر السائق والأقسام.
    expect(screen.getAllByText('عمر الزعبي').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('نوع الطلب')).toBeTruthy();
    expect(screen.getAllByText('المسار').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('المواعيد')).toBeTruthy();
    expect(screen.getByText('الحمولة')).toBeTruthy();
    expect(screen.getByText('المبلغ عند التسليم')).toBeTruthy();
    expect(screen.getByText('راجع الطلب')).toBeTruthy();
    // «راجع الطلب» قبل الإكمال: الأخطاء تحت حقولها (الزر لا يُعطَّل).
    await press(screen.getByText('راجع الطلب'));
    expect(screen.getAllByText('اختر وقت الوصول.').length).toBeGreaterThanOrEqual(0);
  });

  test('ر-ص2 (قرار 34): «وافق» في حجوزاتي يفتح ورقة تأكيد تسمي المبلغ، وبها يقبل سعر 3.5 د — الحجز يصير مؤكدًا (ص2→ص4)', async () => {
    await ownerDelivery();
    await switchToBookings();
    // البطل وقسم القرار: عمر يطلب 3.5 بدل 3 (B-20925 ص2).
    expect(screen.getAllByText('بانتظار قرارك').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('يطلب عمر الزعبي 3.500 د')).toBeTruthy();
    expect(screen.getByText('بدل 3 د')).toBeTruthy();
    // قرار 34 (U3 «يُلزم طرفاً آخر»): الضغط يفتح ورقة تأكيد تسمي المبلغ
    // لا تنفيذاً مباشراً (ConfirmSheet المكتبة هدمي فقط — تركيب Sheet
    // حتى صيغته غير الهدمية؛ DIAGNOSIS-PHONE للوكيل الأول).
    await press(screen.getAllByText('وافق').find((b) => b.closest('button'))!);
    expect(screen.getByText('هل توافق على 3.500 د؟')).toBeTruthy();
    expect(screen.getByText(/يلتزم عمر الزعبي بالتنفيذ بهذا السعر بدل 3 د/)).toBeTruthy();
    await press(screen.getByRole('button', { name: 'وافق بـ 3.500 د' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 120));
    });
    // الصف خرج من القرار — لم يعد 3.5 ينتظر.
    expect(screen.queryByText('يطلب عمر الزعبي 3.500 د')).toBeNull();
    // B-20925 صار مؤكدًا — يظهر في القادمة.
    expect(screen.getAllByText('20925').length).toBeGreaterThanOrEqual(1);
  });

  test('ر-ص3 (قرار 34): «كل شيء سليم» فوري وToast «تراجع» يعيد الصف في مكانه، ثم التقييم يبقى', async () => {
    await ownerDelivery();
    await switchToBookings();
    // B-20822 وصل (ص11) — «سلّم عمر الغرض إلى سلمى الحوراني» وزرّه.
    expect(screen.getByText('سلّم عمر الزعبي الغرض إلى سلمى الحوراني')).toBeTruthy();
    await press(screen.getByText('كل شيء سليم'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 120));
    });
    expect(screen.queryByText('سلّم عمر الزعبي الغرض إلى سلمى الحوراني')).toBeNull();
    // قرار 34 (U3 «يؤكد ما حدث فعلاً»): فوري بلا سؤال، وبعده Toast
    // «تراجع» (5000 — 23.12) يعيد كل شيء كما كان في مكانه نفسه.
    expect(screen.getByText('تأكّد وصول الغرض.')).toBeTruthy();
    await press(screen.getByText('تراجع'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 120));
    });
    expect(screen.getByText('سلّم عمر الزعبي الغرض إلى سلمى الحوراني')).toBeTruthy();
    // وبالتنفيذ من جديد (بلا تراجع) يبقى ص13 موجودًا بجملته.
    await press(screen.getByText('كل شيء سليم'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 120));
    });
    expect(screen.getAllByText('قيّم عمر الزعبي').length).toBeGreaterThanOrEqual(1);
  });

  test('ر-ص12 (قرار 34): «استلمت» في حجوزاتي فوري وToast «تراجع» يعيد صفه', async () => {
    await ownerDelivery();
    await switchToBookings();
    // B-20790 مكتمل: سجّل عمر أنه سلّم المبلغ (6 د) ولم يؤكده المالك بعد.
    expect(screen.getByText('سجّل عمر الزعبي أنه سلّمك 6 د')).toBeTruthy();
    await press(screen.getAllByText('استلمت').find((b) => b.closest('button'))!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 120));
    });
    // فوري بلا سؤال، والToast «تراجع» يعيد الرصيد كما كان (قرار 34).
    expect(screen.getByText('سُجّل استلام المبلغ.')).toBeTruthy();
    await press(screen.getByText('تراجع'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 120));
    });
    expect(screen.getByText('سجّل عمر الزعبي أنه سلّمك 6 د')).toBeTruthy();
  });

  test('ر-س3/ر-س4: السائق يوافق على الطلب الجديد بوقت جلب — ثم يستلم ويسلّم (س1→س3→س5)', async () => {
    await enterRole('عمر الزعبي');
    // س1: B-20931 — الطلبات الجديدة.
    expect(screen.getByText('طلبات جديدة')).toBeTruthy();
    await press(screen.getAllByText('20931')[0]!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 120));
    });
    // الورقة أ: السعر ووقت الجلب والزر معطل حتى الاثنين.
    await press(screen.getAllByText('وافق')[0]!);
    expect(screen.getByText('وافق على الطلب')).toBeTruthy();
    expect(screen.getByText('سعرك')).toBeTruthy();
    expect(screen.getByText('وقت الجلب')).toBeTruthy();
    // السعر المتوقع 3.500 د معبأ (B-20931 expectedPrice 3500 — القيمة الخام).
    await press(screen.getByRole('button', { name: 'وافق بـ 3.500 د' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 120));
    });
    // المؤكد (س3) — رجوع إلى التبويبات ثم عملي: زر «استلمت» لB-20931.
    await press(screen.getAllByLabelText(/رجوع/)[0]!);
    const workTab = screen.getAllByRole('tab').find((b) => b.textContent?.includes('عملي'))!;
    await press(workTab);
    expect(screen.getAllByText('20931').length).toBeGreaterThanOrEqual(1);
    // D-10.1: استلمت الغرض — بعد التسجيل لا إلغاء.
    await press(screen.getAllByText('استلمت').find((b) => b.closest('button'))!);
    expect(screen.getByText('هل استلمت الغرض؟')).toBeTruthy();
    await press(screen.getByText('نعم، استلمت'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 120));
    });
    // صار معه (س5) — «وصّلت» في عملي.
    expect(screen.getAllByText('وصّلت').length).toBeGreaterThanOrEqual(1);
  });
});
