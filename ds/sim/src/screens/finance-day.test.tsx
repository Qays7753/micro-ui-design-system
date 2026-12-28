/**
 * جولة المستخدم — the finance day works end to end: the movement form saves
 * a real movement (in/transfer/yesterday), the payment sheet pays a debt
 * with its «اكتب مبلغاً حتى … د» error, the debt/fund/movement object sheets
 * carry the object's real data, and the draft is saved or discarded from its
 * sheet. All through the REAL UI (render + press), the established pattern.
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { App } from '../App';
import { SIM_OPENED_AT } from '../clock';
import { SimProvider } from '../state/store';

afterEach(cleanup);

// The state persists to localStorage (decision 2) — clean it before every
// test so each one starts from the §5.2 original data.
beforeEach(() => window.localStorage.clear());

async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
}

/** A native-click press (the marker cards use onClick). */
async function clickEl(el: Element) {
  fireEvent.click(el);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
}

function type(label: RegExp, value: string, selector?: string) {
  const field = screen.getByLabelText(label, selector ? { selector } : {}) as HTMLInputElement;
  fireEvent.change(field, { target: { value } });
}

async function ownerFinance() {
  render(
    <SimProvider>
      <App />
    </SimProvider>,
  );
  await press(screen.getByText('Zman Greens'));
  // ← المالية عبر التبويب
  const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'المالية')!;
  await press(tab);
}

/** A SegmentedControl segment press: the first button with that exact name
 *  (the caller passes an index when من/إلى duplicate the names). */
/** كل أزرار الورقة المفتوحة (الخلفية خلف الورقة تحمل أسماء متشابهة —
    مثل بطاقات الصناديق — فالبحث محصور في الورقة). */
function sheetButtons(name: RegExp): HTMLElement[] {
  // كل الأوراق المفتوحة (المتداخلة فوق بعضها بترتيب DOM لا يضمن الأعلى).
  return [...document.querySelectorAll('.mds-sheet')].flatMap(
    (sheet) =>
      [...sheet.querySelectorAll<HTMLElement>('[role="button"], button, [role="option"]')].filter(
        (b) => (b.getAttribute('aria-label') ?? b.textContent ?? '').match(name) !== null,
      ),
  );
}


/** اختيار صندوق من FundPicker الحقيقي: ثلاثة صناديق (75ج) فيظل النمط
    رقاقات (radiogroup بأسماء بالأرصدة) — نعين بالنمط وموضع الحقل داخل الورقة. */
async function pickFund(name: RegExp, occurrence = 0) {
  await press(sheetButtons(name)[occurrence]!);
  await act(async () => { await new Promise((r) => setTimeout(r, 60)); });
}

