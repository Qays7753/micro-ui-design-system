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
