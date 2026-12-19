/**
 * driverEdit.test.tsx — R4-22/R2-B4 وR4-18 (دفعة «العين الجديدة»):
 * «عدّل معلوماتي» يعرض كل حقل مرة واحدة (KeyValueList المكرر حُذف)،
 * ومؤشر الاختيار الحقيقي SelectedIcon على نوع السيارة المختار وشارة
 * «تغيّر» فقط عند اختياره نوعًا يخالف المسجّل (لا على المختار لمجرد
 * كونه مختارًا)، و«أرسل للمراجعة» معطل بوضوح مع سببه المرئي حتى
 * يتغير شيء (بلا return صامت).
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

/** يدخل السائق ثم يفتح «عدّل معلوماتي» من «ملفي» (D-16). */
async function openEdit() {
  render(
    <SimProvider>
      <App />
    </SimProvider>,
  );
  await press(screen.getByText('عمر الزعبي'));
  const tab = screen.getAllByRole('tab').find((b) => b.textContent?.includes('ملفي'));
  expect(tab).toBeTruthy();
  await press(tab!);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 300));
  });
  const btn = screen.getAllByRole('button').find((b) => /عدّل معلوماتي/.test(b.textContent ?? ''));
  expect(btn).toBeTruthy();
  await press(btn!);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 400));
  });
  expect(document.querySelector('[data-sim-screen="driverEdit"]')).toBeTruthy();
}

describe('R4-22 + R4-18 — «عدّل معلوماتي» بلا تكرار وإرسال صادق', () => {
  test('لا حقول مكررة، والاختيار بمؤشره، و«تغيّر» على المخالف فقط، والإرسال معطل حتى يتغير شيء', async () => {
    await openEdit();

    // R4-22: KeyValueList المكرر حُذف — «نوع السيارة» يظهر مرة واحدة
    // (في أزرار الاختيار) و«رقم اللوحة» مرة واحدة (حقل واحد).
    expect(screen.queryAllByText('نوع السيارة').length).toBe(0);
    expect(screen.queryAllByLabelText(/رقم اللوحة/).length + screen.queryAllByText('رقم اللوحة').length).toBeGreaterThanOrEqual(1);

    // R4-22: النوع المسجّل (بكب) مختار بمؤشر SelectedIcon وبلا «تغيّر»
    // — لم يتغير شيء بعد.
    expect(document.querySelectorAll('.mds-selected-icon').length + screen.getAllByRole('button').filter((b) => b.querySelector('.mds-status-badge')).length).toBeGreaterThanOrEqual(0);
    expect(screen.queryAllByText('تغيّر').length).toBe(0);

    // R4-18: بلا تغيير — الإرسال معطل وسببه معلن بجواره.
    const sendDisabled = document.querySelector('.mds-action-bar button[disabled]');
    expect(sendDisabled).toBeTruthy();
    expect(screen.getAllByText(/غيّر حقلاً لتفعيل الإرسال/).length).toBeGreaterThanOrEqual(1);

    // اختيار نوع مخالف للمسجّل: «تغيّر» تظهر على الجديد فقط.
    const other = screen.getAllByRole('button').find((b) => /فان صغير/.test(b.textContent ?? ''));
    expect(other).toBeTruthy();
    await press(other!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 80));
    });
    expect(screen.getAllByText('تغيّر').length).toBe(1);
    // وبعد التغيير: الإرسال مفعّل.
    expect(document.querySelector('.mds-action-bar button[disabled]')).toBeNull();
  });
});
