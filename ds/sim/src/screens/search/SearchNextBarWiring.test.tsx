/**
 * SearchNextBarWiring.test.tsx — جولة MICRO-R8 (الوكيل الأول، البند 2):
 * ربط زر «اسأل» في شريط البحث (SearchNext.tsx) كما في ContextBarShell
 * (parts.tsx). يفشل هذا الاختبار إن فُقد الربط من شريط البحث:
 * - `markRef={askMarkRef}`: شعار الفتح (LogoGate) هدفه الشعار الواحد في
 *   الشريط؛ بلا المرجع في شريط البحث لم يجد الفتح هدفه فيبقى وسط الشاشة
 *   ثم يختفي وشعار الشريط ظاهر (عيب 0.20.6)، والبطاقة (MicroLogoTip)
 *   وعودة المحادثة بلا مرساة (قياس: reports/r8-logo-flight).
 * - `invite`/`onInviteEnd`: سلاح الدعوة يلعب على الشعار وينتهي مسجلاً.
 * - `returnFrom`/`returnRun`: العودة إلى الزر بعد إغلاق المحادثة.
 * - غلاف الهدف `data-sim-ask-target` (طبقة الوصول ح32/ح33) والتحميل
 *   `data-sim-ask-loading`.
 * المفتاح SEARCH_NEXT مفتوح بvi.mock ساكن (نمط البيت) وعلم main مطفأ.
 *
 * الحاملة: `App` يلفّ SimProvider خاصته، فالمزوّد الخارجي مخزن آخر —
 * هنا يُغلاف SimProvider ليركّب مسباراً داخل مخزن التطبيق نفسه (أفعال
 * وحالة الشاشة الحقيقية).
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { useEffect } from 'react';
import type * as Ds from '@micro/ds';
import type * as Store from '../../state/store';
import type * as FeatureFlags from '../../state/featureFlags';
import { App } from '../../App';
import type { SimAction, SimState } from '../../state/types';
import { askMarkRef, askMarkLive } from '../../motion/logoRefs';
import { todayISO } from '../../state/clock';

/* خصائص AskButton كل تركيب — من المكوّن الحقيقي نفسه (غلاف يسجل ثم يرسم)
   ومسبار داخل مخزن التطبيق. */
const spies = vi.hoisted(() => ({
  askProps: [] as Array<Record<string, unknown>>,
  dispatch: null as null | ((a: SimAction) => void),
  state: null as null | SimState,
}));

vi.mock('../../state/featureFlags', async (importOriginal) => {
  const orig = await importOriginal<typeof FeatureFlags>();
  /* السوق يحتاج مفتاحيه معاً (نمط SearchNextReady.test.tsx). */
  return { ...orig, SEARCH_NEXT_READY: true, MARKET_NEXT_READY: true };
});

vi.mock('@micro/ds', async (importOriginal) => {
  const orig = await importOriginal<typeof Ds>();
  const Real = orig.AskButton;
  const { createElement } = await import('react');
  return {
    ...orig,
    AskButton: (props: React.ComponentProps<typeof Real>) => {
      spies.askProps.push(props);
      return createElement(Real, props);
    },
  };
});

vi.mock('../../state/store', async (importOriginal) => {
  const orig = await importOriginal<typeof Store>();
  const Real = orig.SimProvider;
  const { createElement, useEffect } = await import('react');
  /* المسبار داخل المزوّد الحقيقي: يقرأ الأفعال والحالة من مخزن التطبيق. */
  function Inner() {
    const dispatch = orig.useSimDispatch();
    const state = orig.useSim();
    useEffect(() => {
      spies.dispatch = dispatch;
      spies.state = state;
    });
    useEffect(() => () => {
      spies.dispatch = null;
      spies.state = null;
    }, []);
    return null;
  }
  return {
    ...orig,
    SimProvider: (props: React.ComponentProps<typeof Real>) =>
      createElement(Real, props, props.children, createElement(Inner)),
  };
});

afterEach(() => {
  cleanup();
  spies.askProps.length = 0;
  spies.dispatch = null;
  spies.state = null;
});
beforeEach(() => window.localStorage.clear());

async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  fireEvent.click(target);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 120));
  });
}

async function enter(name: string) {
  render(<App />);
  await press(screen.getByText(name));
  expect(spies.dispatch, 'المسبار داخل مخزن التطبيق').not.toBeNull();
}

/** آخر خصائص تركيبها الزر الذي يحمل المرجع الواحد. */
function lastAskProps(): Record<string, unknown> {
  const mine = spies.askProps.filter((p) => p.markRef === askMarkRef);
  expect(mine.length, 'لا زر «اسأل» يحمل markRef={askMarkRef}').toBeGreaterThan(0);
  return mine[mine.length - 1];
}

function act0(fn: () => void) {
  return act(async () => {
    fn();
  });
}

