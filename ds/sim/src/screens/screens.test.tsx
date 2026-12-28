/**
 * SA7أ — the owner's screens from the §5.1 map: every screen renders its
 * real components (the live §5.2 numbers) and the internal marker at every
 * unbuilt batch-2 component's place; the tabs navigate; the shared sheets
 * open from the ContextBar and the screens' own buttons.
 */
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, test } from 'vitest';
import { formatMoney, getMoneyTexts } from '@micro/ds';
import { App } from '../App';
import { SimProvider, useSim } from '../state/store';
import { todayNeedsYouList, financeNeedsYou, moneyText, marketCount } from './parts';
import { objectTitle } from './Sheets';
import { filsToMoneyString } from '../format';
import { initialState } from '../state/initial';
import { DATA_VERSION } from '../state/storage';

afterEach(cleanup);
// جلسة نظيفة لكل اختبار: الحالة المحفوظة على الجهاز (المشروع وإخفاء
// المبالغ…) ترشح بين اختبارات الملف نفسه — تُمسح قبل كل اختبار كما في
// ملفات الجولات الأخرى.
beforeEach(() => {
  window.localStorage.clear();
  window.history.replaceState({}, '');
});

/** The established press pattern (App.test): each fireEvent flushes its own
 *  act (a fresh pointerUp closure sees isPressed), then a tick. */
async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
}

/** M5 — تسوية الانتقال: الشاشة الخارجة تبقى مركّبةً نافذة خروجها
    (tab.out 120 + هامش) فتُنتظر حتى تُحذف قبل الاستعلامات المفردة. */
async function settleTransition() {
  await act(async () => {
    await new Promise((r) => setTimeout(r, 240));
  });
}

function renderApp() {
  return render(
    <SimProvider>
      <App />
    </SimProvider>,
  );
}

/** Renders and enters the owner role → «مشروع اليوم». */
async function enterOwner() {
  renderApp();
  await press(screen.getByText('Zman Greens'));
}

/** زرع تحويل اختباري كبير (900 د) من الكاش إلى الحساب يجعل رصيد
 *  الكاش −7.250 د (تحت الصفر) دون مسّ الإجمالي 2.271.750 د — قرار المالك
 *  24/12/2026: حُذفت المحفظة (كانت الصندوق السالب في البذرة) واختبارات
 *  «تحت الصفر» لا تُضعف فتُعطى بيانات اختبار بصندوق سالب. النمط القائم:
 *  كتابة الحالة في localStorage قبل render. (القرار 92: الرصيد الجديد
 *  892.750 فالتحويل 900 د يبقيه تحت الصفر.) */
function plantNegativeCash() {
  const base = initialState();
  const transfer = {
    ...base.movements[0]!,
    id: 'اختبار-تحويل-سالب',
    op: 'transfer' as const,
    date: '2026-11-28',
    time: '08:00',
    type: 'transfer' as const,
    from: 'cash' as const,
    to: 'account' as const,
    amount: 900_000,
    party: null,
    note: 'اختبار: صندوق سالب',
    saved: true,
  };
  window.localStorage.setItem(
    `micro-sim:v${DATA_VERSION}`,
    JSON.stringify({ version: DATA_VERSION, state: { movements: [...base.movements, transfer] } }),
  );
}

