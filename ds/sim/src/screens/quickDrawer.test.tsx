/**
 * quickDrawer.test.tsx — درج الأزرار السريعة (القرار 81ب —
 * MICRO-FINANCE-UI-1.1 §2): الثمانية بالترتيب الثابت في «مشروعي الآن»
 * و«المالية» معاً، ق2 (الصندوق الواحد: سبعة بلا «تحويل»)، وكل زر يفتح
 * نموذجه القائم على الخيار الصحيح مباشرة («طلب» بتاريخ الغد، والاتجاه
 * مقفول من الزر فلا يظهر سؤال التحصيل/السداد ولا سؤال الإيداع/السحب)
 * ثم يُحفظ ويُتحقق من الرصيد.
 *
 * ملاحظة بنية (درس الجلسة السابقة): App يلف نفسه بـSimProvider داخلي،
 * فأي مسبار خارج «App» يقرأ مخزناً آخر لا تستهلكه الواجهة — لذلك كل
 * التحقق هنا عبر DOM الحي (عنوان الورقة وخياراتها والرصيد المعروض)
 * لا عبر قراءة الحالة مباشرة.
 */
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { App } from '../App';
import { SimProvider } from '../state/store';
import { FUNDS, SIM_TODAY } from '../data';
import { drawerItemsFor, quickDrawerSheetOf } from './parts';
import { QUICK_DRAWER } from '../texts';

