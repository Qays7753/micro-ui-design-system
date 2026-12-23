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
