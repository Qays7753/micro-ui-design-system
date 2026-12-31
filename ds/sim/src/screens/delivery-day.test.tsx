/**
 * المجموعة 4 — يوم التوصيل من أولها إلى آخرها على نموذج 3.3 (رحلة
 * ر-ص1 إلى ر-ص3 ور-س3 إلى ر-س5): المالك يحجز من دليل السائقين (O-01 →
 * O-04 → O-05 → O-07)، والسائق يوافق بسعر (D-06أ → س1/س2)، والمالك
 * يوافق (ص2 من O-09 بزره المباشر)، والسائق يستلم ويسلّم (D-10.1/D-10.2)،
 * والمالك يؤكد وصول الغرض (ص11 «لا توجد مشكلة») ثم يقيّم (O-12).
 */
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { App } from '../App';
import { SimProvider } from '../state/store';
import { needsDecisionRows } from '../delivery/parts';
import { BOOKINGS, BOOKING_DRIVERS } from '../data/bookings';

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
  await enterRole('Zman Greens');
  const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'التوصيل')!;
  await press(tab);
}

describe('المجموعة 4 — يوم التوصيل على نموذج 3.3', () => {
  test('ر-ص1: الدليل يعرض المستقبِلين، وضغط البطاقة يفتح ملف السائق (O-04)', async () => {
    await ownerDelivery();
    // MICRO-R7 (14-delivery §1): «احجز توصيلاً» و«دليل السائقين» شيء
    // واحد — المربع الغامق يفتح صفحة «السائقون».
    expect(screen.queryByRole('button', { name: 'أجزاء التوصيل' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'دليل السائقين' })).toBeNull();
    await press(screen.getByRole('button', { name: 'احجز توصيلاً' }));
    // MICRO-R7 (10-search): «تصفية النتائج» — الزر وعليه العدد، وزر
    // الإشارة (المحفوظون للقارئ)، والاختيارات السريعة، وسطر النتيجة
    // وزر الترتيب.
    expect(screen.getByRole('button', { name: /تصفية النتائج/ })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'المحفوظون' })).toBeTruthy();
    expect(screen.getByRole('group', { name: 'بحث سريع' })).toBeTruthy();
    // القرار 76: ثمانية مستقبِلين (الموقوف أحمد والجديد مهند خارج الدليل).
    expect(screen.getByText('8 سائقين')).toBeTruthy();
    expect(screen.getByRole('button', { name: /الأعلى تقييماً/ })).toBeTruthy();
    expect(screen.getByText('عمر الزعبي')).toBeTruthy();
    expect(screen.getByText('سائد الحوراني')).toBeTruthy();
    expect(screen.getByText('خالد الشوابكة')).toBeTruthy();
    expect(screen.getByText('زياد المجالي')).toBeTruthy();
    expect(screen.queryByText('مهند العامري')).toBeNull();
    expect(screen.queryByText('أحمد الطراونة')).toBeNull();
    // القرار 73د (R2-A11): بطاقة «هل تعمل سائقاً؟» حُذفت من الدليل —
    //  دعوة التقدم للمالك من لوحة الحساب وحدها.
    expect(screen.queryByText('هل تعمل سائقاً؟')).toBeNull();
    /* O-04 من البطاقة — §4 (79و): رأس كيان (علامة 64 والاسم
       ونجمة واحدة) بلا رقم داخلي في الرأس (ف6: الرقم في قائمة
       ⋯)، والحقائق ثلاث خلايا، والأسعار صفوف (ف14: بلا قسم
       «خطوطه الثابتة» منفصل)، ومتى وأين، والوثائق. */
    await press(screen.getByText('عمر الزعبي'));
    expect(screen.queryByText(/رقم السائق 1042/)).toBeNull();
    /* ل7: الاسم مرة واحدة — لا PageHeader يكرره (قبل فتح ورقة
       ⋯: كابتشن «شارك ملف السائق» يحمله بالنية). */
    expect(screen.getAllByText('عمر الزعبي').length).toBe(1);
    // ف6: الرقم الداخلي في قائمة ⋯ فقط.
    await press(document.querySelector('.mds-context-bar-more')!);
    expect(screen.getAllByText('رقم السائق 1042').length).toBeGreaterThanOrEqual(1);
    expect(screen.queryByText('خطوطه الثابتة')).toBeNull();
    expect(screen.getByText('الأسعار')).toBeTruthy();
    expect(screen.getByText('متى وأين')).toBeTruthy();
    expect(screen.getByText('الوثائق')).toBeTruthy();
    expect(screen.getByText('التقييمات')).toBeTruthy();
    // زر الحجز باسم السائق (خطة 1.2: «احجز {الاسم}»).
    expect(screen.getByText('احجز')).toBeTruthy();
  });

  test('ر-ص1: نموذج الحجز من ملف السائق — شاشة عمق بثلاث خطوات (P9.1/القرار 28) حتى راجع الطلب', async () => {
    await ownerDelivery();
    await press(screen.getByRole('button', { name: 'احجز توصيلاً' }));
    await press(screen.getByText('عمر الزعبي'));
    await press(screen.getByText('احجز'));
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
    // البطل وقسم القرار: عمر يطلب 3.5 بدل 3 (B-20925 ص2).
    expect(screen.getAllByText('بانتظار قرارك').length).toBeGreaterThanOrEqual(1);
    // ب1-4: الجملة تُركّب من عقدتين (dinarText داخل قالب) — المطابقة
    // بالنص الكامل بعد توحيد NBSP مع المسافة.
    const yatlob = [...document.querySelectorAll('.mds-object-row-title')]
      .map((t) => (t.textContent || '').replace(/\u00A0/g, ' '))
      .find((t) => t.includes('يطلب عمر الزعبي 3.500 د'));
    expect(yatlob).toBeTruthy();
    const badal = [...document.querySelectorAll('.mds-object-row')]
      .map((r) => (r.textContent || '').replace(/\u00A0/g, ' '))
      .find((r) => r.includes('بدل 3.000 د'));
    expect(badal).toBeTruthy();
    // قرار 34 (U3 «يُلزم طرفاً آخر»): الضغط يفتح ورقة تأكيد تسمي المبلغ
    // لا تنفيذاً مباشراً (ConfirmSheet المكتبة هدمي فقط — تركيب Sheet
    // حتى صيغته غير الهدمية؛ DIAGNOSIS-PHONE للوكيل الأول).
    await press(screen.getAllByText('وافق').find((b) => b.closest('button'))!);
    expect(screen.getByText('هل توافق على 3.500 د؟')).toBeTruthy();
    expect(screen.getByText(/يلتزم عمر الزعبي بالتنفيذ بهذا السعر بدل 3\.000 د/)).toBeTruthy();
    await press(screen.getByRole('button', {
      name: (accessibleName: string) => accessibleName.replace(/\u00A0/g, ' ') === 'وافق بـ 3.500 د',
    }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 120));
    });
    // الصف خرج من القرار — لم يعد 3.5 ينتظر.
    expect(screen.queryByText('يطلب عمر الزعبي 3.500 د')).toBeNull();
    // B-20925 صار مؤكدًا — يظهر في القادمة، وهو رابع فأبعد فخلف
    // «الكل» (14 §3: أول ثلاثة ثم «الكل» — الصف: «إلى أين» ثم السائق
    // ورقم الحجز في السطر الثاني، والرقم معزول فالتطبيع موحّد).
    await press(screen.getByText('الكل'));
    const inUpcoming = [...document.querySelectorAll('.mds-object-row-caption')]
      .map((c) => (c.textContent || '').replace(/\u00A0/g, ' '))
      .filter((t) => t.includes('عمر الزعبي، حجز 20925'));
    expect(inUpcoming.length).toBeGreaterThanOrEqual(1);
  });

  test('ر-ص3 (قرار 34): «تمام» فوري وToast «تراجع» يعيد الصف في مكانه، ثم التقييم يبقى', async () => {
    await ownerDelivery();
    // B-20822 وصل (ص11) — «سلّم عمر الغرض إلى سلمى الحوراني» وزرّه.
    expect(screen.getByText('سلّم عمر الزعبي الغرض إلى سلمى الحوراني')).toBeTruthy();
    await press(screen.getByText('تمام'));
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
    await press(screen.getByText('تمام'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 120));
    });
    expect(screen.getAllByText('قيّم عمر الزعبي').length).toBeGreaterThanOrEqual(1);
  });

  test('ر-ص12 (قرار 34): «استلمت» في حجوزاتي فوري وToast «تراجع» يعيد صفه', async () => {
    await ownerDelivery();
    // B-20790 مكتمل: سجّل عمر أنه سلّم المبلغ (6 د) ولم يؤكده المالك بعد.
    const sallem = [...document.querySelectorAll('.mds-object-row-title')]
      .map((t) => (t.textContent || '').replace(/\u00A0/g, ' '))
      .find((t) => t.includes('استلمت 6 د من عمر الزعبي؟'));
    expect(sallem).toBeTruthy();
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
    const sallem2 = [...document.querySelectorAll('.mds-object-row-title')]
      .map((t) => (t.textContent || '').replace(/\u00A0/g, ' '))
      .find((t) => t.includes('استلمت 6 د من عمر الزعبي؟'));
    expect(sallem2).toBeTruthy();
  });

  test('ر-س3/ر-س4: السائق يوافق على الطلب الجديد بوقت جلب — ثم يستلم ويسلّم (س1→س3→س5)', async () => {
    await enterRole('عمر الزعبي');
    // س1: B-20931 — الطلبات الجديدة.
    expect(screen.getByText('طلبات جديدة')).toBeTruthy();
    /* أمر الجولة 3 (البند 3 — DIAGNOSIS 242): السطر الثاني في OrderRow
       نص خام بلا عقد أجزاء، فالرقم يُطابق احتواءً (exact: false) لا
       تطابقاً حرفياً لعقدة وحده. */
    await press(screen.getAllByText('20931', { exact: false })[0]!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 120));
    });
    // الورقة أ: السعر ووقت الجلب والزر معطل حتى الاثنين.
    await press(screen.getAllByText('وافق')[0]!);
    expect(screen.getByText('وافق على الطلب')).toBeTruthy();
    expect(screen.getByText('سعرك')).toBeTruthy();
    expect(screen.getByText('وقت الجلب')).toBeTruthy();
    // السعر المتوقع 3.500 د معبأ (B-20931 expectedPrice 3500 — القيمة الخام).
    await press(screen.getByRole('button', {
      name: (accessibleName: string) => accessibleName.replace(/\u00A0/g, ' ') === 'وافق بـ 3.500 د',
    }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 120));
    });
    // المؤكد (س3) — رجوع إلى التبويبات ثم عملي: زر «استلمت» لB-20931.
    await press(screen.getAllByLabelText(/رجوع/)[0]!);
    const workTab = screen.getAllByRole('tab').find((b) => b.textContent?.includes('عملي'))!;
    await press(workTab);
    expect(screen.getAllByText('20931', { exact: false }).length).toBeGreaterThanOrEqual(1);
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
  // «احجز توصيلاً» من ورقة الطلب: الزر انتقل مع صفحة P-21 الجديدة —
  // حجز التوصيل يُفتح من شاشة التوصيل وصفحة السائق (مواصفة التوصيل 3.3) ومداخلهما مغطاة.

  test('O-14 «كل السائقين»: الدليل بوضع الاختيار بلافتته، والبطاقة تختار (لا تفتح الملف)، والاختيار يفتح النموذج بسياق الطلب', async () => {
    await enterRole('Zman Greens');
    const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'الطلبات')!;
    await press(tab);
    // انتقال التبويب (ح10): jsdom تحتاج دورتي act حتى تفك
    // طبقة الخروج ويستقر جسم «الطلبات» — انتظار قصير قبل
    // قراءة الرأس (75(د): كلمة «اليوم» فيه).
    await act(async () => { await new Promise((r) => setTimeout(r, 250)); });
    // القرار 75(د): جاهزية «الطلبات» كلمة «اليوم» في رأس قسمها المدمج.
    await screen.findByText('اليوم', { selector: '.sim-ordcal-hd__today' });
    await press(await screen.findByRole('button', { name: 'اعرض كقائمة' }));
    // كثافة اليوم (26/12/2026): العنوان نفسه تحمله 1235 اليوم و1212 في
    // يوم 1/12 — الصف المطلوب هو 1192 بعينه (رنا، تلاع العلي) فيُمسك
    // بمعرّفه في سطر الصف الثاني. البندان 215 و216 بعد MICRO-R7
    // (القسم 5 — الكمية في السطر الثاني): الكمية «× 150» أول سطر
    // الوصف (.mds-object-row-quantity) لا داخل نص الاسم نفسه.
    const row = (await screen.findAllByText(/شمعة معطرة — قارورة كونكريت/))
      /* جولة المكوّنات (البند 2أ): الصف OrderRow — الضغط على عموده
         الداخلي، والكمية أول أجزاء السطر الثاني (caption). */
      .find((el) => (el.closest('.mds-order-row-content')?.textContent ?? '').includes('طلب 1192')
        && (el.closest('.mds-object-row')?.querySelector('.mds-object-row-caption')?.textContent ?? '').includes('× 150'))!;
    await press(row.closest('.mds-order-row-content') ?? row);
    await press(screen.getByText('احجز توصيلاً'));
    await press(screen.getByRole('button', { name: 'كل السائقين' }));
    // الدليل بوضع الاختيار: لافتة تسمي الطلب، وفلترا «من/إلى» من الطلب
    // (ب2) — طريق الطلب مختار: «من عمّان» و«إلى عمّان» في الصف السريع.
    expect(await screen.findByText('تختار سائقاً لتوصيل الطلب 1192 إلى رنا العبادي، تلاع العلي.')).toBeTruthy();
    expect(screen.getByRole('button', { name: /من عمّان/ }).getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByRole('button', { name: /إلى عمّان/ }).getAttribute('aria-pressed')).toBe('true');
    // الضغط على البطاقة يختار السائق لا أن يفتح ملفه (O-04).
    await press(screen.getByText('عمر الزعبي'));
    expect(screen.getByText('من الطلب 1192. معلومات الزبون معبّأة.')).toBeTruthy();
    expect(screen.getByText('نوع الطلب')).toBeTruthy();
    // وإلغاء الاختيار يعيد الدليل تصفحاً.
  });
});

