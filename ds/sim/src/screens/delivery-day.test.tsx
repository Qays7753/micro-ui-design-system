/**
 * المجموعة 4 — يوم التوصيل من أولها إلى آخرها على نموذج 3.3 (رحلة
 * ر-ص1 إلى ر-ص3 ور-س3 إلى ر-س5): المالك يحجز من دليل السائقين (O-01 →
 * O-04 → O-05 → O-07)، والسائق يوافق بسعر (D-06أ → س1/س2)، والمالك
 * يوافق (ص2 من O-09 بزره المباشر)، والسائق يستلم ويسلّم (D-10.1/D-10.2)،
 * والمالك يؤكد وصول الغرض (ص11 «كل شيء سليم») ثم يقيّم (O-12).
 */
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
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
    // O-04 من البطاقة — خطة 1.2: رأس كيان (علامة 64 والاسم والتقييم)
    // بلا PageHeader يكرره، ومقاييس داخل سطح، والخطوط والأسعار والتقييمات.
    await press(screen.getByText('عمر الزعبي'));
    expect(screen.getAllByText('السائق 1042').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('خطوطه الثابتة')).toBeTruthy();
    expect(screen.getByText('أسعاره')).toBeTruthy();
    expect(screen.getByText('التقييمات')).toBeTruthy();
    // ل7: الاسم مرة واحدة — لا PageHeader يكرره.
    expect(screen.getAllByText('عمر الزعبي').length).toBe(1);
    // زر الحجز باسم السائق (خطة 1.2: «احجز {الاسم}»).
    expect(screen.getByText('احجز عمر الزعبي')).toBeTruthy();
  });

  test('ر-ص1: نموذج الحجز من ملف السائق — شاشة عمق بثلاث خطوات (P9.1/القرار 28) حتى راجع الطلب', async () => {
    await ownerDelivery();
    await press(screen.getByText('عمر الزعبي'));
    await press(screen.getByText('احجز عمر الزعبي'));
    // الخطوة 1: رأس الخطوة وشريط تقدمه، وPageHeader اسم الخطوة وحده،
    // وسطر السائق، والنوع والمسار.
    expect(screen.getByText('الخطوة 1 من 3')).toBeTruthy();
    expect(screen.getByText('نوع الطلب والمسار')).toBeTruthy();
    expect(screen.getByRole('progressbar')).toBeTruthy();
    expect(screen.getAllByText('عمر الزعبي').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('نوع الطلب')).toBeTruthy();
    expect(screen.getByText('المسار')).toBeTruthy();
    // «التالي» والمسار فارغ: الأخطاء تحت حقولها والخطوة لا تتقدم
    // (الزر لا يُعطَّل قبل الضغط — U7).
    await press(screen.getByRole('button', { name: 'التالي' }));
    expect(screen.getByText('اختر المحافظة.')).toBeTruthy();
    expect(screen.getByText('الخطوة 1 من 3')).toBeTruthy();
    // املأ المسار ثم تقدّم.
    const type = (label: RegExp, value: string) => {
      const field = screen.getByLabelText(label) as HTMLInputElement;
      fireEvent.change(field, { target: { value } });
    };
    type(/المحافظة \(التسليم\)/, 'الزرقاء');
    type(/المنطقة/, 'حي معصوم');
    type(/وصف العنوان/, 'بناية 12، الطابق الثاني');
    type(/اسم المستلم/, 'سلمى الحوراني');
    type(/هاتف المستلم/, '0793444555');
    await press(screen.getByRole('button', { name: 'التالي' }));
    // الخطوة 2: المواعيد — رقائق التاريخ بقرار 36 (اليوم/غداً ورقماً).
    expect(screen.getByText('الخطوة 2 من 3')).toBeTruthy();
    expect(screen.getByText('المواعيد')).toBeTruthy();
    // رقيقتا التاريخ (الجاهزية والتوصيل) كلتاهما بقرار 36.
    expect(screen.getAllByText('غداً').length).toBe(2);
    expect(screen.getAllByText('29/11').length).toBe(2);
    // وقت الوصول بلا افتراضي: «التالي» يكشف خطأه ثم تختار فترة.
    await press(screen.getByRole('button', { name: 'التالي' }));
    expect(screen.getByText('اختر وقت الوصول.')).toBeTruthy();
    await press(screen.getByText('أي وقت في اليوم'));
    await press(screen.getByRole('button', { name: 'التالي' }));
    // الخطوة 3: الحمولة والمبلغ والملاحظات — وزر الإرسال يفتح O-07.
    expect(screen.getByText('الخطوة 3 من 3')).toBeTruthy();
    expect(screen.getByText('الحمولة')).toBeTruthy();
    expect(screen.getByText('المبلغ عند التسليم')).toBeTruthy();
    await press(screen.getByRole('button', { name: 'أرسل الطلب' }));
    expect(screen.getByText('راجع الطلب')).toBeTruthy();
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

describe('S-توصيل — O-14 ووضع الاختيار في الدليل', () => {
  test('ر-ص10/O-14: «احجز توصيلاً» على طلب مانج يفتح ورقة الاختيار بقسميها، واختيار سائق يفتح النموذج معبّأ الاسم والعنوان بلا مبلغ (§0.6)', async () => {
    await enterRole('ورشة الياسمين للخياطة');
    const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'الطلبات')!;
    await press(tab);
    await screen.findByText('طلبات اليوم');
    // القائمة: طلب رنا 1192 (فستان الخطوبة) مجدول وله موقع.
    await press(await screen.findByRole('button', { name: 'اعرض كقائمة' }));
    const row = (await screen.findAllByText(/فستان خطوبة مقاس 38/))[0]!;
    await press(row);
    // ورقة الطلب: فعلها الأساسي «تم التسليم» و«احجز توصيلاً» ثانوي النص.
    expect(screen.getByText('تم التسليم')).toBeTruthy();
    await press(screen.getByText('احجز توصيلاً'));
    // O-14: العنوان والعميل ومنطقته، والقسمان، و«كل السائقين».
    expect(screen.getByText('من يوصّل الطلب؟')).toBeTruthy();
    expect(screen.getByText('إلى رنا العبادي، تلاع العلي')).toBeTruthy();
    expect(screen.getByText('المفضلون')).toBeTruthy();
    expect(screen.getByText('استعملتهم مؤخراً')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'كل السائقين' })).toBeTruthy();
    // اختيار سائد: O-05 معبّأ الاسم والعنوان من الطلب — بلا مبلغ.
    await press(screen.getByText('سائد الحوراني'));
    expect(screen.getByText('من الطلب 1192. معلومات العميل معبّأة.')).toBeTruthy();
    const recipient = screen.getByDisplayValue('رنا العبادي');
    expect(recipient).toBeTruthy();
    expect((screen.getByDisplayValue('تلاع العلي') as HTMLInputElement).value).toBe('تلاع العلي');
    // §0.6: لا مبلغ عند التسليم معبّأ من مانج — القسم مطفأ.
    const codToggle = screen.queryByText('يستلم السائق مبلغًا من العميل');
    if (codToggle) {
      expect(codToggle.getAttribute('aria-checked')).not.toBe('true');
    }
  });

  test('O-14 «كل السائقين»: الدليل بوضع الاختيار بلافتته، والبطاقة تختار (لا تفتح الملف)، والاختيار يفتح النموذج بسياق الطلب', async () => {
    await enterRole('ورشة الياسمين للخياطة');
    const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'الطلبات')!;
    await press(tab);
    await screen.findByText('طلبات اليوم');
    await press(await screen.findByRole('button', { name: 'اعرض كقائمة' }));
    const row = (await screen.findAllByText(/فستان خطوبة مقاس 38/))[0]!;
    await press(row);
    await press(screen.getByText('احجز توصيلاً'));
    await press(screen.getByRole('button', { name: 'كل السائقين' }));
    // الدليل بوضع الاختيار: لافتة تسمي الطلب، وفلترا «من/إلى» من الطلب.
    expect(await screen.findByText('تختار سائقاً لتوصيل الطلب 1192 إلى رنا العبادي، تلاع العلي.')).toBeTruthy();
    expect(screen.getByText('من: عمّان')).toBeTruthy();
    expect(screen.getByText('إلى: عمّان')).toBeTruthy();
    // الضغط على البطاقة يختار السائق لا أن يفتح ملفه (O-04).
    await press(screen.getByText('عمر الزعبي'));
    expect(screen.getByText('من الطلب 1192. معلومات العميل معبّأة.')).toBeTruthy();
    expect(screen.getByText('نوع الطلب')).toBeTruthy();
    // وإلغاء الاختيار يعيد الدليل تصفحاً.
  });
});

