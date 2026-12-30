/**
 * StartShow.test.tsx — بداية المحاكي عرضاً للمشاهدة (جولة MICRO-R8، قرار
 * المالك 1 — الوكيل الأول البند 3): المقدمة أول الشريحة مع حركة الشعار،
 * والأزرار لا تترك الشريحة، ولا انتقال تلقائي (J02)، ولا تركيز تلقائي
 * في J06، والسحب باتجاه RTL يعمل ولا يتعارض مع التمرير الرأسي، و
 * «تخطَّ إلى السيناريوهات» يصل آخر شريحة (صفحة الاختيار) والرجوع منها
 * يمشي إلى المقدمة، ورجوع الهاتف = الشاشة السابقة، والخروج من سيناريو
 * يرجع إلى صفحة الاختيار لا إلى أول المقدمة. المفتاح START_FLOW مفتوح
 * بvi.mock ساكن؛ «لا مدخل» على main في startFlag.test.tsx.
 *
 * الحاملة: `App` يلفّ SimProvider خاصته — الغلاف هنا يركّب مسباراً داخل
 * مخزن التطبيق (نمط SearchNextBarWiring.test.tsx).
 */
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import type * as Store from '../../state/store';
import type * as FeatureFlags from '../../state/featureFlags';
import { App } from '../../App';
import type { SimAction, SimState } from '../../state/types';
import { START_TEXTS } from './startTexts';
import { SHOW_COUNT, SHOW_SELECTION, SHOW_SLIDES } from './StartShow';

const spies = vi.hoisted(() => ({
  dispatch: null as null | ((a: SimAction) => void),
  state: null as null | SimState,
}));

vi.mock('../../state/featureFlags', async (importOriginal) => {
  const orig = await importOriginal<typeof FeatureFlags>();
  return { ...orig, START_FLOW_READY: true };
});

vi.mock('../../state/store', async (importOriginal) => {
  const orig = await importOriginal<typeof Store>();
  const Real = orig.SimProvider;
  const { createElement, useEffect } = await import('react');
  function Inner() {
    const dispatch = orig.useSimDispatch();
    const state = orig.useSim();
    useEffect(() => {
      spies.dispatch = dispatch;
      spies.state = state;
    });
    return null;
  }
  return {
    ...orig,
    SimProvider: (props: React.ComponentProps<typeof Real>) =>
      createElement(Real, props, props.children, createElement(Inner)),
  };
});

const sleep = (ms: number) =>
  act(async () => {
    await new Promise((r) => setTimeout(r, ms));
  });

async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  fireEvent.click(target);
  await sleep(120);
}

const counter = () => document.querySelector('.sim-startshow-count')!.textContent!.trim();
const deck = () => document.querySelector<HTMLElement>('.sim-startshow')!;
const screenArea = () => document.querySelector<HTMLElement>('.sim-startshow-screen')!;
const next = () => press(screen.getByRole('button', { name: 'الشاشة التالية' }));
const prev = () => press(screen.getByRole('button', { name: 'الشاشة السابقة' }));
/** سحب على منطقة الشاشة: من (x1,y1) إلى (x2,y2). */
async function swipe(x1: number, y1: number, x2: number, y2: number) {
  const area = screenArea();
  fireEvent.pointerDown(area, { pointerId: 7, clientX: x1, clientY: y1 });
  fireEvent.pointerUp(area, { pointerId: 7, clientX: x2, clientY: y2 });
  await sleep(60);
}

beforeEach(() => {
  window.localStorage.clear();
  spies.dispatch = null;
  spies.state = null;
});
afterEach(cleanup);

