/**
 * دفعة «إعلاناتي» — R4-37: ترتيب الصفوف زمني برتبة الوقت نفسها التي
 * ترتب بها شبكة «أحدث الإعلانات» (كان فرزاً أبجدياً على النص العربي).
 * R4-41: بحث القائمة بتطبيع السوق (بحث «اكواب» يجد «أكواب»). R4-39:
 * نصوص البدء الصادقة (زر «ابدأ البيع» يفتح بيانات المورد، وسياق
 * «قبل أول إعلان» في الورقة أول مرة).
 */
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { App } from '../../App';
import { SimProvider } from '../../state/store';
import { MK, postedRank } from './marketParts';

afterEach(cleanup);
// حالة السوق تُحفظ في localStorage للجهاز (قرار المالك 2) — كل اختبار
// يبدأ من البذرة (نمط m15-reached) وإلا ورث تبويب إعلاناتي من سابقه.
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

describe('R4-37 — ترتيب «إعلاناتي» زمني لا أبجدي', () => {
  test('تبويب «منشورة» بالأحدث أولاً (3 ساعات ثم يومين ثم 4 أيام ثم 12 يوماً)', async () => {
    // رتبة الوقت نفسها: «منذ 12 يوماً» (22) أكبر من «منذ 3 ساعات» (5).
    expect(postedRank('منذ 3 ساعات')).toBeLessThan(postedRank('منذ يومين'));
    expect(postedRank('منذ يومين')).toBeLessThan(postedRank('منذ 4 أيام'));
    expect(postedRank('منذ 4 أيام')).toBeLessThan(postedRank('منذ 12 يوماً'));

    await enterSupplierMine();
    await press(screen.getByText(/منشورة \(/).closest('button')!);
    await waitFor(() => {
      expect(screen.getAllByText('تحديث سريع').length).toBeGreaterThan(0);
    });
    const titles = [...document.querySelectorAll('.mds-order-row')]
      .map((r) => r.textContent ?? '')
      .filter((t) => t.includes('كراتين شحن') || t.includes('طحين فاخر') || t.includes('صواني تغليف') || t.includes('سعة دقيق'));
    // الفرز القديم الأبجدي كان يبدأ بـ«منذ 12 يوماً» (سعة دقيق) — الزمني
    // يبدأ بالأحدث: كراتين شحن (منذ 3 ساعات).
    expect(titles[0]).toContain('كراتين شحن');
    expect(titles[1]).toContain('طحين فاخر');
    expect(titles[2]).toContain('صواني تغليف');
    expect(titles[3]).toContain('سعة دقيق');
  });
});

describe('R4-41 — بحث «إعلاناتي» بتطبيع السوق', () => {
  test('«اكواب» بلا همزة تجد «أكواب ورقية» (كانت لا تُرى)', async () => {
    await enterSupplierMine();
    // الافتراضي «تحتاج إجراء» وفيه «أكواب ورقية» (مرفوض).
    const box = document.querySelector('.mds-context-bar-box') as HTMLButtonElement;
    await press(box);
    const input = screen.getByPlaceholderText('ابحث في إعلاناتي') as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'اكواب' } });
    // اعتماد البحث (Enter) ثم الخروج من نمط البحث لرؤية القائمة (K1.3).
    fireEvent.keyDown(input, { key: 'Enter' });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 120));
    });
    await press(document.querySelector('.mds-context-bar-cancel')!);
    // القائمة مفلترة بالإعلان نفسه — التطبيع وحده الذي رآه.
    const rows = [...document.querySelectorAll('.mds-order-row')].filter((r) => r.textContent?.includes('الإعلان'));
    expect(rows.length).toBe(1);
    expect(rows[0]!.textContent).toContain('أكواب ورقية');
  });
});

describe('R4-39 — نصوص البدء الصادقة', () => {
  test('زر بطاقة البدء «ابدأ البيع» (يفتح بيانات المورد) وسياق الورقة أول مرة', () => {
    // التسمية الصادقة: الزر يعد ببدء البيع — وبيانات المورد خطوته
    // الأولى — لا «أضف إعلاناً» الذي يعد بمحرر النشر.
    expect(MK.mine.startCta).toBe('ابدأ البيع');
    expect(MK.mine.startCta).not.toBe(MK.actions.add);
    // سياق أول مرة في ورقة بيانات المورد: لماذا تُطلب البيانات.
    expect(MK.vendor.bodyFirst).toContain('قبل أول إعلان');
    // والنص الدائم يبقى للتعديل بعد أول إعلان.
    expect(MK.vendor.body).toBe('تظهر على كل إعلاناتك.');
  });
});

describe('R2-D4 — فاصل المقاطع في صفوف بيانات المورد', () => {
  test('وصف صف «بيانات المورد» مفصول بـ« · » — «مخبز الأصيل للجملة · منتج محلي» — والفاصل غير قابل لكسر السطر (13.9)', async () => {
    await enterSupplierMine();
    const vendorRow = [...document.querySelectorAll('.mds-object-row')].find((r) => r.textContent?.includes('بيانات المورد'));
    expect(vendorRow).toBeTruthy();
    const caption = vendorRow!.querySelector('.mds-object-row-caption')?.textContent ?? '';
    // nbsp حول «·» (فحص 13.9): الفاصل ملتصق بجيرتيه فلا ينهي سطراً عند 200%.
    expect(caption).toContain('مخبز الأصيل للجملة\u00A0·\u00A0منتج محلي');
    // الالتصاق القديم «للجملةمنتج محلي» لم يبقَ.
    expect(caption).not.toContain('للجملةمنتج');
    // ولا فاصل بفراغ قابل للكسر يبقى في هذا الصف.
    expect(caption).not.toContain(' · ');
  });
});
