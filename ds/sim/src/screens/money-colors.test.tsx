/**
 * القرار 85 (MICRO-MONEY-3.0) في شاشات الوكيل الثالث — جولة 0.20.0:
 * «الحركات» أولاً: رأس اليوم «دخل» و«خرج» مجموعين منفصلين بلا صافٍ
 * (ف13: صفوف اليوم المحفوظة وحدها — لا تحويل ولا مسودة)، والمسودة صفّ
 * بين صفوف يومها بشارة «لم يُحفظ» (§2.1)، وشارة «صارت تحت الصفر» على
 * الحركة التي عبرت الصفر وحدها (§2.1)، ومع الإخفاء يختفي المجموعان
 * والشارة (§6/ف17). قرار المالك 24/12/2026 (حذف المحفظة): بذرة
 * المحاكاة لم يبق فيها صندوق يعبر الصفر، واختبارات «تحت الصفر» لا
 * تُحذف ولا تضعف — فكل اختبار يحتاجها يزرع حركة اختبار على درج
 * الكاش تنزله تحت الصفر (plantBelowZero) بصندوق سالب حقيقي.
 * كل شيء عبر الواجهة الحقيقية (render + press) — النمط القائم.
 */
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { App } from '../App';
import { SimProvider } from '../state/store';
import { initialState } from '../state/initial';
import { DATA_VERSION } from '../state/storage';

afterEach(cleanup);

// جلسة نظيفة لكل اختبار (الحالة المحفوظة على الجهاز ترشح بين الاختبارات).
beforeEach(() => {
  window.localStorage.clear();
  window.history.replaceState({}, '');
});

async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
}

async function settleTransition() {
  await act(async () => {
    await new Promise((r) => setTimeout(r, 240));
  });
}

/** زرع حركة اختبار تنزل الكاش تحت الصفر (قرار المالك: بيانات
 *  اختبار فيها صندوق سالب لاختبارات «تحت الصفر» — البذرة بعد حذف
 *  المحفظة بلا صندوق سالب). حركة خارج 350.000 د يوم 28/11 (بعد آخر
 *  حركة الكاش) تجعل رصيدَه النهائي −78.750 د، والشارة على صفها وحده.
 *  تُكتب في localStorage قبل render — النمط القائم في أسفل الملف. */
function plantBelowZero(date = '2026-11-28') {
  const base = initialState();
  const crossing = {
    ...base.movements[0]!,
    id: 'اختبار-عبور',
    op: 'expense' as const,
    category: 'other' as const,
    date,
    time: '23:59',
    type: 'out' as const,
    fund: 'cash' as const,
    amount: 950_000,
    party: null,
    note: 'اختبار: عبور الصفر',
    saved: true,
  };
  window.localStorage.setItem(
    `micro-sim:v${DATA_VERSION}`,
    JSON.stringify({ version: DATA_VERSION, state: { movements: [...base.movements, crossing] } }),
  );
}

/** الدخول مالكاً ثم «المالية» ← «الكل» (شاشة الحركات). */
async function enterMovements() {
  render(
    <SimProvider>
      <App />
    </SimProvider>,
  );
  await press(screen.getByText('Zman Greens'));
  const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'المالية')!;
  await press(tab);
  await settleTransition();
  // MICRO-R7 (2/05): «الكل» الأول صار «الكل» بطاقة «يحتاجك» (قسمها فوق
  // الحركات) — رابط الحركات هو «الكل» قسم الحركات نفسه.
  const movementsAll = [...document.querySelectorAll('[data-section-kind="history"]')]
    .flatMap((sec) => Array.from(sec.querySelectorAll('button, [role="button"]')))
    .find((b) => b.textContent?.trim() === 'الكل');
  await press((movementsAll ?? screen.getAllByText('الكل')[0]!) as HTMLElement);
  await settleTransition();
  return document.querySelector('[data-sim-screen-body="movements"]');
}

