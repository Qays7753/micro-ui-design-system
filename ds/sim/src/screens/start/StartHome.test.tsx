/**
 * StartHome.test.tsx — شاشة J07 «من أين تحب أن تبدأ؟» بعد استخراجها
 * من StartFlow.tsx (جولة MICRO-R8، عقد الوكيل الأول): الشاشة كما
 * كانت (العنوان اسم المشروع، والبطاقات الأربع برسومها، وبطاقة «كم
 * معك الآن؟»، والتبويبات)، وكل بطاقة وتبويب يفتح مكانه بدور
 * المالك، وصورة `embedded` تعرض المحتوى وحده (لداخل «مشروعي الآن»
 * عند الوكيل الثاني — MICRO-R8 1/4-new-project).
 */
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { StartHome } from './StartHome';
import { START_TEXTS } from './startTexts';

const tile = (label: string) => screen.getByText(label).closest('button')!;

describe('StartHome — الشاشة كاملة كما كانت في StartFlow', () => {
  it('J07: اسم المشروع عنواناً، و«من أين تحب أن تبدأ؟»، وأربع بطاقات برسومها، وبطاقة «كم معك الآن؟»، والتبويبات', () => {
    const { container } = render(<StartHome projectName="Zman Greens" onEnter={() => undefined} />);
    expect(container.querySelector('h1')?.textContent).toBe('Zman Greens');
    expect(screen.getByText(START_TEXTS.firstOpen.line)).toBeTruthy();
    const tiles = container.querySelectorAll('.mds-start-card--tile');
    expect(tiles).toHaveLength(4);
    /* رسوم البطاقات من ملفات النموذج (svg inline) — لا حروف مكانها. */
    tiles.forEach((t) => expect(t.querySelector('.mds-start-card-art--tile svg')).toBeTruthy());
    expect(screen.getByText(START_TEXTS.firstOpen.amountTitle)).toBeTruthy();
    expect(screen.getByText(START_TEXTS.firstOpen.amountAction)).toBeTruthy();
    /* الشريط الزخرفي والتبويبات كما في النموذج. */
    expect(container.querySelector('.sim-start-j07-bar-title')?.textContent).toBe(
      START_TEXTS.firstOpen.screenLabel,
    );
    expect(container.querySelectorAll('.mds-tab-bar [role="tab"], .mds-tab-bar button')).toHaveLength(5);
    expect(container.querySelector('[data-start-screen="firstOpen"]')).toBeTruthy();
  });

  it('كل بطاقة تفتح مكانها بدور المالك، و«اكتبه» والتبويبات كذلك', () => {
    const onEnter = vi.fn();
    const { container } = render(<StartHome projectName="Zman Greens" onEnter={onEnter} />);
    for (const t of START_TEXTS.firstOpen.tiles) {
      fireEvent.click(tile(t.label));
      expect(onEnter).toHaveBeenLastCalledWith(t.at);
    }
    fireEvent.click(screen.getByText(START_TEXTS.firstOpen.amountAction).closest('button')!);
    // DIAGNOSIS 259: «اكتبه» مكانه 'money' — «كم معك الآن؟» في «المالية».
    expect(onEnter).toHaveBeenLastCalledWith('money');
    const tab = (label: string) =>
      Array.from(container.querySelectorAll('.mds-tab-bar button')).find(
        (b) => b.textContent?.includes(label),
      ) as HTMLButtonElement;
    fireEvent.click(tab('التوصيل'));
    expect(onEnter).toHaveBeenLastCalledWith('delivery');
    fireEvent.click(tab('السوق'));
    expect(onEnter).toHaveBeenLastCalledWith('market');
  });

  it('embedded: المحتوى وحده — بلا الشريط الزخرفي ولا التبويبات ولا قشرة الرحلة', () => {
    const { container } = render(
      <StartHome projectName="Zman Greens" onEnter={() => undefined} embedded />,
    );
    expect(container.querySelector('.sim-start-j07.sim-start-j07--embedded')).toBeTruthy();
    // DIAGNOSIS 259: داخل «مشروعي الآن» الاسم h2 (الصفحة تحمل h1 الشريط).
    expect(container.querySelector('h2.sim-start-title')?.textContent).toBe('Zman Greens');
    expect(container.querySelector('h1')).toBeNull();
    expect(container.querySelectorAll('.mds-start-card--tile')).toHaveLength(4);
    expect(screen.getByText(START_TEXTS.firstOpen.amountTitle)).toBeTruthy();
    expect(container.querySelector('.sim-start-j07-bar')).toBeNull();
    expect(container.querySelector('.mds-tab-bar')).toBeNull();
    expect(container.querySelector('[data-start-screen]')).toBeNull();
    expect(container.querySelector('.sim-start')).toBeNull();
  });
});
