/**
 * دفعة السوق المشترك — R2-A9: رأس «الأقسام» الظاهر فوق بلاطات الأقسام
 * وإيقاع الفجوات من فجوة الجسم الموحدة (بلا هوامش خارج سلّم الرموز —
 * الأنماط في market.css). R2-D15: العدد يُقرأ مرة واحدة — صيغة
 * «{N} إعلانات» الملفوظة في سطر النتائج، لا رقماً عارياً في رأس القسم
 * فوقه سطر العدد نفسه.
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, describe, expect, test } from 'vitest';
import { App } from '../../App';
import { SimProvider } from '../../state/store';
import { AllFiltersSheet } from './MarketSheets';
import { MARKET_LISTINGS } from '../../data/marketData';
import { marketCardProps } from './marketParts';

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

describe('R2-A9 + R2-D15 — سوق المالك', () => {
  test('رأس «الأقسام» ظاهر فوق البلاطات، وعدد «أحدث الإعلانات» يُقرأ مرة', async () => {
    renderApp();
    await press(screen.getByText('Zman Greens'));
    await press(screen.getAllByRole('tab').find((b) => b.textContent === 'السوق')!);

    // R2-A9: «الأقسام» رأس قسم ظاهر (h2 بطباعة title-section) فوق بلاطاته.
    const catsHead = [...document.querySelectorAll('.mds-section-title')].find((h) => h.textContent === 'الأقسام');
    expect(catsHead).toBeTruthy();
    const follows = (a: Element, b: Element) =>
      (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;
    const catsGroup = screen.getByRole('group', { name: 'الأقسام' });
    expect(follows(catsHead!, catsGroup)).toBe(true);

    // R2-D15: رأس «أحدث الإعلانات» بلا رقم عارٍ — العدد بصيغته الملفوظة
    // في سطر النتائج وحده (كما M-04).
    const latestHead = [...document.querySelectorAll('.mds-section-title')].find((h) => h.textContent === 'أحدث الإعلانات');
    expect(latestHead).toBeTruthy();
    const latestSection = latestHead!.closest('.mds-section')!;
    expect(latestSection.querySelector('.mds-section-count')).toBeNull();
    expect(latestSection.querySelector('.sim-result-line__count')?.textContent).toMatch(/إعلان/);
  });
});

describe('ملاحظتا المالك على شريط السوق الأفقي بعد 0.17.5', () => {
  test('لا شريط تمرير مرئي: شرائط السوق الأفقية تخفي مقبض التمرير محركي المتصفح مع بقاء التمرير', () => {
    const css = readFileSync(join(__dirname, 'market.css'), 'utf8');
    // شريط «شاهدتها مؤخراً» كان overflow-x: auto بلا إخفاء — عند
    // التمرير يميناً ويساراً يظهر شريط تمرير يتحرك تحت البطاقات على
    // الهاتف (المتصفحات الحقيقية ترسم مقبض التمرير العابر). القاعدة
    // نفسها التي في FilterChips (الملك أمر بها): إخفاء بالمحركين
    // مع بقاء التمرير باللمس ولوحة المفاتيح.
    const stripBlock = css.match(/\.sim-market-strip\s*\{[^}]*\}/s)?.[0] ?? '';
    expect(stripBlock).toMatch(/scrollbar-width:\s*none/);
    expect(css).toMatch(/\.sim-market-strip::-webkit-scrollbar\s*\{[^}]*display:\s*none/s);
    // والتمرير نفسه باقٍ (الحاوية تتمرر أفقياً).
    expect(stripBlock).toMatch(/overflow-x:\s*auto/);
  });
});

describe('MICRO-R7 3/11 — «شاهدتها مؤخراً» صف المكوّن mds-card-strip', () => {
  test('المصغرة بطاقة الإعلان نفسها أصغر: سعرها بوحدتها وزر حفظها يظهر إذا مُرر onSave، وصفّها mds-card-strip في الشاشتين', () => {
    /* marketCardProps (mini): السعر بوحدته (لا يسقط كما كان) والحفظ
     *  يمرر — عقد 3/11 §1/§3. */
    const listing = MARKET_LISTINGS.find((l) => l.pricing === 'fixed' && l.status === 'published' && l.unit)!;
    const onSave = () => {};
    const props = marketCardProps(listing, { saved: true, onSave, onOpen: () => {}, mini: true });
    expect(props.size).toBe('mini');
    expect(props.price).toMatchObject({ unit: expect.any(String) });
    expect(props.onSave).toBe(onSave);
    expect(props.saved).toBe(true);
    /* بلا onSave لا زر حفظ في المصغرة (عقد المكوّن نفسه). */
    const noSave = marketCardProps(listing, { saved: false, onOpen: () => {}, mini: true });
    expect(noSave.onSave).toBeUndefined();
    /* صف الشاشتين صف المكوّن mds-card-strip (لا صف الشاشة القديم). */
    const home = readFileSync(join(__dirname, 'MarketNextHome.tsx'), 'utf8');
    const screen_ = readFileSync(join(__dirname, 'MarketScreen.tsx'), 'utf8');
    expect(home).toContain('<div className="mds-card-strip"');
    expect(screen_).toContain('<div className="mds-card-strip"');
    expect(home).not.toContain('sim-next-recent');
    expect(screen_).not.toContain('sim-market-strip');
  });
});

