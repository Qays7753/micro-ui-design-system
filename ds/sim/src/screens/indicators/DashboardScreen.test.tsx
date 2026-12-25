/**
 * DashboardScreen.test.tsx — فحوص المنسق الخمسة على لوحة المؤشرات
 * (23/12/2026، d4cc013e عند 360×780): (1) لا زر رجوع — المطلوب الرجوع
 * إلى الشاشة التي فُتحت منها في اللوحة والصفحات الثلاث (موضع التمرير
 * يستعاده ت9 على ui/back — يقاس حياً في جولة الأداة، لا في jsdom)؛
 * (3) «يتبقى لك د −1,069.750 د» — الوحدة مرة واحدة بعد الرقم (label
 * جملة InsightCard يُرسم قبل المبلغ، وMoney يرسم وحدته بنفسه فتكررت)؛
 * (5) «طقم واحدة» — الإفراد بجنس الوحدة: «طقم واحد».
 * البند 2 (النسب) في percents.test.ts بأرقام التقرير نفسها، والبند 4
 * (التفاف الجملة) حركي — يقاس بالمتصفح في جولة اللوحة (قسم 5.2).
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { App } from '../../App';
import { SimProvider } from '../../state/store';
import { qtyWord } from './DashboardScreen';

afterEach(cleanup);
beforeEach(async () => {
  window.localStorage.clear();
  window.history.replaceState({}, '');
  await new Promise((r) => setTimeout(r, 25));
});

async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1, pointerType: 'touch' });
  fireEvent.pointerUp(target, { pointerId: 1, pointerType: 'touch' });
  fireEvent.click(target);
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

/** المالك ثم فتح اللوحة من زر «مشروعي الآن» (أحد مدخليها). */
async function openDashboardFromToday() {
  renderApp();
  await press(screen.getByText('Zman Greens'));
  await press(screen.getByRole('button', { name: 'لوحة المؤشرات' }));
  await act(async () => {
    await new Promise((r) => setTimeout(r, 200));
  });
  expect(document.querySelector('[data-sim-screen-body="indicators"]')).toBeTruthy();
}

async function back(name: string, thenBody: string) {
  await press(screen.getByRole('button', { name: `رجوع إلى ${name}` }));
  await act(async () => {
    await new Promise((r) => setTimeout(r, 200));
  });
  expect(document.querySelector(`[data-sim-screen-body="${thenBody}"]`)).toBeTruthy();
}