describe('القرار 85 — الحركات (§2.1)', () => {
  test('رأس اليوم «دخل» و«خرج» مجموعين منفصلين بلا صافٍ (ف13): محفوظات اليوم وحدها — لا مسودة ولا تحويل — والمسودة صفّها بشارة «لم يُحفظ»، و«صارت تحت الصفر» على حركة العبور وحدها', async () => {
    plantBelowZero();
    const body = await enterMovements();
    expect(body).toBeTruthy();

    const heads = [...body!.querySelectorAll('.sim-mov-head')];
    // يوم 27/11/2026: دخل 52.500 (ح17 ‏12.500 + ح19 ‏40.000) وخرج 21.500
    // (ح18 ‏3.000 + ح20 ‏18.500) — مسودة الطباعة 7.000 خارجهما (ف13)،
    // وتحويل نهاية الأسبوع (ح21) يوم 26 لا يدخل رأس يوم غيره.
    const head27 = heads.find((h) => h.textContent?.includes('27/11/2026'))!;
    expect(head27).toBeTruthy();
    const inMoney = head27.querySelector('.mds-money--in');
    const outMoney = head27.querySelector('.mds-money--out');
    expect(inMoney?.textContent).toContain('52.500');
    expect(outMoney?.textContent).toContain('21.500');
    // الكلمتان عاديتان بجانب مبلغيهما (لا صافٍ واحداً ولا «−»)
    expect(head27.textContent).toContain('دخل');
    expect(head27.textContent).toContain('خرج');
    expect(head27.textContent).not.toContain('−');
    // ف13 صدقاً: مسودة الطباعة ليست في الخرج (كانت ستجعله 28.500)
    expect(outMoney?.textContent).not.toContain('28.500');
    // اليوم كله صفر معروف في طرفه الغائب؟ لا — الطرفان دائماً (§2.2:
    // الصفر المعروف يظهر) — يوم 22: دخل 30.000 وخرج 23.000
    const head22 = heads.find((h) => h.textContent?.includes('22/11/2026'))!;
    expect(head22.querySelector('.mds-money--in')?.textContent).toContain('30.000');
    expect(head22.querySelector('.mds-money--out')?.textContent).toContain('23.000');

    // المسودة صفّ في يومها: دائرة اتجاهها ولونه وشارة «لم يُحفظ» (§2.1)
    const day27 = head27.closest('.sim-mov-group')!;
    const draftRow = [...day27.querySelectorAll('.mds-movement-row')].find((r) =>
      r.textContent?.includes('رول طباعة UV DTF — تجربة'),
    )!;
    expect(draftRow).toBeTruthy();
    expect(draftRow.textContent).toContain('لم يُحفظ');
    expect(draftRow.className).toContain('mds-movement-row--out');

    // «صارت تحت الصفر» على حركة العبور وحدها (§2.1): بيانات الاختبار
    // المزروعة أنزلت الكاش 271.250 ← −78.750 (قرار المالك: حُذفت
    // المحفظة فلا صندوق سالب في البذرة — والحركة المزروعة تبقي الاختبار
    // قوياً) — شارة مشكلة واحدة في يومها على صفها وحده.
    const day28 = heads.find((h) => h.textContent?.includes('28/11/2026'))!;
    expect(day28).toBeTruthy();
    const day28Group = day28.closest('.sim-mov-group')!;
    // MICRO-R7 (06-rows §1): الحالة كلمة تحت المبلغ — كلمة المشكلة
    // بلونها في خانة الذيل، لا شارة في السطر الثاني.
    const crossed = [...day28Group.querySelectorAll('.mds-object-row-time--problem')].filter(
      (b) => b.textContent === 'صارت تحت الصفر',
    );
    expect(crossed.length).toBe(1);
    const rowCrossed = crossed[0]!.closest('.mds-movement-row')!;
    expect(rowCrossed.textContent).toContain('اختبار: عبور الصفر');
    // الصف نفسه بترولي كغيره (§2.1: المصروف الذي أنزل الصندوق تحت الصفر
    // بترولي كغيره — المشكلة في الكلمة لا في اللون)
    expect(rowCrossed.className).toContain('mds-movement-row--out');
    // وحده في الجسم كله: يوم 22 (ح9 التوصيل على الحساب) لا كلمة فيه —
    // الحساب لا يعبر الصفر (قرار المالك: ح8/ح9 صارتا فيه).
    const day22 = head22.closest('.sim-mov-group')!;
    expect([...day22.querySelectorAll('.mds-object-row-time--problem')].every((b) => b.textContent !== 'صارت تحت الصفر')).toBe(true);
  });

  test('§6/ف17: مع إخفاء المبالغ يختفي مجموعا رأس اليوم كلياً ويبقى التاريخ، وتختفي شارة «صارت تحت الصفر»', async () => {
    plantBelowZero();
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('Zman Greens'));
    // الإخفاء من لوحة الحساب (Toggle هو الصف — النمط القائم في screens.test)
    await press(screen.getByRole('button', { name: 'القائمة' }));
    await screen.findByText('مشاريعي');
    const toggle = document.querySelector('.mds-side-panel .mds-toggle-input') as HTMLInputElement;
    if (!toggle.checked) {
      fireEvent.click(toggle);
      await act(async () => {
        await new Promise((r) => setTimeout(r, 80));
      });
    }
    await waitFor(() => {
      expect((document.querySelector('.mds-side-panel .mds-toggle-input') as HTMLInputElement).checked).toBe(true);
    });
    // أغلق اللوحة ثم «المالية» ← «الكل»
    fireEvent.keyDown(document, { key: 'Escape' });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 120));
    });
    const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'المالية')!;
    await press(tab);
    await settleTransition();
    // MICRO-R7 (2/05): «الكل» يحتاجك فوق «الكل» الحركات — رابط الحركات
    // من قسم الحركات نفسه.
    const movementsAll = [...document.querySelectorAll('[data-section-kind="history"]')]
      .flatMap((sec) => Array.from(sec.querySelectorAll('button, [role="button"]')))
      .find((b) => b.textContent?.trim() === 'الكل');
    await press((movementsAll ?? screen.getAllByText('الكل')[0]!) as HTMLElement);
    await settleTransition();
    const body = document.querySelector('[data-sim-screen-body="movements"]');
    expect(body).toBeTruthy();
    const heads = [...body!.querySelectorAll('.sim-mov-head')];
    expect(heads.length).toBeGreaterThanOrEqual(1);
    for (const h of heads) {
      // §6: مجموعا رأس اليوم يختفيان — التاريخ وحده يبقى
      expect(h.querySelector('.sim-mov-head__sums')).toBeNull();
      expect(h.textContent).not.toContain('دخل');
      expect(h.textContent).not.toContain('خرج');
      expect(h.querySelector('.sim-mov-head__date')).toBeTruthy();
    }
    // وكلمة العبور التي كانت على حركة العبور تختفي (لا يُعرف صندوق
    // تحت الصفر — ف17). قبل فحص اختفائها نثبت وجودها في الحالة نفسها:
    // الكلمة أصلًا ظاهرة قبل الإخفاء (الزرع أنزل الكاش −78.750).
    expect([...body!.querySelectorAll('.mds-object-row-time--problem')].every((b) => b.textContent !== 'صارت تحت الصفر')).toBe(true);
    // والدليل العكسي: نفس الحالة بلا إخفاء تحمل الكلمة (الرسم المضاد —
    // يثبت أن الاختبار فحص اختفاءها لا غيابها من الأصل)
    window.localStorage.clear();
    window.history.replaceState({}, '');
    cleanup();
    plantBelowZero();
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('Zman Greens'));
    const tab2 = screen.getAllByRole('tab').find((b) => b.textContent === 'المالية')!;
    await press(tab2);
    await settleTransition();
    const movementsAll2 = [...document.querySelectorAll('[data-section-kind="history"]')]
      .flatMap((sec) => Array.from(sec.querySelectorAll('button, [role="button"]')))
      .find((b) => b.textContent?.trim() === 'الكل');
    await press((movementsAll2 ?? screen.getAllByText('الكل')[0]!) as HTMLElement);
    await settleTransition();
    const body2 = document.querySelector('[data-sim-screen-body="movements"]');
    expect([...body2!.querySelectorAll('.mds-object-row-time--problem')].some((b) => b.textContent === 'صارت تحت الصفر')).toBe(true);
  });
});

