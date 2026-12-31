/**
 * NotificationsScreenReady.test.tsx — صفحة الإشعارات الكاملة والمفتاح
 * مفتوح (vi.mock ساكن — نمط البيت): سلوكيات أمر المالك 26/12 الجزء 3-أ
 * كلها. على main لا شيء من هذا يصل (الاختبار المرافق في
 * NotificationsScreen.test.tsx يثبت اللا-مدخل بعلم main الحقيقي).
 */
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { formatMoney, getMoneyTexts } from '@micro/ds';
import { App } from '../App';
import { SIM_OPENED_AT } from '../clock';
import type * as Clock from '../clock';

/* تثبيت لحظة فتح المحاكاة نفسها (DIAGNOSIS-PHONE 255 و257 — MICRO-R8
   البند 5ج): SIM_OPENED_AT كان Date.now() حقيقياً وقت تحميل الوحدة،
   فبين 21:00 و22:00 UTC كان انتهاء العرض (ساعتان بعد الفتح) يقع قبل
   منتصف الليل بينما الساعة المزيفة (+3س) بعده (اليوم التالي)، فيسقط
   «ينتهي اليوم» عن العرض فيغادر صدارة «يتطلب إجراءً» ويفشل الاختبار — ساعة
   واحدة كل يوم. هنا فتحٌ معلوم: يوم بيانات المحاكاة (SIM_TODAY
   2026-11-27) الساعة 10:00 UTC، فتنتهي الساعتان بعد الفتح ظهراً
   (12:00) والساعة المزيفة (13:00) بعدها في اليوم نفسه — أياً كانت ساعة
   تشغيل الاختبار. التوقعات نفسها لم تتغير. */
vi.mock('../clock', async (importOriginal) => {
  const orig = await importOriginal<typeof Clock>();
  return { ...orig, SIM_OPENED_AT: Date.UTC(2026, 10, 27, 10, 0, 0) };
});
import { SimProvider } from '../state/store';
import { DELIVERIES, ORDERS, SIM_TODAY } from '../data';
import { MARKET_LISTINGS } from '../data/marketData';
import { moneyText } from './parts';
import { arabicCount } from '../lib/arabicCount';
import { ORDERS_NOUN } from '../texts';
import type * as FeatureFlags from '../state/featureFlags';

vi.mock('../state/featureFlags', async (importOriginal) => {
  const orig = await importOriginal<typeof FeatureFlags>();
  return { ...orig, NOTIFY_ORDERS_NEXT_READY: true };
});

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

/** زر «وافق بـ … د»: نصّه مركّب (مبلغ Money داخل الزر) فيُبحث بمحتوى
 * الزر كاملاً — getByText الحرفي يفشل لأن النص موزّع على عناصر. */
function approveButton(): HTMLElement {
  const btn = screen
    .getAllByRole('button')
    .find((b) => (b.textContent ?? '').replace(/\s|\u00a0/g, '').includes('وافقبـ'));
  if (!btn) throw new Error('زر «وافق بـ» غير موجود');
  return btn;
}

