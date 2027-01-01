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
import { DATA_VERSION } from '../../state/storage';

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
    /* العنوان من المكتبة (ListingHeader) منذ ROUND-FIX §9 — كان .kit-dtl الرسم اليدوي. */
    const titles = [...document.querySelectorAll('.mds-listing-header-title')];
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

describe('بقية حالات الإعلان (الجزء 2: بند 1 الحالات وبند 2 «⋯» وبند 3 الحفظ وبند 4 الزائر)', () => {
  beforeEach(() => {
    window.history.replaceState({}, '', '/');
  });

  test('إعلان بصورة واحدة: لا نقاط ولا تمرير، والحفظ فوقها حاضر', async () => {
    // ‏20954 «تعقيم ومكافحة حشرات...» بصورة واحدة من مورّد آخر (masbh) —
    // البذرة القديمة كانت 20934 ‏(aseel) لكنها باتت «إعلانك أنت» لغير
    // الزائر (شرط البطاقة نفسه — رصد المنسق 27/12) فلا حفظ فيها أصلاً،
    // والحالة عن مشترٍ فعلِيّ: مورّد آخر بصورة واحدة.
    await openKit('20954', 'Zman Greens', true);
    expect(document.querySelector('[data-sim-screen-body="marketListing-kit"]')).toBeTruthy();
    expect(document.querySelector('.mds-gallery')).toBeTruthy();
    // ق1: النقاط بعدد الصور — صورة واحدة: لا نقاط ولا زرّا تنقل
    expect(document.querySelector('.mds-gallery-dots')).toBeNull();
    expect(document.querySelectorAll('.mds-gallery-item').length).toBe(1);
    // والحفظ فوق الصورة الواحدة كما في S12
    expect(document.querySelector('.kit-save')).toBeTruthy();
  });

  test('بلا إنترنت: زوج الاتصال محايد بلا روابط (S14) قبل النصيحة وبعدها', async () => {
    window.localStorage.setItem(
      `micro-sim:v${DATA_VERSION}`,
      JSON.stringify({ version: DATA_VERSION, state: { toggles: { offline: true } } }),
    );
    try {
      await openKit('20944', 'Zman Greens', true);
      // الشريط البديل (قبل ورقة النصيحة): محايد وفق عقد S14
      expect(document.querySelector('.kit-act--offline')).toBeTruthy();
      await passSafetySheet();
      // الزوج الحي: زران بلا روابط إطلاقاً (offline)
      const bar = document.querySelector('.mds-contact-bar--channel');
      expect(bar).toBeTruthy();
      const links = [...(bar?.querySelectorAll('a') ?? [])];
      expect(links.length).toBe(2);
      expect(links.every((a) => a.getAttribute('href') === null || a.getAttribute('href') === '')).toBe(true);
    } finally {
      window.localStorage.clear();
    }
  });

  test('زر «⋯»: يفتح المشاركة والإبلاغ وكلاهما يعمل في المحاكاة', async () => {
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
    try {
      await openKit('20944', 'Zman Greens', true);
      // «⋯» في شريط الشاشة يفتح ورقة خيارات النموذج (المشاركة والإبلاغ)
      await press(screen.getByRole('button', { name: 'المزيد' }));
      await waitFor(() => {
        expect(screen.getByText('خيارات أخرى')).toBeTruthy();
      });
      expect(screen.getByRole('button', { name: 'شارك' })).toBeTruthy();
      expect(screen.getByRole('button', { name: 'أبلغ عن الإعلان' })).toBeTruthy();
      // المشاركة تعمل: نص المشاركة بالعنوان والسعر ورابط الإعلان
      await press(screen.getByRole('button', { name: 'شارك' }));
      await act(async () => {
        await new Promise((r) => setTimeout(r, 100));
      });
      expect(alertSpy).toHaveBeenCalled();
      const text = String(alertSpy.mock.calls[0]?.[0] ?? '');
      expect(text).toContain('ملصقات مطبوعة باركود');
      expect(text).toContain('https://micro.app/market/listing/20944');
      // الإبلاغ يعمل: ورقة الأسباب ثم الإرسال يسجّل البلاغ
      await press(screen.getByRole('button', { name: 'المزيد' }));
      await waitFor(() => {
        expect(screen.getByRole('button', { name: 'أبلغ عن الإعلان' })).toBeTruthy();
      });
      await press(screen.getByRole('button', { name: 'أبلغ عن الإعلان' }));
      await waitFor(() => {
        expect(screen.getByText('معلومات مضللة')).toBeTruthy();
      });
      await press(screen.getByText('معلومات مضللة'));
      await press(screen.getByRole('button', { name: 'أرسل البلاغ' }));
      await act(async () => {
        await new Promise((r) => setTimeout(r, 120));
      });
      // البلاغ مسجّل: ورقة «⋯» لا تعرض الإبلاغ بعد اليوم وتظهر الملاحظة
      expect(document.querySelector('.sim-report-wrap')).toBeNull();
      await press(screen.getByRole('button', { name: 'المزيد' }));
      await waitFor(() => {
        expect(screen.getByText('أبلغت عن هذا الإعلان.')).toBeTruthy();
      });
      expect(screen.queryByRole('button', { name: 'أبلغ عن الإعلان' })).toBeNull();
    } finally {
      alertSpy.mockRestore();
    }
  });

  test('الحفظ من التفاصيل يظهر في المحفوظات وفي بطاقة القائمة، وبالعكس', async () => {
    const title = 'ملصقات مطبوعة باركود';
    await openKit('20944', 'Zman Greens', true);
    // احفظ من صفحة الإعلان
    const save = screen.getByRole('button', { name: 'احفظ الإعلان' });
    await press(save);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 100));
    });
    // صفحة الإعلان نفسها تعكس الحفظ
    expect(screen.queryByRole('button', { name: 'احفظ الإعلان' })).toBeNull();
    expect(screen.getByRole('button', { name: 'إزالة الحفظ' })).toBeTruthy();
    // رجوع إلى القسم: بطاقة الإعلان نفسها محفوظة (aria-pressed)
    await press(screen.getByRole('button', { name: 'رجوع' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    const card = await (async () => {
      await waitFor(() => {
        expect(document.querySelectorAll('.mds-listing-card').length).toBeGreaterThan(0);
      });
      return [...document.querySelectorAll('.mds-listing-card')].find((c) => (c.textContent ?? '').includes(title))!;
    })();
    const cardSave = card.querySelector('.mds-listing-card-save');
    expect(cardSave?.getAttribute('aria-pressed')).toBe('true');
    // والمحفوظات تعرضها: الرئيسية ← «المحفوظات»
    await press(document.querySelector('.sim-next-topbar__back')!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    await waitFor(() => {
      expect(document.querySelector('[data-sim-screen-body="marketNext-home"]')).toBeTruthy();
    });
    await press(screen.getByRole('button', { name: /المحفوظة/ }));
    await waitFor(() => {
      expect(document.querySelector('[data-sim-screen-body="savedListings"]')).toBeTruthy();
    });
    expect([...document.querySelectorAll('[data-sim-screen-body="savedListings"] .mds-listing-card')]
      .some((c) => (c.textContent ?? '').includes(title))).toBe(true);
    // وبالعكس: أزل الحفظ من البطاقة في المحفوظات فصفحة الإعلان تعود قابلة للحفظ
    const savedCard = [...document.querySelectorAll('[data-sim-screen-body="savedListings"] .mds-listing-card')]
      .find((c) => (c.textContent ?? '').includes(title))!;
    const savedCardSave = savedCard.querySelector('.mds-listing-card-save');
    await press(savedCardSave!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 150));
    });
    await press(screen.getByRole('button', { name: 'رجوع إلى السوق' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    // الرئيسية ← القسم ← بطاقة الإعلان (الآن غير محفوظة) ← تفاصيلها بلا حفظ
    await press(screen.getByRole('button', { name: 'التغليف' }));
    await waitFor(() => {
      expect(document.querySelectorAll('.mds-listing-card').length).toBeGreaterThan(0);
    });
    const cardBack = [...document.querySelectorAll('.mds-listing-card')].find((c) => (c.textContent ?? '').includes(title))!;
    expect(cardBack.querySelector('.mds-listing-card-save')?.getAttribute('aria-pressed')).toBe('false');
    await press(cardBack);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    expect(screen.getByRole('button', { name: 'احفظ الإعلان' })).toBeTruthy();
  });

  test('الزائر بلا حساب: يرى الإعلان، وكل ما يحتاج حساباً يقوده إلى الدخول', async () => {
    render(<App />);
    await press(screen.getByText('بلا حساب'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 150));
    });
    /* الجولة 4: من جذر الزائر بلاطة «السوق» إلى الصفحة الكاملة،
     * ثم شبكة الإعلانات وفتح التفاصيل منها (الكونسبت §3.4). */
    const marketTile = screen.getByText('مواد وخدمات').closest('button')!;
    await press(marketTile);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 150));
    });
    const card = document.querySelector('.sim-market-grid2 .mds-listing-card')!;
    expect(card).toBeTruthy();
    const cardTitle = (card.querySelector('.mds-listing-card-title')?.textContent ?? '').slice(0, 24);
    await press(card);
    await waitFor(() => {
      expect(document.querySelector('[data-sim-screen-body="marketListing-kit"]')).toBeTruthy();
    });
    // يرى الإعلان كاملاً: العنوان والسعر والمورّد وكيف تشتري
    const body = document.querySelector('.kit-body')!;
    expect((body.textContent ?? '')).toContain(cardTitle);
    expect(document.querySelector('.kit-h')?.textContent).toBeTruthy();
    // الحفظ يحتاج حساباً: يقود إلى ورقة الدخول (M-12) لا إلى حفظ صامت —
    // وإعلان البطاقة الأولى قد يكون محفوظاً في البذرة فتسميته «إزالة الحفظ»:
    // البوابة تسبق أي تبديل في الحالتين.
    await press(screen.getByRole('button', { name: /إزالة الحفظ|احفظ الإعلان/ }));
    await waitFor(() => {
      expect(screen.getAllByText('ادخل لتحفظه').length).toBeGreaterThan(0);
    });
    // إغلاق الورقة ثم الاتصال كذلك: ورقة الدخول للتواصل
    const sheetClose = document.querySelector('.mds-sheet [aria-label="إغلاق"]')
      ?? document.querySelector('.mds-sheet button[aria-label]');
    if (sheetClose) {
      await press(sheetClose);
      await act(async () => {
        await new Promise((r) => setTimeout(r, 120));
      });
    }
    await press(screen.getByRole('button', { name: 'اتصل' }));
    await waitFor(() => {
      expect(screen.getAllByText('سجّل دخولك للتواصل مع المورد').length).toBeGreaterThan(0);
    });
  });
});