describe('StartShow — عرض المشاهدة', () => {
  test('المقدمة أول شريحة مع حركة الشعار، والرقم 1 من المجموع، وصفحة الأدوار ليست أول شيء', () => {
    render(<App />);
    expect(document.querySelector('.sim-startshow')).not.toBeNull();
    expect(deck().getAttribute('data-sim-show-index')).toBe('0');
    expect(counter()).toBe(`1 / ${SHOW_COUNT}`);
    expect(screen.getByText(START_TEXTS.welcome.title)).toBeTruthy();
    /* حركة الشعار في الشاشة الأولى: طبقة الفتح مركّبة. */
    expect(document.querySelector('.mds-micro-logo-opening')).not.toBeNull();
    /* صفحة اختيار السيناريو آخر الشرائح لا أولها. */
    expect(screen.queryByText('عمر الزعبي')).toBeNull();
    /* الشريط منفصل عن الشاشة ويحمل علامة أداة المحاكاة. */
    expect(document.querySelector('.sim-startshow-bar[data-sim-bar]')).not.toBeNull();
    expect(document.querySelector('.sim-startshow-bar .sim-start')).toBeNull();
    /* 17 شريحة + صفحة الاختيار، وكل حالة مرة واحدة. */
    expect(new Set(SHOW_SLIDES).size).toBe(SHOW_SLIDES.length);
    expect(SHOW_COUNT).toBe(18);
  });

  test('أزرار الشاشة لا تترك الشريحة (لا دخول): زر Google والروابط لا تغير الموضع', async () => {
    render(<App />);
    await press(screen.getByText('المتابعة باستخدام Google'));
    expect(counter()).toBe(`1 / ${SHOW_COUNT}`);
    await press(screen.getByText(START_TEXTS.welcome.noAccount));
    expect(counter()).toBe(`1 / ${SHOW_COUNT}`);
    expect(screen.getByText(START_TEXTS.welcome.title)).toBeTruthy();
  });

  test('السهمان يمشيان شريحة بشريحة، والسابق معطل في المقدمة والتالي في آخرها', async () => {
    render(<App />);
    expect(screen.getByRole('button', { name: 'الشاشة السابقة' }).hasAttribute('disabled')).toBe(true);
    await next();
    expect(counter()).toBe('2 / 18');
    expect(screen.getByText(START_TEXTS.noAccount.title)).toBeTruthy();
    await prev();
    expect(counter()).toBe('1 / 18');
  });

  test('حركة الشعار تُعاد عند الرجوع إلى المقدمة (تركيب جديد للشريحة)', async () => {
    render(<App />);
    await next();
    expect(document.querySelector('.mds-micro-logo-opening')).toBeNull();
    await prev();
    expect(document.querySelector('.mds-micro-logo-opening')).not.toBeNull();
  });

  test('لا انتقال تلقائي: شريحة الانتظار تبقى (J02 لا تمضي وحدها)', async () => {
    render(<App />);
    await next();
    await next();
    expect(counter()).toBe('3 / 18');
    expect(screen.getByText(START_TEXTS.waiting.title)).toBeTruthy();
    await sleep(2500);
    expect(counter()).toBe('3 / 18');
    expect(screen.getByText(START_TEXTS.waiting.title)).toBeTruthy();
  });

  test('J06 بلا تركيز تلقائي ولا كتابة: الحقل لا يُكتب فيه', async () => {
    render(<App />);
    for (let i = 0; i < SHOW_SLIDES.indexOf('projectName'); i += 1) await next();
    expect(counter()).toBe('13 / 18');
    const input = screen.getByPlaceholderText('اسم مشروعك') as HTMLInputElement;
    expect(document.activeElement).not.toBe(input);
    fireEvent.change(input, { target: { value: 'مشروعي' } });
    await sleep(60);
    expect(input.value).toBe('');
  });

  test('السحب باتجاه RTL: يميناً التالي ويساراً السابق، والحركة الرأسية ليست سحباً', async () => {
    render(<App />);
    await next();
    await next();
    expect(counter()).toBe('3 / 18');
    /* يساراً: السابق. */
    await swipe(300, 400, 150, 404);
    expect(counter()).toBe('2 / 18');
    /* يميناً: التالي. */
    await swipe(60, 400, 240, 396);
    expect(counter()).toBe('3 / 18');
    /* حركة رأسية أكثر: تمرير لا سحب. */
    await swipe(150, 300, 190, 520);
    expect(counter()).toBe('3 / 18');
    /* لمسة قصيرة (بعد المِنزلق): لا شيء. */
    await swipe(150, 400, 155, 400);
    expect(counter()).toBe('3 / 18');
    /* إلغاء المتصفح للسحب (pointercancel): لا شيء. */
    const area = screenArea();
    fireEvent.pointerDown(area, { pointerId: 9, clientX: 300, clientY: 400 });
    fireEvent.pointerCancel(area, { pointerId: 9 });
    fireEvent.pointerUp(area, { pointerId: 9, clientX: 100, clientY: 400 });
    await sleep(60);
    expect(counter()).toBe('3 / 18');
  });

  test('تخطَّ إلى السيناريوهات يصل آخر شريحة: صفحة الاختيار كما هي، والرجوع منها إلى المقدمة', async () => {
    render(<App />);
    await press(screen.getByRole('button', { name: 'تخطَّ إلى السيناريوهات' }));
    expect(counter()).toBe('18 / 18');
    expect(screen.getByText('عمر الزعبي')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'تخطَّ إلى السيناريوهات' })).toBeNull();
    expect(screen.getByRole('button', { name: 'الشاشة التالية' }).hasAttribute('disabled')).toBe(true);
    /* السحب يساراً من صفحة الاختيار يرجع شريحة. */
    await swipe(300, 500, 120, 502);
    expect(counter()).toBe('17 / 18');
    expect(screen.getByText(START_TEXTS.supplierStart.title)).toBeTruthy();
    /* والرجوع خطوة بخطوة يصل المقدمة. */
    for (let i = SHOW_SELECTION - 1; i > 0; i -= 1) await prev();
    expect(counter()).toBe('1 / 18');
    expect(screen.getByText(START_TEXTS.welcome.title)).toBeTruthy();
  });

  test('رجوع الهاتف = الشاشة السابقة (مدخل تاريخ لكل شريحة)', async () => {
    render(<App />);
    await next();
    await next();
    await next();
    expect(counter()).toBe('4 / 18');
    act(() => {
      window.history.back();
    });
    await sleep(120);
    expect(counter()).toBe('3 / 18');
    act(() => {
      window.history.back();
    });
    await sleep(120);
    expect(counter()).toBe('2 / 18');
    /* التقدم من جديد يدفع مدخلاً جديداً فرجوع آخر يعمل. */
    await next();
    act(() => {
      window.history.back();
    });
    await sleep(120);
    expect(counter()).toBe('2 / 18');
  });

  test('الخروج من سيناريو يرجع إلى صفحة الاختيار لا إلى أول المقدمة، والدخول منها يعمل كما هو', async () => {
    render(<App />);
    await press(screen.getByRole('button', { name: 'تخطَّ إلى السيناريوهات' }));
    await press(screen.getByText('Zman Greens'));
    expect(spies.state!.role).toBe('owner');
    expect(document.querySelector('.sim-startshow')).toBeNull();
    await act(async () => {
      spies.dispatch!({ type: 'role/exit' });
    });
    await sleep(120);
    expect(document.querySelector('.sim-startshow')).not.toBeNull();
    expect(counter()).toBe('18 / 18');
    expect(screen.getByText('عمر الزعبي')).toBeTruthy();
    expect(screen.queryByText(START_TEXTS.welcome.title)).toBeNull();
  });

  test('صفحة الاختيار شريحة قابلة للسحب إلى المقدمة ثم العودة إليها بالتالي', async () => {
    render(<App />);
    await press(screen.getByRole('button', { name: 'تخطَّ إلى السيناريوهات' }));
    await swipe(300, 500, 120, 502);
    expect(counter()).toBe('17 / 18');
    await swipe(60, 500, 260, 498);
    expect(counter()).toBe('18 / 18');
    expect(within(deck()).getByText('مراجعة المنصة')).toBeTruthy();
  });
});
