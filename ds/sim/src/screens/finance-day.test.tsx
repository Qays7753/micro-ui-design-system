/**
 * جولة المستخدم — the finance day works end to end: the movement form saves
 * a real movement (in/transfer/yesterday), the payment sheet pays a debt
 * with its «اكتب مبلغاً حتى … د» error, the debt/fund/movement object sheets
 * carry the object's real data, and the draft is saved or discarded from its
 * sheet. All through the REAL UI (render + press), the established pattern.
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { App } from '../App';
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
  await press(screen.getByText('ورشة الياسمين للخياطة'));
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

async function pick(name: string, index = 0) {
  // متحكم النوع الحقيقي: أجزاؤه أزرار داخل الورقة.
  const el = sheetButtons(new RegExp(`^${name}$`))[index]!;
  await press(el);
}

/** اختيار صندوق من FundPicker الحقيقي: ثلاثة صناديق (75ج) فيظل النمط
    رقاقات (radiogroup بأسماء بالأرصدة) — نعين بالنمط وموضع الحقل داخل الورقة. */
async function pickFund(name: RegExp, occurrence = 0) {
  await press(sheetButtons(name)[occurrence]!);
  await act(async () => { await new Promise((r) => setTimeout(r, 60)); });
}

describe('جولة المستخدم — المالية تعمل من أولها لآخرها', () => {
  test('ر2.1: تسجيل حركة داخل 145.750 في الحساب من سلمى الحوراني', async () => {
    await ownerFinance();
    // ملاحظات المالك 0.3.14 — بلا «سجّل حركة» في المالية: الداخل من الأزرار السريعة.
    await clickEl(screen.getByText('بيع')); // MAIN-SCREENS 3.3: بلاطة الشبكة المميزة — التسمية القصيرة
    await pick('داخل');
    type(/المبلغ/, '145.750');
    // FundPicker الحقيقي: ثلاثة صناديق رقاقات بأسماء بالأرصدة — رقاقة «الحساب»
    await pickFund(/^الحساب/);
    // PartyPicker الحقيقي: الحقل ← الورقة ← كتابة الاسم ← صف الإضافة
    await press(sheetButtons(/^الطرف/)[0]!);
    await act(async () => { await new Promise((r) => setTimeout(r, 60)); });
    // ورقة الطرف: حقل البحث بعنوان «الطرف» — سلمى من الأطراف المعروفين
    //  فصفها يظهر مباشرة (والضغط يختارها ويغلق الورقة)
    type(/الطرف/, 'سلمى الحوراني', 'input');
    await act(async () => { await new Promise((r) => setTimeout(r, 60)); });
    // نص الصف يبدأ بعلامة الحرف (س) قبل الاسم — النمط بلا مرساة
    await press(sheetButtons(/سلمى الحوراني/)[0]!);
    await act(async () => { await new Promise((r) => setTimeout(r, 60)); });
    await press(screen.getByText('احفظ الحركة'));
    // الحركة حُفظت: رصيد الحساب صار 327.250 + 145.750 = 473.000 — رصيد
    //  بلطة Tile الحقيقية (Money بأرباعية amount-row داخل البلطة)
    const bankTile = [...document.querySelectorAll('.mds-tile')]
      .find((el) => el.textContent?.includes('الحساب'));
    expect(bankTile?.textContent).toContain('473');
    // صف التحصيل الموجود (ح13): MovementRow الحقيقي — الطرف أولًا ثم ورد
    //  مانج في سطره الثاني («تحصيل · حساب»).
    const collectRow = [...document.querySelectorAll('.mds-movement-row')]
      .find((el) => el.textContent?.includes('سلمى الحوراني') && el.textContent?.includes('تحصيل'));
    expect(collectRow).toBeTruthy();
  });

  test('ر2.2: تحويل 45 من درج الكاش إلى الحساب — ومن وإلى لا يكونان الصندوق نفسه', async () => {
    await ownerFinance();
    // ملاحظات المالك 0.3.14 — التحويل ليس مفتاحًا سريعًا: المفتاح يفتح
    // الورقة (preset داخل) ثم «تحويل» من نوع الحركة داخلها.
    await clickEl(screen.getByText('بيع')); // MAIN-SCREENS 3.3: بلاطة الشبكة المميزة — التسمية القصيرة
    await pick('تحويل');
    type(/المبلغ/, '45');
    // FundPicker الحقيقيان: «من» = درج الكاش (الرقاقة الأولى) ثم «إلى» =
    //  الحساب (الرقاقة الثانية — الأسماء مكررة بين المجموعتين فنعين بالموضع)
    await pickFund(/^درج الكاش/, 0);
    await pickFund(/^الحساب/, 1);
    // جرّب الصندوق نفسه في «إلى»: خطأ ظاهر والحفظ معطّل
    await pickFund(/^درج الكاش/, 1);
    expect(screen.getByText('من وإلى لا يكونان الصندوق نفسه.')).toBeTruthy();
    const save = screen.getByText('احفظ الحركة').closest('button')!;
    expect(save.hasAttribute('disabled')).toBe(true);
    // صحّح «إلى» إلى الحساب واحفظ
    await pickFund(/^الحساب/, 1);
    await press(save);
    // الحساب صار 327.250 + 45 = 372.250 — بلطة Tile الحقيقية
    const bankTile = [...document.querySelectorAll('.mds-tile')]
      .find((el) => el.textContent?.includes('الحساب'));
    expect(bankTile?.textContent).toContain('372.25');
  });

  test('الحفظ معطّل بلا نوع أو مبلغ، والسبب مكتوب للمستخدم', async () => {
    await ownerFinance();
    // ملاحظات المالك 0.3.14 — الورقة تفتح من الأزرار السريعة (preset داخل
    // ونوعه جاهز)، فالسبب المكتوب أولًا هو المبلغ؛ وتحويل النوع إلى «تحويل»
    // يجعل السبب «اختر من وإلى».
    await clickEl(screen.getByText('بيع')); // MAIN-SCREENS 3.3: بلاطة الشبكة المميزة — التسمية القصيرة
    const save = screen.getByText('احفظ الحركة').closest('button')!;
    expect(save.hasAttribute('disabled')).toBe(true);
    expect(screen.getByText('اكتب المبلغ.')).toBeTruthy();
    await pick('تحويل');
    type(/المبلغ/, '45');
    expect(screen.getByText('اختر من وإلى.')).toBeTruthy();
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
    type(/المبلغ/, '50');
    expect(screen.getByText('اكتب مبلغاً حتى 45.000 د.')).toBeTruthy();
    const save = screen.getAllByText('تحصيل')
      .find((el) => el.closest('.mds-sheet-panel') === topPanel())!
      .closest('button')!;
    expect(save.hasAttribute('disabled')).toBe(true);
    type(/المبلغ/, '35');
    await pickFund(/^درج الكاش/);
    await press(save);
    // المتبقي 10 د ظاهر في صف الدين
    expect(screen.getAllByText(/^10$/).length).toBeGreaterThanOrEqual(1);
  });

  test('ورقة الصندوق تحمل رصيده وحركاته، والمسودة تُجاهل من ورقتها', async () => {
    await ownerFinance();
    await press(screen.getAllByText('درج الكاش')[0]!);
    // ورقة الصندوق تحمل رصيده (القسم خلفها بلطات Tile الحقيقية بلا سطر رصيد)
    expect(screen.getAllByText('الرصيد الآن').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('حركة لم تُحفظ على هذا الصندوق')).toBeTruthy();
    // إصلاح سجل #5: المبلغ عبر Money داخل الصف («7 د مسودة»).
    await press(screen.getAllByText(/مسودة/).find((el) => el.tagName === 'SPAN') ?? screen.getAllByText(/مسودة/)[0]);
    await press(screen.getByText('تجاهل المسودة'));
    expect(screen.queryByText(/طباعة/)).toBeNull();
  });

  test('حفظ المسودة من ورقتها يرفعها للحركات (س6)', async () => {
    await ownerFinance();
    await press(screen.getByText(/مسودة · طباعة/));
    await press(screen.getByText('احفظ المسودة'));
    // الالتزام في لحظة الظهور (onSaveShown بعد ثبات ✓ 500) — لا في الضغط:
    // إعادة رسم الورقة عند الضغط تفكّ SaveButton فيلغي مؤقّت الظهور فلا
    // إغلاق أصلًا (جولة التحقق 0.3.17). الجولة الحقيقية تنتظر الإغلاق.
    await act(async () => { await new Promise((r) => setTimeout(r, 800)); });
    // رصيد درج الكاش بعد الخصم: 271.250 - 7 = 264.250 في بلطة Tile الحقيقية
    const cashTile = [...document.querySelectorAll('.mds-tile')]
      .find((el) => el.textContent?.includes('درج الكاش'));
    expect(cashTile?.textContent).toContain('264.25');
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
    // البلطات الأربع بلطات المكتبة الحقيقية بخيارَي 79أ: auto وcontent
    expect(grid!.querySelectorAll('.mds-tile').length).toBe(4);
    expect(grid!.querySelectorAll('.mds-tile[data-ds-corner="auto"]').length).toBe(4);
    expect(grid!.querySelectorAll('.mds-tile--height-content').length).toBe(4);
    // قاعدة المكتبة نفسها تحمل التكديد (Tile.css): minmax(0,1fr)
    // واستعلام الحاوية بتكديس العمود الواحد.
    const tileCss = readFileSync(join(__dirname, '../../../../ds/src/components/Tile/Tile.css'), 'utf8');
    expect(tileCss).toMatch(/grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/s);
    expect(tileCss).toMatch(/@container\s*\(max-width:\s*13rem\)/s);
  });

  test('بطاقات «يحتاجك» في اليوم تفتح ورقة الكائن (§5.1)', async () => {
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('ورشة الياسمين للخياطة'));
    // S-نقل: بطاقة العرض NextActionCard — الفعل الأساسي «افتح التوصيلة»
    // هو الذي يفتح ورقة الكائن (الشارة نصها «عرض سعر ساري» لا زر).
    await press(screen.getByRole('button', { name: 'افتح التوصيلة' }));
    // ورقة الكائن تُفتح على ت1 (محتوى التوصيل الكامل يأتي في وحدة التوصيل SU3)
    const sheet = document.querySelector('.mds-sheet');
    expect(sheet).toBeTruthy();
    expect(sheet!.getAttribute('aria-label')).toContain('ت1');
  });
});
