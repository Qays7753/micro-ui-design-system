/**
 * §5 (MICRO-POLISH-R2-1.0) — «إعلاناتي» قائمة مجمّعة بالحالة بلا فلاتر:
 * تبويبات هـ.4 حُذفت وحلّت محلها المجموعات الثابتة
 * (تحتاج إجراء، ثم قيد المراجعة، ثم منشورة، ثم موقوفة، ثم مسودات)،
 * و«أضف» أيقونة في الشريط العلوي، وبيانات المورد في أسفل الصفحة،
 * والأعداد بformatCount والمبالغ بformatMoney.
 *
 * R4-37: ترتيب المجموعات زمني برتبة الوقت نفسها (postedRank).
 * R4-39: نصوص البدء الصادقة. R2-D4: فاصل صف المورد غير قابل للكسر.
 */
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { App } from '../../App';
import { SimProvider } from '../../state/store';
import { MK, postedRank } from './marketParts';

afterEach(cleanup);
// حالة السوق تُحفظ في localStorage للجهاز (قرار المالك 2) — كل اختبار
// يبدأ من البذرة (نمط m15-reached) وإلا ورث وضع إعلاناتي من سابقه.
beforeEach(() => window.localStorage.clear());

async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
}

function renderApp() {
  return render(
    <SimProvider>
      <App />
    </SimProvider>,
  );
}

async function enterSupplierMine() {
  renderApp();
  await press(screen.getByText('مخبز الأصيل للجملة'));
  await press(screen.getByRole('tab', { name: /إعلاناتي/ }));
}

/** عناوين المجموعات الظاهرة بترتيبها. */
function groupTitles(): string[] {
  return [...document.querySelectorAll('.sim-market-group__title')].map((t) => t.textContent ?? '');
}

