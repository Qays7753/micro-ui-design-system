/**
 * دفعة السوق المشترك — R2-A9: رأس «الأقسام» الظاهر فوق بلاطات الأقسام
 * وإيقاع الفجوات من فجوة الجسم الموحدة (بلا هوامش خارج سلّم الرموز —
 * الأنماط في market.css). R2-D15: العدد يُقرأ مرة واحدة — صيغة
 * «{N} إعلانات» الملفوظة في سطر النتائج، لا رقماً عارياً في رأس القسم
 * فوقه سطر العدد نفسه.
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
