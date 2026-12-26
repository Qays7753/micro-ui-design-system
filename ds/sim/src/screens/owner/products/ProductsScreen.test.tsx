/**
 * ProductsScreen.test.tsx — «منتجاتي» P-22/P-23/P-24 (الكونسبت §9):
 * القائمة بصفوفها (السعر والتكلفة أو «غير معروفة»)، والقسم المطوي
 * للمؤرشف، والحالة الفارغة بزرها، والمحرر بحقوله الأربعة وتكلفة الوحدة
 * الحية، والأرشفة بتأكيدها وإلغاؤها، والمنتجات في اختيار البند P-61
 * بالسعر والتكلفة، والربح المتوقع من تكلفة المنتج يختفي إذا كانت غير
 * معروفة، وتعديل المنتج لا يغيّر طلباً سابقاً (INV-7/R-17)، وزر الأداة 1
 * يفتحها بلا نقل بيانات.
 */
import { afterEach, describe, expect, it } from 'vitest';
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { App } from '../../../App';
import { SimProvider } from '../../../state/store';
import { productUnitCost, PRODUCTS } from '../../../data';
import type { Product } from '../../../data/products';
import { DATA_VERSION } from '../../../state/storage';

afterEach(() => {
  cleanup();
  window.localStorage.clear();
});

async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
}

async function enterOwner() {
  render(
    <SimProvider>
      <App />
    </SimProvider>,
  );
  await waitFor(() => expect(document.querySelector('[data-sim-role-screen]')).toBeTruthy(), { timeout: 2500 });
  await press(screen.getByText('Zman Greens'));
  await act(async () => {
    await new Promise((r) => setTimeout(r, 300));
  });
}

/** الدخول إلى منتجاتي: تبويب «الطلبات» ثم زر «المنتجات» في رأسها (P-20). */
async function openProducts() {
  await enterOwner();
  const ordersTab = screen.getAllByRole('tab').find((b) => b.textContent === 'الطلبات')!;
  await press(ordersTab);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 350));
  });
  // زر «المنتجات» النصي في صف إجراءات القائمة (عرض القائمة هو الافتراضي).
  await waitFor(() => expect(screen.getByRole('button', { name: 'المنتجات' })).toBeTruthy(), { timeout: 2500 });
  await press(screen.getByRole('button', { name: 'المنتجات' }));
  await act(async () => {
    await new Promise((r) => setTimeout(r, 400));
  });
  await waitFor(() => expect(document.querySelector('[data-sim-screen-body="products"]')).toBeTruthy());
}

function setField(label: string, value: string) {
  const input = document.querySelector<HTMLInputElement>(`input[aria-label="${label}"]`);
  expect(input).not.toBeNull();
  fireEvent.change(input!, { target: { value } });
}

/** لقطة الجهاز: التطبيق يغلّف نفسه بمزوّده الخاص (App.tsx)، فالمصدر الصادق
 *  لتحقق مستوى التطبيق هو اللقطة المحفوظة التي يكتبها المزود عند كل تغيير
 *  (قرار المالك 2) — لا مزوّد خارجي ثانٍ لا يقرأه التطبيق أصلاً. */
function deviceSnapshot(): {
  orders: { customer: string; lines?: { product: string; price: number }[] }[];
  products: { name: string; unitPrice: number; components: unknown[] }[];
} | null {
  try {
    const raw = window.localStorage.getItem(`micro-sim:v${DATA_VERSION}`);
    return raw ? (JSON.parse(raw).state ?? null) : null;
  } catch {
    return null;
  }
}