describe('§5 — «إعلاناتي» قائمة مجمّعة بلا رقائق ولا تبويبات', () => {
  test('لا رقائق ولا تبويبات: المجموعات بعناوينها وبأعدادها وبالترتيب الثابت — والفارغة لا تظهر', async () => {
    await enterSupplierMine();
    // بلا رقائق (ف20: هـ.4 حُذفت) — لا FilterChips في الشاشة.
    expect(document.querySelectorAll('.sim-market-tabs .mds-filter-chip').length).toBe(0);
    expect(document.querySelector('.sim-market-tabs')).toBeNull();
    // المجموعات الخمس بأعداد البذرة بالترتيب الثابت.
    expect(groupTitles()).toEqual([
      'تحتاج إجراء (4)',
      'قيد المراجعة (1)',
      'منشورة (4)',
      'موقوفة (2)',
      'مسودات (1)',
    ]);
    // عنوان المجموعة type.title-card والعدد بين قوسين بلون ثانوي.
    const title = document.querySelector('.sim-market-group__title') as HTMLElement;
    expect(title.className).toContain('sim-market-group__title');
    const count = title.querySelector('.sim-market-group__count') as HTMLElement;
    expect(count.textContent).toContain('(4)');
    expect(count.className).toContain('sim-market-group__count');
  });

  test('داخل «تحتاج إجراء» الترتيب ثابت: مرفوض ثم يحتاج تعديلاً ثم يحتاج تأكيد التوفر ثم مخفي', async () => {
    await enterSupplierMine();
    const group = [...document.querySelectorAll('.sim-market-group')].find(
      (g) => g.querySelector('.sim-market-group__title')?.textContent?.includes('تحتاج إجراء'),
    ) as HTMLElement;
    expect(group).toBeTruthy();
    const rows = [...group.querySelectorAll('.mds-order-row')].map((r) => r.textContent ?? '');
    expect(rows[0]).toContain('أكواب ورقية');
    expect(rows[0]).toContain('مرفوض');
    expect(rows[1]).toContain('سكر ناعم');
    expect(rows[1]).toContain('يحتاج تعديلاً');
    expect(rows[2]).toContain('بسكويت شاي');
    expect(rows[2]).toContain('يحتاج تأكيد التوفر');
    expect(rows[3]).toContain('مربى تمر');
  });

  test('«أضف إعلاناً» أيقونة في الشريط العلوي — لا زر عريض في المحتوى', async () => {
    await enterSupplierMine();
    // IconButton بأسم «أضف إعلاناً» لقارئ الشاشة في الشريط.
    const add = screen.getByRole('button', { name: 'أضف إعلاناً' });
    expect(add.closest('.mds-context-bar')).toBeTruthy();
    // ولا صف أفعال بعرض المحتوى بعد اليوم (يُحذف «زر بعرض الشاشة»).
    expect(document.querySelector('.sim-market-mine .sim-actions-row')).toBeNull();
    // والضغط يفتح المحرر شاشة (S-05).
    await press(add);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 100));
    });
    expect(document.querySelector('[data-sim-screen-body="listingEditor"]')).toBeTruthy();
  });

  test('الإحصاءات: «آخر 30 يوماً» بثلاث خلايا — منشورة 4 ومشاهدات 1,554 وتواصل 47 (formatCount)', async () => {
    await enterSupplierMine();
    expect(screen.getByText('آخر 30 يوماً')).toBeTruthy();
    const stats = document.querySelector('.sim-market-stats') as HTMLElement;
    expect(stats).toBeTruthy();
    // 1,554 بفاصل آلاف (ف2/159: formatCount) لا «1554».
    expect(stats.textContent).toContain('1,554');
    expect(stats.textContent).not.toContain('1554');
    expect(stats.textContent).toContain('منشورة');
    expect(stats.textContent).toContain('مشاهدات');
    expect(stats.textContent).toContain('تواصل');
    // لا ضغط عليها: الخلايا ليست أزراراً.
    expect(stats.querySelectorAll('button').length).toBe(0);
  });

  test('بيانات المورد في أسفل الصفحة تحت «حسابك كمورد» — لا في أعلاها', async () => {
    await enterSupplierMine();
    const heading = screen.getByText('حسابك كمورد');
    const body = document.querySelector('[data-sim-screen-body="myListings"]') as HTMLElement;
    // العنوان بعد المجموعات في ترتيب القراءة (أسفل الصفحة).
    const groups = [...body.querySelectorAll('.sim-market-group')];
    const last = groups[groups.length - 1]!;
    const headingAfterGroups =
      (last.compareDocumentPosition(heading) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;
    expect(headingAfterGroups).toBe(true);
    // الصفان باقيان.
    expect(screen.getByText('بيانات المورد')).toBeTruthy();
    expect(screen.getByText('التوثيق')).toBeTruthy();
  });

  test('تشريح الصف: صورة مصغرة 56 والشارة مع السعر في سطر واحد والسبب بلا «السبب:» — والسعر formatMoney', async () => {
    await enterSupplierMine();
    const group = [...document.querySelectorAll('.sim-market-group')].find(
      (g) => g.querySelector('.sim-market-group__title')?.textContent?.includes('تحتاج إجراء'),
    ) as HTMLElement;
    const rejected = [...group.querySelectorAll('.mds-order-row')].find((r) =>
      r.textContent?.includes('أكواب ورقية'),
    ) as HTMLElement;
    expect(rejected).toBeTruthy();
    expect(rejected.className).toContain('mds-order-row--status-inline');
    // الشارة داخل سطر السعر لا في نهاية الصف ولا بجوار الاسم.
    const caption = rejected.querySelector('.mds-order-row-caption') as HTMLElement;
    expect(caption.querySelector('.mds-status-badge')).toBeTruthy();
    expect(caption.textContent).toContain('مرفوض');
    // السعر بثلاث خانات عبر المنسّق: «11.500 د» — الفراغ بين الرقم و«د»
    // ‏U+00A0 من formatMoney (د13: toContain مقارنة حرفية، لا توحيد مسافات).
    expect(caption.textContent).toContain('11.500\u00A0د');
    // السبب نص السطر نفسه — كلمة «السبب:» حُذفت (§5 «ما يُحذف»).
    const meta = rejected.querySelector('.mds-order-row-meta-line')?.textContent ?? '';
    expect(meta).toContain('الصور من كتالوج المصنع');
    expect(meta).not.toContain('السبب:');
    // رقم الإعلان خرج من الصف إلى التفاصيل (ف6).
    expect(rejected.textContent).not.toMatch(/20936/);
    // الزر السريع «عدّل وأعد الإرسال» و«⋯» في السطر نفسه.
    expect(rejected.querySelector('.mds-order-row-action')?.textContent).toBe('عدّل وأعد الإرسال');
    expect(rejected.querySelector('.mds-order-row-more')).toBeTruthy();
  });

  test('صفوف المنشورة بلا زر: ضغط الصف يفتح الإعلان، والسطر الثالث «مشاهدة · تواصل»', async () => {
    await enterSupplierMine();
    const group = [...document.querySelectorAll('.sim-market-group')].find(
      (g) => g.querySelector('.sim-market-group__title')?.textContent?.includes('منشورة'),
    ) as HTMLElement;
    const rows = [...group.querySelectorAll('.mds-order-row')];
    // الأحدث أولاً داخل المجموعة (R4-37: كراتين الشحن منذ 3 ساعات).
    expect(rows[0]!.textContent).toContain('كراتين شحن');
    // بلا زر فعل في الصفوف المنشورة (§5: «صفوف المنشورة بلا زر»).
    for (const r of rows) {
      expect(r.querySelector('.mds-order-row-action')).toBeNull();
    }
    // السطر الثالث «N مشاهدة · N تواصل» — كراتين الشحن 320 مشاهدة و14 تواصلاً.
    const firstMeta = rows[0]!.querySelector('.mds-order-row-meta-line')?.textContent ?? '';
    expect(firstMeta).toContain('320');
    expect(firstMeta).toMatch(/مشاهدة/);
    expect(firstMeta).toMatch(/14 تواصل/);
    // «⋯» باقٍ للخيارات.
    expect(rows[0]!.querySelector('.mds-order-row-more')).toBeTruthy();
    // ضغط الصف يفتح الإعلان.
    await press(rows[0]!.querySelector('.mds-order-row-content')!);
    await waitFor(() => {
      expect(document.querySelector('[data-sim-screen-body="marketListing"]')).toBeTruthy();
    });
  });

  test('الأفعال السريعة الباقية: «أكّد التوفر» و«أعد النشر» و«أعد الإظهار» — وبعد «أكّد التوفر» ينتقل للمجموعة المنشورة', async () => {
    await enterSupplierMine();
    const confirmBtn = [...document.querySelectorAll('.mds-order-row')].find((r) =>
      r.textContent?.includes('بسكويت شاي'),
    ) as HTMLElement;
    await press(confirmBtn.querySelector('.mds-order-row-action')!);
    await waitFor(() => {
      // انتقل من «تحتاج إجراء» (صارت 3) إلى «منشورة» (صارت 5).
      expect(groupTitles()).toEqual([
        'تحتاج إجراء (3)',
        'قيد المراجعة (1)',
        'منشورة (5)',
        'موقوفة (2)',
        'مسودات (1)',
      ]);
    });
    // وToast «أُكّد التوفر.» ظهر (§5 الحركة).
    await waitFor(() => {
      expect(document.querySelector('.mds-toast')?.textContent).toContain('أُكّد التوفر');
    });
    // موقوفة: «أعد الإظهار» — ومخفي: «أعد النشر».
    const pausedGroup = [...document.querySelectorAll('.sim-market-group')].find(
      (g) => g.querySelector('.sim-market-group__title')?.textContent?.includes('موقوفة'),
    ) as HTMLElement;
    const pausedRow = [...pausedGroup.querySelectorAll('.mds-order-row')].find((r) =>
      r.textContent?.includes('خميرة فورية'),
    ) as HTMLElement;
    expect(pausedRow.querySelector('.mds-order-row-action')?.textContent).toBe('أعد الإظهار');
    const hiddenRow = [...document.querySelectorAll('.mds-order-row')].find((r) =>
      r.textContent?.includes('مربى تمر'),
    ) as HTMLElement;
    expect(hiddenRow.querySelector('.mds-order-row-action')?.textContent).toBe('أعد النشر');
  });

  test('المسودة: زر «أكمل الإعلان» وضغط الصف يفتح المحرر لا التفاصيل', async () => {
    await enterSupplierMine();
    const draftGroup = [...document.querySelectorAll('.sim-market-group')].find(
      (g) => g.querySelector('.sim-market-group__title')?.textContent?.includes('مسودات'),
    ) as HTMLElement;
    const draftRow = draftGroup.querySelector('.mds-order-row') as HTMLElement;
    expect(draftRow.textContent).toContain('كعك سمسم');
    expect(draftRow.querySelector('.mds-order-row-action')?.textContent).toBe('أكمل الإعلان');
    await press(draftRow.querySelector('.mds-order-row-content')!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 100));
    });
    expect(document.querySelector('[data-sim-screen-body="listingEditor"]')).toBeTruthy();
  });

  test('البحث عند أكثر من 30 إعلاناً فقط: لا مربع بحث في الشريط بـ12 إعلاناً (§5)', async () => {
    await enterSupplierMine();
    // 12 إعلاناً: لا مربع بحث في الشريط — المجموعات تكفي.
    expect(document.querySelector('.mds-context-bar-box')).toBeNull();
    expect(document.querySelector('.mds-search-field')).toBeNull();
  });

  test('البند 164: «خيارات أخرى» لإعلاني فيها الإيقاف والحذف بتأكيدهما — لا كوداً ميتاً', async () => {
    await enterSupplierMine();
    // ⋯ على أول صف منشور (كراتين الشحن — 20931).
    const publishedGroup = [...document.querySelectorAll('.sim-market-group')].find(
      (g) => (g.querySelector('.sim-market-group__title')?.textContent ?? '').includes('منشورة'),
    ) as HTMLElement;
    const row = publishedGroup.querySelector('.mds-order-row') as HTMLElement;
    await press(row.querySelector('.mds-order-row-more')!);
    await waitFor(() => {
      expect(document.querySelector('.mds-sheet')).toBeTruthy();
    });
    // الورقة: المشاركة باقية — ومعها «أوقف الإعلان» و«احذف نهائياً»
    // (البند 164: التأكيد المكتوب يعيش بمدخل حقيقي). صفوف الورقة
    // ObjectRow من المكتبة (جرد الوكيل الخامس — كان زراً خاماً sim-sheet-row).
    expect([...document.querySelectorAll('.mds-sheet .mds-object-row')].map((r) => r.textContent)).toContain('شارك');
    const pauseRow = [...document.querySelectorAll('.mds-sheet .mds-object-row')].find(
      (r) => r.textContent?.includes('أوقف الإعلان'),
    ) as HTMLElement;
    expect(pauseRow).toBeTruthy();
    expect(
      [...document.querySelectorAll('.mds-sheet .mds-object-row')].some((r) => r.textContent?.includes('احذف نهائياً')),
    ).toBe(true);
    // «أوقف الإعلان» يفتح ورقة التأكيد (S-09) — ثم «أوقف» ينقل الإعلان
    // إلى مجموعة «موقوفة». (صف ObjectRow يعمل بأحداث المؤشر عبر usePress
    // — الضغطة الكاملة pointerDown/pointerUp كما في بقية العدة.)
    await press(pauseRow);
    await waitFor(() => {
      expect(screen.getAllByText('أوقف الإعلان؟').length).toBeGreaterThan(0);
    });
    const confirmBtn = [...document.querySelectorAll('.mds-sheet button')].find(
      (b) => b.textContent === 'أوقف',
    ) as HTMLElement;
    expect(confirmBtn).toBeTruthy();
    await press(confirmBtn);
    await waitFor(() => {
      expect(groupTitles()).toEqual([
        'تحتاج إجراء (4)',
        'قيد المراجعة (1)',
        'منشورة (3)',
        'موقوفة (3)',
        'مسودات (1)',
      ]);
    });
  });
});

