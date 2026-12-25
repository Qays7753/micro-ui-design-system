/**
 * R4-49/R4-50 — أنبوب سعر السوق (دفعة العين الجديدة): وحدة البيانات
 * صارت الدينار العشري (وحدة نظام المال Money نفسها)، فالقيمة 18.9 تصل
 * Money كما هي فتُعرض «18.900 د» — لا «18,900.000 د» متضخمة ألف مرة
 * (كانت البذرة بالفلس تمر خاماً). الدليل على السطوح الأربعة: بطاقة
 * الشبكة، وتفاصيل الإعلان، والمحفوظة، وصفوف «إعلاناتي» (سطر السعر فيها
 * يُرسم بMoney عبر جزء caption — R4-50).
 */
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, test } from 'vitest';
import { App } from '../../App';
import { SimProvider } from '../../state/store';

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

/** الإعلان 20943 «شرنك تغليف شفاف 50 سم» — سعر ثابت 18.9 د (كان 18900
 *  فلس يُعرض «18,900.000 د»)، وهو في المحفوظة من البذرة. */
const ROLL_TITLE = 'شرنك تغليف شفاف 50 سم';

function cardByTitle(title: string): Element | null {
  return [...document.querySelectorAll('.mds-listing-card')].find((c) => c.textContent?.includes(title)) ?? null;
}