describe('فحوص المنسق على لوحة المؤشرات (23/12/2026)', () => {
  test('البند 1: زر رجوع من اللوحة إلى الشاشة التي فُتحت منها — والصفحات الثلاث كذلك', async () => {
    await openDashboardFromToday();
    // اللوحة فُتحت من «مشروعي الآن» — سهم الرجوع الحي باسمها (4.7).
    await back('مشروعي الآن', 'today');

    // الصفحات الثلاث: كل واحدة ترجع إلى التي فُتحت منها.
    await press(screen.getByRole('button', { name: 'لوحة المؤشرات' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    await press(screen.getByRole('button', { name: 'قائمة الدخل' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    expect(document.querySelector('[data-sim-screen-body="incomeList"]')).toBeTruthy();
    await back('لوحة المؤشرات', 'indicators');

    // «المركز المالي» من بطاقة «صافي قيمة المشروع» (رابط).
    await press(screen.getByRole('link', { name: 'صافي قيمة المشروع' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    expect(document.querySelector('[data-sim-screen-body="financialPosition"]')).toBeTruthy();
    await back('لوحة المؤشرات', 'indicators');

    // «مصادر صافي القيمة» من صف المركز المالي — رجوعها إلى المركز.
    await press(screen.getByRole('link', { name: 'صافي قيمة المشروع' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    await press(screen.getByRole('button', { name: 'مصادر صافي القيمة' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    expect(document.querySelector('[data-sim-screen-body="netWorthSources"]')).toBeTruthy();
    await back('المركز المالي', 'financialPosition');
  }, 30000);

  test('البند 3 (القرار 85 §2.8): «ينقصك …» تحت الصفر بلا «−» — الوحدة مرة واحدة بعد الرقم', async () => {
    /* القرار 92: صافي قيمة البذرة صار موجباً (781.500) — يُزرع مصروف
       كبير (1.000.000 من الكاش) فينزل الصافي تحت الصفر (−218.500)
       والجملة «ينقصك 218.500» بالحمراء — الكلمة تحل محل الإشارة
       (ف6/ف20)، وتحتها سطر الدفعات المقدمة من owed.prepayments نفسه. */
    {
      const base = (await import('../../state/initial')).initialState();
      const { DATA_VERSION } = await import('../../state/storage');
      const bigExpense = { ...base.movements[0]!, id: 'اختبار-صافي-سالب', op: 'expense' as const, category: 'other' as never, date: '2026-11-26', time: '20:00', type: 'out' as const, fund: 'cash' as const, amount: 1_000_000, party: null, note: 'اختبار: صافي تحت الصفر', saved: true };
      window.localStorage.setItem(
        `micro-sim:v${DATA_VERSION}`,
        JSON.stringify({ version: DATA_VERSION, state: { movements: [...base.movements, bigExpense] } }),
      );
    }
    await openDashboardFromToday();
    const sentence = [...document.querySelectorAll('.mds-insight-card-sentence')].find((el) =>
      (el.textContent ?? '').includes('ينقصك'),
    );
    expect(sentence).toBeTruthy();
    // نص الشاشة المرئي وحده: نص القارئ المخفي داخل Money جزء من
    // textContent في jsdom وهو محجوب بصرياً في المتصفح.
    const clone = sentence!.cloneNode(true) as HTMLElement;
    clone.querySelectorAll('.mds-visually-hidden').forEach((el) => el.remove());
    const text = (clone.textContent ?? '').trim();
    // «ينقصك» بقيمة موجبة بلا «−» — الإشارة محذومة بالكلمة نفسها.
    expect(text).toMatch(/ينقصك\s*[\d,\.]+د$/u);
    expect(text).not.toContain('−');
    // المبلغ نفسه بالفعل أحمر (loss من direction — ف6).
    expect(sentence!.querySelector('.mds-money--loss')).toBeTruthy();
    // ولا «د» سابقة للرقم، ولا «د د» متلاصقتين في الجملة المرئية.
    expect(text).not.toMatch(/لك\s*د\s*[−0-9]/u);
    expect(text).not.toContain('د د');
    // ف20: سطر الدفعات المقدمة تحت الجملة — من figures نفسها (275.750).
    const card = sentence!.closest('.mds-insight-card');
    expect((card?.textContent ?? '')).toContain('دفعها زبائن لطلبات لم تُسلَّم');
  }, 30000);

  test('البند 5: الإفراد بجنس الوحدة — «طقم واحد» لا «طقم واحدة»', () => {
    expect(qtyWord(1, 'طقم')).toBe('طقم واحد');
    expect(qtyWord(1, 'متر')).toBe('متر واحد');
    expect(qtyWord(1, 'قطعة')).toBe('قطعة واحدة');
    expect(qtyWord(1, 'جلسة')).toBe('جلسة واحدة');
    expect(qtyWord(1, 'صينية')).toBe('صينية واحدة');
    // المثنى والجمع كما كانا.
    expect(qtyWord(2, 'طقم')).toBe('طقمان');
    expect(qtyWord(3, 'طقم')).toBe('3 أطقم');
  });

  test('البند 194 (§6/ف17): مع إخفاء المبالغ لا «ينقصك» ولا «يتبقى لك» في الجملة — مكانهما «صافي قيمة المشروع»', async () => {
    renderApp();
    await press(screen.getByText('Zman Greens'));
    // الإخفاء من لوحة الحساب (Toggle هو الصف — النمط القائم في money-colors.test)
    await press(screen.getByRole('button', { name: 'القائمة' }));
    await screen.findByText('مشاريعي');
    const toggle = document.querySelector('.mds-side-panel .mds-toggle-input') as HTMLInputElement;
    if (!toggle.checked) {
      fireEvent.click(toggle);
      await act(async () => {
        await new Promise((r) => setTimeout(r, 80));
      });
    }
    // أغلق اللوحة ثم افتح لوحة المؤشرات من زر «مبيعات اليوم»
    fireEvent.keyDown(document, { key: 'Escape' });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 120));
    });
    await press(screen.getByRole('button', { name: 'لوحة المؤشرات' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    expect(document.querySelector('[data-sim-screen-body="indicators"]')).toBeTruthy();
    // البذرة تحت الصفر — الجملة بلا كلمتي الجهة، والكلمة البديلة مكانها
    const sentence = [...document.querySelectorAll('.mds-insight-card-sentence')].find((el) =>
      (el.textContent ?? '').includes('صافي قيمة المشروع'),
    );
    expect(sentence).toBeTruthy();
    const text = sentence!.textContent ?? '';
    expect(text).not.toContain('ينقصك');
    expect(text).not.toContain('يتبقى لك');
    // المبلغ مخفي بدوائره الرمادية (البند 192) ولا لون معنى مع الإخفاء (§6)
    expect(sentence!.querySelector('.mds-money--hidden')).toBeTruthy();
    expect(sentence!.querySelector('.mds-money--loss')).toBeNull();
    expect(sentence!.querySelector('.mds-money--in')).toBeNull();
  }, 30000);

  test('مدخل اللوحة الباقي (24/12/2026): زر «المؤشرات» في «مبيعات اليوم» وحده — ولا صف لها في «المالية»', async () => {
    // زر البطاقة يفتح اللوحة كما كان (المدخل الذي بقي بعد حذف الصف).
    await openDashboardFromToday();
    expect(document.querySelector('[data-sim-screen-body="indicators"]')).toBeTruthy();
    // «المالية» بلا صف «لوحة المؤشرات» — حُذف بطلب المالك، وأيقونتا
    // الصف وأنماطه حُذفت معه (لا معلومة بلا مستعمل).
    await press(screen.getByRole('button', { name: 'رجوع إلى مشروعي الآن' }));
    const financeTab = [...document.querySelectorAll('.mds-tab-bar button')].find(
      (b) => b.textContent === 'المالية',
    )!;
    await press(financeTab);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    expect(document.querySelector('[data-sim-screen-body="finance"]')).toBeTruthy();
    expect(document.querySelector('.sim-finance-indicators-row')).toBeNull();
    expect(screen.queryByText('لوحة المؤشرات')).toBeNull();
  }, 30000);
});
