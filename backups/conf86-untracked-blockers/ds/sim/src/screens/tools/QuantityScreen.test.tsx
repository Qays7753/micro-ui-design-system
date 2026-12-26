/**
 * أدواتي-3 «كم أحتاج أن أبيع؟» — الشاشة على قالب §3: معيار 38 (10 و6 و200
 * ⇒ «50 وحدة»، ومع هدف 100 ⇒ «75 وحدة» و«منها للتغطية 50 وحدة») ومعيار 39
 * (سعر 6 وتكلفة 6 ⇒ النص المحدد بلا رقم في مكان النتيجة) والفترة كلمة
 * في النصوص (تغيّر التسمية بلا قدم للنتيجة) والمعدود والمصاريف 0.
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { App } from '../../App';
import { SimProvider } from '../../state/store';
import { resetToolMemory } from '../../tools/toolsMemory';

afterEach(cleanup);
beforeEach(() => {
  window.localStorage.clear();
  resetToolMemory();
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

async function openQuantityTool() {
  cleanup();
  render(
    <SimProvider>
      <App />
    </SimProvider>,
  );
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
  const badge = document.querySelector('[data-sim-version]')!;
  await act(async () => {
    fireEvent.pointerDown(badge, { pointerId: 1 });
    await new Promise((r) => setTimeout(r, 600));
    fireEvent.pointerUp(badge, { pointerId: 1 });
  });
  const key = screen.getByRole('switch', { name: 'إظهار شريط المطوّر' }) as HTMLInputElement;
  await act(async () => {
    fireEvent.pointerDown(key, { pointerId: 1 });
    fireEvent.pointerUp(key, { pointerId: 1 });
    fireEvent.click(key);
  });
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
  fireEvent.pointerDown(document.querySelector('.mds-sheet-scrim') ?? document.querySelector('.mds-sheet')!, { pointerId: 2 });
  await act(async () => {
    await new Promise((r) => setTimeout(r, 300));
  });
  await press(screen.getByText('ورشة الياسمين للخياطة'));
  const barBadge = document.querySelector('[data-sim-bar] [data-sim-version]')!;
  await act(async () => {
    fireEvent.pointerDown(barBadge, { pointerId: 1 });
    await new Promise((r) => setTimeout(r, 600));
    fireEvent.pointerUp(barBadge, { pointerId: 1 });
  });
  await press(document.querySelector('[data-sim-open-quantity-tool]')!);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 120));
  });
  expect(document.querySelector('[data-sim-screen-body="quantityTool"]')).toBeTruthy();
}

function field(label: string): HTMLInputElement {
  return screen.getByLabelText(label) as HTMLInputElement;
}

async function type(label: string, text: string) {
  fireEvent.change(field(label), { target: { value: text } });
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
}

describe('أدواتي-3 «كم أحتاج أن أبيع؟»', () => {
  test('معيار 38: 10 و6 و200 ⇒ «50 وحدة» و«كل بيع يساهم بـ 4.000» — ومع هدف 100 ⇒ «75 وحدة» و«منها للتغطية 50 وحدة»', async () => {
    await openQuantityTool();
    // الفترة الافتراضية «شهر» وتسمية المصاريف بها (البند 14).
    expect(screen.getByText('مصاريف الشهر الثابتة')).toBeTruthy();
    await type('سعر بيع الوحدة', '10');
    await type('تكلفة الوحدة', '6');
    await type('مصاريف الشهر الثابتة', '200');
    await press(screen.getByRole('button', { name: 'احسب' }));
    const result = document.querySelector('[data-sim-tool-result]')!;
    expect(result.textContent).toContain('العدد التقديري لتغطية المصاريف');
    expect(result.textContent).toContain('50 وحدة');
    expect(result.textContent).toContain('كل بيع يساهم بـ');
    expect(result.textContent).toContain('4.000');
    // «منها لتغطية المصاريف» مع هدف فقط.
    expect(result.textContent).not.toContain('منها لتغطية المصاريف');
    await type('ربح إضافي تريده', '100');
    await press(screen.getByRole('button', { name: 'احسب' }));
    const withTarget = document.querySelector('[data-sim-tool-result]')!;
    expect(withTarget.textContent).toContain('العدد التقديري للتغطية والربح');
    expect(withTarget.textContent).toContain('75 وحدة');
    expect(withTarget.textContent).toContain('منها لتغطية المصاريف');
    expect(withTarget.textContent).toContain('50 وحدة');
  }, 20000);

  test('معيار 39: سعر 6 وتكلفة 6 ⇒ النص المحدد بلا رقم — ويختفي بتعديل مدخل', async () => {
    await openQuantityTool();
    await type('سعر بيع الوحدة', '6');
    await type('تكلفة الوحدة', '6');
    await type('مصاريف الشهر الثابتة', '200');
    await press(screen.getByRole('button', { name: 'احسب' }));
    const banner = document.querySelector('[data-sim-tool-result="banner"]')!;
    expect(banner.textContent).toContain('بهذا السعر، كل بيع لا يساهم في تغطية مصاريف الفترة. عدّل السعر أو التكلفة.');
    // لا رقم في مكان النتيجة.
    expect(banner.textContent).not.toMatch(/\d/);
    // تعديل مدخل يُخفيه (حكم على قيم لم تعد موجودة).
    await type('سعر بيع الوحدة', '10');
    expect(document.querySelector('[data-sim-tool-result="banner"]')).toBeNull();
    await press(screen.getByRole('button', { name: 'احسب' }));
    expect(document.querySelector('[data-sim-tool-result]')!.textContent).toContain('50 وحدة');
  }, 20000);

  test('الفترة: ورقة الراديو تغلق باختيارها وتغيّر التسمية — ولا تجعل النتيجة قديمة', async () => {
    await openQuantityTool();
    await type('سعر بيع الوحدة', '10');
    await type('تكلفة الوحدة', '6');
    await type('مصاريف الشهر الثابتة', '200');
    await press(screen.getByRole('button', { name: 'احسب' }));
    expect(document.querySelector('[data-sim-tool-result]')!.textContent).toContain('50 وحدة');
    // فتح ورقة الفترة واختيار «أسبوع» يغلقها فوراً.
    await press(document.querySelector('[data-sim-period-field]')!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 150));
    });
    fireEvent.click(screen.getByText('أسبوع'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 250));
    });
    expect(document.querySelector('.mds-sheet')).toBeNull();
    // التسمية تغيّرت والنتيجة ما زالت حديثة (الفترة لا تدخل الحساب).
    expect(screen.getByText('مصاريف الأسبوع الثابتة')).toBeTruthy();
    expect(screen.queryByText('نتيجة قديمة')).toBeNull();
    expect(document.querySelector('[data-sim-tool-result]')!.textContent).toContain('50 وحدة');
  }, 20000);

  test('السعر 0 مرفوض برسالته، والمصاريف 0 وبلا هدف ⇒ «0 وحدة»', async () => {
    await openQuantityTool();
    await type('سعر بيع الوحدة', '0');
    await press(screen.getByRole('button', { name: 'احسب' }));
    expect(screen.getByText('اكتب مبلغاً أكبر من صفر.')).toBeTruthy();
    await type('سعر بيع الوحدة', '10');
    await type('تكلفة الوحدة', '6');
    await type('مصاريف الشهر الثابتة', '0');
    await press(screen.getByRole('button', { name: 'احسب' }));
    expect(document.querySelector('[data-sim-tool-result]')!.textContent).toContain('0 وحدة');
  }, 20000);
});