describe('جولة المستخدم — المالية تعمل من أولها لآخرها', () => {
  test('ر2.1: بيع مباشر 145.750 عبر P-60 — والحساب يرتفع بالتحصيل الفوري', async () => {
    await ownerFinance();
    // القرار 80ب: بلاطة «بيع» تفتح نموذج «بيع أو طلب» P-60 لا ورقة الحركة.
    await clickEl(screen.getByText('بيع'));
    await act(async () => { await new Promise((r) => setTimeout(r, 150)); });
    // بند نصي بسعر 145.750
    await press(screen.getByRole('button', { name: 'إضافة منتج' }));
    const search = (await screen.findByPlaceholderText('اكتب اسم المنتج أو الوصف')) as HTMLInputElement;
    fireEvent.change(search, { target: { value: 'صينية كنافة' } });
    await act(async () => { await new Promise((r) => setTimeout(r, 60)); });
    await press(screen.getByRole('button', { name: /^صينية كنافة/ }));
    const priceField = screen.getByLabelText(/سعر البيع للوحدة/) as HTMLInputElement;
    fireEvent.change(priceField, { target: { value: '145.750' } });
    await press(screen.getByRole('button', { name: 'حفظ' }));
    // اليوم: بيع مباشر — «حصّلت المبلغ كاملاً» (الافتراضي) من الحساب
    const fundChips = screen.getAllByRole('radio').filter((r) => /الحساب/.test(r.textContent ?? ''));
    await press(fundChips[fundChips.length - 1]!);
    await press(screen.getByRole('button', { name: 'حفظ وتم التسليم' }));
    await act(async () => { await new Promise((r) => setTimeout(r, 300)); });
    // رصيد الحساب 327.250 + 145.750 = 473.000 — بلطة Tile
    const bankTile = [...document.querySelectorAll('.mds-tile')]
      .find((el) => el.textContent?.includes('الحساب'));
    expect(bankTile?.textContent).toContain('1,524.750'); // 1.379.000 + 145.750
  });

  test('ر2.2: تحويل 45 من الكاش إلى الحساب من زر «تحويل» في الدرج (81ب)', async () => {
    await ownerFinance();
    // القرار 81ب: «حوّل» حُذف من عنوان «فلوسك» — «تحويل» زر في الدرج
    // وحده (فعل واحد في مكان واحد) ويفتح نموذج التحويل P-66 (من/إلى
    // بالرصيد تحت كل صندوق وزر تبديل — لا ورقة الحركة العامة).
    // البلاطة تُفعّل بـonClick الأصلي فالنقرة صريحة.
    await clickEl(screen.getByRole('button', { name: 'تحويل بين الصناديق' }));
    await act(async () => { await new Promise((r) => setTimeout(r, 150)); });
    expect(document.querySelector('.mds-sheet-title')?.textContent).toBe('تحويل');
    // الافتراضي من النقد (الكاش) إلى الحساب — اكتب المبلغ واحفظ.
    type(/المبلغ/, '45');
    const save = document.querySelector('.mds-sheet .mds-action-bar button')!; // §4.1-3: الحفظ في شريط إجراءات الورقة
    await press(save);
    await act(async () => { await new Promise((r) => setTimeout(r, 500)); });
    const bankTile = [...document.querySelectorAll('.mds-tile')]
      .find((el) => el.textContent?.includes('الحساب'));
    expect(bankTile?.textContent).toContain('1,424.000'); // 1.379.000 + 45
  });

  test('الحفظ معطّل بلا مبلغ في نموذج التحويل P-66، والصندوقان نفسهما مرفوضان', async () => {
    await ownerFinance();
    // القرار 81ب: مدخل التحويل زر «تحويل» في الدرج.
    await clickEl(screen.getByRole('button', { name: 'تحويل بين الصناديق' }));
    await act(async () => { await new Promise((r) => setTimeout(r, 150)); });
    const save = document.querySelector('.mds-sheet .mds-action-bar button')!; // §4.1-3: الحفظ في شريط إجراءات الورقة
    expect(save.hasAttribute('disabled')).toBe(true);
    type(/المبلغ/, '45');
    // الصندوقان نفسهما (الافتراضيان مختلفان — اجعل «إلى» كـ«من»)
    await pickFund(/^الكاش/, 1);
    expect(screen.getByText('من وإلى لا يكونان الصندوق نفسه.')).toBeTruthy();
    await pickFund(/^الحساب/, 1);
    expect(screen.queryByText('من وإلى لا يكونان الصندوق نفسه.')).toBeNull();
  });

  test('ر2.3: تحصيل على د1 — المبلغ الأكبر يُرفض برسالة المواصفة، والصحيح يُحصّل', async () => {
    await ownerFinance();
    // القرار 75 (أ.2): ديون «لك» صف BalanceRow حقيقي في سطح القائمة —
    //  نعيين صف سلمى بمجموعتها («لك»)؛ الصف قابل للضغط (أحداث المؤشر
    //  عليه مباشرة — ليس زراً).
    const row = [...document.querySelectorAll('#finance-for-you .mds-balance-row')]
      .find((el) => el.textContent?.includes('سلمى الحوراني'))!;
    await press(row);
    expect(screen.getByText('الإجمالي')).toBeTruthy();
    // R4-14: بلاطة العمليات صارت «تحصيل» أيضاً — نعيين زر الورقة بتحديد
    //  الأقرب إلى لوحها حتى لا تتطابق البلاطة خلفها.
    // فلاش-أودِت 1 (سلسلة الأوراق): الورقة العليا آخر .mds-sheet-panel في
    //  DOM — التحتية (ورقة الدين) تبقى مركّبة تحتها فالتعيين عليها.
    const topPanel = () => [...document.querySelectorAll('.mds-sheet-panel')].at(-1)!;
    const collectBtn = screen.getAllByText('تحصيل')
      .find((el) => el.closest('.mds-sheet-panel') === topPanel())!;
    await press(collectBtn);
    type(/المبلغ/, '200');
    expect(screen.getByText('اكتب مبلغاً حتى 187.500 د.')).toBeTruthy();
    const save = screen.getAllByText('تحصيل')
      .find((el) => el.closest('.mds-sheet-panel') === topPanel())!
      .closest('button')!;
    expect(save.hasAttribute('disabled')).toBe(true);
    type(/المبلغ/, '35');
    await pickFund(/^الكاش/);
    await press(save);
    // المتبقي 152.500 د ظاهر في صف الدين
    expect(screen.getAllByText(/^152$/).length).toBeGreaterThanOrEqual(1);
  });

  test('ورقة الصندوق تحمل رصيده وحركاته، والمسودة تُجاهل من ورقتها', async () => {
    await ownerFinance();
    // بطاقة «الكاش» (القرار 88 §3/M01: الاسم على البطاقة، والاسم الكامل
    // «الكاش» يبقى للبيانات) — الضغط يفتح ورقة الصندوق.
    const cashCard = [...document.querySelectorAll('#finance-funds .mds-tile')]
      .find((el) => el.querySelector('.mds-tile-header-label')?.textContent === 'الكاش')!;
    await press(cashCard);
    // ورقة الصندوق تحمل رصيده (القسم خلفها بلطات Tile الحقيقية بلا سطر رصيد)
    expect(screen.getAllByText('الرصيد الآن').length).toBeGreaterThanOrEqual(1);
    // القرار 85 (ج1-ج): مسودة الورقة صف MovementRow بشارة «لم يُحفظ»
    // (كانت ObjectRow بقلم وكلمة مسودة ملحومة) — نعيينه بوصفه الصريح.
    const sheetDraftRow = [...document.querySelectorAll('.mds-sheet .mds-movement-row')].find((el) =>
      el.textContent?.includes('رول طباعة UV DTF — تجربة'),
    )!;
    expect(sheetDraftRow.textContent).toContain('لم يُحفظ');
    await press(sheetDraftRow);
    await press(screen.getByText('تجاهل المسودة'));
    expect(screen.queryByText(/طباعة/)).toBeNull();
  });

  test('حفظ المسودة من ورقتها يرفعها للحركات (س6)', async () => {
    await ownerFinance();
    // القرار 85 (ج1-ب): مسودة «يحتاجك» صف MovementRow — نعيينه بوصفه
    // (تسميته الوصف نفسه والكلمة في شارة «لم يُحفظ»).
    const draftRow = [...document.querySelectorAll('.mds-movement-row')].find((el) =>
      el.textContent?.includes('رول طباعة UV DTF — تجربة'),
    )!;
    await press(draftRow);
    await press(screen.getByText('احفظ المسودة'));
    // الالتزام في لحظة الظهور (onSaveShown بعد ثبات ✓ 500) — لا في الضغط:
    // إعادة رسم الورقة عند الضغط تفكّ SaveButton فيلغي مؤقّت الظهور فلا
    // إغلاق أصلًا (جولة التحقق 0.3.17). الجولة الحقيقية تنتظر الإغلاق.
    await act(async () => { await new Promise((r) => setTimeout(r, 800)); });
    // رصيد الكاش بعد الخصم: 271.250 - 7 = 264.250 في بطاقة Tile الحقيقية
    const cashTile = [...document.querySelectorAll('#finance-funds .mds-tile')]
      .find((el) => el.querySelector('.mds-tile-header-label')?.textContent === 'الكاش');
    expect(cashTile?.textContent).toContain('885.750');
  });

  test('فحص 13.1 (ق1): شبكة المكتبة نفسها بعد إصلاح 152 — الرصيد يتكدّد بلا فيض عند الخط الكبير', async () => {
    await ownerFinance();
    // البند 160 (تنسيق الأول): عادت الشبكة إلى .mds-tile-grid نفسها —
    // إصلاح 152 (minmax(0,1fr) واستعلام الحاوية 13rem الذي يقرأ rem
    // فيتضايق مع كبر الخط) حمل تكديد 200% بلا فيض، فلم يبق للمضيف صنف
    // خاص. أي عودة لصنف مضيف خاص هنا تعيد الازدواج فيكسر هذا الاختبار.
    const grid = document.querySelector('#finance-funds .mds-tile-grid');
    expect(grid).toBeTruthy();
    expect(document.querySelector('#finance-funds .sim-funds-grid')).toBeNull();
    // البطاقات الأربع بطاقات مال المكتبة الحقيقية (القرار 88 §6:
    // align="center" وcorner="none" وشريط المبلغ) — والصنف المضيف
    // الوحيد قاعدة M06 لصندوق واحد (لا تركب في بذرة الصندوقين).
    expect(grid!.querySelectorAll('.mds-tile').length).toBe(4);
    expect(grid!.querySelectorAll('.mds-tile--center').length).toBe(4);
    expect(grid!.querySelectorAll('.mds-tile[data-ds-corner="none"]').length).toBe(4);
    expect(grid!.querySelectorAll('.mds-tile--amount-a').length).toBe(4);
    expect(grid!.querySelectorAll('.sim-money-tile-span-row').length).toBe(0);
    // قاعدة المكتبة نفسها تحمل التكديد (Tile.css): minmax(0,1fr)
    // واستعلام الحاوية بتكديس العمود الواحد.
    const tileCss = readFileSync(join(__dirname, '../../../../ds/src/components/Tile/Tile.css'), 'utf8');
    expect(tileCss).toMatch(/grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/s);
    expect(tileCss).toMatch(/@container\s*\(max-width:\s*13rem\)/s);
  });

  test('بطاقات «يحتاجك» في اليوم تفتح ورقة الكائن (§5.1)', async () => {
    /* تثبيت الساعة عند ثلاث ساعات بعد الفتح: انتهاء العرض يومها دائماً
     * فيكون أول «يحتاجك» (وزره «اعرض السعر») أياً كانت ساعة التشغيل —
     * وبين 22:00 و24:00 UTC يعبر الانتهاء منتصف الليل فيغيب عن المعروض.
     * Date وحدها مزيفة فالمؤقتات الحية كما هي. */
    vi.useFakeTimers({ toFake: ['Date'], now: SIM_OPENED_AT + 3 * 60 * 60 * 1000 });
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('Zman Greens'));
    /* MICRO-R7 (05 §4): بطاقة «يحتاجك» الواحدة NeedsYou — أول القائمة
     * غالباً العرض (ينتهي اليوم) فيكون الكبيرة وزره «اعرض السعر» يفتح
     * صفحة التوصيلة، وإن نزل صفاً فضغط الصف يفتح الشيء نفسه — أياً كان
     * موقعه بحسب الساعة، الاثنان يفتحان ورقة ت1. */
    const needs = document.querySelector('[data-section-kind="needs-you"]')!;
    const quoteRow = [...needs.querySelectorAll('.mds-object-row')].find((r) =>
      (r.textContent ?? '').includes('ردّ على عرض عمر الزعبي'),
    ) as HTMLElement | undefined;
    const quoteBtn = [...needs.querySelectorAll('button')].find((b) => b.textContent === 'اعرض السعر') as HTMLElement | undefined;
    expect(quoteRow || quoteBtn).toBeTruthy();
    await press(quoteRow ?? quoteBtn!);
    // ورقة الكائن تُفتح على ت1 (محتوى التوصيل الكامل يأتي في وحدة التوصيل SU3)
    // — القرار 83 (فحص المكوّنات 25/12/2026): عنوان الورقة وجهة التوصيل
    // بلا رقم داخلي.
    const sheet = document.querySelector('.mds-sheet');
    expect(sheet).toBeTruthy();
    expect(sheet!.getAttribute('aria-label')).toBe('إلى مرج الحمام');
    vi.useRealTimers();
  });
});
