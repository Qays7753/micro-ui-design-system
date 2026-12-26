/**
 * routesEdit.test.tsx — البند 165 (DIAGNOSIS-PHONE): تعديل/حذف «خط ثابت»
 * غير قابل للوصول. المواصفة D-15 (توصيل 3.3 §2719): Surface لكل خط،
 * والضغط على الخط يفتح ورقة التعديل (driverRoute:{index}) وفيها
 * «احذف الخط» بتأكيده، و«أضف خطاً» تبقى متاحة للإضافة الجديدة.
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, test } from 'vitest';
import { App } from '../../App';
import { SimProvider } from '../../state/store';

afterEach(cleanup);

async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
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

async function enterDriverProfile() {
  renderApp();
  await press(screen.getByText('عمر الزعبي'));
  const tab = screen.getAllByRole('tab').find((b) => b.textContent?.includes('ملفي'));
  expect(tab).toBeTruthy();
  await press(tab!);
}

describe('البند 165 — خطوطي الثابتة: كل خط يفتح تعديله (D-15)', () => {
  test('الضغط على خط موجود يفتح «عدّل الخط» مع «احذف الخط» — لا «خط جديد» وحدها', async () => {
    await enterDriverProfile();
    // السائق عمر (D-1042) عنده خط السبت والثلاثاء: عمّان ← الزرقاء من البذرة.
    const seedRow = screen.getAllByText(/عمّان ← الزرقاء/);
    expect(seedRow.length).toBeGreaterThanOrEqual(1);
    // الضغط على الخط نفسه (الصف القابل للضغط) يفتح التعديل:
    await press(seedRow[0]!);
    // ورقة التعديل: عنوانها «عدّل الخط» (editIndex != null)، وفيها الحذف.
    expect(screen.getByText('عدّل الخط')).toBeTruthy();
    expect(screen.getByText('احذف الخط')).toBeTruthy();
    // وحقولها معبأة من الخط الموجود: يوم السبت مختار في رقاقات
    // «أيام الأسبوع» (الرقاقة المختارة تحمل aria-pressed = 23.17).
    const saturday = screen.getAllByRole('button').find((b) => b.textContent === 'السبت');
    expect(saturday).toBeTruthy();
    expect(saturday!.getAttribute('aria-pressed')).toBe('true');
  });

  test('«أضف خطاً» تبقى متاحة وتفتح «خط جديد» بلا حذف', async () => {
    await enterDriverProfile();
    await press(screen.getByText('أضف خطاً'));
    expect(screen.getByText('خط جديد')).toBeTruthy();
    // ورقة الإضافة بلا زر حذف (لا خط قائمًا يُحذف).
    expect(screen.queryByText('احذف الخط')).toBeNull();
  });

  test('حذف الخط من التعديل بالتأكيد يُزيله من القائمة', async () => {
    await enterDriverProfile();
    await press(screen.getAllByText(/عمّان ← الزرقاء/)[0]!);
    await press(screen.getByText('احذف الخط'));
    // تأكيد الحذف (13.9 من الكونسبت §4.6).
    expect(screen.getAllByText('هل تحذف هذا الخط؟').length).toBeGreaterThanOrEqual(1);
    await press(screen.getByText('احذف').closest('button') ?? screen.getByText('احذف'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 120));
    });
    // عاد لملفي والخط لم يعد في القائمة (بقي فقط موضع «أضف خطاً»).
    expect(screen.queryByText(/عمّان ← الزرقاء/)).toBeNull();
    expect(screen.getByText('خطوطي الثابتة')).toBeTruthy();
  });
});