describe('شريط البحث: زر «اسأل» مربوط كما في ContextBarShell', () => {
  test('المالك: المرجع الواحد على شعار الزر في شريط البحث، وغلاف الهدف حوله', async () => {
    await enter('Zman Greens');
    /* المفتاح مفتوح: الشريط هو PageSearch لا ContextBarShell. */
    expect(spies.state!.role).toBe('owner');
    const pageBar = document.querySelector('.mds-page-search');
    expect(pageBar).not.toBeNull();
    const anchor = pageBar!.querySelector('.sim-ask-anchor[data-sim-ask-target]');
    expect(anchor, 'غلاف الهدف data-sim-ask-target حول زر «اسأل»').not.toBeNull();
    const mark = anchor!.querySelector('.mds-micro-logo');
    expect(mark).not.toBeNull();
    /* الربط: المرجع المشترك يمسك هذا الشعار تحديداً — فقدانه هنا هو عيب
       0.20.6 (الفتح بلا هدف). */
    expect(askMarkRef.current).toBe(mark);
    /* هدف الفتح الحي يجد الشعار نفسه في الشجرة. */
    expect(askMarkLive.current).toBe(mark);
    const props = lastAskProps();
    expect(props.onPress).toBeTypeOf('function');
    expect(props.onLongPress).toBeTypeOf('function');
    expect(props.showLabel).toBe(false);
    expect(props.invite).toBe(false);
    expect(props.onInviteEnd).toBeTypeOf('function');
    expect(props.returnFrom).toBeNull();
    expect(props.returnRun).toBe(0);
  });

  test('الدعوة: invite من المخزن، وonInviteEnd يسجل النهاية فينطفئ السلاح', async () => {
    await enter('Zman Greens');
    expect(lastAskProps().invite).toBe(false);
    await act0(() => spies.dispatch!({ type: 'invite/arm', day: '2026-11-27' }));
    expect(spies.state!.ui.inviteArmed).toBe(true);
    expect(lastAskProps().invite).toBe(true);
    /* الشعار نفسه يلعب الحركة (data-motion من invite). */
    expect(askMarkRef.current!.getAttribute('data-motion')).toBe('invite');
    await act0(() => (lastAskProps().onInviteEnd as (played: boolean) => void)(true));
    /* invite/end: آخر يوم للدعوة ولحظته، والسلاح منطفئ. */
    expect(spies.state!.ui.inviteArmed).toBe(false);
    expect(spies.state!.lastInviteDay).toBe(todayISO());
    expect(lastAskProps().invite).toBe(false);
  });

  test('العودة: ask/return يسلّم اللقطة والعداد إلى الزر (returnFrom + returnRun)', async () => {
    await enter('Zman Greens');
    expect(lastAskProps().returnFrom).toBeNull();
    expect(lastAskProps().returnRun).toBe(0);
    const shot = { left: 12, top: 34, size: 40 };
    await act0(() => spies.dispatch!({ type: 'ask/return', shot }));
    expect(spies.state!.ui.askReturnRun).toBe(1);
    expect(lastAskProps().returnFrom).toEqual(shot);
    expect(lastAskProps().returnRun).toBe(1);
    /* كل إغلاق يرفع العداد فيعيد الزر الرحلة مرة لكل إغلاق. */
    await act0(() => spies.dispatch!({ type: 'ask/return', shot }));
    expect(lastAskProps().returnRun).toBe(2);
  });

  test('التحميل يعبر إلى الهدف: data-sim-ask-loading مع التفكير (ت17)', async () => {
    await enter('Zman Greens');
    const anchor = () => document.querySelector('.sim-ask-anchor[data-sim-ask-target]');
    expect(anchor()!.getAttribute('data-sim-ask-loading')).toBeNull();
    await act0(() => spies.dispatch!({ type: 'ui/askSubmit', question: 'كم باقي؟' }));
    expect(spies.state!.ui.askPending).toBe('كم باقي؟');
    expect(anchor()!.getAttribute('data-sim-ask-loading')).toBe('');
    await act0(() =>
      spies.dispatch!({
        type: 'ui/askAnswered',
        result: { answer: 'جواب', source: null, items: [] } as never,
      }),
    );
    expect(anchor()!.getAttribute('data-sim-ask-loading')).toBeNull();
  });

  test('منطق الأدوار كما في ContextBarShell: المورد على السوق شعار ساكن (BarLogo) لا زر «اسأل»', async () => {
    await enter('مخبز الأصيل للجملة');
    expect(spies.state!.role).toBe('supplier');
    /* شاشة المورد الأولى السوق — شريطها PageSearch (SearchNextHost). */
    expect(document.querySelector('.mds-page-search')).not.toBeNull();
    expect(document.querySelector('.mds-ask-button')).toBeNull();
    expect(askPropsForMark()).toBe(0);
    const still = document.querySelector('.sim-bar-logo .mds-micro-logo');
    expect(still).not.toBeNull();
    /* هدف الفتح الحي يجد الشعار الساكن — فالفتح يهبط فيه. */
    expect(askMarkLive.current).toBe(still);
  });
});

function askPropsForMark(): number {
  return spies.askProps.filter((p) => p.markRef === askMarkRef).length;
}