describe('S-توصيل — «تصفية النتائج» (MICRO-R7 10-search)', () => {
  test('الشريط وسطر النتيجة: السريع يختار فوراً وثاني ضغطة يزيل، وزر الإشارة يقصّ إلى المحفوظين، والترتيب يتبدل', async () => {
    await ownerDelivery();
    await press(screen.getByRole('button', { name: 'احجز توصيلاً' }));
    // §4-1: «من عمّان» — الضغط يحدّث النتيجة فوراً وثاني ضغطة يزيل.
    const amman = screen.getByRole('button', { name: /من عمّان/ });
    expect(amman.getAttribute('aria-pressed')).toBe('false');
    await press(amman);
    expect(amman.getAttribute('aria-pressed')).toBe('true');
    // سطر النتيجة تحدّث (من عمّان: محافظة المشروع وخطوطها).
    expect(document.querySelector('.mds-result-line b')?.textContent).not.toBe('8 سائقين');
    await press(amman);
    expect(screen.getByText('8 سائقين')).toBeTruthy();
    // زر الإشارة (للقارئ «المحفوظون»): عمر محفوظ افتراضياً (البذرة).
    const saved = screen.getByRole('button', { name: 'المحفوظون' });
    expect(saved.getAttribute('aria-pressed')).toBe('false');
    await press(saved);
    expect(saved.getAttribute('aria-pressed')).toBe('true');
    expect(document.querySelectorAll('.mds-driver-card').length).toBe(1);
    expect(screen.getByText('سائق واحد')).toBeTruthy();
    await press(saved);
    expect(screen.getByText('8 سائقين')).toBeTruthy();
    // الترتيب (§5): الأعلى تقييماً افتراضياً — الضغط يقلبها.
    const sort = screen.getByRole('button', { name: /الأعلى تقييماً|الأكثر توصيلات/ });
    expect(sort.textContent).toContain('الأعلى تقييماً');
    await press(sort);
    expect(screen.getByRole('button', { name: /الأكثر توصيلات/ }).textContent).toContain('الأكثر توصيلات');
  });

  test('صفحة الخيارات: الطريق لوحان قصيران واليوم والسيارة والتقييم رقائق والمفتاحان، ولا يتغير شيء خلفها حتى الزر الثابت', async () => {
    await ownerDelivery();
    await press(screen.getByRole('button', { name: 'احجز توصيلاً' }));
    await press(screen.getByRole('button', { name: /تصفية النتائج/ }));
    // الصفحة الكاملة (Sheet size=full) بعنوان «تصفية النتائج».
    const page = document.querySelector('.mds-sheet--size-full');
    expect(page).toBeTruthy();
    // العنوان في رأس الصفحة — والزر في الشريط خلفها يحمل الكلمة نفسها.
    expect(screen.getAllByText('تصفية النتائج').length).toBeGreaterThanOrEqual(2);
    // المجموعات: الطريق (لوحا جهة الانطلاق وإلى أين؟) واليوم والسيارة
    // والتقييم والمفتاحان.
    expect(screen.getByRole('button', { name: /جهة الانطلاق/ })).toBeTruthy();
    expect(screen.getByRole('button', { name: /الوجهة/ })).toBeTruthy();
    /* رؤوس المجموعات: «اليوم» رأس المجموعة وختماً رقاقة —
       getAll يكفي. */
    expect(screen.getAllByText('اليوم').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('السيارة').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('التقييم').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByRole('switch', { name: 'له خط ثابت على الطريق' })).toBeTruthy();
    expect(screen.getByRole('switch', { name: 'المحفوظون فقط' })).toBeTruthy();
    // الزر الثابت يقول كم نتيجة (§4-2: بلا تغيير خلفها).
    expect(screen.getByRole('button', { name: 'اعرض 8 سائقين' })).toBeTruthy();
    // لوح «جهة الانطلاق» القصير (P04): أي مكان أولاً ثم 12 محافظة،
    // والاختيار يعود إلى الصفحة بقيمته الغامقة.
    await press(screen.getByRole('button', { name: /جهة الانطلاق/ }));
    const choice = document.querySelector('.mds-sheet--choice');
    expect(choice).toBeTruthy();
    expect(screen.getAllByText('أي مكان').length).toBeGreaterThanOrEqual(1);
    await press(screen.getAllByText('عمّان')[0]!);
    expect((screen.getByRole('button', { name: /جهة الانطلاق/ }).textContent || '')).toContain('عمّان');
    // «امسح الكل» تظهر حين يوجد اختيار وتمسح داخل الصفحة وحدها (§4-4).
    expect(screen.getByRole('button', { name: 'امسح الكل' })).toBeTruthy();
    await press(screen.getByRole('button', { name: 'امسح الكل' }));
    expect((screen.getByRole('button', { name: /جهة الانطلاق/ }).textContent || '')).toContain('أي مكان');
    // ✕ يخرج بلا تغيير (§4-3): الدليل خلفها كما كان.
    await press(screen.getByRole('button', { name: 'أغلق' }));
    await act(async () => { await new Promise((r) => setTimeout(r, 150)); });
    expect(document.querySelector('.mds-sheet--size-full')).toBeNull();
    expect(screen.getByText('8 سائقين')).toBeTruthy();
    // والزر الثابت يطبّق ما اختير: من عمّان ثم اعرض.
    await press(screen.getByRole('button', { name: /تصفية النتائج/ }));
    await press(screen.getByRole('button', { name: /جهة الانطلاق/ }));
    await press(screen.getByText('عمّان'));
    await press(screen.getByRole('button', { name: /اعرض \d+ سائقين/ }));
    await act(async () => { await new Promise((r) => setTimeout(r, 150)); });
    expect(document.querySelector('.mds-sheet--size-full')).toBeNull();
    // طُبّق من عمّان: النتيجة انقصت عن الثمانية والسريع صار مضغوطاً.
    expect(document.querySelector('.mds-result-line b')?.textContent).not.toBe('8 سائقين');
    expect(screen.getByRole('button', { name: /من عمّان/ }).getAttribute('aria-pressed')).toBe('true');
  });
});

