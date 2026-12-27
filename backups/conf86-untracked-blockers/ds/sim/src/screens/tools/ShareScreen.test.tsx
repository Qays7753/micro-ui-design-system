/**
 * أدواتي-4 «نصيب المشروع من فاتورة» — الشاشة على قالب §3: معيار 40
 * (80 و25% ⇒ «20.000 د» و«60.000 د»، و30 من 120 تعطي النتيجة نفسها،
 * ولا أساس ولا نسبة مختارة عند الفتح) وحقول الأساس لا تظهر قبل
 * الاختيار، وقيم الأساس الآخر تبقى، وخطأ الراديو «اختر طريقة الحساب.»،
 * ورسائل الإجمالي والاستخدام، والوصف الاختياري لا يجعل النتيجة قديمة.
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

async function openShareTool() {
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
  await press(document.querySelector('[data-sim-open-share-tool]')!);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 120));
  });
  expect(document.querySelector('[data-sim-screen-body="shareTool"]')).toBeTruthy();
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

describe('أدواتي-4 «نصيب المشروع من فاتورة»', () => {
  test('معيار 40: لا أساس ولا نسبة مختارة عند الفتح — وحقول الأساس لا تظهر قبل الاختيار', async () => {
    await openShareTool();
    // لا اختيار مسبق: «احسب» بلا أساس ⇒ خطأ الراديو «اختر طريقة الحساب.».
    await type('قيمة الفاتورة', '80');
    await press(screen.getByRole('button', { name: 'احسب' }));
    expect(screen.getByText('اختر طريقة الحساب.')).toBeTruthy();
    // حقول الأساس لا تظهر قبل الاختيار.
    expect(screen.queryByLabelText('نسبة المشروع (%)')).toBeNull();
    expect(screen.queryByLabelText('استخدام المشروع')).toBeNull();
    // الاختيار يظهر حقوله.
    fireEvent.click(screen.getByText('أعرف النسبة'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 100));
    });
    expect(screen.getByLabelText('نسبة المشروع (%)')).toBeTruthy();
    expect(screen.queryByLabelText('استخدام المشروع')).toBeNull();
  }, 20000);

  test('معيار 40: 80 و25% ⇒ «20.000 د» والأساس «25%» وخارج «60.000 د» — و30 من 120 النتيجة نفسها', async () => {
    await openShareTool();
    await type('قيمة الفاتورة', '80');
    fireEvent.click(screen.getByText('أعرف النسبة'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 100));
    });
    await type('نسبة المشروع (%)', '25');
    await press(screen.getByRole('button', { name: 'احسب' }));
    const result = document.querySelector('[data-sim-tool-result]')!;
    expect(result.textContent).toContain('النصيب التقديري للمشروع');
    expect(result.textContent).toContain('20.000');
    expect(result.textContent).toContain('الأساس');
    expect(result.textContent).toContain('25%');
    expect(result.textContent).toContain('خارج حصة المشروع');
    expect(result.textContent).toContain('60.000');
    // التبديل إلى أساس الاستخدام: قيم النسبة تبقى، و30 من 120 تعطي النتيجة نفسها.
    fireEvent.click(screen.getByText('أعرف الجزء من الاستخدام'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 100));
    });
    await type('استخدام المشروع', '30');
    await type('إجمالي الاستخدام', '120');
    await press(screen.getByRole('button', { name: 'احسب' }));
    const usageResult = document.querySelector('[data-sim-tool-result]')!;
    expect(usageResult.textContent).toContain('20.000');
    expect(usageResult.textContent).toContain('60.000');
    expect(usageResult.textContent).toContain('30 من 120، أي 25%');
    // الرجوع إلى النسبة: القيمة 25 كما كانت (تبقى محفوظة في الشاشة).
    fireEvent.click(screen.getByText('أعرف النسبة'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 100));
    });
    expect(field('نسبة المشروع (%)').value).toBe('25');
  }, 20000);

  test('رسائل الأساس: النسبة 0 مقبولة، والإجمالي 0 أو فارغ برسالته، والاستخدام فوق الإجمالي برسالته', async () => {
    await openShareTool();
    await type('قيمة الفاتورة', '80');
    fireEvent.click(screen.getByText('أعرف النسبة'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 100));
    });
    await type('نسبة المشروع (%)', '0');
    await press(screen.getByRole('button', { name: 'احسب' }));
    expect(document.querySelector('[data-sim-tool-result]')!.textContent).toContain('0.000');
    fireEvent.click(screen.getByText('أعرف الجزء من الاستخدام'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 100));
    });
    await type('استخدام المشروع', '30');
    await press(screen.getByRole('button', { name: 'احسب' }));
    expect(screen.getByText('أدخل إجمالي الاستخدام، أكبر من صفر.')).toBeTruthy();
    await type('إجمالي الاستخدام', '120');
    await type('استخدام المشروع', '130');
    await press(screen.getByRole('button', { name: 'احسب' }));
    expect(screen.getByText('استخدام المشروع لا يزيد عن الإجمالي.')).toBeTruthy();
  }, 20000);

  test('الوصف الاختياري لا يجعل النتيجة قديمة — والحقول الرقمية الفارغة برسالتها', async () => {
    await openShareTool();
    await type('قيمة الفاتورة', '80');
    fireEvent.click(screen.getByText('أعرف النسبة'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 100));
    });
    await type('نسبة المشروع (%)', '25');
    await press(screen.getByRole('button', { name: 'احسب' }));
    expect(document.querySelector('[data-sim-tool-result]')!.textContent).toContain('20.000');
    await type('وصف الفاتورة', 'كهرباء');
    expect(screen.queryByText('نتيجة قديمة')).toBeNull();
    // الفارغة الرقمية برسالتها العامة.
    fireEvent.change(field('نسبة المشروع (%)'), { target: { value: '' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 60));
    });
    await press(screen.getByRole('button', { name: 'احسب' }));
    expect(screen.getByText('اكتب رقماً. اكتب 0 إن لم يوجد.')).toBeTruthy();
  }, 20000);
});