describe('القرار 85 — المالية (§2.2/§2.3)', () => {
  test('بلاطتا «لك» و«عليك» بلون معناهما، وصفوف الديون بدائرتها، وبلاطة الصندوق تحت الصفر بإشارتها الحقيقية (قرار المالك: لا صف محفظة)، والمسودة بشارة «لم يُحفظ»', async () => {
    plantBelowZero();
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('Zman Greens'));
    const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'المالية')!;
    await press(tab);
    await settleTransition();
    const body = document.querySelector('[data-sim-screen-body="finance"]');
    expect(body).toBeTruthy();

    // MICRO-R7 (2/08): «لك» و«عليك» قطعتا MoneyQuad — أخضر وبترولي
    // من tone القطعة نفسها (§1: الكاش والحساب أبيض).
    const quadCells = [...body!.querySelectorAll('[data-ds-check="money-quad"] .mds-money-quad-cell')];
    const forTile = quadCells.find((t) => t.querySelector('.mds-money-quad-name')?.textContent === 'لك');
    const againstTile = quadCells.find((t) => t.querySelector('.mds-money-quad-name')?.textContent === 'عليك');
    expect(forTile?.className).toContain('mds-money-quad-cell--in');
    expect(againstTile?.className).toContain('mds-money-quad-cell--out');
    expect(quadCells[0]?.className).toContain('mds-money-quad-cell--plain');
    // ف5 (نصفها الظاهر هنا): الدين نفسه بلونه في البلاطة وفي صفه
    const forRow = [...body!.querySelectorAll('#finance-for-you .mds-balance-row')].find((r) =>
      r.textContent?.includes('سلمى الحوراني'),
    );
    expect(forRow?.className).toContain('mds-balance-row--in');
    expect(forRow?.querySelector('.mds-money--in')).toBeTruthy();
    const againstRow = [...body!.querySelectorAll('#finance-against-you .mds-balance-row')].find((r) =>
      r.textContent?.includes('معمل النور'),
    );
    expect(againstRow?.className).toContain('mds-balance-row--out');
    expect(againstRow?.querySelector('.mds-money--out')).toBeTruthy();

    // قرار المالك 24/12/2026: صندوقان فقط — لا صف محفظة تحت الشبكة،
    // وبلاطتا الصندوقين الكاش والحساب (لا ثالثة لهما).
    expect(body!.querySelector('.sim-funds-wallet')).toBeNull();
    const cashTile = quadCells.find((t) => t.querySelector('.mds-money-quad-name')?.textContent === 'الكاش');
    const accountTile = quadCells.find((t) => t.querySelector('.mds-money-quad-name')?.textContent === 'الحساب');
    expect(cashTile).toBeTruthy();
    expect(accountTile).toBeTruthy();
    // §2.2 + MICRO-R7 ر6: الصندوق تحت الصفر — رصيد الكاش بإشارته
    // الحقيقية «−» بلون المشكلة من Money نفسها؛ وشارة «تحت الصفر»
    // حُذفت من القطعة (تظهر في «يحتاجك» — NeedsYou صف الصندوق السالب).
    expect(cashTile!.querySelector('.mds-money--below')).toBeTruthy();
    expect(cashTile!.textContent).toContain('−57.250');
    // الشارة المرئية حُذفت من القطعة — وكلمة القارئ «تحت الصفر» في
    // Money نفسه تبقى (قراءة صادقة لا شارة مرسومة).
    expect(quadCells.every((t) => t.querySelector('.mds-status-badge') === null)).toBe(true);

    // §2.1 + MICRO-R7 (2/05): المسودة عنصر «يحتاجك» NeedsYou — جملتها
    // «أعد حفظ: …» وحالتها «لم يُحفظ». قائمة المال أربعة عناصر فلا يظهر
    // المسودة في الثلاثة الأولى — يظهر في ورقة «كل ما يحتاجك».
    const needsAll = [...body!.querySelectorAll('[data-section-kind="needs-you"] button, [data-section-kind="needs-you"] [role="button"]')]
      .find((b) => b.textContent?.trim() === 'الكل');
    expect(needsAll).toBeTruthy();
    await press(needsAll!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 300));
    });
    const draftNeed = [...document.querySelectorAll('.mds-sheet')].find((r) =>
      r.textContent?.includes('رول طباعة UV DTF — تجربة'),
    );
    expect(draftNeed).toBeTruthy();
    // ورقة «الكل» ترسم المسودة ObjectRow بجملتها (05 §3) — وكلمة
    // «لم يُحفظ» في صفوف البطاقة نفسها (حالة العنصر من الحالة الخام).
    expect(draftNeed!.textContent).toContain('أعد حفظ');
    const needsCloser = [...document.querySelectorAll<HTMLButtonElement>('.mds-sheet button')]
      .find((btn) => (btn.getAttribute('aria-label') ?? '') === 'أغلق')!;
    await press(needsCloser);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 300));
    });
  });

  test('§6/ف17: مع الإخفاء يخفى رصيد الصندوق تحت الصفر «•••• د» بلا إشارة ولا يُعرف سالبه (قرار المالك: لا محفظة)', async () => {
    plantBelowZero();
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('Zman Greens'));
    await press(screen.getByRole('button', { name: 'القائمة' }));
    await screen.findByText('مشاريعي');
    const toggle = document.querySelector('.mds-side-panel .mds-toggle-input') as HTMLInputElement;
    if (!toggle.checked) {
      fireEvent.click(toggle);
      await act(async () => {
        await new Promise((r) => setTimeout(r, 80));
      });
    }
    await waitFor(() => {
      expect((document.querySelector('.mds-side-panel .mds-toggle-input') as HTMLInputElement).checked).toBe(true);
    });
    fireEvent.keyDown(document, { key: 'Escape' });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 120));
    });
    const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'المالية')!;
    await press(tab);
    await settleTransition();
    const body = document.querySelector('[data-sim-screen-body="finance"]');
    // قرار المالك: لا صف محفظة — البطاقتان وحدهما (الكاش والحساب).
    expect(body!.querySelector('.sim-funds-wallet')).toBeNull();
    const cashCell = [...body!.querySelectorAll('[data-ds-check="money-quad"] .mds-money-quad-cell')]
      .find((t) => t.querySelector('.mds-money-quad-name')?.textContent === 'الكاش');
    expect(cashCell).toBeTruthy();
    // §6: كل مبلغ «•••• د» بلا إشارة — ولا يُعرف صندوق تحت الصفر (ف17):
    // رصيد الكاش (−78.750 في بيانات الاختبار) مخفي بلا «−» ولا شارة
    // (MICRO-R7 ر6: الشارة حُذفت من القطعة أصلاً).
    expect(cashCell!.textContent).toContain('••••');
    expect(cashCell!.textContent).not.toContain('−');
    expect([...body!.querySelectorAll('.mds-status-badge')].every((b) => b.textContent !== 'تحت الصفر')).toBe(true);
  });
});