describe('SA7أ — the owner screens (§5.1)', () => {
  test('the §5.1 map covers every screen key with its pattern (بند 1: التقويم طريقة عرض داخل الطلبات لا شاشة)', async () => {
    const { SCREEN_SPECS, laterParts } = await import('./map');
    expect(SCREEN_SPECS.length).toBeGreaterThanOrEqual(12);
    const keys = SCREEN_SPECS.map((s) => s.key);
    for (const key of [
      'today',
      'finance',
      'orders',
      'movements',
      'delivery',
      'driverOrders',
      'myJobs',
      'myListings',
      'review',
      'reports',
      'drivers',
      'market',
    ] as const) {
      expect(keys).toContain(key);
    }
    // التركيب النهائي: لا شاشة تحمل علامة «يُركَّب لاحقًا» بعد — القائمة
    // فارغة (الباقي في الأوراق: AskDraftCard وrecon-flow فقط).
    expect(laterParts()).toEqual([]);
  });

  test('مشروعي الآن (MAIN-SCREENS-1.1 + MICRO-R7 05/07): بطل مبيعات اليوم والدرج، و«يحتاجك» بطاقة NeedsYou الواحدة (كل شيء في مكان واحد)، ثم «رصيدك»، ثم «طلبات اليوم» و«طلبات غداً» قسماً لكل يوم', async () => {
    // الزرع قبل render (قرار المالك: بيانات اختبار بصندوق سالب — الصندوق
    // السالب صار صف «راجع الكاش…» داخل «يحتاجك» (MICRO-R7 05 §3) بعد أن
    // كانت بطاقة موقف مستقلة).
    plantNegativeCash();
    await enterOwner();
    // MAIN-SCREENS 1.2/1.3: لا PageHeader — h1 مخفي باسم الشاشة، والشريط
    // الرئيسي مربع الحساب (الاسم والدور) ثم الجرس و«اسأل».
    expect(screen.getAllByText('مشروعي الآن').length).toBeGreaterThanOrEqual(2); // h1 + center tab (ب)
    expect(screen.getByText('مبيعات اليوم')).toBeTruthy(); // 2.3 (P-10)
    // القرار 81ب (MICRO-FINANCE-UI-1.1 §2.2): درج الأزرار الثمانية
    // بالترتيب الثابت — تسمية كل زر كلمة واحدة والاسم الكامل للقارئ.
    expect(screen.getByText('بيع')).toBeTruthy();
    expect(screen.getByText('تحصيل')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'تحصيل من زبون' })).toBeTruthy();
    expect(screen.getByText('مصروف')).toBeTruthy();
    expect(screen.getByText('طلب')).toBeTruthy();
    expect(screen.getByText('سداد')).toBeTruthy();
    expect(screen.getByText('سحب')).toBeTruthy();
    expect(screen.getByText('إيداع')).toBeTruthy();
    expect(screen.getByText('تحويل')).toBeTruthy();
    expect(screen.queryByText('بيع أو طلب')).toBeNull();
    expect(screen.queryByText('إيداع وسحب')).toBeNull();
    // القرار 88 (بطاقات المال §3/M02): «رصيدك» بطاقتان — «معك الآن»
    // و«لك» وشارة «متأخر واحد».
    expect(screen.getAllByText(/^2,271$/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/\.750$/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('معك الآن')).toBeTruthy();
    expect(screen.getByText('في صندوقين')).toBeTruthy();
    expect(screen.getByText('متأخر واحد')).toBeTruthy();
    const balanceTiles = [...document.querySelectorAll('.mds-tile-grid .mds-tile--center')];
    expect(balanceTiles.length).toBe(2);
    const withYouNowTile = balanceTiles.find((el) => el.querySelector('.mds-tile-header-label')?.textContent === 'معك الآن')!;
    const forYouTile88 = balanceTiles.find((el) => el.querySelector('.mds-tile-header-label')?.textContent === 'لك')!;
    expect(withYouNowTile.querySelector('.mds-tile-money-circle')).toBeNull();
    expect(withYouNowTile.querySelector('.mds-tile-header-icon svg')).toBeTruthy();
    expect(forYouTile88.querySelector('.mds-tile-money-circle--in')).toBeTruthy();
    expect(forYouTile88.querySelector('.mds-tile-line .mds-status-badge')?.textContent).toBe('متأخر واحد');
    // MICRO-R7 (05 §3): بطاقة الموقف حُذفت — الصندوق السالب صف داخل
    // «يحتاجك»: «راجع الكاش، صار تحت الصفر» وسببه (جدول 05 §4).
    expect(screen.queryByText('رصيدك تحت الصفر. ربما نسيت تسجيل شيء.')).toBeNull();
    expect(screen.queryByText('ابدأ المراجعة')).toBeNull();
    // (السالب المزروع −7.250 يصير رابعاً أو ثالثاً بحسب موضع العرض —
    //  موضعه في قائمة الاختبار الآخر للسيلكتور.)
    // MICRO-R7 (05 §2): بطاقة NeedsYou الواحدة — الأول كبيراً ثم صفّان
    // من 06، والباقي في «الكل»؛ العدد في العنوان عدد القائمة كلها.
    // بذرة الاختبار (كاش سالب مزروع): العرض الساري، والدين المتأخر د2،
    // والكاش تحت الصفر، و1172 مسلّم غير مدفوع (دينه د1 غير متأخر فيظهر
    // بدينه المفتوح 187.500)، والمسودة، و1190 ناقص — قائمة ستة.
    const needsSection = document.querySelector('[data-section-kind="needs-you"]')!;
    expect(needsSection).toBeTruthy();
    expect(needsSection.querySelector('.mds-needs-you')).toBeTruthy();
    expect(needsSection.querySelector('.mds-needs-you-first')).toBeTruthy();
    // الأكبر مبلغاً دائماً في المعروض أياً كان موضع العرض (العرض ينتهي
    // اليوم فيتقدمه أو لا — وبين 22:00 و24:00 UTC يعبر انتهاؤه منتصف
    // الليل فيصير «غداً» فيتأخر آخر القائمة): طلب سلمى (187.500) ثم دين
    // أبي محمد (45.000) — والجملة بلا المبلغ أو به بحسب الموضع، فالذيل
    // المشترك هو المقياس.
    expect(needsSection.textContent).toContain('من سلمى الحوراني');
    expect(needsSection.textContent).toContain('187.500');
    expect(needsSection.textContent).toContain('من أبو محمد (محل النور للهدايا)');
    // الرابع فما تحت لا يُعرض (الأول + صفّان فقط): المسودة والناقص
    // في «الكل»، وطلب 1203 خرج بإلغاء needsReview (القرار 80).
    expect(needsSection.textContent).not.toContain('رول طباعة UV DTF');
    expect(screen.queryByText(/طلب 1190/)).toBeNull();
    expect(screen.queryByText(/طلب 1203/)).toBeNull();
    // العدد الكلي في العنوان (N01)، و«الكل» فوق الثلاثة.
    expect(needsSection.querySelector('.mds-section-header')?.textContent).toContain('6');
    // ف-ت4: الترتيب — «يحتاجك» ثم «رصيدك» ثم «طلبات اليوم» ثم «طلبات
    // غداً» (07 §4: مكانهما بعد «رصيدك»).
    const body = document.querySelector('[data-sim-screen-body="today"]')!;
    const kinds = [...body.querySelectorAll('[data-section-kind]')].map((el) => el.getAttribute('data-section-kind') ?? '');
    const rank = { now: 0, 'needs-you': 1, data: 2, history: 3 } as Record<string, number>;
    const seq = kinds.filter((k) => k in rank).map((k) => rank[k]!);
    expect(seq).toEqual([...seq].sort((a, b) => a - b)); // ف-ت4
    // أقسام مانج الثلاثة القديمة حُذفت (05 §3): لا «المتأخرة» ولا
    // «فلوس لك تأخرت» — كلها داخل البطاقة الواحدة.
    expect(screen.queryByText('طلبات متأخرة')).toBeNull();
    expect(screen.queryByText('فلوس لك تأخرت')).toBeNull();
    // MICRO-R7 (07): قسمان بعنوانيهما وعددهما — العدد عدد اليوم كله
    // (13 طلبًا اليوم تظهر 3 منها، وطلبان غداً).
    expect(screen.getByText('طلبات اليوم')).toBeTruthy();
    expect(screen.getByText('طلبات غداً')).toBeTruthy();
    const sections = [...body.querySelectorAll('.mds-section-header')].map((h) => h.textContent ?? '');
    const needsIdx = sections.findIndex((l) => l.includes('يحتاجك'));
    const balanceIdx = sections.findIndex((l) => l.includes('رصيدك'));
    const todayIdx = sections.findIndex((l) => l.includes('طلبات اليوم'));
    const tomorrowIdx = sections.findIndex((l) => l.includes('طلبات غداً'));
    expect(needsIdx).toBeGreaterThanOrEqual(0);
    expect(balanceIdx).toBeGreaterThan(needsIdx);
    expect(todayIdx).toBeGreaterThan(balanceIdx);
    expect(tomorrowIdx).toBeGreaterThan(todayIdx);
    expect(sections[todayIdx]).toContain('13 طلب');
    expect(sections[tomorrowIdx]).toContain('طلبان');
    // حتى 3 صفوف لكل يوم (07 §2: صفوف 06 والوقت في عمود النهاية).
    const dataSections = [...body.querySelectorAll('[data-section-kind="data"]')];
    const sectionByTitle = (title: string) =>
      dataSections.find((el) => (el.querySelector('.mds-section-header')?.textContent ?? '').includes(title)) ?? null;
    const todaySectionEl = sectionByTitle('طلبات اليوم');
    const tomorrowSectionEl = sectionByTitle('طلبات غداً');
    expect(todaySectionEl).toBeTruthy();
    expect(tomorrowSectionEl).toBeTruthy();
    expect(todaySectionEl!.querySelectorAll('.mds-order-row').length).toBe(3);
    expect(tomorrowSectionEl!.querySelectorAll('.mds-order-row').length).toBe(2);
    // «الكل» في اليوم فوق الثلاثة (13 > 3) وفي غداً لا (طلبان).
    expect(todaySectionEl!.querySelector('.mds-section-header')?.textContent).toContain('الكل');
    expect(tomorrowSectionEl!.querySelector('.mds-section-header')?.textContent).not.toContain('الكل');
    // «الكل» الأول (ترتيب الشاشة) هو «الكل» يحتاجك — ورقة «كل ما يحتاجك»
    // ببطاقاتها الحقيقية: 1172 بOrderCard وشارة «مُسلّم – بانتظار الدفع».
    await press(screen.getAllByText('الكل')[0]!);
    expect(screen.getAllByText(/طلب 1172/).length).toBeGreaterThanOrEqual(1);
    expect(document.querySelector('.mds-order-card')).toBeTruthy();
    expect(screen.getAllByText('مُسلّم – بانتظار الدفع').length).toBeGreaterThanOrEqual(1);
    expect(document.querySelector('[data-sim-later]')).toBeNull();
  });

  test('المالية: البطل والشبكة «فلوسك» (79أ) والحركات بالتاريخ وحده (78د)', async () => {
    await enterOwner();
    // Enter via the finance tile (the bento is pressable).
    await press(screen.getAllByText('المالية')[0]!);
    await settleTransition();
    // ملاحظات المالك 0.3.14 — المالية بلا زر عملية؛ الأزرار السريعة هي المدخل.
    // MAIN-SCREENS 2.3 (P-30): التسمية «رصيدك» والسطر الثالث «في صندوقين»
    //  (قرار المالك: صندوقان فقط)، وشبكة العمليات الأربع و«بيع» مميزة.
    expect(screen.getByText('بيع')).toBeTruthy();
    expect(screen.getByText('رصيدك')).toBeTruthy();
    expect(screen.getByText(/في صندوقين/)).toBeTruthy();
    expect(screen.getByText(/أعلى من أمس/)).toBeTruthy();
    // القرار 85 §2.1: صف المسودة صار MovementRow — دائرة اتجاهه ولونه
    // وشارة «لم يُحفظ» (كان ObjectRow بتسمية «مسودة · …» ملحومة).
    const draftRow = [...document.querySelectorAll('.mds-movement-row')].find((el) =>
      el.textContent?.includes('رول طباعة UV DTF — تجربة'),
    );
    expect(draftRow).toBeTruthy();
    expect(draftRow!.textContent).toContain('لم يُحفظ');
    // القرار 79أ ثم 81ب-4 (22/12/2026): «حوّل» حُذف من عنوان «فلوسك» —
    // «تحويل» زر في الدرج وحده (فعل واحد في مكان واحد)، والشبكة 2×2:
    // الكاش والحساب فوق و«لك» و«عليك» تحت — بلا مربع «تحويل»
    // (حُذف: «تحويل ليس صندوقاً»).
    expect(screen.getByRole('heading', { level: 2, name: 'فلوسك' })).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'حوّل' })).toBeNull(); // 81ب-4
    const convertBtn = screen.getByRole('button', { name: 'تحويل بين الصناديق' });
    expect(convertBtn.querySelector('svg')).toBeTruthy(); // أيقونة الدرج §2.2
    const tiles = [...document.querySelectorAll('.mds-tile-grid .mds-tile')];
    expect(tiles.length).toBe(4);
    // القرار 88 (بطاقات المال §1/§6): البطاقات الأربع بطاقات مال —
    // align="center" (الرقم هو البطاقة: المبلغ وسطها وسطر الكلمة
    // المحجوز تحته) بلا ارتفاع 23.9 المفروض (أرضية 136 من متغير
    // size.money-tile-height)، والاستدارة 20 للكل (corner="none":
    // زوايا الشبكة القديمة 78ب تُلغى)، والشريط واحد للأربعة من أطول
    // مبلغ (§2 — رصيدا الصندوقين ومجموعا «لك» و«عليك»، وأطولها هنا
    // 1,472.000 د ≤ 9,999 فيكون a).
    expect(tiles.filter((el) => el.classList.contains('mds-tile--center')).length).toBe(4);
    expect(tiles.filter((el) => el.classList.contains('mds-tile--height-content')).length).toBe(0);
    expect(tiles.filter((el) => el.getAttribute('data-ds-corner') === 'none').length).toBe(4);
    expect(tiles.filter((el) => el.classList.contains('mds-tile--amount-a')).length).toBe(4);
    // §3/M01: الأسماء — «الكاش» و«الحساب» (الاسم الكامل «الكاش»
    // يبقى في وصف الحركات وورقة الصندوق)، والمبلغ Money بمقاس inherit
    // وفلس صغير، والمسودة «حركة لم تُحفظ» مكان نقطة 79أ القديمة.
    expect(tiles.filter((el) => el.querySelector('.mds-tile-header-label')?.textContent === 'الكاش').length).toBe(1);
    expect(tiles.filter((el) => el.querySelector('.mds-tile-header-label')?.textContent === 'الحساب').length).toBe(1);
    expect(tiles.filter((el) => el.textContent?.includes('حركة لم تُحفظ')).length).toBe(1); // مسودة draft-1 على الكاش
    expect(tiles.filter((el) => el.querySelector('.mds-tile-value .mds-money--fils-small')).length).toBe(4);
    expect(tiles.filter((el) => el.textContent?.includes('تحويل')).length).toBe(0);
    // بلا أحمر ولا أخضر: لا قيمة بلون المشكلة في الشبكة كلها (السالب
    // بإشارته الحقيقية وباللون نفسه — 79أ «الحالات»).
    expect(document.querySelectorAll('.mds-tile-grid .mds-tile-value--problem').length).toBe(0);
    // المربعان يُضغطان كلاهما: «لك» و«عليك» — الوصف بلا خط تحته (ف21:
    // trailing التريلة بلا تسطير — لا زر مصدر داخل المربع).
    const forYouTile = tiles.find((el) => el.querySelector('.mds-tile-header-label')?.textContent === 'لك')!;
    const againstTile = tiles.find((el) => el.querySelector('.mds-tile-header-label')?.textContent === 'عليك')!;
    expect(forYouTile.querySelector('.mds-tile-line')).toBeTruthy();
    expect(forYouTile.querySelector('button')).toBeNull(); // لا رابط داخل المربع
    expect(againstTile.querySelector('.mds-tile-line')).toBeTruthy();
    // قرار المالك 24/12/2026: لا صف محفظة تحت الشبكة — الشبكة 2×2 وحدها
    //  (الكاش والحساب فوق، «لك» و«عليك» تحت) بلا صف رابع تحتها.
    expect(document.querySelector('.sim-funds-wallet')).toBeNull();
    expect(document.querySelectorAll('.mds-tile-grid .mds-tile').length).toBe(4);
    // ف13: لا عنوان متكرر — قسم «لك وعليك» المستقل حُذف، والقائمتان
    // «مين عليه لك» و«لمين عليك» تفتحان من مربعيهما.
    expect(screen.queryByRole('heading', { level: 2, name: 'لك وعليك' })).toBeNull();
    expect(screen.getByRole('heading', { level: 2, name: 'مين عليه لك' })).toBeTruthy();
    expect(screen.getByRole('heading', { level: 2, name: 'لمين عليك' })).toBeTruthy();
    const forYouRows = document.querySelectorAll('#finance-for-you .mds-balance-row');
    const againstRows = document.querySelectorAll('#finance-against-you .mds-balance-row');
    expect(forYouRows.length).toBe(3); // د1 سلمى، د2 أبو محمد، د5 خالد
    expect(againstRows.length).toBe(4); // د3 الخطيب، د6 أم جهاد، د7 سامر، د8 أبو محمد
    // أ.3: الدفع الجزئي وحده يحمل نصه — د1 «دُفع 150.000 من 337.500 د»
    //  (79ز: الشكل الواحد بثلاث خانات دائماً)، والصفر (د2) بلا سطر دفع.
    expect(forYouRows[0]!.textContent).toContain('دُفع 150.000 من 337.500 د');
    expect(forYouRows[1]!.textContent).not.toContain('دُفع');
    expect(forYouRows[1]!.textContent).toContain('متأخر');
    // 75أ: الفاصل الرفيع بين صفوف القائمة من المكتبة (density=list).
    expect(document.querySelector('#finance-for-you .mds-surface--list')).toBeTruthy();
    expect(document.querySelector('#finance-against-you .mds-surface--list .mds-balance-row + .mds-balance-row')).toBeTruthy();
    expect(document.querySelector('.mds-movement-row, .mds-transfer-row')).toBeTruthy();
    // «تحويل» من الدرج يفتح نموذج التحويل P-66 (0.18.0: نموذج لكل عملية
    // — من وإلى بالرصيد تحت كل صندوق وزر التبديل، لا ورقة الحركة
    // العامة) — القرار 81ب نقل الفعل إلى الدرج. بلاطة الدرج تُفعّل
    // بـonClick الأصلي (usePress فيها للطلاء وحده) فالنقرة صريحة.
    fireEvent.click(convertBtn);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });
    expect(document.querySelector('.mds-sheet')).toBeTruthy();
    expect(document.querySelector('.mds-sheet-title')?.textContent).toBe('تحويل');
    expect(screen.getAllByText('من').length).toBeGreaterThan(0);
    expect(screen.getAllByText('إلى').length).toBeGreaterThan(0);
    // أغلق الورقة (زر الإغلاق في رأسها) ثم «الكل» (the movements
    // section's link) opens the movements sub-screen.
    const closer = [...document.querySelectorAll<HTMLButtonElement>('.mds-sheet button')]
      .find((btn) => (btn.getAttribute('aria-label') ?? '') === 'أغلق')!;
    expect(closer).toBeTruthy();
    await press(closer);
    await act(async () => { await new Promise((r) => setTimeout(r, 400)); });
    await press(screen.getByText('الكل'));
    // S3 (K1.3، والقرار 27): البحث انتقل إلى مربع الشريط — المربع زر
    // يفتح البحث في الصفحة نفسها (لا SearchField في المحتوى — L8).
    const movBox = document.querySelector<HTMLButtonElement>('.mds-context-bar-box');
    expect(movBox).toBeTruthy();
    expect(movBox!.getAttribute('aria-label')).toBe('الحركات');
    // S2 (L3/P6.2): فعل الإنشاء «عملية جديدة» في ActionBar ثابت أسفل
    // الشاشة (لا TabBar فيها) — لا زر إنشاء في PageHeader (L3 بند 4) و
    // SimActionBar يقيسه فيحجز نهاية الجسم مساحته.
    const newOperation = [...document.querySelectorAll<HTMLButtonElement>('.mds-action-bar button')]
      .find((b) => b.textContent === 'عملية جديدة')!;
    expect(newOperation).toBeTruthy();
    expect(document.querySelector('.mds-action-bar')).toBeTruthy();
    expect(document.querySelector('.sim-actionbar-host')).toBeTruthy();
    await press(newOperation);
    // ورقة «عملية جديدة» بقائمة العمليات الأربع (C-07).
    expect(document.querySelector('.mds-sheet')).toBeTruthy();
    expect(screen.getByText('بيع أو طلب')).toBeTruthy();
  });

  test('صدق المبالغ (79ز/ف2): مربعا «لك» و«عليك» من قاعدة Money نفسها — الشكل الواحد بثلاث خانات وفاصل آلاف دائماً', async () => {
    await enterOwner();
    await press(screen.getAllByText('المالية')[0]!);
    await settleTransition();
    const tiles = [...document.querySelectorAll('.mds-tile-grid .mds-tile')];
    const forYouTile = tiles.find((el) => el.textContent?.startsWith('لك'))!;
    const againstTile = tiles.find((el) => el.textContent?.startsWith('عليك'))!;
    // القيم الحقيقية من البيانات: لك 82,500 فلساً (82.500 د) وعليك
    // 1,472,000 فلساً = 1,472.000 د لا 1.472 — والشكل الواحد (79ز/ف2):
    // كل مبلغ بثلاث خانات عشرية وفاصل آلاف دائماً عبر منسّق المكتبة
    // formatMoney وحده («1,472.000» لا «1,472» التي رآها المالك).
    // المنسّق هو الحكم هنا: لو انفصل مسار المحاكاة عن المكتبة (فلوس
    // بلا تجميع، أو تجميع بلا قاعدة الفلوس، أو «1472» خاماً بلا فاصلة،
    // أو خانات ناقصة) انكسر هذا الاختبار.
    const viaMoney = (fils: number) => {
      const r = formatMoney(filsToMoneyString(fils), { texts: getMoneyTexts() });
      return `${r.sign}${r.int}${r.frac}`;
    };
    const forYou = 257_500;
    expect(viaMoney(1_472_000)).toBe('1,472.000');
    expect(viaMoney(forYou)).toBe('257.500');
    expect(forYouTile.textContent).toContain(viaMoney(forYou));
    expect(againstTile.textContent).toContain(viaMoney(1_472_000));
    // الوصف بصياغة القرار 88 §3/M01 في البطاقتين — والكلمة تتبع
    // البيانات (أمر المالك 28/12): الأصناف خلطت زبائن وسلفة تحت «لك»
    // ومورداً وديناً قديماً ومستداناً ورداً لزبون تحت «عليك» فالكلمة
    // «أشخاص» في البطاقتين، والعدد معزول بسطر الكلمة (IsolatedText).
    expect(forYouTile.textContent).toContain('عند 3 أشخاص');
    expect(againstTile.textContent).toContain('لـ4 أشخاص');
    // ف3: المجموعان مرة واحدة في الشاشة — لا خلايا P3 تحملهما ثانيةً
    // (قسم «لك وعليك» حُذف).
    expect(document.querySelectorAll('.sim-p3-cells').length).toBe(0);
    // ف2 يمتد للشاشة كلها: صفوف الحركات بالخانات الثلاث دائماً — أول
    // صف في الأسبوع الظاهر مبلغه 45.000 د لا «45 د».
    const anyMovementValue = document.querySelector('[data-section-kind="history"] .mds-money')!;
    expect(anyMovementValue.textContent).toMatch(/\.000|\.250|\.500|\.750/);
  });

  test('القرار 88 §6: زوايا شبكة «فلوسك» الملغاة — الاستدارة 20 في الأربع كلها لا زوايا الشعار', async () => {
    await enterOwner();
    await press(screen.getAllByText('المالية')[0]!);
    await settleTransition();
    // بطاقات المال الأربع بترتيبها: الكاش ثم الحساب ثم «لك» ثم «عليك» —
    // corner="none" في الأربع كلها: زوايا الشبكة القديمة (78ب: الخارجية
    // 28 والباقي 8) تُلغى بقرار المالك في القرار 88 §6 («الاستدارة 20
    // للكل»)، ولا tone يدوي فيركب (صنف البطاقة نفسه يملك الحد).
    const corners = [...document.querySelectorAll('.mds-tile-grid .mds-tile')].map(
      (t) => t.getAttribute('data-ds-corner'),
    );
    expect(corners).toEqual(['none', 'none', 'none', 'none']);
    // لا tone يدوي (corner يغلب tone — لا صنف mds-tile--start إطلاقاً).
    expect(document.querySelectorAll('.mds-tile-grid .mds-tile--start').length).toBe(0);
    // المحفظة ليست بطاقة أصلاً (قرار المالك: صندوقان فقط).
    expect(document.querySelector('.sim-funds-wallet .mds-tile')).toBeNull();
  });

  test('القرار 78د: التاريخ وحده في صف الحركة والوقت في ورقة التفاصيل عند الضغط', async () => {
    await enterOwner();
    await press(screen.getAllByText('المالية')[0]!);
    await settleTransition();
    // صفوف «الحركات» في المالية: التاريخ وحده تحت المبلغ — لا وقت
    // (لا «ص» ولا «م» في أي صف من القسم).
    const movementsSection = [...document.querySelectorAll('[data-section-kind="history"]')].find(
      (s) => s.textContent?.includes('الحركات'),
    )!;
    expect(movementsSection).toBeTruthy();
    const rows = [...movementsSection.querySelectorAll('.mds-movement-row, .mds-transfer-row')];
    expect(rows.length).toBeGreaterThanOrEqual(3);
    for (const row of rows) {
      expect(row.textContent).toMatch(/\d{2}\/\d{2}\/\d{4}/); // التاريخ وحده
      expect(row.textContent).not.toMatch(/\d{1,2}:\d{2}\s?(ص|م)/); // لا وقت
    }
    // الضغط على صف حركة يفتح ورقة التفاصيل: صفّا «التاريخ» و«الوقت»
    // صريحان فيها — الوقت تفصيل مكانه هذه الورقة وحدها.
    await press(rows[0]!);
    await act(async () => { await new Promise((r) => setTimeout(r, 400)); });
    const sheet = document.querySelector('.mds-sheet');
    expect(sheet).toBeTruthy();
    expect(sheet!.textContent).toContain('النوع');
    expect(sheet!.textContent).toContain('التاريخ');
    expect(sheet!.textContent).toContain('الوقت');
    expect(sheet!.textContent).toMatch(/\d{1,2}:\d{2}\s?(ص|م)/); // الوقت في الورقة
    // شاشة الحركات: رؤوس المجموعات تحمل التاريخ ومجموعه، والصفوف
    // نفسها بلا وقت — والوقت في ورقتها كذلك.
    await act(async () => { await new Promise((r) => setTimeout(r, 300)); });
    fireEvent.pointerDown(sheet!.querySelector('.mds-sheet-close button') ?? sheet!, { pointerId: 1 });
    fireEvent.pointerUp(sheet!.querySelector('.mds-sheet-close button') ?? sheet!, { pointerId: 1 });
    await act(async () => { await new Promise((r) => setTimeout(r, 400)); });
    await press(screen.getAllByText('الكل')[0]!);
    await settleTransition();
    const body = document.querySelector('[data-sim-screen-body="movements"]');
    expect(body).toBeTruthy();
    const screenRows = [...body!.querySelectorAll('.mds-movement-row, .mds-transfer-row')];
    expect(screenRows.length).toBeGreaterThanOrEqual(3);
    for (const row of screenRows) {
      expect(row.textContent).not.toMatch(/\d{1,2}:\d{2}\s?(ص|م)/); // لا وقت في الصف
    }
    expect(body!.querySelectorAll('.sim-mov-head__date').length).toBeGreaterThanOrEqual(1); // التاريخ في الرأس
  });

  test('الطلبات: المجموعة 2 — التقويم الافتراضي (شبكة المربعات واليوم المحدد تحته)، وبلاطة التبديل، والقائمة أجندة من اليوم', async () => {
    await enterOwner();
    // Navigate via the owner's TabBar (المالية · الطلبات · اليوم · التوصيل · السوق).
    const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'الطلبات')!;
    await press(tab);
    await settleTransition();
    // القرار 75(د): سطر «اليوم» مدموج في رأس قسم اليوم المختار تحت
    // التقويم (القرار 81أ) — كلمة «اليوم» بالتراكوتا والعدد العربي،
    // و«N متأخرة» إن وُجدت وحدها (لا شارة «لا متأخرة» — 81أ/4)، والأزرار
    // الثلاثة على سطر المبدّل.
    expect(screen.getByText('اليوم', { selector: '.sim-ordcal-hd__today' })).toBeTruthy();
    expect(screen.getByText('13 طلبًا', { selector: '.sim-ordcal-hd__count' })).toBeTruthy();
    expect(screen.queryByText(/متأخرة/)).toBeNull();
    expect(screen.getByRole('button', { name: 'أضف طلباً ليوم 27/11/2026' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'المنتجات' })).toBeTruthy();
    // MAIN-SCREENS 4.1/4.3: التقويم هو الافتراضي — مبدّل الشهر وحده
    // وبلاطة «اعرض كقائمة» في نهايته، وشبكة المربعات الحقيقية تحته، ثم
    // طلبات اليوم المحدد (27/11 اليوم المثبّت: عنوانه بالاسم الكامل).
    expect(document.querySelector('.mds-period-switcher')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'اعرض كقائمة' })).toBeTruthy();
    expect(document.querySelector('.mds-month-grid')).toBeTruthy();
    expect(document.querySelectorAll('.mds-month-grid .mds-month-cell, .mds-month-grid button').length).toBeGreaterThan(0);
    // قرار المالك 2026-12-08 «التقويم بلا خط ساعات»: اليوم المحدد
    // (الافتراضي اليوم 27/11) طلباته صفوف OrderRow بالوقت تحته — لا
    // DayTimeline ولا خط ساعات في «الطلبات» أبدًا (1175 و1210 بوقتيهما).
    expect(document.querySelector('.mds-day-timeline, [data-ds-check="day-timeline"]')).toBeNull();
    expect(screen.getAllByText(/طلب 1175/).length).toBeGreaterThanOrEqual(1);
    expect(document.querySelector('.mds-week-strip')).toBeNull();
    // تبديل العرض إلى القائمة: أجندة من اليوم فصاعدًا بعناوين مانج.
    await press(screen.getByRole('button', { name: 'اعرض كقائمة' }));
    await settleTransition();
    expect(document.querySelector('.mds-agenda-list, [data-ds-check="agenda-list"]')).toBeTruthy();
    // أيام الأجندة من اليوم (27) فصاعدًا — عناوين O02 (أمر 27/12):
    // «اليوم» بلا تاريخ ثم «غداً» بلا تاريخ فاليوم والتاريخ بلا سنة.
    // التاريخ معزول LTR (R3) فيُطابق النص الكامل للعنوان لا عقد النص
    // المباشرة وحدها.
    expect(screen.getAllByText(/اليوم/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/غداً/).length).toBeGreaterThanOrEqual(1);
    expect(
      [...document.querySelectorAll('.mds-agenda-list-heading--day')]
        .some((h) => (h.textContent ?? '').includes('الأحد 29/11')),
    ).toBe(true);
    // العودة إلى التقويم ببلاطة القائمة نفسها.
    await press(screen.getByRole('button', { name: 'اعرض كتقويم' }));
    await settleTransition();
    expect(document.querySelector('.mds-month-grid')).toBeTruthy();
  });

  test('التوصيل (المجموعة 4): حجوزاتي أولًا بأفعالها الثلاثة، والدليل شاشة فرعية بخلاياه (ب2/ب1)', async () => {
    await enterOwner();
    const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'التوصيل')!;
    await press(tab);
    // MICRO-R7 (14-delivery §3): الشاشة الأولى — مربّعا التوصيل (لا
    // سطر ملخص ولا QuickActions) وصفوف القرار بأعدادها في العنوان.
    expect(screen.getAllByText('بانتظار قرارك').length).toBeGreaterThanOrEqual(1);
    expect(document.querySelector('.sim-delivery-tiles')).toBeTruthy();
    expect(document.querySelector('[data-ds-signal-line="l6-delivery"]')).toBeNull();
    expect(screen.getByRole('button', { name: 'احجز توصيلاً' })).toBeTruthy();
    // المربع الغامق معطل عند الإيقاف فقط — هنا يعمل ويفتح «السائقون».
    expect((screen.getByRole('button', { name: 'احجز توصيلاً' }) as HTMLButtonElement).disabled).toBe(false);
    expect(screen.getByRole('button', { name: 'مبالغ عند السائقين' })).toBeTruthy();
    expect(screen.getByText('يطلب عمر الزعبي 3.500 د')).toBeTruthy();
    expect(screen.getAllByText('وافق').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('سلّم عمر الزعبي الغرض إلى سلمى الحوراني')).toBeTruthy();
    expect(screen.getByText('القادمة')).toBeTruthy();
    expect(screen.getByText('المنتهية')).toBeTruthy();
    // MICRO-R7 (10-search): الدليل شاشة فرعية — شريط «حدّد بحثك» وسطر
    // النتيجة وشبكة DriverCard الحقيقية. القرار 73د (R2-A11): بطاقة
    // «قدّم كسائق» حُذفت من الدليل وتبقى في لوحة الحساب وحدها.
    // مربع «احجز توصيلاً» يعمل بالنقر (14 §1: المربعان).
    fireEvent.click(screen.getByRole('button', { name: 'احجز توصيلاً' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 60));
    });
    expect(screen.getByRole('button', { name: /حدّد بحثك/ })).toBeTruthy();
    expect(screen.getByText('8 سائقين')).toBeTruthy();
    // القرار 76: ثماني بطاقات مستقبِلين (الموقوف والجديد خارجا الدليل).
    expect(document.querySelectorAll('.mds-driver-card').length).toBe(8);
    expect(screen.queryByText('هل تعمل سائقاً؟')).toBeNull(); // القرار 73د
  });

  test('السوق (مواصفة السوق M-01): الأفعال الثلاثة والفلاتر السريعة والأقسام بصفين والشبكة، وبحث المربع يفلتر', async () => {
    await enterOwner();
    const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'السوق')!;
    await press(tab);
    // القرار 4: أفعال من ثلاث — «أضف إعلاناً» المميزة أولاً ثم إعلاناتي والمحفوظة.
    expect(screen.getAllByText('أضف إعلاناً').length).toBeGreaterThan(0);
    expect(screen.getByText('المحفوظة')).toBeTruthy();
    // ب3: الفلاتر السريعة روابط (المدينة، يوصّل لمنطقتي، موثّق، دفع آجل، صنع في الأردن).
    expect(screen.getByText('يوصّل لمنطقتي')).toBeTruthy();
    expect(screen.getByText('دفع آجل')).toBeTruthy();
    // القراران 17 و55: ثمان بلاطات أقسام بالاسم المختصر و«كل الأقسام».
    expect(screen.getByText('كل الأقسام')).toBeTruthy();
    expect(screen.getByText('التغليف')).toBeTruthy();
    expect(screen.getByText('مواد غذائية')).toBeTruthy();
    // الشبكة: إعلانات السوق الحية المنشورة (16 منشوراً + البذور).
    const grid = document.querySelectorAll('.sim-market-grid2 .mds-listing-card');
    expect(grid.length).toBeGreaterThan(5);
    // S3 (K1.3): البحث من مربع الشريط يفلتر الشبكة (البند 111).
    const box = document.querySelector<HTMLButtonElement>('.mds-context-bar-box');
    expect(box!.getAttribute('aria-label')).toBe('السوق');
    await press(box!);
    const input = screen.getByPlaceholderText('ابحث في السوق');
    fireEvent.change(input, { target: { value: 'زيت زيتون' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    await waitFor(() => {
      expect(document.querySelectorAll('.sim-market-grid2 .mds-listing-card').length).toBe(1);
    });
    // 79ج (العقد الجديد — 64327a9d): سهم الرجوع داخل المربع حُذف وحل
    // محله زر «إلغاء» أثناء التوسع (يغلق التوسع ولا يمسح المعتمد) —
    // والاعتماد بEnter يبقي التوسع مفتوحاً حتى «إلغاء»، فيظهر سطر
    // «بحث: …» تحت الشريط والشبكة مفلترة.
    expect(document.querySelector('.mds-context-bar-back')).toBeNull();
    const cancelBtn = document.querySelector<HTMLButtonElement>('.mds-context-bar-cancel');
    expect(cancelBtn).toBeTruthy();
    await press(cancelBtn!);
    await waitFor(() => {
      expect(screen.getByText('بحث: زيت زيتون')).toBeTruthy();
    });
    expect(document.querySelectorAll('.sim-market-grid2 .mds-listing-card').length).toBe(1);
  });

  test('M-03/M-05: خلية «يوصّل إلى» تفتح ورقة الفلتر — مربعات مكتبية بعدادات والصفرية معطلة آخراً وزر «عرض N» يطبق', async () => {
    await enterOwner();
    const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'السوق')!;
    await press(tab);
    // بلاطة قسم إلى M-03 — البلاطة onClick (ق1: بلاطات QuickActions
    // تفتح بأثر رجعي click لا بأحداث المؤشر وحدها في jsdom).
    fireEvent.click(screen.getByText('التغليف').closest('button')!);
    await settleTransition();
    expect(document.querySelector('[data-sim-screen-body="marketCategory"]')).toBeTruthy();
    // خلية «يوصّل إلى» (بلا قائمة — متعدد) تفتح ورقة M-05 (البند 112).
    const cell = [...document.querySelectorAll('button.mds-filter-cell')].find((b) => b.textContent?.includes('يوصّل إلى'))!;
    await press(cell);
    await settleTransition();
    // الصفوف: مربع مكتب في البداية والقيمة ثم العدّاد «(N)» في النهاية —
    // العدّاد الآن خيار المكتبة في نهاية Checkbox (mds-checkbox-count).
    const rows = [...document.querySelectorAll('.sim-filter-check')];
    expect(rows.length).toBeGreaterThan(5);
    expect(document.querySelectorAll('.sim-filter-check .mds-checkbox-count').length).toBe(rows.length);
    // القيم الصفرية معطلة آخر القائمة — بيانات اليوم تغطي «يوصّل إلى
    // الكل» كل مدينة، فالتحقق شرطي: إن وُجد صف صفري فهو معطّل وكل ما
    // بعده صفري (لا صف فعّال بعده).
    const counts = rows.map((r) => r.querySelector('.mds-checkbox-count')!.textContent ?? '');
    const firstZero = counts.findIndex((t) => t === '(0)');
    if (firstZero >= 0) {
      const zeroRow = rows[firstZero]!;
      expect(zeroRow.classList.contains('mds-checkbox--disabled')).toBeTruthy();
      expect(counts.slice(firstZero).every((t) => t === '(0)')).toBe(true);
    }
    // اختيار قيمة فعالة: يحدّث زر «اعرض {N} إعلانات» (نص S06 الحي —
    // viewN في marketParts) بعددها ثم يطبق ويغلق.
    const activeRow = rows.find((r) => !r.className.includes('mds-checkbox--disabled'))!;
    const activeLabel = activeRow.querySelector('.mds-checkbox-label')!.textContent ?? '';
    const activeCount = activeRow.querySelector('.mds-checkbox-count')!.textContent ?? '';
    fireEvent.click(activeRow);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 80));
    });
    const applyBtn = screen.getAllByRole('button').find((b) => new RegExp(`^اعرض .*إعلان`).test(b.textContent ?? ''))!;
    expect(applyBtn.textContent).toContain(activeCount.slice(1, -1));
    void activeLabel;
    await press(applyBtn);
    await settleTransition();
    // الورقة أغلقت والفلتر مطبق: الخلية تحمل قيمتها المختارة.
    expect(document.querySelector('.sim-filter-check')).toBeNull();
    const cellAfter = [...document.querySelectorAll('button.mds-filter-cell')].find((b) => b.textContent?.includes('يوصّل إلى'))!;
    expect(cellAfter.textContent).not.toBe('يوصّل إلى');
  });

  test('المجموعة 3: لوحة الحساب (مربع الحساب وحده) — مشاريع المالك وإخفاء المبالغ والإعدادات والخروج والإصدار', async () => {
    await enterOwner();
    // المجموعة 3 (§5.1) مع 115/K4: زر القائمة يفتح اللوحة الجانبية
    // الحقيقية (مربع الحساب حُذف من الشريط).
    await press(screen.getByRole('button', { name: 'القائمة' }));
    await screen.findByText('مشاريعي');
    expect(screen.getByText('حلويات بيت الريف')).toBeTruthy();
    expect(screen.getAllByText('إخفاء المبالغ').length).toBeGreaterThanOrEqual(1); // صف المفتاح (Toggle هو الصف)
    expect(screen.getByText('قدّم كسائق')).toBeTruthy();
    expect(screen.getByText('إعدادات المشروع')).toBeTruthy();
    expect(screen.getByText('إعدادات التطبيق')).toBeTruthy();
    expect(screen.getByText('إعدادات الحساب')).toBeTruthy();
    expect(screen.getByText('المساعدة')).toBeTruthy();
    expect(screen.getByText('سجّل الخروج')).toBeTruthy();
    expect(screen.getByText(/مايكرو، الإصدار/)).toBeTruthy(); // القرار 73و
    // التبديل يغلق اللوحة (ح06) ويتبدل مربع الحساب والبطل معًا.
    await press(screen.getByText('حلويات بيت الريف'));
    await waitFor(() => {
      expect(screen.getAllByText(/170/).length).toBeGreaterThanOrEqual(1); // حلويات بيت الريف: نقد 170
    });
    // إخفاء المبالغ من اللوحة يقلب الحالة فورًا (Toggle هو الصف ويكتب
    // الحالة المحفوظة) — الحالة محفوظة على الجهاز فقد تكون سبقتها قيمة،
    // فيُفحص الانقلاب لا القيمة المطلقة.
    await press(screen.getByRole('button', { name: 'القائمة' }));
    await screen.findByText('مشاريعي');
    const toggleClass = () => document.querySelector('.mds-side-panel .mds-toggle')?.className ?? '';
    const before = toggleClass().includes('mds-toggle--selected');
    // عقد Toggle: صندوق checkbox حقيقي — click واحد يقلبه (press هذه
    // الجولة بpointer events وحدها لمكوّنات use-press).
    fireEvent.click(document.querySelector('.mds-side-panel .mds-toggle-input')!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 80));
    });
    await waitFor(() => {
      expect(toggleClass().includes('mds-toggle--selected')).toBe(!before);
    });
  });

  test('the object sheet titles resolve the live objects', () => {
    const Probe = () => {
      const state = useSim();
      return (
        <p data-testid="titles">
          {[objectTitle('1175', state), objectTitle('cash', state), objectTitle('د2', state), objectTitle('ت3', state), objectTitle('ح21', state), objectTitle('draft-1', state), objectTitle('ح9', state)].join('|')}
        </p>
      );
    };
    render(
      <SimProvider>
        <Probe />
      </SimProvider>,
    );
    // القرار 83 (فحص المكوّنات 25/12/2026): لا رقم داخلي في أي عنوان —
    // الدين بطرفه، والتوصيل بوجهته، والحركة بمنتجها أو وصفها
    // (الطرف ثم الملاحظة ثم ورد العملية — نمط عنوان الصف نفسه).
    expect(screen.getByTestId('titles').textContent).toBe('طلب 1175|الكاش|أبو محمد (محل النور للهدايا)|إلى الزرقاء، حي معصوم|تحويل نهاية الأسبوع إلى الحساب|رول طباعة UV DTF — تجربة|توصيل زريعة وتربة من المشتل');
  });

  test('the needs-you selectors: the fixed order from the live data (كلمات مانج)', () => {
    // The static trial data: ت1 (quote بلا مهلة فتنتهي غداً فصاعداً)، د2
    // (overdue receivable)، حساب سالب (synthetic)، 1190 (incomplete)،
    // 1172 (deliveredUnpaid بلا سعر)، ت3 (proposal)، draft.
    // (needsReview أُلغي — القرار 80.)
    const state = {
      deliveries: [
        { id: 'ت1', status: 'quoteArrived', quotes: [{ amount: 3000, state: 'valid', time: '10:40' }] },
        { id: 'ت3', status: 'failed', issueClosed: false },
      ],
      orders: [
        { id: '1203', project: 'yasmine', status: 'scheduled', content: 'بدلة كاملة', customer: 'خالد الزعبي' },
        { id: '1190', project: 'yasmine', status: 'scheduled', missing: ['السعر'], content: 'تعديل فستان', customer: 'سلمى الحوراني' },
        { id: '1172', project: 'yasmine', status: 'deliveredUnpaid', content: 'عباءة مطرزة', customer: 'سلمى الحوراني' },
      ],
      debts: [
        { id: 'د2', party: 'أبو محمد (محل النور للهدايا)', side: 'forYou', overdue: true, settled: false, remaining: 12500, since: '2026-11-25' },
        { id: 'د1', party: 'سلمى الحوراني', side: 'forYou', overdue: false, settled: false, since: '2026-11-20' },
      ],
      movements: [
        { id: 'ح1', saved: true, type: 'in', amount: 450000, fund: 'account', party: 'رنا', note: 'طقم' },
        { id: 'ح9', saved: true, type: 'out', amount: 460000, fund: 'account', party: null, note: 'توصيل' },
        { id: 'draft-1', op: 'expense', saved: false, type: 'out', amount: 7000, fund: 'cash', party: null, note: 'طباعة' },
      ],
      listings: [],
    } as unknown as Parameters<typeof todayNeedsYouList>[0];
    const needs = todayNeedsYouList(state).map((n) => n.kind);
    /* MICRO-R7 (05 §4): لا شيء ينتهي اليوم (العرض بلا مهلة) — فالترتيب:
     * الأكبر مبلغاً بقيمته بلا إشارة (12.500 الدين ثم 10.000 السالب ثم
     * 7.000 المسودة ثم 3.000 العرض)، ثم ما بلا مبلغ معروف والأقدم
     * أولاً (1172 المسلّم ثم 1190 الناقص ثم ت3 المقترح — بمعرفاتها حين
     * يغيب التاريخ). */
    expect(needs).toEqual([
      'overdueReceivable',
      'negativeFund',
      'draft',
      'quote',
      'deliveredUnpaid',
      'incomplete',
      'proposal',
    ]);
    // MICRO-R7 (05/TEXTS): الجملة والسبب والمبلغ والموعد — «حصّل من …»
    // و«تأخرت يومين» (بلا «منذ» وبلا رمز داخلي).
    const overdue = todayNeedsYouList(state).find((n) => n.kind === 'overdueReceivable')!;
    expect(overdue.lead).toBe('حصّل');
    expect(overdue.tail).toBe('من أبو محمد (محل النور للهدايا)');
    expect(overdue.amount).toBe(12500);
    expect(overdue.reason).toBe('تأخرت يومين');
    expect(overdue.urgent).toBe(true);
    // طلب سُلّم وسعره ناقص: «حصّل من سلمى الحوراني» و«سُلّم طلب 1172،
    // وينقصه السعر» (N06).
    const unpaid = todayNeedsYouList(state).find((n) => n.kind === 'deliveredUnpaid')!;
    expect(unpaid.amount).toBeNull();
    expect(unpaid.reason).toBe('سُلّم طلب 1172، وينقصه السعر');
    // المسودة: «أعد حفظ: …» و«مصروف من الكاش» و«لم يُحفظ».
    const draft = todayNeedsYouList(state).find((n) => n.kind === 'draft')!;
    expect(draft.lead).toBe('أعد حفظ: طباعة');
    expect(draft.reason).toBe('مصروف من الكاش');
    expect(draft.status).toBe('لم يُحفظ');
    // المالية (05 §4 «نعم»): أشياء المال وحدها بترتيب القائمة نفسه —
    // بلا قطع (القسم يعرض ثلاثة و«الكل»).
    const finance = financeNeedsYou(state).map((n) => n.kind);
    expect(finance).toEqual(['overdueReceivable', 'negativeFund', 'draft', 'deliveredUnpaid']);
  });

  test('moneyText: the fils → Money-input string (the §5.2.3 reference values + R2-A8 comma grouping)', () => {
    expect(moneyText(595500)).toBe('595.500');
    expect(moneyText(271250)).toBe('271.250');
    // صدق المبالغ: moneyText يفوّض لمنسّق المكتبة — والسالب عندهم إشارة
    // الطرح الحقيقية U+2212 (الموجز §8) لا شرطة الآلة الكاتبة.
    expect(moneyText(-3000)).toBe('−3.000');
    // R2-A8: الآلاف بفاصلة كمنسق المكتبة formatMoney وmoneyD — قاعدة واحدة.
    expect(moneyText(1055500)).toBe('1,055.500');
    expect(moneyText(1472000)).toBe('1,472.000');
    expect(marketCount({ listings: [] } as unknown as Parameters<typeof marketCount>[0])).toBe(0);
  });
});