describe('S-توصيل — O-06 وO-16', () => {
  test('O-06: موقع مشروع الريف ناقص — الإرسال يفتح «نحتاج بعض المعلومات»، والحفظ يعبّئ المسودة ويكمل إلى O-07 ولا يُسأل ثانية', async () => {
    await enterRole('Zman Greens');
    // التبديل إلى مشروع الريف من لوحة الحساب (مجموعة 3).
    await press(screen.getByRole('button', { name: 'القائمة' }));
    await screen.findByText('مشاريعي');
    await press(screen.getByText('حلويات بيت الريف').closest('button') ?? screen.getByText('حلويات بيت الريف'));
    const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'التوصيل')!;
    await press(tab);
    // بطاقة عمر تفتح ملفه، وزره يفتح النموذج (موقع الريف ناقص) — من الدليل.
    await press(screen.getByRole('button', { name: 'احجز توصيلاً' }));
    await press(screen.getByText('عمر الزعبي'));
    await press(screen.getByText('احجز'));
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
    await press(screen.getByText('Zman Greens'));
    const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'التوصيل')!;
    await press(tab);
    expect(screen.getByText('أُوقف حجز التوصيل لمشروعك: مراجعة بيانات المشروع.')).toBeTruthy();
    // V07: المربع الغامق معطل عند الإيقاف (يبهت ولا يُضغط)، ومربع
    // المبالغ يعمل دائماً — وبلا بطل ولا featured (د.1).
    const bookBtn = screen.getByRole('button', { name: 'احجز توصيلاً' }) as HTMLButtonElement;
    expect(bookBtn.disabled).toBe(true);
    expect(bookBtn.className).not.toContain('--featured');
    expect((screen.getByRole('button', { name: 'مبالغ لدى السائقين' }) as HTMLButtonElement).disabled).toBe(false);
    // والدليل شاشة فرعية يُبلغ فيها الإيقاف كذلك: مدخله الوحيد من
    // الطلب (المربع معطل) — من «الطلبات» ← صف ← «احجز توصيلاً» ←
    // «كل السائقين»، وملف السائق (O-04) زره «الحجز موقوف» معطل.
    const ordersTab = screen.getAllByRole('tab').find((b) => b.textContent === 'الطلبات')!;
    await press(ordersTab);
    await act(async () => { await new Promise((r) => setTimeout(r, 250)); });
    await screen.findByText('اليوم', { selector: '.sim-ordcal-hd__today' });
    await press(await screen.findByRole('button', { name: 'اعرض كقائمة' }));
    /* الصف OrderRow (جولة المكوّنات، البند 2أ): الضغط على عموده الداخلي. */
    const row = (await screen.findAllByText(/شمعة معطرة — قارورة كونكريت/))
      .find((el) => (el.closest('.mds-order-row-content')?.textContent ?? '').includes('طلب 1192'))!;
    await press(row.closest('.mds-order-row-content') ?? row);
    await press(screen.getByText('احجز توصيلاً'));
    await press(screen.getByRole('button', { name: 'كل السائقين' }));
    expect(screen.getByText('أُوقف حجز التوصيل لمشروعك: مراجعة بيانات المشروع.')).toBeTruthy();
    // إلغاء وضع الاختيار ثم فتح الملف.
    await press(screen.getByText('إلغاء الاختيار'));
    await press(screen.getByText('عمر الزعبي'));
    expect(screen.getByText('الحجز موقوف')).toBeTruthy();
  });
});