describe('S-توصيل — O-02 ورقة الفلاتر الموحدة (خطة 1.2)', () => {
  test('الرقاقة تفتح الورقة الواحدة بكل الفلاتر، والعدد حي، و«اعرض {N} سائقاً» يطبّقها ويعيد للدليل', async () => {
    await ownerDelivery();
    // رقاقة «من» تفتح الورقة الموحدة (لا ورقة لكل فلتر بعد اليوم).
    await press(screen.getByText('من: أي محافظة'));
    expect(screen.getByText('فلاتر الدليل')).toBeTruthy();
    expect(screen.getByText('من')).toBeTruthy();
    expect(screen.getByText('إلى')).toBeTruthy();
    // «اليوم»: عنوان القسم وتعليق يوم الجمعة تحته (قرار 36).
    expect(screen.getAllByText('اليوم').length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText('السيارة')).toBeTruthy();
    // العدد الحي: كلا السائقين قبل أي فلتر.
    // صيغة العدد الموحدة: المثنى بلا رقم (سائقان).
    expect(screen.getByText('اعرض سائقان')).toBeTruthy();
    // فلتر السيارة ChoiceGrid: سيارة صغيرة → لا أحد يطابق (عمر بكب وسائد فان).
    await press(screen.getByText('سيارة صغيرة'));
    expect(screen.getByText('اعرض لا سائقين')).toBeTruthy();
    // التراجع عن السيارة ثم تطبيق محافظة «من: عمّان» (أول ظهور — قائمة
    // «من») يطابقها السائقان.
    await press(screen.getByText('أي نوع'));
    await press(screen.getAllByText('عمّان')[0]!);
    await press(screen.getByRole('button', { name: /اعرض/ }));
    expect(screen.getByText('من: عمّان')).toBeTruthy();
  });
});

