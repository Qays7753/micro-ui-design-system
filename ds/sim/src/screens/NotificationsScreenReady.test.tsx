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
import { SimProvider } from '../state/store';
import { DELIVERIES, LISTINGS, ORDERS, SIM_TODAY } from '../data';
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
  test('الجرس يفتح الصفحة الكاملة، وصفوف المالك الخمسة بمجموعات أيامها', async () => {
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('Zman Greens'));
    await press(screen.getByRole('button', { name: 'الإشعارات، 3 غير مقروءة' }));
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
    await press(screen.getByRole('button', { name: 'الإشعارات، 3 غير مقروءة' }));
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
    await press(screen.getByRole('button', { name: 'الإشعارات، 3 غير مقروءة' }));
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

  test('ما يُحسم هنا يختفي من «يحتاجك» أيضاً — بلا تحديث للصفحة', async () => {
    /* تثبيت الساعة عند ثلاث ساعات بعد فتح المحاكاة: انتهاء العرض
     * (ساعتان بعد الفتح) يقع يومها دائماً فيكون العرض أول «يحتاجك»
     * أياً كانت ساعة تشغيل الاختبار — وبين 22:00 و24:00 UTC يعبر
     * الانتهاء منتصف الليل فيسقط من المعروض بلا هذا التثبيت. Date
     * وحدها مزيفة فالمؤقتات الحية كما هي. */
    vi.useFakeTimers({ toFake: ['Date'], now: SIM_OPENED_AT + 3 * 60 * 60 * 1000 });
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('Zman Greens'));
    // «يحتاجك» على الشاشة الرئيسية (MICRO-R7 05): بطاقة «ردّ على عرض
    // عمر الزعبي» — أول القائمة (ينتهي اليوم) فجملتها الكاملة في
    // الكبيرة ومعها مبلغها.
    const needsText = () => document.querySelector('[data-section-kind="needs-you"]')?.textContent ?? '';
    expect(needsText()).toContain('ردّ على عرض عمر الزعبي');
    await press(screen.getByRole('button', { name: 'الإشعارات، 3 غير مقروءة' }));
    await press(approveButton());
    expect(screen.getByText('وافقت على السعر.')).toBeTruthy();
    // الرجوع إلى الشاشة الرئيسية: بطاقة السعر سقطت من «يحتاجك» —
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
    await press(screen.getByRole('button', { name: 'الإشعارات، 3 غير مقروءة' }));
    // آخر الصفوف (تقرير الردّ — أمس) يفتح الإعلان، ثم الرجوع من الورقة.
    // زر الصف شفاف فوق الشبكة المرئية — اسمه المتاح يحمل الجملة كاملة.
    const lastRow = screen
      .getAllByRole('button')
      .find((b) => (b.getAttribute('aria-label') ?? '').includes('على بلاغك'));
    expect(lastRow).toBeTruthy();
    await press(lastRow!);
    expect(document.querySelector('.mds-notifications-page')).not.toBeNull();
    // إغلاق ورقة الكائن
    const dismiss = document.querySelector('[data-sim-bar] .mds-icon-button, .mds-sheet button[aria-label]');
    if (dismiss) await press(dismiss);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 60));
    });
    // الصفحة باقية بموضعها (الشاشة لا تُفكك تحت الورقة) والصف يضيء ثم يهدأ.
    expect(document.querySelector('.mds-notifications-page')).not.toBeNull();
    expect(screen.getAllByRole('button').some((b) => (b.getAttribute('aria-label') ?? '').includes('على بلاغك'))).toBe(true);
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
    // المورّد: قرار المراجعة بزره
    cleanup();
    window.localStorage.clear();
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('مخبز الأصيل للجملة'));
    await press(screen.getByRole('button', { name: 'الإشعارات، 2 غير مقروءة' }));
    expect(document.querySelector('.mds-notifications-page')).not.toBeNull();
    expect(screen.getByText('لم يُقبل إعلانك: الصور غير واضحة')).toBeTruthy();
    expect(screen.getByText('معمول تمر فاخر — علبة 24')).toBeTruthy();
    expect(screen.getByText('عدّل الإعلان')).toBeTruthy();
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
    expect(screen.getByText('لا إشعارات بعد')).toBeTruthy();
    expect(screen.getByText('هنا يصلك ما يحتاج قرارك في المراجعة.')).toBeTruthy();
  });

  test('شكل «رسالة الصباح»: البطاقة فوق القائمة بأرقام الحالة، وضغطها يفتح «مشروعي الآن»', async () => {
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('Zman Greens'));
    await press(screen.getByRole('button', { name: 'الإشعارات، 3 غير مقروءة' }));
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
    expect(line).toContain('فلوس لك تأخرت');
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
    await press(screen.getByRole('button', { name: 'الإشعارات، 3 غير مقروءة' }));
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
    await press(screen.getByRole('button', { name: 'الإشعارات، 3 غير مقروءة' }));
    const page = document.querySelector('.mds-notifications-page');
    expect(page).not.toBeNull();
    const text = page?.textContent ?? '';
    // الكلمتان الباقيتان من المشروع القديم اختفتا من صفحة المالك.
    expect(text).not.toContain('قماش');
    expect(text).not.toContain('كوز');
    // السياقان مشتقان من البيانات: وصف ت3 وعنوان الإعلان المُبلّغ عنه.
    const d3 = DELIVERIES.find((x) => x.id === 'ت3')!;
    expect(text).toContain(`${d3.description} · ${d3.from} إلى ${d3.to}`);
    const reported = LISTINGS.find((l) => l.id === 'ع1')!;
    expect(text).toContain(reported.title);
  });
});
