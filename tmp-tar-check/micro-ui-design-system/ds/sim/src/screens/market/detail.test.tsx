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

describe('هـ.3 (MICRO-VISUAL-POLISH-1.0) — ترتيب M-09: سطح أساسيات واحد وسطر مورد يُضغط ومعلومات تعامل بخليتين وعمودين', () => {
  async function openDetails(title: string) {
    await press(screen.getByText('ورشة الياسمين للخياطة'));
    await press(screen.getAllByRole('tab').find((b) => b.textContent === 'السوق')!);
    const card = [...document.querySelectorAll('.mds-listing-card')].find((c) => c.textContent?.includes(title));
    expect(card).toBeTruthy();
    await press(card!);
    await waitFor(() => {
      expect(document.querySelector('[data-sim-screen-body="marketListing"]')).toBeTruthy();
    });
  }

  test('سطح واحد للأساسيات: العنوان ثم السعر ثم سطر «منذ … · شوهد …» داخل سطح السعر نفسه', async () => {
    renderApp();
    await openDetails('شرنك تغليف شفاف 50 سم');
    // سطح السعر هو السطح الأول في الجسم، وفيه العنوان (h2) والسعر
    // والسطر الزمني معاً — لا أسطح متفرقة.
    const surface = document.querySelector('.sim-market-detail .mds-surface');
    expect(surface).toBeTruthy();
    const h2 = surface!.querySelector('h2.sim-market-detail__title');
    expect(h2?.textContent).toContain('شرنك تغليف شفاف 50 سم');
    expect(surface!.querySelector('.sim-market-price')).toBeTruthy();
    const meta = surface!.querySelector('.sim-market-detail__meta');
    expect(meta?.textContent).toContain('منذ');
    expect(meta?.textContent).toContain('شوهد');
    // ترتيب القراءة داخل السطح: العنوان قبل السعر قبل السطر الزمني.
    const order = (a: Element, b: Element) =>
      (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;
    expect(order(h2!, surface!.querySelector('.sim-market-price')!)).toBe(true);
    expect(order(surface!.querySelector('.sim-market-price')!, meta!)).toBe(true);
  });

  test('سطح المورد: صف واحد يُضغط — علامة 44 واسم وموثّق ومدينة من بيانات المورد و«إعلانات أخرى»، والضغط يفتح نتائجه', async () => {
    renderApp();
    await openDetails('شرنك تغليف شفاف 50 سم');
    const row = document.querySelector('.mds-supplier-header--pressable') as HTMLElement;
    expect(row).toBeTruthy();
    expect(row.getAttribute('role')).toBe('button');
    // المدينة مشتقة من إعلانات الخطيب نفسها (أكثر مدينة تتكرر: الزرقاء)
    // لا من مدينة الإعلان المفتوح وحدها ولا مخترعة.
    expect(row.textContent).toContain('مؤسسة الخطيب للتغليف');
    expect(row.textContent).toContain('الزرقاء');
    expect(row.querySelector('.mds-supplier-header-verified')?.textContent).toContain('موثّق');
    expect(row.querySelector('.mds-supplier-header-action')?.textContent).toContain('إعلانات أخرى');
    // الضغط يفتح نتائج المورد (M-04 بنطاق المورد).
    await press(row);
    await waitFor(() => {
      expect(document.querySelector('[data-sim-screen-body="marketResults"]')).toBeTruthy();
    });
    expect(document.querySelector('[data-sim-screen-body="marketResults"]')?.textContent).toContain('مؤسسة الخطيب للتغليف');
  });

  test('معلومات التعامل: في سطح واحد، والقيم القصيرة (التوصيل والدفع وأقل طلب) خلايا بعمودين، والطويلة صفوفاً', async () => {
    renderApp();
    await openDetails('شرنك تغليف شفاف 50 سم');
    // قسم «معلومات التعامل» بعد قسم المورد (73ج باقٍ).
    const supplierHead = screen.getAllByText('المورد')[0]!;
    const dealingHead = screen.getAllByText('معلومات التعامل')[0]!;
    expect((supplierHead.compareDocumentPosition(dealingHead) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0).toBe(true);
    // الخلايا القصيرة: قائمة أعمدة=2 داخل السطح.
    const cells = document.querySelector('.mds-key-value--cols-2');
    expect(cells).toBeTruthy();
    expect(cells!.closest('.mds-surface')).toBeTruthy();
    const cellText = cells!.textContent ?? '';
    expect(cellText).toContain('التوصيل');
    expect(cellText).toContain('نقداً');
    expect(cellText).toContain('أقل طلب');
    // والصفوف الطويلة (الموقع وساعات التواصل) قائمة عمود واحد بعدها.
    const dealingSurface = cells!.closest('.mds-surface')!;
    const longList = [...dealingSurface.querySelectorAll('dl')].find((dl) => !dl.className.includes('cols-2'));
    expect(longList).toBeTruthy();
    expect(longList!.textContent).toContain('ساعات التواصل');
    expect(longList!.textContent).toContain('النزهة');
  });

  test('الوصف قبل المواصفات (الخيارات) — ترتيب §هـ.3: الوصف ثم المواصفات', async () => {
    renderApp();
    // إعلان بشرائح وخيارات (تمر مجهول — رمضان): الوصف قبل الخيارات.
    await openDetails('تمر مجهول ممتاز');
    const descHead = screen.getAllByText('الوصف')[0]!;
    const optHead = screen.getAllByText(/الخيارات المتاحة/)[0]!;
    expect((descHead.compareDocumentPosition(optHead) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0).toBe(true);
  });

  test('C2.4/13.9 — فاصل «·» في خلية الدفع بفراغين غير قابلين للكسر (نمط R2-D4) فلا ينهي «·» سطراً عند الخط 200%', async () => {
    renderApp();
    await openDetails('شرنك تغليف شفاف 50 سم');
    // خلية الدفع داخل «معلومات التعامل» (قائمة الخلايا بعمودين).
    const cells = document.querySelector('.mds-key-value--cols-2');
    expect(cells).toBeTruthy();
    const cellText = cells!.textContent ?? '';
    // الفاصل بفراغيه غير القابلين للكسر: «نقداً · CliQ أو تحويل» سلسلة واحدة
    // لا ينكسر سطرها عند «·» مهما كبر الخط (نفس نمط R2-D4 في صف المورد).
    expect(cellText).toContain('نقداً\u00A0·\u00A0CliQ أو تحويل');
    // لا يبقى فراغ قابل للكسر حول «·» بين طريقتي الدفع.
    expect(cellText).not.toContain('نقداً · CliQ أو تحويل');
  });
});