describe('S-توصيل — O-06 وO-16', () => {
  test('O-06: موقع مشروع الريف ناقص — الإرسال يفتح «نحتاج بعض المعلومات»، والحفظ يعبّئ المسودة ويكمل إلى O-07 ولا يُسأل ثانية', async () => {
    await enterRole('ورشة الياسمين للخياطة');
    // التبديل إلى مشروع الريف من لوحة الحساب (مجموعة 3).
    await press(document.querySelector('.mds-project-switcher')!);
    await screen.findByText('مشاريعي');
    await press(screen.getByText('حلويات بيت الريف').closest('button') ?? screen.getByText('حلويات بيت الريف'));
    const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'التوصيل')!;
    await press(tab);
    // بطاقة عمر تفتح ملفه، وزره يفتح النموذج (موقع الريف ناقص).
    await press(screen.getByText('عمر الزعبي'));
    await press(screen.getByText('احجز عمر الزعبي'));
    // الخطوة 1: الموقع ناقص يقولها بصدق.
    expect(screen.getByText('موقع مشروعك غير محفوظ بعد — سنطلبه منك قبل إرسال الطلب.')).toBeTruthy();
    const type = (label: RegExp, value: string) => {
      const field = screen.getByLabelText(label) as HTMLInputElement;
      fireEvent.change(field, { target: { value } });
    };
    type(/المحافظة \(التسليم\)/, 'عمّان');
    type(/المنطقة/, 'تلاع العلي');
    type(/وصف العنوان/, 'عمارة النخيل، الطابق الثاني');
    type(/اسم المستلم/, 'رنا العبادي');
    type(/هاتف المستلم/, '0795550011');
    await press(screen.getByRole('button', { name: 'التالي' }));
    await press(screen.getByText('أي وقت في اليوم'));
    await press(screen.getByRole('button', { name: 'التالي' }));
    // الإرسال يفتح O-06 أولاً (موقع المشروع ناقص).
    await press(screen.getByRole('button', { name: 'أرسل الطلب' }));
    expect(screen.getByText('نحتاج بعض المعلومات')).toBeTruthy();
    // الحفظ بلا تعبئة: الأخطاء تحت الحقول.
    await press(screen.getByRole('button', { name: 'احفظ وتابع' }));
    expect(screen.getByText('اكتب المنطقة.')).toBeTruthy();
    // المحافظة ورقة، ثم المنطقة والوصف، ثم الحفظ يكمل إلى O-07.
    await press(screen.getByText('اختر'));
    await press(screen.getByText('عمّان'));
    type(/المنطقة/, 'هاشم الجالي');
    type(/وصف العنوان/, 'المخبز نفسه، الشارع العام');
    await press(screen.getByRole('button', { name: 'احفظ وتابع' }));
    expect(screen.getByText('راجع الطلب')).toBeTruthy();
    // المسودة عُبّئت بموقع المشروع الذي حُفظ للتو.
    expect(screen.getAllByText(/عمّان/).length).toBeGreaterThanOrEqual(1);
  });

  test('O-16: مفتاح إيقاف حجز التوصيل — الشريط في الدليل وحجوزاتي، وزر الحجز معطل بنصه', async () => {
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await waitFor(() => expect(document.querySelector('[data-sim-role-screen]')).toBeTruthy(), { timeout: 2500 });
    // لوحة المحاكاة من شارة النسخة (ضغطة مطولة — قرار 4).
    const badge = document.querySelector('[data-sim-version]')!;
    await act(async () => {
      fireEvent.pointerDown(badge, { pointerId: 1 });
      await new Promise((r) => setTimeout(r, 600));
      fireEvent.pointerUp(badge, { pointerId: 1 });
    });
    expect(document.querySelector('.sim-panel')).toBeTruthy();
    const key = screen.getByRole('switch', { name: 'إيقاف حجز التوصيل (O-16)' }) as HTMLInputElement;
    await act(async () => {
      fireEvent.pointerDown(key, { pointerId: 1 });
      fireEvent.pointerUp(key, { pointerId: 1 });
      fireEvent.click(key);
    });
    // الدخول مالكاً (الأحداث الاصطناعية تعبر اللوحة في jsdom) ثم التوصيل.
    await press(screen.getByText('ورشة الياسمين للخياطة'));
    const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'التوصيل')!;
    await press(tab);
    expect(screen.getByText('أُوقف حجز التوصيل لمشروعك: مراجعة بيانات المشروع.')).toBeTruthy();
    // زر الصف في حجوزاتي معطل مع سطره.
    await press(screen.getAllByText('حجوزاتي').find((b) => b.closest('button'))!);
    expect(screen.getByText('الحجز موقوف الآن.')).toBeTruthy();
    const bookBtn = screen.getAllByText('احجز توصيلاً')
      .find((b) => b.closest('button'))!
      .closest('button')! as HTMLButtonElement;
    expect(bookBtn.disabled).toBe(true);
    // وملف السائق (O-04): زره «الحجز موقوف» معطل.
    await press(screen.getAllByText('السائقون').find((b) => b.closest('button'))!);
    await press(screen.getByText('عمر الزعبي'));
    expect(screen.getByText('الحجز موقوف')).toBeTruthy();
  });
});
