/**
 * marketKit.states.test.tsx — حالات شاشة النموذج الأربع (أمر المالك
 * 26/12 الجزء 2 بند 3) بالمفتاح مقلوباً في الاختبار وحده (كما فعلت
 * رحلة الدخول في اختباراتها):
 *  - السعر الواحد بلا كميات: لا قسم «السعر حسب الكمية» ولا عدّاد.
 *  - إعلان غير متاح: سطر الحال والزران معطّلان.
 *  - إعلانك أنت (المالك-المورد): إحصاءات وشريط تحديث سريع/تعديل بلا
 *    زرّي اتصال.
 *  - الشريحة المختارة تتبدل مع العدد: ضغط «+» ينقل التظليل بين
 *    البطاقات ويحدّث «المجموع تقريباً».
 * والاسم الطويل يلتف كاملاً (لا قصّ)، والرجوع يعيد إلى شاشة القائمة
 * نفسها (ت9: ذاكرة موضع القائمة لا تُمسّ عبر فتح التفاصيل).
 *
 * الدخول عبر الواجهة نفسها (اختيار الدور فبلاطة «التغليف» فأول بطاقة)،
 * ومعرف الإعلان من ‎?detail= — مدخل القياس المعتمد للشاشة.
 */
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { App } from '../../App';
import { scrollPositionOf } from '../../motion/scrollRestore';

vi.mock('../../state/featureFlags', () => ({
  PAYMENTS_REVIEW_READY: true,
  START_FLOW_READY: false,
  MONEY_NEXT_READY: false,
  PANEL_NEXT_READY: false,
  MARKET_NEXT_READY: true,
  /* مفتاحا الرابع الجديدان (جولة البحث 27/12) — مطفأان في هذه
     الجولة كما على main. */
  SEARCH_NEXT_READY: false,
  /* مفتاح «أرقام مشروعك» القادمة (جولة الأول 27/12) — مطفأ هنا كما
     على main (النسخ الكاملة للمفاتيح تتسع لمفتاح كل جولة جديدة). */
  DASHBOARD_NEXT_READY: false,
  NOTIFY_ORDERS_NEXT_READY: false,
}));

afterEach(cleanup);

async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  // بلاطات QuickActions تحمل التفعيل في click الأصلي (usePress للطلاء
  // وحده) كما رحلة السوق القادمة — وبقية usePress بلا onClick فلا ازدواج
  // (بلا هذه النقرة ظل الاختبار على رئيسية الجولة يضغط أول بطاقة منها
  // ففشل فتح القسم أصلاً).
  fireEvent.click(target);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
}

async function openKit(id: string, roleText: string, viaTab = false) {
  window.history.replaceState({}, '', `/?detail=${id}`);
  render(<App />);
  await press(screen.getByText(roleText));
  if (viaTab) {
    await press(screen.getAllByRole('tab').find((b) => b.textContent === 'السوق')!);
  }
  await press(screen.getByText('التغليف'));
  await waitFor(() => {
    expect(document.querySelectorAll('.mds-listing-card').length).toBeGreaterThan(0);
  });
  await press(document.querySelector('.mds-listing-card')!);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 140));
  });
}

/** أول تواصل: ورقة النصيحة أولاً ثم الزرّان (M-13) — تُستعمل قبل تأكيد
 *  شريط القنوات في الاختبارات. */
async function passSafetySheet() {
  const gate = [...document.querySelectorAll('.kit-bt')].find((b) => b.textContent?.includes('اتصل'));
  if (gate) {
    await press(gate);
    const ok = screen.getByText('فهمت، تابع');
    await press(ok);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 100));
    });
  }
}