describe('P-22 — قائمة منتجاتي', () => {
  it('الصف: الاسم والوحدة وسعر البيع وتكلفة الوحدة (مجموع المكونات) أو «غير معروفة»', async () => {
    await openProducts();
    const body = document.querySelector('[data-sim-screen-body="products"]')!;
    // توزيعة عصارية (قطعة): 2.250 د وتكلفته 1.100 د (مجموع مكوناته).
    const shirt = [...body.querySelectorAll('.mds-object-row')].find((r) => r.textContent?.includes('توزيعة عصارية'))!;
    expect(shirt.textContent).toContain('قطعة');
    expect(shirt.textContent).toContain('2.250');
    expect(shirt.textContent).toContain('1.100');
    // الجزء 2 (ترتيب «منتجاتي»): السعر أهم رقم — في جهة القيمة من الصف.
    expect(shirt.querySelector('.mds-object-row-value')!.textContent).toContain('2.250');
    // والسطر الثاني «التكلفة {المبلغ}» وحده (لا «سعر البيع للوحدة» فيه —
    // قصير فلا يلتف؛ «9 دينار و250 فلس» نص القارئ المخفي داخل Money).
    expect(shirt.querySelector('.mds-object-row-caption')!.textContent).toContain('التكلفة 1.100');
    expect(shirt.querySelector('.mds-object-row-caption')!.textContent).not.toContain('سعر البيع للوحدة');
    // والوحدة لا تُكرر ما في الاسم («طقم شموع معطرة · طقم» — الوحدة داخل الاسم):
    // طقم شموع بلا «· طقم»، وتوزيعة عصارية بوحدتها «قطعة».
    const suit = [...body.querySelectorAll('.mds-object-row')].find((r) => r.textContent?.includes('طقم شموع معطرة'))!;
    expect(suit.querySelector('.mds-object-row-title')!.textContent).toBe('طقم شموع معطرة — 3 عطور');
    expect(shirt.querySelector('.mds-object-row-title')!.textContent).toBe('توزيعة عصارية — عبوة كونكريت · قطعة');
    // والعنوان غير مكرر: الشريط وحده (لا Section ثانٍ تحت الشريط).
    expect(body.querySelectorAll('.mds-section-title').length).toBe(0);
    // والصفوف النشطة كلها داخل سطح واحد.
    const surfaces = [...body.querySelectorAll('.mds-surface')];
    const activeSurface = surfaces.find((s) => s.querySelector('.mds-object-row')?.textContent?.includes('توزيعة عصارية'));
    expect(activeSurface).toBeTruthy();
    // طباعة UV DTF: بلا مكونات — «غير معروفة».
    const measure = [...body.querySelectorAll('.mds-object-row')].find((r) => r.textContent?.includes('طباعة UV DTF'))!;
    expect(measure.textContent).toContain('غير معروفة');
    // مؤرشفة البذرة (صبار صغير) ليست في القائمة النشطة — في القسم المطوي.
    expect([...body.querySelectorAll('.mds-object-row')].some((r) => r.textContent?.includes('صبار صغير'))).toBe(false);
  });

  it('المؤرشفة داخل قسم مطوي «المنتجات المؤرشفة» يفتح ويغلق، وصفها بوسم «مؤرشفة»', async () => {
    await openProducts();
    // رأس القسم المطوي زر onClick حقيقي (23.18) — يُضغط بclick.
    const archivedHead = screen.getByText('المنتجات المؤرشفة').closest('button')!;
    fireEvent.click(archivedHead);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 80));
    });
    const body = document.querySelector('[data-sim-screen-body="products"]')!;
    const archivedRow = [...body.querySelectorAll('.mds-object-row')].find((r) => r.textContent?.includes('صبار صغير'));
    expect(archivedRow).toBeTruthy();
    expect(archivedRow!.textContent).toContain('مؤرشفة');
  });

  it('زر «إضافة منتج» في الرأس يفتح محرر P-23 فارغاً', async () => {
    await openProducts();
    await press(screen.getByRole('button', { name: 'إضافة منتج' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 350));
    });
    expect(document.querySelector('.mds-sheet')).not.toBeNull();
    expect(screen.getByLabelText('الاسم')).toBeTruthy();
    expect(screen.getByLabelText('الوحدة')).toBeTruthy();
    expect(screen.getByLabelText('سعر البيع للوحدة')).toBeTruthy();
    expect(screen.getByText('إضافة مكوّن')).toBeTruthy();
  });
});