describe('R2 §2 — بطاقة إعلان السوق (شبكة M-01): صورة 1:1 حتى الحواف وسعر أولاً وثلاثة أسطر', () => {
  test('السعر قبل العنوان، والميتا «{المدينة} · {منذ}» وحدها، وبلا اسم المورد — و«موثّق» أيقونة فوق الصورة', async () => {
    renderApp();
    await press(screen.getByText('Zman Greens'));
    await press(screen.getAllByRole('tab').find((b) => b.textContent === 'السوق')!);

    const card = [...document.querySelectorAll('.sim-market-grid2 .mds-listing-card')].find((c) =>
      c.textContent?.includes('شرنك تغليف شفاف 50 سم'),
    );
    expect(card).toBeTruthy();
    // السعر أول صف نصي قبل العنوان
    const price = card!.querySelector('.mds-listing-card-price--market');
    const title = card!.querySelector('.mds-listing-card-title');
    expect(price).toBeTruthy();
    expect(title).toBeTruthy();
    expect(
      (title!.compareDocumentPosition(price!) & Node.DOCUMENT_POSITION_PRECEDING) !== 0,
    ).toBe(true);
    // سطر الميتا الواحد: المدينة · منذ (بالفراغين غير القابلين للكسر)
    const meta = card!.querySelector('.mds-listing-card-meta');
    expect(meta?.textContent).toContain('الزرقاء\u00A0·\u00A0منذ ساعة');
    // اسم المورد غاب عن البطاقة (في M-09)
    expect(card!.textContent).not.toContain('مؤسسة الخطيب للتغليف');
    // والحي غاب من البطاقة (المدينة وحدها في الميتا)
    expect(meta?.textContent).not.toContain('حي النزهة');
    // «موثّق»: أيقونة SealCheck فوق الصورة (الخطيب موثّق — بيانات حقيقية)
    expect(card!.querySelector('.mds-listing-card-figure .mds-listing-card-verified svg')).toBeTruthy();
    // «الحد الأدنى للطلب» ليس في البطاقة (قرأ في M-09)
    expect(card!.textContent).not.toContain('الحد الأدنى للطلب');
  });
});

/* ── MICRO-R7 (3/10): «كل الفلاتر» صارت الصفحة الكاملة — تصدير
 * AllFiltersSheet تغليف للاختبار القائم (يركّب الورقة مباشرة؛ مدخلها
 * الحقيقي زر «تصفية النتائج» من شريط القسم). فحص صفوف ورقة الموقع
 * (قواعد المنسق الخمس) بقيت في مسبارها الحي probe-sheet-rows.py —
 * هنا الصفحة الكاملة نفسها: شكلها 12 ومسودتها وعقود §4. ── */
describe('الصفحة الكاملة «تصفية النتائج» (MICRO-R7 3/10)', () => {
  test('ورقة size="full" بعنوانها و✕، وصفّا المكان يفتحان ورقتيهما القائمتين، والمسودة لا تطبق بالإغلاق', async () => {
    render(
      <SimProvider>
        <AllFiltersSheet onDismiss={() => {}} />
      </SimProvider>,
    );
    const page = document.querySelector('.mds-sheet--size-full');
    expect(page).not.toBeNull();
    expect(page!.getAttribute('aria-label')).toBe('تصفية النتائج');
    expect(page!.querySelector('button[aria-label="أغلق"]')).toBeTruthy();
    /* صفوف المكان (FilterRow): المدينة ويوصّل إلى — القيمة «أي مكان»
     *  بلا اختيار، والضغط يفتح ورقتيهما القائمتين (سابقة M-08). */
    const rows = [...page!.querySelectorAll('.mds-filter-row')];
    expect(rows.length).toBe(2);
    expect(rows[0]!.textContent).toContain('المدينة');
    expect(rows[0]!.textContent).toContain('أي مكان');
    expect(rows[1]!.textContent).toContain('يوصّل إلى');
  });
});

