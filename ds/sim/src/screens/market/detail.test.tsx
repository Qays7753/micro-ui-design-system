/**
 * R2-D9 — القرار 73ج: في تفاصيل الإعلان (M-09) هوية المورد وتوثيقه
 * تقرآن قبل «معلومات التعامل» — قرار «هل أتعامل مع هذا؟» يسبق شروط
 * العرض. تُفتح تفاصيل إعلان مورد آخر (شرنك تغليف — الخطيب موثّق) من سوق
 * المالك، فيقرأ اسم المورد وشارة توثيقه قبل الموقع وأقل الطلب.
 */
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, test } from 'vitest';
import { App } from '../../App';
import { SimProvider } from '../../state/store';
import { shareText, whatsappMessage } from './marketParts';

afterEach(cleanup);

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

describe('R2-D9 — القرار 73ج: هوية المورد قبل معلومات التعامل في M-09', () => {
  test('قسم «المورد» يسبق «معلومات التعامل» بعد بطاقة السعر', async () => {
    renderApp();
    await press(screen.getByText('ورشة الياسمين للخياطة'));
    await press(screen.getAllByRole('tab').find((b) => b.textContent === 'السوق')!);
    const card = [...document.querySelectorAll('.mds-listing-card')].find((c) => c.textContent?.includes('شرنك تغليف شفاف 50 سم'));
    expect(card).toBeTruthy();
    await press(card!);
    await waitFor(() => {
      expect(document.querySelector('[data-sim-screen-body="marketListing"]')).toBeTruthy();
    });

    const follows = (a: Element, b: Element) =>
      (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;
    const priceHead = screen.getAllByText('السعر')[0]!;
    const supplierHead = screen.getAllByText('المورد')[0]!;
    const dealingHead = screen.getAllByText('معلومات التعامل')[0]!;
    // المورد بعد بطاقة السعر ومعلومات التعامل بعده.
    expect(follows(priceHead, supplierHead)).toBe(true);
    expect(follows(supplierHead, dealingHead)).toBe(true);
    // وهوية المورد نفسها تظهر (اسم المورد على الشاشة).
    expect(screen.getAllByText('مؤسسة الخطيب للتغليف').length).toBeGreaterThan(0);
  });

  test('القرار 73و (R2-D10): «مايكرو» بالعربية في نصوص السوق الظاهرة — لا «Micro» اللاتينية', async () => {
    renderApp();
    await press(screen.getByText('ورشة الياسمين للخياطة'));
    await press(screen.getAllByRole('tab').find((b) => b.textContent === 'السوق')!);
    const card = [...document.querySelectorAll('.mds-listing-card')].find((c) => c.textContent?.includes('شرنك تغليف شفاف 50 سم'));
    await press(card!);
    await waitFor(() => {
      expect(document.querySelector('[data-sim-screen-body="marketListing"]')).toBeTruthy();
    });
    // سطر أسفل التفاصيل: «مايكرو يربطك بالمورد فقط…».
    expect(screen.getAllByText('مايكرو يربطك بالمورد فقط، ولا يتدخل في الاتفاق أو الدفع.').length).toBeGreaterThan(0);
    expect(screen.queryByText(/Micro يربطك/)).toBeNull();
    // رسالة واتساب ونص المشاركة: «على سوق مايكرو» والرابط اللاتيني كما هو.
    const l = { id: '20943', title: 'شرنك تغليف شفاف 50 سم' } as Parameters<typeof whatsappMessage>[0];
    expect(whatsappMessage(l)).toContain('على سوق مايكرو');
    expect(whatsappMessage(l)).not.toContain('سوق Micro');
    expect(shareText(l, '18.900 د')).toContain('على سوق مايكرو');
  });

  test('R2-D5: سطر «تقدير غير ملزم» مع الحاسبة وحدها — لا مع «السعر عند التواصل»', async () => {
    renderApp();
    await press(screen.getByText('ورشة الياسمين للخياطة'));
    await press(screen.getAllByRole('tab').find((b) => b.textContent === 'السوق')!);
    // إعلان بتسعير «عند التواصل» (زيت زيتون بكر — منشور): لا حاسبة ولا تقدير.
    const byRequest = [...document.querySelectorAll('.mds-listing-card')].find((c) => c.textContent?.includes('زيت زيتون بكر'));
    expect(byRequest).toBeTruthy();
    await press(byRequest!);
    await waitFor(() => {
      expect(document.querySelector('[data-sim-screen-body="marketListing"]')).toBeTruthy();
    });
    expect(screen.getAllByText('السعر عند التواصل').length).toBeGreaterThan(0);
    // السطر كان يظهر بلا أي تقدير في الشاشة — الآن مع الحاسبة وحدها.
    expect(screen.queryByText('تقدير غير ملزم، السعر النهائي يُتفق عليه مع المورد.')).toBeNull();

    // وبالمقابل: إعلان ثابت بوحدة (شرنك التغليف) حاسبته موجودة فالسطر معها.
    await press(document.querySelector('[aria-label="رجوع إلى السوق"]')!);
    const fixed = [...document.querySelectorAll('.mds-listing-card')].find((c) => c.textContent?.includes('شرنك تغليف شفاف 50 سم'));
    await press(fixed!);
    await waitFor(() => {
      expect(screen.getAllByText(/القيمة التقديرية/).length).toBeGreaterThan(0);
    });
    expect(screen.getAllByText('تقدير غير ملزم، السعر النهائي يُتفق عليه مع المورد.').length).toBeGreaterThan(0);
  });

  test('R2-D6: وسم «إعلانك» بأيقونة ملكية محايدة لا زائد «+»', async () => {
    renderApp();
    await press(screen.getByText('مخبز الأصيل للجملة'));
    await press(screen.getByRole('tab', { name: /السوق/ }));
    // بطاقة إعلانه المنشور تحمل وسم «إعلانك» — بأيقونة قائمة لا إشارة إضافة.
    const mine = [...document.querySelectorAll('.mds-listing-card')].find((c) => c.textContent?.includes('إعلانك'));
    expect(mine).toBeTruthy();
    const tagIconPath = mine!.querySelector('.mds-status-badge svg path')?.getAttribute('d') ?? '';
    // مسار أيقونة الإضافة (مربع وفوقه زائد) لم يبقَ على الوسم.
    expect(tagIconPath).not.toContain('M208,32H48');
    expect(tagIconPath.startsWith('M168,152')).toBe(true);
  });
});
