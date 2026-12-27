/**
 * M-15 — مشغّل «هل وصلت للمورد؟» (المواصفة/متى): عند عودة التطبيق إلى
 * الواجهة بعد ضغطة تواصل بثلاثين ثانية على الأقل، مرة لكل إعلان في
 * اليوم، فوق أي شاشة مفتوحة.
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { App } from '../../App';

afterEach(cleanup);
beforeEach(() => window.localStorage.clear());

async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  await act(async () => {
    await new Promise((r) => setTimeout(r, 80));
  });
}

async function settle() {
  await act(async () => {
    await new Promise((r) => setTimeout(r, 240));
  });
}

/** مسار المالك حتى ضغطة تواصل حقيقية في M-09 (تسجّل الوقت للمشغّل). */
async function contactFirstListing() {
  await press(screen.getByText('Zman Greens'));
  await settle();
  const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'السوق')!;
  await press(tab);
  await settle();
  /* إعلان مورّد آخر قابل للتواصل: 20943 «شرنك تغليف شفاف» (khatib،
   * منشور ومتاح). أول بطاقة بلا «إعلانك» لم يكفِ: البطاقات غير المتاحة
   * يكبتها القالب عن وسم «إعلانك» (إعلانك أولوية الوسم لكن البطاقة
   * غير المتاحة لا ترسم وسمه) فوقع الاختيار على 20937 غير المتاحة
   * وهي aseel (إعلانك أنت بعد شرط البطاقة نفسه — رصد المنسق 27/12)
   * فلا زرّي اتصال فيها أصلاً. */
  const card = Array.from(document.querySelectorAll('.sim-market-grid2 .mds-listing-card')).find(
    (c) => (c.textContent || '').includes('شرنك تغليف شفاف'),
  )!;
  await press(card);
  await settle();
  expect(document.querySelector('[data-sim-screen-body="marketListing"]')).toBeTruthy();
  // أول تواصل: البوابة تفتح النصيحة (M-13) ثم «فهمت، تابع».
  await press(screen.getAllByRole('button', { name: 'اتصل' })[0]!);
  await settle();
  await press(screen.getByRole('button', { name: 'فهمت، تابع' }));
  await settle();
  // شريط التواصل: زر الاتصال مرساة اسمها القارئ «اتصل بـ{المورد}» —
  // onBeforeOpen يسجّل التواصل بوقته (2.1.7).
  const callAnchor = screen.getAllByText('اتصل').map((n) => n.closest('a,button')).find((el): el is Element => el != null)!;
  // مرساة الاتصال بـonClick (ق2) — نقرة حقيقية تُطلق onBeforeOpen.
  fireEvent.click(callAnchor);
  await settle();
}

function backToForeground() {
  fireEvent(document, new Event('visibilitychange'));
}

describe('M-15 — هل وصلت للمورد؟', () => {
  test('قبل الثلاثين ثانية: عودة التطبيق لا تفتح السؤال', async () => {
    render(<App />);
    await contactFirstListing();
    backToForeground();
    await act(async () => {
      await new Promise((r) => setTimeout(r, 60));
    });
    expect(screen.queryByText('هل وصلت للمورد؟')).toBeNull();
  });

  test('بعد الثلاثين ثانية: العودة تفتح السؤال فوق أي شاشة — و«نعم» تغلق — ومرة واحدة لكل إعلان في اليوم', async () => {
    render(<App />);
    await contactFirstListing();
    // تحريك الساعة فقط لما بعدها: مرّت الثلاثون ثانية على الضغطة.
    const realNow = Date.now;
    Date.now = () => realNow() + 31_000;
    try {
      await act(async () => {
        backToForeground();
      });
      expect(screen.getAllByText('هل وصلت للمورد؟').length).toBeGreaterThan(0);
      // «نعم» تغلق فوراً (ح06).
      await press(screen.getAllByRole('button', { name: 'نعم' })[0]!);
      expect(screen.queryByText('ما الذي حدث؟')).toBeNull();
      // ومرة لكل إعلان في اليوم: عودة أخرى لا تعيد السؤال.
      await act(async () => {
        backToForeground();
      });
      expect(screen.queryByText('هل وصلت للمورد؟')).toBeNull();
    } finally {
      Date.now = realNow;
    }
  });
});