describe('شاشة تفاصيل الإعلان من نماذج 13-market — الحالات', () => {
  beforeEach(() => {
    window.history.replaceState({}, '', '/');
  });

  test('S12: العرض الأساسي — العنوان وبطاقات الشرائح والعدّاد والمجموع والمورّد وكيف تشتري', async () => {
    await openKit('20944', 'Zman Greens', true);
    expect(document.querySelector('[data-sim-screen-body="marketListing-kit"]')).toBeTruthy();
    const root = document.querySelector('.kit-body')!;
    expect(root.textContent).toContain('ملصقات مطبوعة باركود');
    expect(screen.getByText('السعر حسب الكمية')).toBeTruthy();
    expect(screen.getByText('من 2 رول')).toBeTruthy();
    expect(screen.getByText('من 10 رول')).toBeTruthy();
    expect(screen.getByText('من 50 رول')).toBeTruthy();
    expect(screen.getByText('المجموع تقريباً')).toBeTruthy();
    expect(screen.getByText('المورّد')).toBeTruthy();
    expect(screen.getByText('مؤسسة الخطيب للتغليف')).toBeTruthy();
    expect(screen.getByText('كيف تشتري')).toBeTruthy();
    expect(screen.getByText('مايكرو يعرّفك على المورّد فقط. الاتفاق والدفع بينكما.')).toBeTruthy();
    // أول تواصل: ورقة النصيحة ثم شريط القنوات (اتصل بترولي وواتساب أخضر)
    await passSafetySheet();
    const wa = [...document.querySelectorAll('.mds-contact-bar-link')].find((a) =>
      a.textContent?.includes('واتساب'),
    ) as HTMLElement;
    expect(wa?.className).toContain('mds-contact-bar-channel-whatsapp');
    const call = [...document.querySelectorAll('.mds-contact-bar-link')].find((a) =>
      a.textContent?.includes('اتصل'),
    ) as HTMLElement;
    expect(call?.className).toContain('mds-contact-bar-channel-call');
  });

  test('الشريحة المختارة تتبدل مع العدد: «+» ينقل التظليل ويحدّث المجموع', async () => {
    await openKit('20944', 'Zman Greens', true);
    const chipsBefore = [...document.querySelectorAll('.mds-price-tier-card')];
    expect(chipsBefore[0].className).toContain('mds-price-tier-card--yours');
    const plus = screen.getByRole('button', { name: 'زيادة' });
    // 2 → 8 (خطوة 2): الشريحة الأولى ما زالت (من 2)
    await press(plus);
    await press(plus);
    await press(plus);
    expect([...document.querySelectorAll('.mds-price-tier-card')][0].className).toContain('mds-price-tier-card--yours');
    // 8 → 10: الشريحة الثانية (من 10) — 10 × 7.500 = 75.000
    await press(plus);
    const chips10 = [...document.querySelectorAll('.mds-price-tier-card')];
    expect(chips10[0].className).not.toContain('mds-price-tier-card--yours');
    expect(chips10[1].className).toContain('mds-price-tier-card--yours');
    expect(document.querySelector('.kit-pc')?.textContent).toContain('75.000');
  });

  test('إعلان بسعر واحد بلا كميات: لا قسم كميات ولا عدّاد — السعر وحده', async () => {
    await openKit('20948', 'Zman Greens', true);
    expect(document.querySelector('[data-sim-screen-body="marketListing-kit"]')).toBeTruthy();
    expect(screen.queryByText('السعر حسب الكمية')).toBeNull();
    expect(screen.queryByRole('button', { name: 'زيادة' })).toBeNull();
    expect(screen.queryByText('المجموع تقريباً')).toBeNull();
    expect(screen.getByText('مكنسة قهوة تجارية — قطعة واحدة')).toBeTruthy();
    expect(screen.getByText('كيف تشتري')).toBeTruthy();
  });

  test('إعلان غير متاح: سطر الحال ظاهر وزرا الاتصال معطّلان', async () => {
    await openKit('20947', 'Zman Greens', true);
    expect(screen.getByText('غير متوفر مؤقتاً. يمكنك السؤال عن موعد التوفر.')).toBeTruthy();
    await passSafetySheet();
    const links = [...document.querySelectorAll('.mds-contact-bar-link')] as HTMLAnchorElement[];
    expect(links.length).toBe(2);
    for (const a of links) {
      expect(a.getAttribute('aria-disabled')).toBe('true');
    }
  });

  test('إعلانك أنت (المالك-المورد): إحصاءات وشريط تحديث سريع/تعديل بلا زرّي اتصال', async () => {
    await openKit('20931', 'مخبز الأصيل للجملة');
    expect(document.querySelector('[data-sim-screen-body="marketListing-kit"]')).toBeTruthy();
    expect(screen.getByText('تحديث سريع')).toBeTruthy();
    expect(screen.getByText('عدّل')).toBeTruthy();
    expect(screen.getByText('30 يوماً')).toBeTruthy();
    expect(document.querySelectorAll('.mds-contact-bar-link').length).toBe(0);
    expect(screen.queryByText('السعر حسب الكمية')).toBeNull();
    // وحفظ المعرض محجوب في إعلانك (لا تحفظ إعلانك)
    expect(document.querySelector('.kit-save')).toBeNull();
  });

  test('الاسم الطويل يلتف كاملاً (لا قصّ): العنوان بنصّه الكامل دون مشبك', async () => {
    await openKit('20931', 'Zman Greens', true);
    const titles = [...document.querySelectorAll('.kit-dtl')];
    expect(titles.length).toBe(1);
    expect(titles[0].textContent).toContain('كراتين شحن مضلعة 40×30 سم — كرتون خمس طبقات');
    const style = getComputedStyle(titles[0]);
    expect(style.display).not.toBe('-webkit-box');
  });

  test('الرجوع يعيد إلى شاشة القسم نفسها (ت9): سلسلة الجولة وذاكرة الموضع باقيتان', async () => {
    await openKit('20944', 'Zman Greens', true);
    /* نحن على التفاصيل الآن: القسم الذي فتحنا منه ترك ذاكرة موضعه
     * تحت مفتاحه — ونسخ الطبقة الخارجة المثبّتة (نافذة الخروج) لا
     * تمسّها (كانت تصفّرها فصار الرجوع إلى أول الرئيسية عند 0 —
     * رصد المنسق: التمرير 200 صار 0، واختبار المتصفح المرفوع
     * scripts-local/a5-1227-back-scroll-repro.py يقيسه محركين). */
    const sectionKey = 'marketNext:section:packaging';
    const saved = scrollPositionOf(sectionKey);
    expect(saved).toBeDefined();
    expect(document.querySelector('[data-sim-screen-body="marketListing-kit"]')).toBeTruthy();
    await press(screen.getByRole('button', { name: 'رجوع' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    // التفاصيل زالت، والقسم الذي فتحنا منه رجع بنفسه — لا الرئيسية
    expect(document.querySelector('[data-sim-screen-body="marketListing-kit"]')).toBeNull();
    const backBody = document.querySelector('[data-sim-screen-body]');
    expect(backBody?.getAttribute('data-sim-screen-body')).toBe('marketNext-section');
    expect(document.querySelector('.sim-next-topbar__title')?.textContent).toBe('التغليف');
    // ذاكرة موضع القسم باقية كما كانت عبر فتح التفاصيل والرجوع
    expect(scrollPositionOf(sectionKey)).toBe(saved);
  });
});
