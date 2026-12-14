/**
 * اختبارات M11-ب — بنود دليل التطبيق المضيف (الملحق قسم 9):
 *  - ت17 رفع حالة Ask للمخزن: الطلب يعبر إغلاق اللوحة (AskWatcher يحسمه)،
 *    ونقطة غير المقروء تُسجَّل عند وصول الجواب واللوحة مغلقة (4.2) وتُمسح
 *    عند فتح ورقة Ask، والجسر data-sim-ask-loading على زر Ask.
 *  - ت16 الصوت: المستوى يُغذى كل 50ms بالضبط (VOICE_TICK_MS) ويقف عند
 *    الإيقاف — ق1 الملحق: لا حلقة زمن ولا تحديث أسرع من التكة.
 */
import { act, fireEvent, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AskVoiceRow } from '../screens/Sheets';
import { AskWatcher } from './askWatcher';
import { SimProvider, useSim, useSimDispatch } from '../state/store';
import { initialState } from '../state/initial';
import { reducer } from '../state/reducer';
import type { SimState, SimAction } from '../state/types';

beforeEach(() => {
  vi.useFakeTimers();
  window.localStorage.clear();
});

afterEach(() => {
  vi.useRealTimers();
  window.localStorage.clear();
});

function run(state: SimState, ...actions: SimAction[]): SimState {
  return actions.reduce((s, a) => reducer(s, a), state);
}

describe('ت17 — حالة Ask في المخزن', () => {
  it('الإرسال يسجّل الطلب المعلّق ويصفر الجواب القديم', () => {
    const base = run(initialState(), { type: 'ui/askSubmit', question: 'كم دخل هذا الأسبوع؟' });
    expect(base.ui.askPending).toBe('كم دخل هذا الأسبوع؟');
    expect(base.ui.askResult).toBeNull();
  });

  it('الجواب واللوحة مغلقة → نقطة غير المقروء؛ واللوحة مفتوحة → لا نقطة', () => {
    const submitted = run(initialState(), { type: 'ui/askSubmit', question: 'س' });
    const closed = run(submitted, { type: 'ui/askAnswered', result: { status: 'limit', text: 'الحد' } as never });
    expect(closed.ui.askPending).toBeNull();
    expect(closed.ui.askUnread).toBe(true);
    // نفس الجواب واللوحة مفتوحة: القراءة مباشرة بلا نقطة.
    const open = run(submitted, { type: 'ui/openSheet', id: 'ask' });
    const read = run(open, { type: 'ui/askAnswered', result: { status: 'limit', text: 'الحد' } as never });
    expect(read.ui.askUnread).toBe(false);
    // فتح ورقة Ask يمحو النقطة المسجلة سلفًا (4.2).
    const cleared = run(closed, { type: 'ui/openSheet', id: 'ask' });
    expect(cleared.ui.askUnread).toBe(false);
  });

  it('AskWatcher يحسم الطلب بعد ASK_DELAY_MS من محرك SA4 ويكتب الجواب', () => {
    function Probe() {
      const state = useSim();
      const dispatch = useSimDispatch();
      return (
        <>
          <AskWatcher />
          <button type="button" onClick={() => dispatch({ type: 'ui/askSubmit', question: 'ما رصيد درج الكاش؟' })}>
            اسأل
          </button>
          <span data-testid="pending">{String(state.ui.askPending)}</span>
          <span data-testid="status">{state.ui.askResult?.status ?? 'none'}</span>
        </>
      );
    }
    const a = render(
      <SimProvider>
        <Probe />
      </SimProvider>,
    );
    fireEvent.click(a.getByText('اسأل'));
    expect(a.getByTestId('pending').textContent).toBe('ما رصيد درج الكاش؟');
    act(() => {
      vi.advanceTimersByTime(1300);
    });
    // الجواب وصل والمعلّق انصرف — مهما تغيّر في الحالة أثناءه (المؤقت
    // مرتبط بالسؤال لا بكل الحالة).
    expect(a.getByTestId('pending').textContent).toBe('null');
    expect(a.getByTestId('status').textContent).not.toBe('none');
    a.unmount();
  });

  it('الجسر: data-sim-ask-loading أثناء الطلب ويزول عند الجواب (وslected للنقطة)', () => {
    function Probe() {
      const state = useSim();
      const dispatch = useSimDispatch();
      return (
        <>
          <AskWatcher />
          <span data-testid="anchor" data-sim-ask-loading={state.ui.askPending ? '' : undefined}>
            <span data-testid="askbtn" data-sim-selected={state.ui.askUnread ? '' : undefined} />
          </span>
          <button type="button" onClick={() => dispatch({ type: 'ui/askSubmit', question: 'س' })}>
            اسأل
          </button>
        </>
      );
    }
    const a = render(
      <SimProvider>
        <Probe />
      </SimProvider>,
    );
    fireEvent.click(a.getByText('اسأل'));
    expect(a.getByTestId('anchor').hasAttribute('data-sim-ask-loading')).toBe(true);
    act(() => {
      vi.advanceTimersByTime(1300);
    });
    // اللوحة مغلقة (لا ورقة) — الجواب وصل: الجسر زال والنقطة مسجلة.
    expect(a.getByTestId('anchor').hasAttribute('data-sim-ask-loading')).toBe(false);
    expect(a.getByTestId('askbtn').hasAttribute('data-sim-selected')).toBe(true);
    a.unmount();
  });
});

function pressButton(el: HTMLElement) {
  fireEvent.pointerDown(el, { pointerId: 1 });
  fireEvent.pointerUp(el, { pointerId: 1 });
}

function pressByText(a: ReturnType<typeof render>, text: string) {
  const el = [...a.container.querySelectorAll('button')].find((b) => b.textContent?.includes(text));
  if (!el) throw new Error(`لا زر: ${text}`);
  pressButton(el);
}

describe('ت16 — مستوى الميكروفون كل 50ms', () => {
  it('البداية تغذي الرمز بمستوى متناوب كل 50ms بالضبط والإيقاف يقف', () => {
    const a = render(
      <SimProvider>
        <AskVoiceRow />
      </SimProvider>,
    );
    const row = a.container.querySelector('[data-sim-voice]') as HTMLElement;
    expect(row.getAttribute('data-sim-voice')).toBe('idle');
    expect(row.hasAttribute('data-sim-voice-level')).toBe(false);
    pressByText(a, 'ابدأ الاستماع');
    expect(row.getAttribute('data-sim-voice')).toBe('recording');
    // تكة واحدة 50ms: المستوى الأول 0.2 (tick=1).
    act(() => {
      vi.advanceTimersByTime(50);
    });
    expect(row.getAttribute('data-sim-voice-level')).toBe('0.2');
    // تكتان: 100ms — المستوى الثاني 0.9 (tick=2) — أي أسرع من 50 ممنوع.
    act(() => {
      vi.advanceTimersByTime(50);
    });
    expect(row.getAttribute('data-sim-voice-level')).toBe('0.9');
    // الإيقاف: التغذية تقف والمستوى يصفَر.
    pressByText(a, 'أوقف الاستماع');
    expect(row.getAttribute('data-sim-voice')).toBe('idle');
    expect(row.hasAttribute('data-sim-voice-level')).toBe(false);
    a.unmount();
  });
});