describe('NotificationsScreen والمفتاح مفتوح', () => {
  test('الجرس يفتح الصفحة الكاملة، وصفوف المالك الستة بمجموعات أيامها (مع بلاغي السوق الجديدين)', async () => {
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('Zman Greens'));
    await press(screen.getByRole('button', { name: 'الإشعارات، 4 غير مقروءة' }));
    expect(document.querySelector('.mds-notifications-page')).not.toBeNull();
    // §4: الفعل أولاً والاسم عريض، والسياق المنتج ثم المكان.
    expect(approveButton().textContent).toContain('3.000');
    expect(screen.getByText('ارفض')).toBeTruthy();
    expect(screen.getAllByText('طبربور إلى مرج الحمام').length).toBeGreaterThanOrEqual(1);
    // المجموعات: اليوم (3) وأمس (2)
    expect(screen.getByText('اليوم', { selector: '.mds-notifications-page-day-title' })).toBeTruthy();
    expect(screen.getByText('أمس', { selector: '.mds-notifications-page-day-title' })).toBeTruthy();
  });

  test('«وافق» ثم «تراجع»: القرار فوري والتراجع يعيد العرض سارياً', async () => {
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('Zman Greens'));
    await press(screen.getByRole('button', { name: 'الإشعارات، 4 غير مقروءة' }));
    await press(approveButton());
    // N04: الأزرار تختفي ومكانها سطر النتيجة، وToast فيه «تراجع».
    expect(screen.getByText('وافقت على السعر.')).toBeTruthy();
    expect(screen.getByText('تراجع')).toBeTruthy();
    await press(screen.getByText('تراجع'));
    // بعد التراجع: العرض ساري من جديد والأزرار عادت.
    await waitFor(() => expect(approveButton().textContent).toContain('3.000'));
    expect(screen.queryByText('وافقت على السعر.')).toBeNull();
  });

  test('«وافق» ثم إغلاق مايكرو فوراً: القرار محفوظ على الجهاز', async () => {
    const { unmount } = render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('Zman Greens'));
    await press(screen.getByRole('button', { name: 'الإشعارات، 4 غير مقروءة' }));
    await press(approveButton());
    expect(screen.getByText('وافقت على السعر.')).toBeTruthy();
    await act(async () => {
      await new Promise((r) => setTimeout(r, 80));
    });
    unmount();
    // إعادة الفتح من التخزين نفسه: القرار باقٍ.
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('Zman Greens'));
    // بعد القبول صار غير المقروء 2 — الاسم لا يبقى «الإشعارات» وحده.
    await press(screen.getAllByRole('button').find((b) => (b.getAttribute('aria-label') ?? '').startsWith('الإشعارات'))!);
    expect(screen.getByText('وافقت على السعر.')).toBeTruthy();
    expect(screen.getAllByRole('button').some((b) => (b.textContent ?? '').includes('وافق بـ'))).toBe(false);
  });

  test('ما يُحسم هنا يختفي من «يتطلب إجراءً» أيضاً — بلا تحديث للصفحة', async () => {
    /* تثبيت الساعة عند ثلاث ساعات بعد فتح المحاكاة المعلوم (الوحدة
     * أعلاه): انتهاء العرض (ساعتان بعد الفتح) يقع يومها دائماً فيكون
     * العرض أول «يتطلب إجراءً» — أياً كانت ساعة تشغيل الاختبار. Date وحدها
     * مزيفة فالمؤقتات الحية كما هي. */
    vi.useFakeTimers({ toFake: ['Date'], now: SIM_OPENED_AT + 3 * 60 * 60 * 1000 });
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('Zman Greens'));
    // «يتطلب إجراءً» على الشاشة الرئيسية (MICRO-R7 05): بطاقة «ردّ على عرض
    // عمر الزعبي» — أول القائمة (ينتهي اليوم) فجملتها الكاملة في
    // الكبيرة ومعها مبلغها.
    const needsText = () => document.querySelector('[data-section-kind="needs-you"]')?.textContent ?? '';
    expect(needsText()).toContain('ردّ على عرض عمر الزعبي');
    await press(screen.getByRole('button', { name: 'الإشعارات، 4 غير مقروءة' }));
    await press(approveButton());
    expect(screen.getByText('وافقت على السعر.')).toBeTruthy();
    // الرجوع إلى الشاشة الرئيسية: بطاقة السعر سقطت من «يتطلب إجراءً» —
    // القرار في الحالة نفسها التي تقرأها القائمة والصفحة معاً.
    await press(screen.getByRole('button', { name: 'رجوع' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 120));
    });
    expect(needsText()).not.toContain('ردّ على عرض عمر الزعبي');
    vi.useRealTimers();
  });

  test('فتح إشعار من آخر القائمة ثم الرجوع: الشاشة نفسها والصف يضيء (N06)', async () => {
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('Zman Greens'));
    await press(screen.getByRole('button', { name: 'الإشعارات، 4 غير مقروءة' }));
    // صف بلاغ السوق الجديد (أمس) يفتح الإعلان نفسه — شاشة التفاصيل لا
    // ورقة (أمر الجولة 3: نتيجة البلاغ ← الإعلان). زر الصف شفاف فوق
    // الشبكة المرئية — اسمه المتاح يحمل الجملة كاملة.
    const lastRow = screen
      .getAllByRole('button')
      .find((b) => (b.getAttribute('aria-label') ?? '').includes('واتخذنا إجراءً'));
    expect(lastRow).toBeTruthy();
    await press(lastRow!);
    // الشاشة انتقلت إلى تفاصيل الإعلان المُبلّغ عنه (20942)
    expect(document.querySelector('[data-sim-screen-body="marketListing"], [data-sim-screen-body="marketListing-kit"]')).not.toBeNull();
    expect(document.querySelector('.mds-notifications-page')).toBeNull();
    // رجوع الهاتف يعيد صفحة الإشعارات بموضعها (useScrollRestore) والصف
    // المفتوح يضيء ثم يهدأ.
    window.history.back();
    await act(async () => {
      await new Promise((r) => setTimeout(r, 120));
    });
    expect(document.querySelector('.mds-notifications-page')).not.toBeNull();
    expect(screen.getAllByRole('button').some((b) => (b.getAttribute('aria-label') ?? '').includes('واتخذنا إجراءً'))).toBe(true);
  });

  test('السائق والمورّد بصفوفهما، والمراجع فارغ حقيقة', async () => {
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    // السائق: طلب الحجز بأزراره، وإثبات التسليم
    await press(screen.getByText('عمر الزعبي'));
    await press(screen.getByRole('button', { name: 'الإشعارات، 2 غير مقروءة' }));
    expect(document.querySelector('.mds-notifications-page')).not.toBeNull();
    expect(screen.getByText('افتح الطلب')).toBeTruthy();
    expect(screen.getByText('أرفق إثبات التسليم قبل انتهاء المهلة')).toBeTruthy();
    // المورّد: قرار المراجعة بزره، وإشعارات السوق السبعة الجديدة
    // (أمر الجولة 3): نشر وتعديل وإيقاف وإخفاء وتوثيق ونشر فوري.
    cleanup();
    window.localStorage.clear();
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('مخبز الأصيل للجملة'));
    await press(screen.getByRole('button', { name: 'الإشعارات، 6 غير مقروءة' }));
    expect(document.querySelector('.mds-notifications-page')).not.toBeNull();
    expect(screen.getByText('لم يُقبل إعلانك: الصور غير واضحة')).toBeTruthy();
    expect(screen.getByText('معمول تمر فاخر — علبة 24')).toBeTruthy();
    expect(screen.getByText('عدّل الإعلان')).toBeTruthy();
    // إشعارات السوق (أمر الجولة 3): النصوص المعتمدة — الجملة بجزئيها
    // (الفعل ثم الاسم العريض) لأن الاسم عنصر مستقل داخل الجملة.
    expect(screen.getByText(/نُشر إعلانك/)).toBeTruthy();
    expect(screen.getByText('كراتين شحن مضلعة 40×30 سم — كرتون خمس طبقات')).toBeTruthy();
    expect(screen.getByText(/يحتاج تعديلاً قبل النشر/)).toBeTruthy();
    expect(screen.getByText('سكر ناعم للتزيين — كيس 10 كغ')).toBeTruthy();
    expect(screen.getByText(/أوقفت الإدارة إعلانك/)).toBeTruthy();
    expect(screen.getByText('ورق كب كيك — رول 500 قطعة')).toBeTruthy();
    /* «اطّلع على السبب» في إشعارين: الإيقاف والتوثيق المرفوض. */
    expect(screen.getAllByText(/اطّلع على السبب/).length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText(/لعدم تأكيد التوفر. أعد نشره بضغطة/)).toBeTruthy();
    expect(screen.getByText('بسكويت شاي مغطى — كرتونة 12 علبة')).toBeTruthy();
    expect(screen.getByText(/وُثّق نشاطك. تظهر شارة "موثّق" على إعلاناتك/)).toBeTruthy();
    expect(screen.getByText(/لم يُقبل التوثيق/)).toBeTruthy();
    expect(screen.getByText(/إعلاناتك الجديدة ستُنشر فوراً/)).toBeTruthy();
    // المراجع: فارغ بسرده §7
    cleanup();
    window.localStorage.clear();
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('مراجعة المنصة'));
    await press(screen.getByRole('button', { name: 'الإشعارات' }));
    expect(screen.getByText('لا توجد إشعارات')).toBeTruthy();
    expect(screen.getByText('هنا يصلك ما يحتاج قرارك في المراجعة.')).toBeTruthy();
  });

  test('شكل «رسالة الصباح»: البطاقة فوق القائمة بأرقام الحالة، وضغطها يفتح «مشروعي الآن»', async () => {
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('Zman Greens'));
    await press(screen.getByRole('button', { name: 'الإشعارات، 4 غير مقروءة' }));
    const card = document.querySelector('.sim-morning-message');
    expect(card).not.toBeNull();
    expect(screen.getByText('يومك في Zman Greens')).toBeTruthy();
    // §9: سطر واحد يجمع ما فيه شيء — طلبات اليوم وفلوس تأخرت. أمر
    // المالك 27/12 (الجزء 1): العدد الحاكم هو طلبات اليوم في البيانات
    // (المشروع النشط ياسمين) فلا رقم اختراع بعده — والصياغة arabicCount
    // نفسها التي في عنوان «اليوم» في قائمة «الطلبات» («13 طلباً»).
    const ordersToday = ORDERS.filter((o) => o.project === 'yasmine' && o.dueDate === SIM_TODAY).length;
    expect(ordersToday).toBeGreaterThan(0);
    const line = document.querySelector('.sim-morning-message-line')?.textContent ?? '';
    expect(line).toContain(`${arabicCount(ordersToday, ORDERS_NOUN)} اليوم`);
    expect(line).toContain('مستحقات متأخرة');
    // الضغط يفتح «مشروعي الآن» (الشاشة الرئيسية للمالك)
    await press(screen.getByText('يومك في Zman Greens'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 80));
    });
    expect(document.querySelector('.mds-notifications-page')).toBeNull();
  });

  /* ── جولة عيوب الإشعارات 27/12 (أمر المالك الجزء 1) ── */

  test('مبلغ «وافق بـ … د» من بيانات العرض: المعروض والمقروء يطابقان الفلس نفسها', async () => {
    // المصدر الحاكم: بيانات التوصيل ت1 — العرض الساري فلس صحيح،
    // والمبلغ يمرّ عبر moneyText (فلس ← رقم المكتبة) فلا يظهر
    // «3,000.000 د» (الفلوس كأنها دنانير) بل «3.000 د».
    const d1 = DELIVERIES.find((x) => x.id === 'ت1')!;
    const quote = d1.quotes.find((q) => q.state === 'valid')!;
    const expected = moneyText(quote.amount);
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('Zman Greens'));
    await press(screen.getByRole('button', { name: 'الإشعارات، 4 غير مقروءة' }));
    const btn = approveButton();
    // المعروض: شكل المال الواحد (ثلاث كسور وفاصل آلاف) بدلالة البيانات.
    expect(btn.textContent).toContain(expected);
    expect(btn.textContent).not.toContain(`${quote.amount}`);
    // المقروء: عقدة Money تكتب صيغة المال المقروءة في سطرها الخفي داخل
    // الزر («3 دينار») — القارئ يسمع الفلس نفسها لا «3000 دينار».
    const aria = formatMoney(expected, { texts: getMoneyTexts() }).aria;
    expect(btn.textContent).toContain(aria);
    expect(btn.textContent).not.toContain(`${quote.amount} دينار`);
  });

  test('لا بقايا مشروع قديم عند المالك: سياقا ت3 من وصفها، والبلاغ على إعلانه ببياناته، ولا قماش في الصفحة', async () => {
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('Zman Greens'));
    await press(screen.getByRole('button', { name: 'الإشعارات، 4 غير مقروءة' }));
    const page = document.querySelector('.mds-notifications-page');
    expect(page).not.toBeNull();
    const text = page?.textContent ?? '';
    // الكلمتان الباقيتان من المشروع القديم اختفتا من صفحة المالك.
    expect(text).not.toContain('قماش');
    expect(text).not.toContain('كوز');
    // السياقان مشتقان من البيانات: وصف ت3 وعنوانا الإعلانين المُبلّغ
    // عنهما (أمر الجولة 3: بلاغا المالك على إعلاني السوق الجديدة
    // 20942 و20943 — القصة المتصلة مع إشعار الإيقاف عند المورد).
    const d3 = DELIVERIES.find((x) => x.id === 'ت3')!;
    /* جولة المكوّنات البند 3 (13.9): الفاصل « · » يُلصق بجيرتيه بفراغين
       غير قابلين للكسر (U+00A0) من NotificationRow نفسه، والمقارنة
       الحرفية تحتاج U+00A0 (قواعد الوكلاء). */
    expect(text).toContain(`${d3.description}\u00A0·\u00A0${d3.from} إلى ${d3.to}`);
    const taken = MARKET_LISTINGS.find((l) => l.id === '20942')!;
    const clear = MARKET_LISTINGS.find((l) => l.id === '20943')!;
    expect(text).toContain(`راجعنا بلاغك عن الإعلان ${taken.id}، واتخذنا إجراءً.`);
    expect(text).toContain(taken.title);
    expect(text).toContain(`راجعنا بلاغك عن الإعلان ${clear.id}، ولم نجد مخالفة.`);
    expect(text).toContain(clear.title);
  });
  test('إشعارات السوق (أمر الجولة 3): كل إشعار يفتح وجهته — المنشور والبلاغان يفتحان الإعلان، وما يحتاج صاحبه يفتح إعلاناتي، والتوثيق المقبول صفحة المورد والمرفوض شاشة التوثيق', async () => {
    /* المورّد: الإعلانات الأربعة والتوثيق */
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('مخبز الأصيل للجملة'));
    await press(screen.getByRole('button', { name: 'الإشعارات، 6 غير مقروءة' }));
    const rowOf = (part: string) =>
      screen.getAllByRole('button').find((b) => (b.getAttribute('aria-label') ?? '').includes(part))!;
    // المنشور: يفتح تفاصيل الإعلان نفسه (20931)
    await press(rowOf('نُشر إعلانك'));
    expect(document.querySelector('[data-sim-screen-body="marketListing"], [data-sim-screen-body="marketListing-kit"]')).not.toBeNull();
    window.history.back();
    await act(async () => {
      await new Promise((r) => setTimeout(r, 120));
    });
    // يحتاج تعديلاً: يفتح إعلاناتي (مجموع «يحتاج إجراء» فيها السكر)
    await press(rowOf('يحتاج تعديلاً قبل النشر'));
    expect(document.querySelector('[data-sim-screen-body="myListings"]')).not.toBeNull();
    expect(screen.getByText('سكر ناعم للتزيين — كيس 10 كغ')).toBeTruthy();
    window.history.back();
    await act(async () => {
      await new Promise((r) => setTimeout(r, 120));
    });
    // أوقفت الإدارة: إعلاناتي (الموقوفة)
    await press(rowOf('أوقفت الإدارة إعلانك'));
    expect(document.querySelector('[data-sim-screen-body="myListings"]')).not.toBeNull();
    expect(screen.getByText('ورق كب كيك — رول 500 قطعة')).toBeTruthy();
    window.history.back();
    await act(async () => {
      await new Promise((r) => setTimeout(r, 120));
    });
    // أُخفي لعدم تأكيد التوفر: إعلاناتي (يحتاج إجراء)
    await press(rowOf('لعدم تأكيد التوفر'));
    expect(document.querySelector('[data-sim-screen-body="myListings"]')).not.toBeNull();
    expect(screen.getByText('بسكويت شاي مغطى — كرتونة 12 علبة')).toBeTruthy();
    window.history.back();
    await act(async () => {
      await new Promise((r) => setTimeout(r, 120));
    });
    // وُثّق نشاطك: صفحة المورد (إعلانات مخبز الأصيل للجملة)
    await press(rowOf('وُثّق نشاطك'));
    expect(document.querySelector('[data-sim-screen-body="marketResults"]')).not.toBeNull();
    expect(screen.getByText('إعلانات مخبز الأصيل للجملة')).toBeTruthy();
    window.history.back();
    await act(async () => {
      await new Promise((r) => setTimeout(r, 120));
    });
    // لم يُقبل التوثيق: شاشة التوثيق (S-04 — ورقة «وثّق نشاطك»)
    await press(rowOf('لم يُقبل التوثيق'));
    expect([...document.querySelectorAll('.mds-sheet')].some((s) => (s.getAttribute('aria-label') ?? '').includes('وثّق نشاطك'))).toBe(true);
    const dismiss = document.querySelector('.mds-sheet button[aria-label]');
    if (dismiss) await press(dismiss);
    // إعلاناتك الجديدة ستُنشر فوراً: إعلاناتي
    await act(async () => {
      await new Promise((r) => setTimeout(r, 120));
    });
    await press(rowOf('ستُنشر فوراً'));
    expect(document.querySelector('[data-sim-screen-body="myListings"]')).not.toBeNull();
  });

});