afterEach(cleanup);
beforeEach(() => {
  window.localStorage.clear();
  window.history.replaceState({}, '');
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

/** قيم البداية (§5.2.2 بعد قرار المالك 24/12/2026 — صندوقان فقط):
 *  الكاش 271.250 والحساب 324.250 (ح8/ح9 فيه بعد نقل المحفظة)
 *  والإجمالي 595.500 — كل تدفق يبدأ من بذرة نظيفة فتُحسب أرقامه حرفياً. */
const TOTAL0 = '2,271.750';

async function settle(ms = 300) {
  await act(async () => {
    await new Promise((r) => setTimeout(r, ms));
  });
}

function renderApp() {
  return render(
    <SimProvider>
      <App />
    </SimProvider>,
  );
}

/** دخول المالك (شاشة الأدوار أولاً) ثم «مشروعي الآن». */
async function enterOwner() {
  renderApp();
  await waitFor(() => expect(document.querySelector('[data-sim-role-screen]')).toBeTruthy(), { timeout: 2500 });
  await press(screen.getByText('Zman Greens'));
  await settle(300);
}

/** إلى «المالية» بالتبويب (نمط finance-day نفسه). */
async function goFinance() {
  const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'المالية')!;
  await press(tab);
  await settle(300);
}

/** أزرار الدرج في شاشة معطاة (أو الأعلى إن لم تُحدد). */
function drawerButtons(body?: Element | null): HTMLButtonElement[] {
  const root = body ?? document;
  return [...root.querySelectorAll<HTMLButtonElement>('.mds-quick-actions-drawer button.mds-quick-actions-tile')];
}

function drawerButton(label: string, body?: Element | null): HTMLButtonElement {
  const b = drawerButtons(body).find((x) => (x.textContent ?? '').trim() === label);
  expect(b, `زر «${label}» في الدرج`).toBeTruthy();
  return b!;
}

/** عنوان الورقة العليا — نموذج «بيع أو طلب» بsize="full" فعنوانه
 *  رأس شريطي (mds-sheet-title-full) والبقية mds-sheet-title. */
function sheetTitle(): string | null {
  return (
    document.querySelector('.mds-sheet-title')?.textContent ??
    document.querySelector('.mds-sheet-title-full')?.textContent ??
    null
  );
}

/** الإجمالي المعروض: بطاقة «معك الآن» في «رصيدك» بمشروعي الآن (القرار 88
 *  §3/M02: البطاقتان اللتان حلّتا محل خلية «في الصناديق»)، وبطل «رصيدك»
 *  في المالية. كلاهما يرسم ذراع التبديل القديمة والجديدة معاً أثناء
 *  الحركة فتُقرأ الجديدة وحدها (.mds-value-swap-new)؛ في البطاقة
 *  المبلغ عقدة Money داخل .mds-tile-value فأرقامها في .mds-money-value
 *  (الوحدة خارجها فلا تدخل القراءة). */
function totalText(): string {
  const tile = [...document.querySelectorAll('.mds-tile-grid [data-ds-check="tile"]')].find((m) =>
    m.textContent?.includes('معك الآن'),
  );
  if (tile) {
    return tile.querySelector('.mds-tile-value .mds-value-swap-new .mds-money-value')?.textContent ?? '';
  }
  const heroNew = document.querySelector('.mds-hero-visual .mds-value-swap-new');
  return heroNew?.textContent ?? '';
}

/** بلغة صندوق من قطع «فلوسك» في المالية (MICRO-R7 2/08: MoneyQuad). */
function fundTile(name: string): string {
  const cell = [...document.querySelectorAll('#finance-funds .mds-money-quad-cell')].find((el) =>
    el.querySelector('.mds-money-quad-name')?.textContent === name,
  );
  return cell?.textContent ?? '';
}

/** زر «حفظ» شريط إجراءات الورقة العليا (§4.1-3). */
async function saveBar(label = 'حفظ') {
  const bars = [...document.querySelectorAll('.mds-sheet .mds-action-bar button')].filter(
    (b) => (b.textContent ?? '').trim() === label,
  );
  expect(bars.length).toBeGreaterThan(0);
  await press(bars[bars.length - 1]!);
  await settle(500);
}

/** الراديو المختار داخل مجموعة مسماة — رقاقات التاريخ role="radio"
 *  بأسماء عربية، وخيارات راديو المكتبة input حقيقي داخل label. */
function checkedRadioIn(groupLabel: string): string {
  const group = document.querySelector(`[role="radiogroup"][aria-label="${groupLabel}"]`);
  if (!group) return '';
  const byRole = group.querySelector('[role="radio"][aria-checked="true"]');
  if (byRole) return byRole.textContent ?? '';
  const input = group.querySelector<HTMLInputElement>('input[type="radio"]:checked');
  return input?.closest('label')?.textContent ?? '';
}

/** كتابة في حقل بالتسمية. */
function type(label: RegExp, value: string) {
  const field = screen.getByLabelText(label) as HTMLInputElement;
  fireEvent.change(field, { target: { value } });
}

/** إضافة بند حر بسعر في نموذج «بيع أو طلب» (نمط finance-day نفسه). */
async function addLine(desc: string, price: string) {
  await press(screen.getByRole('button', { name: 'إضافة منتج' }));
  const search = (await screen.findByPlaceholderText('اكتب اسم المنتج أو الوصف')) as HTMLInputElement;
  fireEvent.change(search, { target: { value: desc } });
  await settle(60);
  await press(screen.getByRole('button', { name: new RegExp(desc) }));
  const priceField = screen.getByLabelText(/سعر البيع للوحدة/) as HTMLInputElement;
  fireEvent.change(priceField, { target: { value: price } });
  await press(screen.getByRole('button', { name: 'حفظ' }));
  await settle(60);
}

/** تدفق زر واحد من شاشة واحدة: يضغط، ويتحقق من عنوان النموذج وخياره،
 *  ثم يحفظ ويتحقق من الرصيد. */
const FLOWS: { value: string; label: string; run: (screen9: 'today' | 'finance') => Promise<void> }[] = [
  {
    value: 'sale',
    label: 'بيع',
    run: async () => {
      expect(sheetTitle()).toBe('بيع أو طلب');
      // الوضع «بيع»: رقاقة «اليوم» مختارة، وسؤال الفلوس بصيغة البيع.
      expect(checkedRadioIn('تاريخ التسليم المخطط')).toContain('اليوم');
      expect(screen.getByText('هل حصّلت مبلغاً الآن؟')).toBeTruthy();
      await addLine('صينية كنافة', '10.000');
      await saveBar('حفظ وتم التسليم');
      expect(totalText()).toBe('2,281.750'); // +10.000
    },
  },
  {
    value: 'collect',
    label: 'تحصيل',
    run: async () => {
      expect(sheetTitle()).toBe('تحصيل أو سداد');
      // الاتجاه مقفول على التحصيل: لا سؤال «العملية»، وخيار التحصيل ظاهر.
      expect(screen.queryByRole('radiogroup', { name: 'العملية' })).toBeNull();
      // MICRO-R8 (القسم 4، البند 5): صف «دين قديم لك» صار ظاهراً دائماً
      // في «المالية» إلى جانب مربع الاختيار في النموذج — فالنص اثنان.
      expect(screen.getAllByText('دين قديم لك').length).toBeGreaterThan(0);
      type(/الاسم/, 'زياد العمري');
      const prior = screen.getByRole('checkbox', { name: /دين قديم لك/ });
      await press(prior);
      type(/المبلغ/, '5.000');
      await saveBar();
      expect(totalText()).toBe('2,276.750'); // +5.000
    },
  },
  {
    value: 'expense',
    label: 'مصروف',
    run: async () => {
      expect(sheetTitle()).toBe('مصروف أو شراء');
      expect(screen.getByText('مدفوع بالكامل')).toBeTruthy();
      type(/المبلغ/, '3.000');
      await press(screen.getByText('مواد وتغليف'));
      await saveBar();
      expect(totalText()).toBe('2,268.750'); // −3.000
    },
  },
  {
    value: 'order',
    label: 'طلب',
    run: async (which) => {
      expect(sheetTitle()).toBe('بيع أو طلب');
      // الوضع «طلب»: رقاقة «غداً» مختارة، وسؤال الفلوس بصيغة الدفعة.
      expect(checkedRadioIn('تاريخ التسليم المخطط')).toContain('غداً');
      expect(screen.getByText('هل استلمت دفعة؟')).toBeTruthy();
      await addLine('عباية سهرة', '10.000');
      type(/اسم الزبون/, 'ليلى نصر');
      // الدفعة الافتراضية «المبلغ كاملاً» — دفعة مقدمة على طلب الغد.
      await saveBar('حفظ');
      expect(totalText()).toBe('2,281.750'); // دفعة مقدمة +10.000
      if (which === 'today') {
        // والطلب نفسه في قسم «طلبات غداً» (MICRO-R7 07: قسمان بعنوانيهما
        // — صفه باسم عميلته، والبند في ورقته).
        const tomorrowSection = [...document.querySelectorAll('[data-section-kind="data"]')].find((el) =>
          (el.querySelector('.mds-section-header')?.textContent ?? '').includes('طلبات غداً'),
        );
        expect(tomorrowSection?.textContent).toContain('ليلى نصر');
      }
    },
  },
  {
    value: 'pay',
    label: 'سداد',
    run: async () => {
      expect(sheetTitle()).toBe('تحصيل أو سداد');
      // الاتجاه مقفول على السداد: لا سؤال «العملية»، وخيار السداد ظاهر.
      expect(screen.queryByRole('radiogroup', { name: 'العملية' })).toBeNull();
      // MICRO-R8 (القسم 4، البند 5): صف «دين قديم عليك» ظاهر دائماً كذلك.
      expect(screen.getAllByText('دين قديم عليك').length).toBeGreaterThan(0);
      type(/الاسم/, 'مؤسسة النور');
      await press(screen.getByRole('checkbox', { name: /دين قديم عليك/ }));
      type(/المبلغ/, '4.000');
      await saveBar();
      expect(totalText()).toBe('2,267.750'); // −4.000
    },
  },
  {
    value: 'withdraw',
    label: 'سحب',
    run: async () => {
      expect(sheetTitle()).toBe('إيداع أو سحب شخصي');
      // الاتجاه مقفول على السحب: لا مفتاح «العملية»، والنوع «سحب شخصي».
      expect(screen.queryByRole('radiogroup', { name: 'العملية' })).toBeNull();
      expect(checkedRadioIn('النوع')).toContain('سحب شخصي');
      type(/المبلغ/, '4.000');
      await saveBar();
      expect(totalText()).toBe('2,267.750'); // −4.000
    },
  },
  {
    value: 'deposit',
    label: 'إيداع',
    run: async () => {
      expect(sheetTitle()).toBe('إيداع أو سحب شخصي');
      // الاتجاه مقفول على الإيداع: المصدر «من مالي الشخصي».
      expect(screen.queryByRole('radiogroup', { name: 'العملية' })).toBeNull();
      expect(checkedRadioIn('المصدر')).toContain('من مالي الشخصي');
      type(/المبلغ/, '6.000');
      await saveBar();
      expect(totalText()).toBe('2,277.750'); // +6.000
    },
  },
  {
    value: 'transfer',
    label: 'تحويل',
    run: async (which) => {
      expect(sheetTitle()).toBe('تحويل');
      type(/المبلغ/, '45');
      await saveBar();
      // التحويل لا يمس الإجمالي — يبدّل الصندوقين (الافتراضيان:
      // من الكاش إلى الحساب — نمط finance-day نفسه).
      if (which === 'today') {
        expect(totalText()).toBe(TOTAL0); // الإجمالي كما هو
        await goFinance();
      }
      expect(fundTile('الكاش')).toContain('847.750'); // 892.750 − 45 (بطاقة «الكاش» — القرار 88 §3/M01)
      expect(fundTile('الحساب')).toContain('1,424.000'); // 1.379.000 + 45
    },
  },
];

describe('درج الأزرار السريعة (القرار 81ب — §2)', () => {
  test('مفاتيح الأوراق: «بيع» نموذج اليوم، و«طلب» نموذج الغد (الطلب بموعد — P-60)، والبقية مفتاح الحركة', () => {
    expect(quickDrawerSheetOf('sale')).toBe('saleOrder');
    const tomorrow = (() => {
      const d = new Date(`${SIM_TODAY}T00:00:00`);
      d.setDate(d.getDate() + 1);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    })();
    expect(quickDrawerSheetOf('order')).toBe(`newOrder:${tomorrow}`);
    expect(quickDrawerSheetOf('collect')).toBe('movement:collect');
    expect(quickDrawerSheetOf('pay')).toBe('movement:pay');
    expect(quickDrawerSheetOf('withdraw')).toBe('movement:withdraw');
    expect(quickDrawerSheetOf('deposit')).toBe('movement:deposit');
    expect(quickDrawerSheetOf('transfer')).toBe('movement:transfer');
  });

  test('ق2: «تحويل» بصندوقين فأكثر — وبصندوق واحد سبعة بلا «تحويل»', () => {
    expect(drawerItemsFor(1).map((a) => a.value)).toEqual([
      'sale', 'collect', 'expense', 'order', 'pay', 'withdraw', 'deposit',
    ]);
    expect(drawerItemsFor(2).length).toBe(8);
    expect(drawerItemsFor(FUNDS.length).length).toBe(8);
    // الترتيب الثابت حرفياً §2.2 في القائمة الكاملة.
    expect(QUICK_DRAWER.map((a) => a.value)).toEqual([
      'sale', 'collect', 'expense', 'order', 'pay', 'withdraw', 'deposit', 'transfer',
    ]);
  });

  test('الثمانية بالترتيب الثابت في «مشروعي الآن» — «بيع» المميزة أولًا — وفي «المالية» كذلك', async () => {
    await enterOwner();
    const buttons = drawerButtons(document.querySelector('[data-sim-screen-body="today"]'));
    expect(buttons.map((b) => b.textContent)).toEqual([
      'بيع', 'تحصيل', 'مصروف', 'طلب', 'سداد', 'سحب', 'إيداع', 'تحويل',
    ]);
    expect(buttons[0]!.className).toContain('mds-quick-actions-tile--featured');
    // أسماء القارئ من عمود «للقارئ» §2.2.
    expect(buttons[3]!.getAttribute('aria-label')).toBe('طلب جديد بموعد');

    // والمالية: الدرج نفسه (الترتيب واحد في الشاشتين — اليد تحفظ المكان).
    await goFinance();
    const financeButtons = drawerButtons(document.querySelector('[data-sim-screen-body="finance"]'));
    expect(financeButtons.map((b) => b.textContent)).toEqual([
      'بيع', 'تحصيل', 'مصروف', 'طلب', 'سداد', 'سحب', 'إيداع', 'تحويل',
    ]);
  }, 30000);

  test('«حوّل» حُذف من عنوان «فلوسك» في «المالية» (81ب-4: فعل واحد في مكان واحد)', async () => {
    await enterOwner();
    await goFinance();
    const finance = document.querySelector('[data-sim-screen-body="finance"]');
    expect(finance).toBeTruthy();
    // لا زر «حوّل» في الشاشة كلها — الفعل صار زر «تحويل» في الدرج وحده.
    const hawwal = [...document.querySelectorAll('button')].filter((b) =>
      (b.getAttribute('aria-label') ?? b.textContent ?? '').trim() === 'حوّل',
    );
    expect(hawwal.length).toBe(0);
    // وزر «تحويل» موجود في الدرج.
    expect(drawerButtons(finance).some((b) => (b.textContent ?? '').includes('تحويل'))).toBe(true);
  }, 30000);

  // ── التدفقات الثمانية من الشاشتين: يضغط، ويتحقق من عنوان النموذج
  //    وخياره، ثم يحفظ ويتحقق من الرصيد (بند الاختبار 3 من الجزء 1). ──
  for (const flow of FLOWS) {
    test(`من «مشروعي الآن»: «${flow.label}» يفتح نموذجه على خياره ويحفظ ويتحقق من الرصيد`, async () => {
      await enterOwner();
      await press(drawerButton(flow.label, document.querySelector('[data-sim-screen-body="today"]')));
      await settle(400);
      await flow.run('today');
    }, 30000);

    test(`من «المالية»: «${flow.label}» يفتح نموذجه على خياره ويحفظ ويتحقق من الرصيد`, async () => {
      await enterOwner();
      await goFinance();
      await press(drawerButton(flow.label, document.querySelector('[data-sim-screen-body="finance"]')));
      await settle(400);
      await flow.run('finance');
    }, 30000);
  }
});
