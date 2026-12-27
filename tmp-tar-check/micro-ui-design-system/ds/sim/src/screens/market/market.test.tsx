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
    await press(screen.getByText('ورشة الياسمين للخياطة'));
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

describe('R2 §2 — بطاقة إعلان السوق (شبكة M-01): صورة 1:1 حتى الحواف وسعر أولاً وثلاثة أسطر', () => {
  test('السعر قبل العنوان، والميتا «{المدينة} · {منذ}» وحدها، وبلا اسم المورد — و«موثّق» أيقونة فوق الصورة', async () => {
    renderApp();
    await press(screen.getByText('ورشة الياسمين للخياطة'));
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
    // «أقل طلب» ليس في البطاقة (قرأ في M-09)
    expect(card!.textContent).not.toContain('أقل طلب');
  });
});

/* ── تراجع صفوف الأوراق (قبل 0.19.0): قواعد المنسق الخمس على صفوف
 * ObjectRow التي حوّلها جرد الوكيل الخامس في MarketSheets. الأوراق
 * المفتوحة من الواجهة (M-08 و⋮ والوحدة والقسم وM-15) يقيسها المسبار
 * الحي probe-sheet-rows.py (حافة 340=340 وارتفاع 56 وعدد وسهم على
 * سطر واحد)؛ وهنا صف M-06 «الموقع» تحديداً لأن مدخله الوحيد (خلية
 * «كل الفلاتر» في صف فلاتر M-03/M-04) لا يظهر إلا بخلايا أكثر من
 * أربعة وصف الفلاتر الحالي ثلاث خلايا (إعادة البند 112) — فتُركّب
 * الورقة مباشرة (تصدير AllFiltersSheet للاختبار وحده) حتى لا تبقى
 * بلا فحص حتى يعود مدخلها. */
describe('تراجع صفوف الأوراق — قواعد المنسق الخمس (صف M-06 «الموقع»)', () => {
  test('صف الموقع في M-06: بلا علامة (سطح --icon/56)، داخل حاوية الحافة السالبة، والملخص مع السهم في trailing لا value', () => {
    // تُركّب الورقة مباشرة (بلا مدخل واجهة الآن — انظر رأس المجموعة)؛
    // App يملك SimProvider خاصاً فلا يُفتح من خارجه.
    render(
      <SimProvider>
        <AllFiltersSheet onDismiss={() => {}} />
      </SimProvider>,
    );
    const row = [...document.querySelectorAll('.mds-sheet .mds-object-row')].find((r) =>
      r.textContent?.startsWith('الموقع'),
    ) as HTMLElement;
    expect(row).toBeTruthy();
    // القاعدة 1: صف بلا علامة — leading={false} يعطيه صنف --icon
    // (ارتفاع row-plain 56 في CSS) ولا يرسم علامة 44.
    expect(row.classList.contains('mds-object-row--icon')).toBe(true);
    expect(row.classList.contains('mds-object-row--mark')).toBe(false);
    expect(row.querySelector('.mds-entity-mark')).toBeNull();
    // القاعدة 2: داخل حاوية sim-sheet-object-rows (الهامش السالب الذي
    // يضع نص الصف على حافة عنوان الورقة — السالب على الحاوية لا على
    // الصف كي لا يزاح النص عند الضغط).
    expect(row.closest('.sim-sheet-object-rows')).toBeTruthy();
    // القاعدة 3: الملخص («الكل») مع السهم على سطر واحد في trailing —
    // لا في خانة value التي كان السهم ينزل تحتها.
    expect(row.querySelector('.mds-object-row-value')).toBeNull();
    const end = row.querySelector('.mds-object-row-end')!;
    expect(end.querySelector('.mds-object-row-time')?.textContent).toContain('الكل');
    expect(end.querySelector('svg')).toBeTruthy();
    expect(row.querySelector('.sim-sheet-row-end')).toBeTruthy();
    // القاعدة 4: الاختيار وحالة الضغط باقيان — الصف زر تفاعلي قابل
    // للفتح (opens M-08) وليس سلبياً.
    expect(row.classList.contains('mds-object-row--passive')).toBe(false);
    expect(row.tagName).toBe('BUTTON');
  });
});