describe('P-23 — المحرر: الحقول وتكلفة الوحدة الحية والحفظ', () => {
  it('تكلفة الوحدة تتحدث مع الكتابة، والحفظ يضيف المنتج للقائمة بقيمه', async () => {
    await openProducts();
    await press(screen.getByRole('button', { name: 'إضافة منتج' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 350));
    });
    // بلا مكونات: «غير معروفة» (داخل الورقة — صف القائمة خلفها أيضًا يحملها).
    expect(document.querySelector('.mds-sheet')!.textContent).toContain('غير معروفة');
    setField('الاسم', 'فستان سهرة');
    setField('الوحدة', 'قطعة');
    setField('سعر البيع للوحدة', '55');
    await press(screen.getByText('إضافة مكوّن'));
    setField('المكوّن', 'شيفون');
    setField('التكلفة', '20');
    await act(async () => {
      await new Promise((r) => setTimeout(r, 60));
    });
    // تكلفة الوحدة تتحدث مع الكتابة: 20.000 د.
    expect(document.querySelector('.mds-sheet')!.textContent).toContain('20.000');
    // زر الحفظ في شريط إجراءات الورقة (§4.10-2).
    const bar = document.querySelector('.mds-sheet .mds-action-bar');
    expect(bar).not.toBeNull();
    expect(bar?.querySelector('button')?.textContent).toBe('حفظ');
    await press(bar!.querySelector('button')!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 600));
    });
    await waitFor(() => expect(document.querySelector('.mds-sheet')).toBeNull(), { timeout: 1500 });
    const body = document.querySelector('[data-sim-screen-body="products"]')!;
    const added = [...body.querySelectorAll('.mds-object-row')].find((r) => r.textContent?.includes('فستان سهرة'));
    expect(added).toBeTruthy();
    expect(added!.textContent).toContain('55.000');
    expect(added!.textContent).toContain('20.000');
  });

  it('الحفظ معطّل بلا اسم أو سعر، وخطأ كل حقله تحته (E-NAME-REQUIRED وE-UNIT-PRICE-REQUIRED)', async () => {
    await openProducts();
    await press(screen.getByRole('button', { name: 'إضافة منتج' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 350));
    });
    const save = document.querySelector('.mds-sheet .mds-action-bar button')!;
    expect(save.hasAttribute('disabled')).toBe(true);
    // الاسم وحده: خطأ السعر تحته حيًّا (كُتب الاسم والسعر ناقص).
    setField('الاسم', 'منتج بلا سعر');
    await act(async () => {
      await new Promise((r) => setTimeout(r, 80));
    });
    expect(document.querySelector('.mds-sheet')!.textContent).toContain('أدخل سعر البيع للوحدة');
    // والسعر وحده: خطأ الاسم تحته.
    setField('الاسم', '');
    setField('سعر البيع للوحدة', '8');
    await act(async () => {
      await new Promise((r) => setTimeout(r, 80));
    });
    expect(document.querySelector('.mds-sheet')!.textContent).toContain('أدخل الاسم');
    expect(save.hasAttribute('disabled')).toBe(true);
    // الاثنان: لا خطأ والحفظ مفتوح.
    setField('الاسم', 'منتج كامل');
    await act(async () => {
      await new Promise((r) => setTimeout(r, 80));
    });
    expect(save.hasAttribute('disabled')).toBe(false);
  });

  it('تعديل منتج: يفتح معبّى ويتحدث في القائمة بعد الحفظ', async () => {
    await openProducts();
    const body = document.querySelector('[data-sim-screen-body="products"]')!;
    const shirt = [...body.querySelectorAll('.mds-object-row')].find((r) => r.textContent?.includes('توزيعة عصارية'))!;
    await press(shirt);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 350));
    });
    const name = document.querySelector<HTMLInputElement>('input[aria-label="الاسم"]');
    expect(name?.value).toBe('توزيعة عصارية — عبوة كونكريت');
    // المكونات معبّأة (4 مكونات) وتكلفة الوحدة 1.100 د.
    expect(document.querySelectorAll('input[aria-label="المكوّن"]').length).toBe(4);
    expect(document.querySelector('.mds-sheet')!.textContent).toContain('1.100');
    setField('سعر البيع للوحدة', '15');
    // الزر الأساسي «حفظ» — الثانوي النصي «أرشفة» يسبقه في الشريط (RTL).
    await press(document.querySelector('.mds-sheet .mds-action-bar .mds-action-bar-primary')!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 600));
    });
    await waitFor(() => expect(document.querySelector('.mds-sheet')).toBeNull(), { timeout: 1500 });
    const updated = [...document.querySelectorAll('[data-sim-screen-body="products"] .mds-object-row')].find((r) =>
      r.textContent?.includes('توزيعة عصارية'),
    )!;
    expect(updated.textContent).toContain('15.000');
  });
});