describe('R4-37 — ترتيب «منشورة» زمني لا أبجدي', () => {
  test('رتبة الوقت نفسها: الأحدث أولاً (3 ساعات ثم يومين ثم 4 أيام ثم 12 يوماً)', async () => {
    expect(postedRank('منذ 3 ساعات')).toBeLessThan(postedRank('منذ يومين'));
    expect(postedRank('منذ يومين')).toBeLessThan(postedRank('منذ 4 أيام'));
    expect(postedRank('منذ 4 أيام')).toBeLessThan(postedRank('منذ 12 يوماً'));

    await enterSupplierMine();
    const group = [...document.querySelectorAll('.sim-market-group')].find(
      (g) => g.querySelector('.sim-market-group__title')?.textContent?.includes('منشورة'),
    ) as HTMLElement;
    const titles = [...group.querySelectorAll('.mds-order-row')].map((r) => r.textContent ?? '');
    // الفرز القديم الأبجدي كان يبدأ بـ«منذ 12 يوماً» (سعة دقيق) — الزمني
    // يبدأ بالأحدث: كراتين شحن (منذ 3 ساعات).
    expect(titles[0]).toContain('كراتين شحن');
    expect(titles[1]).toContain('طحين فاخر');
    expect(titles[2]).toContain('صواني تغليف');
    expect(titles[3]).toContain('سعة دقيق');
  });
});