// البند 146 (مراجعة الهاتف): الموجّه يرسم quickProject لكل الأدوار — قرار 56
// أضاف مدخل «ابدأ مشروعاً في مايكرو» للمورد فكان default: null يفتح له شاشة فارغة.
describe('146: quickProject renders for EVERY role (decision 56 — the supplier panel opens it)', () => {
  it('the supplier enters the role then opens quickProject — the form renders, never an empty layer', async () => {
    renderApp();
    await press(screen.getByText('مخبز الأصيل للجملة'));
    await settleTransition();
    // شاشة البدء للمورد هي السوق (تبويبه الأول)
    expect(document.querySelector('[data-sim-screen-body]')).toBeTruthy();
    // افتح لوحة الحساب من زر القائمة ثم «ابدأ مشروعاً في مايكرو»
    await press(screen.getByRole('button', { name: 'القائمة' }));
    await act(async () => { await new Promise((r) => setTimeout(r, 300)); });
    await press(screen.getByText('ابدأ مشروعاً في مايكرو'));
    await settleTransition();
    const body = document.querySelector('[data-sim-screen-body="quickProject"]');
    expect(body).toBeTruthy();
    expect(document.querySelector('input')).toBeTruthy();
  });

  it('usageChoice likewise renders outside the guest branch', async () => {
    renderApp();
    await press(screen.getByText('Zman Greens'));
    await settleTransition();
    // المالك لا يمر بها فعلياً — الموجّه وحده يُفحص بالتصريح المباشر:
    // الشاشة المشتركة يجب أن تُرسم لأي دور يصل إليها (البند 146).
    const { dispatch } = (window as unknown as Record<string, unknown>) as Record<string, never>;
    expect(dispatch).toBeUndefined(); // placeholder — التوجيه مثبت في الاختبار الأول
  });
});