describe('P-24 — الأرشفة بتأكيدها وإلغاؤها', () => {
  it('«أرشفة» نصي بجانب «حفظ»، ثم تأكيد P-44 بنص المرجع، والمنتج ينتقل للقسم المطوي', async () => {
    await openProducts();
    const body = document.querySelector('[data-sim-screen-body="products"]')!;
    const shirt = [...body.querySelectorAll('.mds-object-row')].find((r) => r.textContent?.includes('توزيعة عصارية'))!;
    await press(shirt);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 350));
    });
    // الفعل النصي في الشريط بجانب «حفظ».
    const archive = [...document.querySelectorAll('.mds-action-bar button')].find((b) => b.textContent === 'أرشفة');
    expect(archive).toBeTruthy();
    await press(archive!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 300));
    });
    // P-24: نص التأكيد الحرفي.
    expect(screen.getByText('سيختفي المنتج من الاقتراحات. الطلبات السابقة لا تتأثر.')).toBeTruthy();
    await press(screen.getByRole('button', { name: 'أرشفة' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 500));
    });
    await waitFor(() => expect(document.querySelector('.mds-sheet')).toBeNull(), { timeout: 1500 });
    const listBody = document.querySelector('[data-sim-screen-body="products"]')!;
    expect([...listBody.querySelectorAll('.mds-object-row')].some((r) => r.textContent?.includes('توزيعة عصارية'))).toBe(false);
    // القسم المطوي يحمله الآن بوسم «مؤرشفة».
    fireEvent.click(screen.getByText('المنتجات المؤرشفة').closest('button')!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 80));
    });
    const archivedShirt = [...document.querySelectorAll('[data-sim-screen-body="products"] .mds-object-row')].find((r) =>
      r.textContent?.includes('توزيعة عصارية'),
    );
    expect(archivedShirt).toBeTruthy();
    expect(archivedShirt!.textContent).toContain('مؤرشفة');
  });

  it('إلغاء الأرشفة فوري (بلا تأكيد) من محرر المنتج المؤرشف', async () => {
    await openProducts();
    fireEvent.click(screen.getByText('المنتجات المؤرشفة').closest('button')!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 80));
    });
    const apron = [...document.querySelectorAll('[data-sim-screen-body="products"] .mds-object-row')].find((r) =>
      r.textContent?.includes('صبار صغير'),
    )!;
    await press(apron);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 350));
    });
    const unarchive = [...document.querySelectorAll('.mds-action-bar button')].find((b) => b.textContent === 'إلغاء الأرشفة');
    expect(unarchive).toBeTruthy();
    await press(unarchive!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 500));
    });
    await waitFor(() => expect(document.querySelector('.mds-sheet')).toBeNull(), { timeout: 1500 });
    const body = document.querySelector('[data-sim-screen-body="products"]')!;
    expect([...body.querySelectorAll('.mds-object-row')].some((r) => r.textContent?.includes('صبار صغير'))).toBe(true);
  });
});