describe('R4-49 — أنبوب سعر السوق: الفلس لم يعد يصل Money خاماً', () => {
  test('«18.900 د» في البطاقة والمحفوظة والتفاصيل عند المالك', async () => {
    renderApp();
    await press(screen.getByText('ورشة الياسمين للخياطة'));
    await press(screen.getAllByRole('tab').find((b) => b.textContent === 'السوق')!);

    // (1) البطاقة: شبكة «أحدث الإعلانات» تحمل السعر بالمقياس الصحيح.
    const card = cardByTitle(ROLL_TITLE);
    expect(card).toBeTruthy();
    expect(card!.textContent).toContain('18.900');
    // المتضخم القديم «18,900» (فاصل آلاف على قيمة فلس) لا يظهر.
    expect(card!.textContent).not.toContain('18,900');

    // (2) المحفوظة: نفس الإعلان محفوظ من البذرة (SEED_SAVED).
    // بلاطات QuickActions تُطلق بـonClick الأصلي (لا بأحداث المؤشر).
    fireEvent.click(screen.getByText('المحفوظة'));
    await waitFor(() => {
      expect(document.querySelector('[data-sim-screen-body="savedListings"]')).toBeTruthy();
    });
    const savedCard = cardByTitle(ROLL_TITLE);
    expect(savedCard).toBeTruthy();
    expect(savedCard!.textContent).toContain('18.900');

    // (3) التفاصيل: السعر الثابت بحجم lg فوق الحاسبة.
    await press(savedCard!);
    await waitFor(() => {
      expect(document.querySelector('[data-sim-screen-body="marketListing"]')).toBeTruthy();
    });
    const priceLine = document.querySelector('.sim-market-price');
    expect(priceLine?.textContent).toContain('18.900');
    expect(priceLine?.textContent).not.toContain('18,900');
  });

  test('«18.900 د» بعد التحديث السريع في صفحة الإعلان (§5: سطر الصف شارة وسعر ومشاهدات)', async () => {
    renderApp();
    await press(screen.getByText('مخبز الأصيل للجملة'));
    await press(screen.getByRole('tab', { name: /إعلاناتي/ }));
    // §5: بلا تبويبات — صف 20937 «صواني تغليف» في مجموعة «منشورة»
    // مباشرة (ثابت 9.6 د بلا خيارات).
    const trayRow = [...document.querySelectorAll('.mds-order-row')].find((r) => r.textContent?.includes('صواني تغليف'));
    expect(trayRow).toBeTruthy();
    // §5: سطر الصف «StatusBadge · السعر» ثم «N مشاهدة · N تواصل» —
    // والسعر الكبير في صفحة الإعلان: اضغط الصف ← التفاصيل.
    expect(trayRow!.textContent).toMatch(/مشاهدة/);
    expect(trayRow!.textContent).toMatch(/3 تواصل/);
    // المعالجات على عمود المحتوى (نمط editor.test) — اضغط الصف يفتح
    // تفاصيل الإعلان.
    await press(trayRow!.querySelector('.mds-order-row-content')!);
    await waitFor(() => {
      expect(document.querySelector('[data-sim-screen-body="marketListing"]')).toBeTruthy();
    });
    // الفاصل الآلاف وعزل الرقم من Money: «9.600 د» لا «9,600.000 د».
    let priceLine = document.querySelector('.sim-market-price');
    expect(priceLine?.textContent).toContain('9.600');
    expect(priceLine?.textContent).not.toContain('9,600');
    expect(priceLine?.textContent).not.toContain('9600');

    // التحديث السريع من شريط المورد في التفاصيل: كتابة 18.900 ديناراً
    // فتُعرض في السعر الكبير «18.900 د».
    const quickBtn = [...document.querySelectorAll('button')].find((b) => b.textContent === 'تحديث سريع');
    expect(quickBtn).toBeTruthy();
    await press(quickBtn!);
    await waitFor(() => {
      expect(document.querySelector('.mds-sheet')).toBeTruthy();
    });
    const priceInput = document.querySelector<HTMLInputElement>('.mds-amount-field input');
    expect(priceInput).toBeTruthy();
    fireEvent.change(priceInput!, { target: { value: '' } });
    fireEvent.change(priceInput!, { target: { value: '18.900' } });
    await press(screen.getByText('احفظ'));
    await waitFor(() => {
      priceLine = document.querySelector('.sim-market-price');
      expect(priceLine?.textContent).toContain('18.900');
      expect(priceLine?.textContent).not.toContain('18,900');
    });
  });

  test('قرار 21: S-01 فرعية بسهم رجوع بلا شريط — والمحفوظة تصفح بشريط — وR4-51: عدّ المحفوظة صادق', async () => {
    // قرار 21 (سوق v1 — الجزء 5): «إعلاناتي» (S-01) شاشة فرعية برأسها
    // بلا شريط تبويبات (لا شريطين سفليين معاً) — سهم الرجوع حيّ مهما كان
    // طريق الوصول (البلاطة أو التبويب من شاشات التصفح)؛ و«المحفوظة»
    // (M-11) شاشة تصفح يبقى فيها الشريط وتبويب «السوق» مختار.
    renderApp();
    await press(screen.getByText('مخبز الأصيل للجملة'));
    await press(screen.getByRole('tab', { name: /السوق/ }));
    // «إعلاناتي» هنا مرتان (بلاطة الفعل وتبويب الشريط) — نضغط البلاطة.
    const mineTile = [...document.querySelectorAll('.mds-quick-actions-tile')].find((t) => t.textContent?.includes('إعلاناتي'))!;
    fireEvent.click(mineTile.querySelector('button') ?? mineTile);
    await waitFor(() => {
      expect(document.querySelector('[data-sim-screen-body="myListings"]')).toBeTruthy();
    });
    // S-01: سهم الرجوع ظاهر (فرعية) — ولا شريط تبويبات تحتها.
    expect(document.querySelector('[aria-label="رجوع إلى السوق"]')).toBeTruthy();
    expect(document.querySelector('[data-sim-tabbar]')).toBeNull();
    // سهم الرجوع يعود إلى السوق (لا انحصار بلا شريط ولا سهم).
    await press(document.querySelector('[aria-label="رجوع إلى السوق"]')!);
    await waitFor(() => {
      expect(document.querySelector('[data-sim-screen-body="market"]')).toBeTruthy();
    });
    // المحفوظة (M-11): تصفح — الشريط باقٍ وتبويب «السوق» مختار.
    const savedTile = [...document.querySelectorAll('.mds-quick-actions-tile')].find((t) => t.textContent?.includes('المحفوظة'))!;
    fireEvent.click(savedTile.querySelector('button') ?? savedTile);
    await waitFor(() => {
      expect(document.querySelector('[data-sim-screen-body="savedListings"]')).toBeTruthy();
    });
    // وصولها بالبلاطة للمورد تبديل تبويب (tab): بلا سهم رجوع — والشريط
    // باقٍ فيها (قرار 21: M-11 من شاشات التصفح) وتبويب «المحفوظة» —
    // تبويب المورد الأصيل — هو المختار فيها.
    expect(document.querySelector('[aria-label="رجوع إلى السوق"]')).toBeNull();
    expect(document.querySelector('[data-sim-tabbar]')).toBeTruthy();
    expect(screen.getByRole('tab', { name: 'المحفوظة' }).getAttribute('aria-selected')).toBe('true');

    // R4-51: سطر العد يطابق البطاقات المعروضة كلها — أربع بطاقات
    // (منها فرن كهربائي غير المتاح) فالسطر «4 إعلانات» لا «3 إعلانات».
    // التذبذب (1 من 4): العدّ كان شاملاً كل الـDOM وشاشة السوق الخارجة
    // (19 بطاقة) تبقى مركّبة حتى تتم حركتها بعد تبديل التبويب، فتُحسب مع
    // بطاقات المحفوظة (19+4=23) متى سبق العدّ اكتمال الخروج. النطاق
    // الصحيح لـR4-51 هو شاشة المحفوظة نفسها: أربع بطاقات فيها (منها غير
    // المتاح) وسطرها «4 إعلانات» — التوقع نفسه بلا إرخاء، والاستعلام
    // على جسمها لا على الـDOM كله.
    const savedBody = document.querySelector('[data-sim-screen-body="savedListings"]')!;
    const cards = savedBody.querySelectorAll('.sim-market-grid2 .mds-listing-card');
    expect(cards.length).toBe(4);
    expect(screen.getByText('4 إعلانات')).toBeTruthy();
    expect(screen.queryByText('3 إعلانات')).toBeNull();

    // المالك: عمق حقيقي بسهم رجوع (لا انحشار) — وشريطه ظاهر في M-11
    // (قرار 21: شاشة تصفح للجميع).
    cleanup();
    renderApp();
    await press(screen.getByText('ورشة الياسمين للخياطة'));
    await press(screen.getAllByRole('tab').find((b) => b.textContent === 'السوق')!);
    fireEvent.click(screen.getByText('المحفوظة'));
    await waitFor(() => {
      expect(document.querySelector('[data-sim-screen-body="savedListings"]')).toBeTruthy();
    });
    // عمق حقيقي عند المالك — سهم الرجوع ظاهر فلا انحشار.
    expect(document.querySelector('[aria-label="رجوع إلى السوق"]')).toBeTruthy();
  });

  test('طابور المراجع (بذرة market.ts بالفلس): الفلس عبر moneyText وحدها — 1500 فلس «1.500 د»، وصفر الفلوس بلا «.000»', async () => {
    // البذرة القديمة state.listings بالفلس (ع1 طحين 22000 = 22 ديناراً).
    // الخلل الذي رآه المالك («170.000,000») عائد لفلس يصل Money خاماً:
    // formatMoney يقرأ القيمة ديناراً فيضربها ألفاً («22,000.000 د»)،
    // أو لقسمة يدوية /1000 خارج نظام المال. الاختبار يكسر بالحالتين:
    // (1) عودة القسمة اليدوية «22» نصاً خاماً — تُرفض لأن moneyText
    //     وحدها هي الطريق (R4-49: لا قسمة يدوية)؛
    // (2) تمرير الرقم الفلسي إلى Money — «22,000» المتضخم مرفوض.
    cleanup();
    renderApp();
    await press(screen.getByText('مراجعة المنصة'));
    await waitFor(() => {
      expect(document.querySelector('[data-sim-screen-body="review"]')).toBeTruthy();
    });
    // ع3 «خبز صاج طازج» 1500 فلس — سطر الطابور يعرض «1.500 د» عبر
    // moneyText (قرار 25: لا تقريب — ثلاث خانات للفلوس، وبلا خانات
    // حين صفر: ع1 طحين 22000 فلس يعرض «22 د» بلا «.000»).
    const rows = [...document.querySelectorAll('.mds-review-queue-item, .mds-object-row')];
    const row = rows.find((r) => r.textContent?.includes('خبز صاج طازج'));
    expect(row).toBeTruthy();
    expect(row!.textContent).toContain('1.500 د');
    expect(row!.textContent).not.toContain('1,500.000');
    // المتضخم القديم (فلس خام إلى Money) والقيمة النصية الخام بلا نقطة:
    expect(row!.textContent).not.toContain('1,500');
    expect(row!.textContent).not.toContain('1,500.000');
  });
});
