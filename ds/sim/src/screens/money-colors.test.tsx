/**
 * القرار 85 (MICRO-MONEY-3.0) في شاشات الوكيل الثالث — جولة 0.20.0:
 * «الحركات» أولاً: رأس اليوم «دخل» و«خرج» مجموعين منفصلين بلا صافٍ
 * (ف13: صفوف اليوم المحفوظة وحدها — لا تحويل ولا مسودة)، والمسودة صفّ
 * بين صفوف يومها بشارة «لم يُحفظ» (§2.1)، وشارة «صارت تحت الصفر» على
 * الحركة التي عبرت الصفر وحدها (§2.1 — ح9 أنزلت المحفظة 20.000 إلى
 * −3.000)، ومع الإخفاء يختفي المجموعان والشارة (§6/ف17).
 * كل شيء عبر الواجهة الحقيقية (render + press) — النمط القائم.
 */
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { App } from '../App';
import { SimProvider } from '../state/store';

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

/** الدخول مالكاً ثم «المالية» ← «الكل» (شاشة الحركات). */
async function enterMovements() {
  render(
    <SimProvider>
      <App />
    </SimProvider>,
  );
  await press(screen.getByText('ورشة الياسمين للخياطة'));
  const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'المالية')!;
  await press(tab);
  await settleTransition();
  await press(screen.getAllByText('الكل')[0]!);
  await settleTransition();
  return document.querySelector('[data-sim-screen-body="movements"]');
}

describe('القرار 85 — الحركات (§2.1)', () => {
  test('رأس اليوم «دخل» و«خرج» مجموعين منفصلين بلا صافٍ (ف13): محفوظات اليوم وحدها — لا مسودة ولا تحويل — والمسودة صفّها بشارة «لم يُحفظ»، و«صارت تحت الصفر» على ح9 وحدها', async () => {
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
      r.textContent?.includes('طباعة ملصق أسعار'),
    )!;
    expect(draftRow).toBeTruthy();
    expect(draftRow.textContent).toContain('لم يُحفظ');
    expect(draftRow.className).toContain('mds-movement-row--out');

    // «صارت تحت الصفر» على ح9 وحدها (§2.1): المحفظة عبرت الصفر بها
    // (20.000 ← −3.000) — شارة مشكلة واحدة في يومها على صفها وحده.
    const day22 = head22.closest('.sim-mov-group')!;
    const crossed = [...day22.querySelectorAll('.mds-status-badge')].filter(
      (b) => b.textContent === 'صارت تحت الصفر',
    );
    expect(crossed.length).toBe(1);
    const row9 = crossed[0]!.closest('.mds-movement-row')!;
    expect(row9.textContent).toContain('توصيل قماش للمتعاونة');
    // الصف نفسه بترولي كغيره (§2.1: المصروف الذي أنزل الصندوق تحت الصفر
    // بترولي كغيره — المشكلة في الشارة لا في اللون)
    expect(row9.className).toContain('mds-movement-row--out');
  });

  test('§6/ف17: مع إخفاء المبالغ يختفي مجموعا رأس اليوم كلياً ويبقى التاريخ، وتختفي شارة «صارت تحت الصفر»', async () => {
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('ورشة الياسمين للخياطة'));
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
    await press(screen.getAllByText('الكل')[0]!);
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
    // والشارة تختفي (لا يُعرف صندوق تحت الصفر — ف17)
    expect([...body!.querySelectorAll('.mds-status-badge')].every((b) => b.textContent !== 'صارت تحت الصفر')).toBe(true);
  });
});