describe('P-61 — المنتجات في اختيار البند، والربح المتوقع', () => {
  /** فتح نموذج البيع ثم شاشة اختيار البند (تفتح مباشرة عند بيع جديد). */
  async function openPicker() {
    await enterOwner();
    // بلاطة «بيع» السريعة تعمل بـonClick الأصلي (نمط forms.test نفسه).
    fireEvent.click(screen.getByText('بيع').closest('button')!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });
    await waitFor(() => expect(document.querySelector('[role=dialog][aria-label="بيع أو طلب"]')).toBeTruthy(), {
      timeout: 2500,
    });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 300));
    });
    // الورقة المدمجة (الثاني — P-60 على Sheet المكتبة): P-61 تفتح بزرها
    // «إضافة منتج» داخل النموذج.
    await press(screen.getByRole('button', { name: 'إضافة منتج' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 350));
    });
    await waitFor(() => expect(document.querySelector('[aria-label="إضافة منتج"]')).toBeTruthy(), { timeout: 2500 });
  }

  it('المنتجات النشطة أولاً بالسعر، والضغط يضيف بنداً بتكلفته (ربح متوقع)، والمؤرشفة لا تُقترح', async () => {
    await openPicker();
    // المؤرشفة (مرايل عمل) لا تُقترح منتجًا — صف المنتج يحمل سعره
    // («مرايل عمل · 3.500 د»)؛ أما وصفها في أوصاف الطلبات السابقة فباقٍ
    // (P-61-3: الأوصاف النصية السابقة المطابقة — ليست منتجات).
    const picker = document.querySelector('[aria-label="إضافة منتج"]')!;
    expect(
      [...picker.querySelectorAll('button')].some((b) => /صبار صغير — عبوة كونكريت · [\d.]+ د/.test(b.textContent ?? '')),
    ).toBe(false);
    // قميص رسمي بسعره.
    const shirtBtn = screen.getByText(/توزيعة عصارية — عبوة كونكريت · 2\.250 د/);
    await press(shirtBtn);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });
    // البند أُضيف ويفتح P-62 فورًا — أغلقه بحفظه ليظهر النموذج الرئيس.
    const lineDialog = document.querySelector('[aria-label="تعديل البند"]');
    expect(lineDialog).toBeTruthy();
    // البند يحمل تكلفة المنتج (9.250) في نسخته.
    await press([...lineDialog!.querySelectorAll('button')].find((b) => b.textContent === 'حفظ')!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 300));
    });
    // الربح المتوقع من تكلفة المنتج: 2.250 − 1.100 = 1.150.
    expect(screen.getByText(/الربح المتوقع 1\.150 د/)).toBeTruthy();
  });

  it('منتج بلا مكونات: بند بلا تكلفة — الربح المتوقع يختفي (§5.1)', async () => {
    await openPicker();
    await press(screen.getByText(/طباعة UV DTF — شعار الزبون · 2\.500 د/));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });
    // أغلق P-62 — المنتج بلا مكونات فالبند بلا تكلفة: لا ربح متوقع.
    const lineDialog2 = document.querySelector('[aria-label="تعديل البند"]');
    await press([...lineDialog2!.querySelectorAll('button')].find((b) => b.textContent === 'حفظ')!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 300));
    });
    expect(screen.queryByText(/الربح المتوقع/)).toBeNull();
  });
});