describe('القرار 85 — الأوراق (ورقة الحركة والدين والصندوق)', () => {
  /** كل أزرار الورقة المفتوحة (الأسماء تتكرر خلفها). */
  function sheetButtons(name: RegExp): HTMLElement[] {
    return screen.getAllByRole('button').filter((el) => name.test(el.textContent ?? '') && el.closest('.mds-sheet') !== null);
  }

  test('ف5: الدين نفسه بلونه الواحد في البلاطة والصف والورقة — الإجمالي عادي والمدفوع والمتبقي بمعنى الجهة، و«متأخر» كهرمانية (§5)', async () => {
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('Zman Greens'));
    const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'المالية')!;
    await press(tab);
    await settleTransition();

    // دين «لك» (سلمى الحوراني — د1): ورقته بالمبلغ الأخضر الكبير
    const forRow = [...document.querySelectorAll('#finance-for-you .mds-balance-row')].find((r) =>
      r.textContent?.includes('سلمى الحوراني'),
    )!;
    await press(forRow);
    const forSheet = [...document.querySelectorAll('.mds-object-sheet')].at(-1)!;
    expect(forSheet.querySelector('.mds-object-header-meta .mds-money--in')).toBeTruthy();
    // §2.3: الإجمالي عادي، والمدفوع والمتبقي أخضر (لك)
    const rows = [...forSheet.querySelectorAll('.mds-object-row')];
    const totalRow = rows.find((r) => r.textContent?.startsWith('الإجمالي'))!;
    const paidRow = rows.find((r) => r.textContent?.startsWith('المدفوع'))!;
    const remainRow = rows.find((r) => r.textContent?.startsWith('المتبقي'))!;
    expect(totalRow.querySelector('.mds-money--in, .mds-money--out')).toBeNull();
    expect(paidRow.querySelector('.mds-money--in')).toBeTruthy();
    expect(remainRow.querySelector('.mds-money--in')).toBeTruthy();
    // أغلق الورقة ثم دين «عليك» (معمل النور — د3): بترولي
    fireEvent.keyDown(document, { key: 'Escape' });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 300));
    });
    const againstRow = [...document.querySelectorAll('#finance-against-you .mds-balance-row')].find((r) =>
      r.textContent?.includes('معمل النور'),
    )!;
    await press(againstRow);
    const againstSheet = [...document.querySelectorAll('.mds-object-sheet')].at(-1)!;
    expect(againstSheet.querySelector('.mds-object-header-meta .mds-money--out')).toBeTruthy();
    const aRows = [...againstSheet.querySelectorAll('.mds-object-row')];
    // §2.2: الصفر المعروف «0.000» عادي ولو مع اتجاه — مدفوع د3 صفر فلا
    // لون عليه، والمتبقي 1,280.000 بترولي (عليك)
    const aPaid = aRows.find((r) => r.textContent?.startsWith('المدفوع'))!;
    expect(aPaid.querySelector('.mds-money--in, .mds-money--out')).toBeNull();
    expect(aPaid.textContent).toContain('0.000');
    expect(aRows.find((r) => r.textContent?.startsWith('المتبقي'))!.querySelector('.mds-money--out')).toBeTruthy();
  });

  test('ورقة الحركة (§8): الدائرة بدل القلم — لا EntityMark حولها — والمبلغ الكبير بلون اتجاهه', async () => {
    const body = await enterMovements();
    expect(body).toBeTruthy();
    // يوم 17/11: ح3 بيع داخل (خالد الزعبي · الكاش · 85.000)
    const head17 = [...body!.querySelectorAll('.sim-mov-head')].find((h) => h.textContent?.includes('17/11/2026'))!;
    const row3 = [...head17.closest('.sim-mov-group')!.querySelectorAll('.mds-movement-row')].find((r) =>
      r.textContent?.includes('خالد الزعبي'),
    )!;
    await press(row3);
    const sheet = [...document.querySelectorAll('.mds-object-sheet')].at(-1)!;
    expect(sheet).toBeTruthy();
    // §3/§8: الدائرة 28 هي العلامة — القلم حُذف ولا EntityMark حولها
    const mark = sheet.querySelector('.mds-object-header-mark')!;
    const circle = mark.querySelector('svg.mds-icon') as SVGSVGElement;
    expect(circle).toBeTruthy();
    expect(circle.getAttribute('width')).toBe('28');
    expect(mark.querySelector('.mds-entity-mark')).toBeNull();
    // المبلغ الكبير أخضر (داخل) والقيمة في صف «النوع» بلونه كذلك (ف4)
    expect(sheet.querySelector('.mds-object-header-meta .mds-money--in')).toBeTruthy();
    expect([...sheet.querySelectorAll('.mds-object-row')].find((r) => r.textContent?.startsWith('مصروف أو شراء · داخل'))?.querySelector('.mds-money--in') ?? [...sheet.querySelectorAll('.mds-object-row')].find((r) => (r.textContent ?? '').includes('داخل'))?.querySelector('.mds-money--in')).toBeTruthy();
  });

  test('ورقة الصندوق (§2.1/§2.2) وف10: حركاتها صفوف بألوانها وشارة العبور، وإيداع بعده يعيد الكاش فوق الصفر فتزول الشارة والحمرة (قرار المالك: لا محفظة — الصندوق السالب من بيانات الاختبار)', async () => {
    // الزرع بتاريخ 25/11 (قبل إيداع اليوم) حتى يأتي الإيداع بعده زمنياً
    // فيرفع الرصيد النهائي فوق الصفر وتزول الشارة (ف10 كما صمم).
    plantBelowZero('2026-11-25');
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('Zman Greens'));
    const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'المالية')!;
    await press(tab);
    await settleTransition();
    // الكاش تحت الصفر ببيانات الاختبار: رأس الورقة «−57.250» حمراء
    // وشارة «تحت الصفر» (الورقة من بطاقة «الكاش» — لا صف محفظة بعد اليوم)
    // MICRO-R7 (2/08): الورقة من قطعة «الكاش» في MoneyQuad (كانت البلاطة).
    const cashCell = [...document.querySelectorAll('#finance-funds .mds-money-quad-cell')]
      .find((t) => t.querySelector('.mds-money-quad-name')?.textContent === 'الكاش')!;
    await press(cashCell);
    const sheet = [...document.querySelectorAll('.mds-object-sheet')].at(-1)!;
    expect(sheet.querySelector('.mds-object-header-meta .mds-money--below')).toBeTruthy();
    expect([...sheet.querySelectorAll('.mds-status-badge')].some((b) => b.textContent === 'تحت الصفر')).toBeTruthy();
    // §2.1: حركات الصندوق صفوف MovementRow — وحركة العبور بشارتها وحدها
    const movRows = [...sheet.querySelectorAll('.mds-movement-row')];
    expect(movRows.length).toBeGreaterThanOrEqual(2);
    // MICRO-R7 (06-rows §1): الحالة كلمة تحت المبلغ — كلمة المشكلة في
    // خانة الذيل، لا شارة.
    const crossed = movRows.filter((r) =>
      [...r.querySelectorAll('.mds-object-row-time--problem')].some((b) => b.textContent === 'صارت تحت الصفر'),
    );
    expect(crossed.length).toBe(1);
    expect(crossed[0]!.textContent).toContain('اختبار: عبور الصفر');

    // ف10: إيداع 100.000 على الكاش — يعود «42.750» عادياً وتزول الشارة.
    // أزرار الدرج الأصلي click (لا pointer — QuickActions onClick).
    fireEvent.keyDown(document, { key: 'Escape' });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 300));
    });
    fireEvent.click(screen.getByRole('button', { name: 'إيداع من مالك' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 300));
    });
    const amount = screen.getByLabelText(/المبلغ/) as HTMLInputElement;
    fireEvent.change(amount, { target: { value: '100' } });
    await press(sheetButtons(/^الكاش/)[0]!);
    const save = [...document.querySelectorAll('.mds-sheet .mds-action-bar button')].at(-1)!;
    await press(save);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 900));
    });
    const cashAfter = [...document.querySelectorAll('#finance-funds .mds-money-quad-cell')]
      .find((t) => t.querySelector('.mds-money-quad-name')?.textContent === 'الكاش')!;
    expect(cashAfter.querySelector('.mds-money--below')).toBeNull();
    expect(cashAfter.textContent).toContain('42.750');
    // وفي «الحركات»: شارة العبور زالت (رجع الصندوق — §2.1)
    const movementsAll3 = [...document.querySelectorAll('[data-section-kind="history"]')]
      .flatMap((sec) => Array.from(sec.querySelectorAll('button, [role="button"]')))
      .find((b) => b.textContent?.trim() === 'الكل');
    await press((movementsAll3 ?? screen.getAllByText('الكل')[0]!) as HTMLElement);
    await settleTransition();
    const movBody = document.querySelector('[data-sim-screen-body="movements"]')!;
    expect([...movBody.querySelectorAll('.mds-status-badge')].every((b) => b.textContent !== 'صارت تحت الصفر')).toBe(true);
    // ورأس يوم 22/11: الخرج بترولي كما هو (23.000) — الكاش صار عادياً
    const head22 = [...movBody.querySelectorAll('.sim-mov-head')].find((h) => h.textContent?.includes('22/11/2026'))!;
    expect(head22.querySelector('.mds-money--out')?.textContent).toContain('23.000');
  });
});