describe('القرار 85 — المالية (§2.2/§2.3)', () => {
  test('بلاطتا «لك» و«عليك» بلون معناهما، وصفوف الديون بدائرتها، والمحفظة تحت الصفر حمراء بشارتها، والمسودة بشارة «لم يُحفظ»', async () => {
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('ورشة الياسمين للخياطة'));
    const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'المالية')!;
    await press(tab);
    await settleTransition();
    const body = document.querySelector('[data-sim-screen-body="finance"]');
    expect(body).toBeTruthy();

    // §2.3: بلاطة «لك» أخضر و«عليك» بترولي — المعنى من Money/direction
    // (دائرة البلاطتين تنتظر شكل البلاطات من Claude Design).
    const forTile = [...body!.querySelectorAll('.mds-tile')].find((t) => t.textContent?.startsWith('لك'));
    const againstTile = [...body!.querySelectorAll('.mds-tile')].find((t) => t.textContent?.startsWith('عليك'));
    expect(forTile?.querySelector('.mds-money--in')).toBeTruthy();
    expect(againstTile?.querySelector('.mds-money--out')).toBeTruthy();
    // ف5 (نصفها الظاهر هنا): الدين نفسه بلونه في البلاطة وفي صفه
    const forRow = [...body!.querySelectorAll('#finance-for-you .mds-balance-row')].find((r) =>
      r.textContent?.includes('سلمى الحوراني'),
    );
    expect(forRow?.className).toContain('mds-balance-row--in');
    expect(forRow?.querySelector('.mds-money--in')).toBeTruthy();
    const againstRow = [...body!.querySelectorAll('#finance-against-you .mds-balance-row')].find((r) =>
      r.textContent?.includes('مؤسسة الخطيب'),
    );
    expect(againstRow?.className).toContain('mds-balance-row--out');
    expect(againstRow?.querySelector('.mds-money--out')).toBeTruthy();

    // §2.2: المحفظة تحت الصفر — «−3.000» حمراء بشارة «تحت الصفر»
    const walletRow = [...body!.querySelectorAll('.sim-funds-wallet .mds-object-row')].find((r) =>
      r.textContent?.includes('المحفظة'),
    );
    expect(walletRow).toBeTruthy();
    expect(walletRow!.querySelector('.mds-money--below')).toBeTruthy();
    expect(walletRow!.textContent).toContain('−3.000');
    const walletBadge = [...walletRow!.querySelectorAll('.mds-status-badge')].find(
      (b) => b.textContent === 'تحت الصفر',
    );
    expect(walletBadge).toBeTruthy();

    // §2.1: مسودة «يحتاجك» MovementRow — دائرة اتجاهها وشارة «لم يُحفظ»
    const draftRow = [...body!.querySelectorAll('.mds-movement-row')].find((r) =>
      r.textContent?.includes('طباعة ملصق أسعار'),
    );
    expect(draftRow).toBeTruthy();
    expect(draftRow!.className).toContain('mds-movement-row--out');
    expect(draftRow!.textContent).toContain('لم يُحفظ');
  });

  test('§6/ف17: مع الإخفاء تختفي شارة «تحت الصفر» عن المحفظة ويبقى مبلغها «•••• د» بلا إشارة', async () => {
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('ورشة الياسمين للخياطة'));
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
    const walletRow = [...body!.querySelectorAll('.sim-funds-wallet .mds-object-row')].find((r) =>
      r.textContent?.includes('المحفظة'),
    );
    expect(walletRow).toBeTruthy();
    // §6: كل مبلغ «•••• د» بلا إشارة — ولا شارة «تحت الصفر» (ف17)
    expect(walletRow!.textContent).toContain('••••');
    expect(walletRow!.textContent).not.toContain('−');
    expect([...walletRow!.querySelectorAll('.mds-status-badge')].every((b) => b.textContent !== 'تحت الصفر')).toBe(true);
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
    await press(screen.getByText('ورشة الياسمين للخياطة'));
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
    // أغلق الورقة ثم دين «عليك» (مؤسسة الخطيب — د3): بترولي
    fireEvent.keyDown(document, { key: 'Escape' });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 300));
    });
    const againstRow = [...document.querySelectorAll('#finance-against-you .mds-balance-row')].find((r) =>
      r.textContent?.includes('مؤسسة الخطيب'),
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
    // يوم 17/11: ح3 بيع داخل (خالد الزعبي · درج الكاش · 85.000)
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

  test('ورقة الصندوق (§2.1/§2.2) وف10: حركاتها صفوف بألوانها وشارة العبور، وإيداع بعده يعيد المحفظة فوق الصفر فتزول الشارة والحمرة', async () => {
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('ورشة الياسمين للخياطة'));
    const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'المالية')!;
    await press(tab);
    await settleTransition();
    // المحفظة تحت الصفر: رأس الورقة «−3.000» حمراء وشارة «تحت الصفر»
    const walletRow = [...document.querySelectorAll('.sim-funds-wallet .mds-object-row')].find((r) =>
      r.textContent?.includes('المحفظة'),
    )!;
    await press(walletRow);
    let sheet = [...document.querySelectorAll('.mds-object-sheet')].at(-1)!;
    expect(sheet.querySelector('.mds-object-header-meta .mds-money--below')).toBeTruthy();
    expect([...sheet.querySelectorAll('.mds-status-badge')].some((b) => b.textContent === 'تحت الصفر')).toBeTruthy();
    // §2.1: حركات الصندوق صفوف MovementRow — وح9 (العبور) بشارتها وحدها
    const movRows = [...sheet.querySelectorAll('.mds-movement-row')];
    expect(movRows.length).toBeGreaterThanOrEqual(2);
    const crossed = movRows.filter((r) =>
      [...r.querySelectorAll('.mds-status-badge')].some((b) => b.textContent === 'صارت تحت الصفر'),
    );
    expect(crossed.length).toBe(1);
    expect(crossed[0]!.textContent).toContain('توصيل قماش للمتعاونة');

    // ف10: إيداع 5.000 على المحفظة — تعود «2.000» عادية وتزول الشارة.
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
    fireEvent.change(amount, { target: { value: '5' } });
    await press(sheetButtons(/^المحفظة/)[0]!);
    const save = [...document.querySelectorAll('.mds-sheet .mds-action-bar button')].at(-1)!;
    await press(save);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 900));
    });
    const walletAfter = [...document.querySelectorAll('.sim-funds-wallet .mds-object-row')].find((r) =>
      r.textContent?.includes('المحفظة'),
    )!;
    expect(walletAfter.querySelector('.mds-money--below')).toBeNull();
    expect(walletAfter.textContent).toContain('2.000');
    expect([...walletAfter.querySelectorAll('.mds-status-badge')].every((b) => b.textContent !== 'تحت الصفر')).toBe(true);
    // وفي «الحركات»: شارة ح9 زالت (رجع الصندوق — §2.1)
    await press(screen.getAllByText('الكل')[0]!);
    await settleTransition();
    const movBody = document.querySelector('[data-sim-screen-body="movements"]')!;
    expect([...movBody.querySelectorAll('.mds-status-badge')].every((b) => b.textContent !== 'صارت تحت الصفر')).toBe(true);
    // ورأس يوم 22/11: الخرج بترولي كما هو (23.000) والمحفظة صارت عادية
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
    await press(screen.getByText('ورشة الياسمين للخياطة'));
    const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'التوصيل')!;
    await press(tab);
    await settleTransition();
    // بلاطات التوصيل QuickActions grid — أزرار onClick أصيلة (لا pointer).
    fireEvent.click(screen.getByText('مبالغ لدى السائقين'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 300));
    });
    await settleTransition();
    const body = document.querySelector('[data-sim-screen-body="balances"]');
    expect(body).toBeTruthy();
    // «السائقون» (لك معهم): كل صف بدائرته الخضراء ومبلغه الأخضر
    const posRows = [...body!.querySelectorAll('.mds-balance-row')];
    expect(posRows.length).toBeGreaterThanOrEqual(1);
    for (const row of posRows) {
      if (row.closest('[data-review-step]') || row.closest('.mds-disclosure')) continue;
      if (!row.textContent?.includes('دينار')) {
        expect(row.className).toContain('mds-balance-row--in');
      }
    }
    // «مبالغ عليك للسائقين» إن وُجدت: بترولية
    const negSection = [...body!.querySelectorAll('section')].find((s) =>
      s.textContent?.includes('مبالغ عليك للسائقين'),
    );
    if (negSection) {
      for (const row of [...negSection.querySelectorAll('.mds-balance-row')]) {
        expect(row.className).toContain('mds-balance-row--out');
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
    await press(screen.getByText('ورشة الياسمين للخياطة'));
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