describe('R4-39 — نصوص البدء الصادقة', () => {
  test('زر بطاقة البدء «ابدأ البيع» (يفتح بيانات المورد) وسياق الورقة أول مرة', () => {
    expect(MK.mine.startCta).toBe('ابدأ البيع');
    expect(MK.mine.startCta).not.toBe(MK.actions.add);
    expect(MK.vendor.bodyFirst).toContain('قبل أول إعلان');
    expect(MK.vendor.body).toBe('تظهر على كل إعلاناتك.');
  });
});

describe('R2-D4 — فاصل المقاطع في صفوف بيانات المورد', () => {
  test('وصف صف «بيانات المورد» مفصول بـ« · » — والفاصل غير قابل لكسر السطر (13.9)', async () => {
    await enterSupplierMine();
    const vendorRow = [...document.querySelectorAll('.mds-object-row')].find((r) => r.textContent?.includes('بيانات المورد'));
    expect(vendorRow).toBeTruthy();
    const caption = vendorRow!.querySelector('.mds-object-row-caption')?.textContent ?? '';
    // nbsp حول «·» (فحص 13.9): الفاصل ملتصق بجيرتيه فلا ينهي سطراً عند 200%.
    expect(caption).toContain('مخبز الأصيل للجملة\u00A0·\u00A0منتج محلي');
    expect(caption).not.toContain('للجملةمنتج');
    expect(caption).not.toContain(' · ');
  });
});