describe('القرار 85 — مبالغ السائقين وراجع فلوسك وزر التبديل', () => {
  test('§2.3: مبالغ لك مع السائقين دائرة خضراء، وعليك للسائقين بترولية، وما استلمته أخضر، وفي ملف السائق الأجرة بترولية والصافي أخضر', async () => {
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('Zman Greens'));
    const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'التوصيل')!;
    await press(tab);
    await settleTransition();
    // MICRO-R7 (14-delivery §3): مربع المبالغ — Tile layout=action
    // (aria-label «مبالغ عند السائقين») — أزرار onClick أصيلة (لا pointer).
    fireEvent.click(screen.getByRole('button', { name: 'مبالغ عند السائقين' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 300));
    });
    await settleTransition();
    const body = document.querySelector('[data-sim-screen-body="balances"]');
    expect(body).toBeTruthy();
    /* B01: بطاقة المجموع ثم «السائقون» صفوف 06 — المبالغ كلها عبر
       Money بمعناها (§2.3: لك أخضر وعليك بترولية). */
    const sections = [...body!.querySelectorAll('section')];
    const posSection = sections.find((s) => s.textContent?.includes('السائقون'));
    expect(posSection).toBeTruthy();
    const posRows = [...posSection!.querySelectorAll('.mds-object-row')];
    expect(posRows.length).toBeGreaterThanOrEqual(1);
    for (const row of posRows) {
      expect(row.querySelector('.mds-money--in')).toBeTruthy();
    }
    // بطاقة المجموع: المبلغ والعدد والمتأخر — المجموع أخضر «لك».
    const headCard = body!.querySelector('.mds-balance-head');
    expect(headCard).toBeTruthy();
    expect(headCard!.querySelector('.mds-balance-total .mds-money--in')).toBeTruthy();
    // «عليك لسائقين» إن وُجدت (B03): بترولية.
    const negSection = sections.find((s) => s.textContent?.includes('عليك لسائقين'));
    if (negSection) {
      for (const row of [...negSection.querySelectorAll('.mds-object-row')]) {
        expect(row.querySelector('.mds-money--out')).toBeTruthy();
      }
    }
    // ملف السائق: بئر الحجز — الأجرة المخصومة بترولية والصافي أخضر (§2.3)
    const driverRow = posRows[0]!;
    await press(driverRow);
    await settleTransition();
    const netCell = [...document.querySelectorAll('.mds-key-value .mds-money--in')];
    const feeCells = [...document.querySelectorAll('.mds-key-value .mds-money--out')];
    expect(netCell.length).toBeGreaterThanOrEqual(1);
    // الأجرة المخصومة تظهر فقط حين يدفعها السائق (driverDeducts)
    if ([...document.querySelectorAll('.mds-key-value')].some((l) => l.textContent?.includes('الأجرة المخصومة'))) {
      expect(feeCells.length).toBeGreaterThanOrEqual(1);
    }
  });

  test('«راجع فلوسك» (§2.3): ورقة «حُصِّل أو سُدِّد» تحمل المبلغ بمعنى جهته — لك أخضر', async () => {
    // بذرة غياب 20 يوماً — النمط القائم في MoneyReviewScreen.test
    const { MoneyReviewScreen } = await import('./owner/MoneyReviewScreen');
    const { initialState } = await import('../state/initial');
    const { DATA_VERSION } = await import('../state/storage');
    window.localStorage.setItem(
      `micro-sim:v${DATA_VERSION}`,
      JSON.stringify({
        version: DATA_VERSION,
        state: { reviews: { ...initialState().reviews, simAbsenceDays: 20 } },
      }),
    );
    render(
      <SimProvider>
        <MoneyReviewScreen />
      </SimProvider>,
    );
    expect(screen.getByText('ديون مفتوحة (7)')).toBeTruthy();
    await press(screen.getAllByText('حُصِّل أو سُدِّد')[0]!);
    const sheet = document.querySelector('.mds-sheet')!;
    expect(sheet).toBeTruthy();
    expect(sheet.textContent).toContain('سلمى الحوراني');
    // §2.3: المتبقي في رأس السؤال بمعنى «لك» — أخضر (دائرة البطاقة
    // تنتظر ReviewCard — بند DIAGNOSIS للوكيل الأول)
    expect(sheet.querySelector('.mds-object-row .mds-money--in')).toBeTruthy();
  });

  test('نموذج التحويل (§4): زر تبديل الصندوقين arrows-down-up — يبدّل المكان ولا يحوّل', async () => {
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('Zman Greens'));
    const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'المالية')!;
    await press(tab);
    await settleTransition();
    fireEvent.click(screen.getByRole('button', { name: 'تحويل بين الصناديق' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 300));
    });
    const swap = screen.getByRole('button', { name: 'تبديل الصندوقين' });
    expect(swap).toBeTruthy();
    // §4: أيقونة arrows-down-up (swap-funds) لا سهم التحويل
    const icon = swap.querySelector('svg.mds-icon') as SVGSVGElement;
    expect(icon).toBeTruthy();
    expect(icon.getAttribute('width')).toBe('24');
  });
});