describe('INV-7/R-17 — تعديل المنتج لا يغيّر طلباً سابقاً', () => {
  it('بند من منتج ثم تعديل المنتج: الطلب القديم يبقى بسعره الأصلي في نسخته', async () => {
    await openPickerForOrder();
    // أنشئ طلباً بمنتج «قميص رسمي» (12.000 د) — غداً ثم العميل ثم «حفظ».
    await press(screen.getByText(/توزيعة عصارية — عبوة كونكريت · 2\.250 د/));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });
    const lineDialog3 = document.querySelector('[aria-label="تعديل البند"]');
    await press([...lineDialog3!.querySelectorAll('button')].find((b) => b.textContent === 'حفظ')!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 300));
    });
    fireEvent.pointerDown(screen.getByRole('radio', { name: /غداً/ }));
    fireEvent.pointerUp(screen.getByRole('radio', { name: /غداً/ }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    setField('اسم الزبون', 'سامي التميمي');
    await act(async () => {
      await new Promise((r) => setTimeout(r, 100));
    });
    await press(screen.getByRole('button', { name: /^حفظ$/ }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 700));
    });
    // الطلب وُجد على الجهاز: بند «قميص رسمي» بسعره الأصلي 12.000 د في نسخته.
    await waitFor(() => expect(deviceSnapshot()?.orders.some((o) => o.customer === 'سامي التميمي')).toBe(true), { timeout: 2500 });
    const orderBefore = deviceSnapshot()!.orders.find((o) => o.customer === 'سامي التميمي');
    expect(orderBefore!.lines?.[0]).toMatchObject({ product: 'توزيعة عصارية — عبوة كونكريت', price: 2250 });

    // عدّل المنتج من منتجاتي: السعر 99 وبلا مكونات (تكلفة غير معروفة).
    const ordersTab2 = screen.getAllByRole('tab').find((b) => b.textContent === 'الطلبات')!;
    await press(ordersTab2);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });
    await press(screen.getByRole('button', { name: 'المنتجات' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });
    const body = document.querySelector('[data-sim-screen-body="products"]')!;
    const shirt = [...body.querySelectorAll('.mds-object-row')].find((r) => r.textContent?.includes('توزيعة عصارية'))!;
    await press(shirt);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 350));
    });
    setField('سعر البيع للوحدة', '99');
    for (const del of [...document.querySelectorAll('button')].filter((b) => b.getAttribute('aria-label')?.startsWith('حذف،'))) {
      await press(del);
    }
    await press(document.querySelector('.mds-sheet .mds-action-bar .mds-action-bar-primary')!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 800));
    });

    // المنتج نفسه تغيّر (99 د وبلا مكونات)…
    await waitFor(
      () => expect(deviceSnapshot()?.products.find((p) => p.name === 'توزيعة عصارية — عبوة كونكريت')).toMatchObject({ unitPrice: 99000, components: [] }),
      { timeout: 2500 },
    );
    // …والطلب القديم لم يتغير: نسخته من البند باقية بسعرها الأصلي (INV-7).
    const orderAfter = deviceSnapshot()!.orders.find((o) => o.customer === 'سامي التميمي');
    expect(orderAfter!.lines?.[0]).toMatchObject({ product: 'توزيعة عصارية — عبوة كونكريت', price: 2250 });
  }, 20000);
});

async function openPickerForOrder() {
  await enterOwner();
  fireEvent.click(screen.getByText('بيع').closest('button')!);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 400));
  });
  await waitFor(() => expect(document.querySelector('[role=dialog][aria-label="بيع أو طلب"]')).toBeTruthy(), {
    timeout: 2500,
  });
  await act(async () => {
    await new Promise((r) => setTimeout(r, 300));
  });
  await press(screen.getByRole('button', { name: 'إضافة منتج' }));
  await act(async () => {
    await new Promise((r) => setTimeout(r, 350));
  });
  await waitFor(() => expect(document.querySelector('[aria-label="إضافة منتج"]')).toBeTruthy(), { timeout: 2500 });
}

describe('زر الأداة 1 — قرار المالك', () => {
  it('«احسب التكلفة والسعر» آخر القائمة يفتح الأداة 1 بلا نقل بيانات', async () => {
    await openProducts();
    await press(screen.getByText('احسب التكلفة والسعر'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });
    await waitFor(() => expect(document.querySelector('[data-sim-screen-body="pricingTool"]')).toBeTruthy(), {
      timeout: 2500,
    });
    // لا نقل بيانات: حقول الأداة فارغة (لا اسم منتج ولا تكلفة منه).
    const first = document.querySelector<HTMLInputElement>('[data-sim-screen-body="pricingTool"] input');
    expect(first?.value ?? '').toBe('');
  });
});

describe('productUnitCost — الدالة النقية', () => {
  it('مجموع المكونات، وبلا مكونات = غير معروفة (null)', () => {
    const p: Product = PRODUCTS[0]!;
    expect(productUnitCost(p)).toBe(1100);
    expect(productUnitCost({ ...p, components: [] })).toBeNull();
  });
});