describe('S-توصيل — TEXTS: حالتا الإخفاء (V05 وسؤال الاستلام)', () => {
  test('جملة الاستلام المخفية «استلمت المبلغ من عمر الزعبي؟» و«سجّل أنه سلّمك إياه» — والمبلغ الصحيح ظاهراً', () => {
    const rows = needsDecisionRows(BOOKINGS, BOOKING_DRIVERS);
    const shown = rows.find((r) => r.action === 'received')!;
    expect(shown.sentence.replace(/\u00A0/g, ' ')).toBe('استلمت 6 د من عمر الزعبي؟');
    expect(shown.under).toBe('سجّل أنه سلّمك إياها');
    const hiddenRows = needsDecisionRows(BOOKINGS, BOOKING_DRIVERS, true);
    const hidden = hiddenRows.find((r) => r.action === 'received')!;
    expect(hidden.sentence).toBe('استلمت المبلغ من عمر الزعبي؟');
    expect(hidden.under).toBe('سجّل أنه سلّمك إياه');
  });

  test('مربع المبالغ تحت الإخفاء: «••••» وسطر «فيها متأخر» (V05)', async () => {
    // الإخفاء حالة تطبيق (23.22) — تُزرع في التخزين كما تزرعها بقية
    // الاختبارات، فالمزود الخارجي يتغلب عليه مزود التطبيق الداخلي.
    const { initialState } = await import('../state/initial');
    const { DATA_VERSION } = await import('../state/storage');
    window.localStorage.setItem(
      `micro-sim:v${DATA_VERSION}`,
      JSON.stringify({ version: DATA_VERSION, state: { ...initialState(), amountsHidden: true } }),
    );
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('Zman Greens'));
    const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'التوصيل')!;
    await press(tab);
    const tiles = [...document.querySelectorAll('.sim-delivery-tiles .mds-tile')];
    expect(tiles.length).toBe(2);
    const moneyTile = tiles[1]!;
    expect(moneyTile.querySelector('.mds-money--hidden')).toBeTruthy();
    /* MICRO-R7 (3/TEXTS الدفعة 3): بعد «عند» المثنى مجرور — «عند
       سائقين» لا «عند سائقان» (سطر النتيجة يبقى مرفوعاً). */
    expect(moneyTile.textContent).toContain('عند سائقين');
    expect(moneyTile.textContent).toContain('فيها متأخر');
    expect(moneyTile.textContent).not.toContain('متأخر 6');
  });
});
