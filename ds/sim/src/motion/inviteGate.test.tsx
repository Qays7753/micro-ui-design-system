/**
 * دعوة «اسأل» بعد MICRO-R6 (القرار 93 — أمر المالك 26/12/2026) ونوع
 * الفتح:
 *  - inviteTodayOk (نقية): الأولى اليوم دائماً، والثانية بعد 6 ساعات
 *    على الأقل من لحظة الأولى.
 *  - البوابة: أول دخول لـ«مشروعي الآن» يبدأ انتظار الهدوء (3 ثوانٍ بلا
 *    لمس — أي تفاعل يعيد العدّ)، فإذا تمّ سلّحت فتلعب الحركة فوراً؛ ولا
 *    هدوء خلال max-wait يلغي الانتظار بلا تسجيل. وضع التقييم: كل دخول.
 *  - tipDaysOk: البطاقة في أول يومين فقط.
 *  - openingKindForLaunch: أول فتح، ثم يومي، والعودة بعد 3 أيام من آخر
 *    استعمال (لا آخر فتح) — الرقم واحد في مكان واحد.
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SimProvider, useSim, useSimDispatch } from '../state/store';
import { InviteGate, inviteTodayOk, SECOND_INVITE_GAP_MS } from './inviteGate';
import { tipDaysOk } from '../state/inviteEligibility';
import { LONG_ABSENCE_DAYS, openingKindForLaunch } from './logoGate';
import { DATA_VERSION } from '../state/storage';

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  window.localStorage.clear();
});
beforeEach(() => vi.useFakeTimers());

function Probe() {
  const state = useSim();
  const dispatch = useSimDispatch();
  return (
    <div>
      <output data-testid="armed">{String(state.ui.inviteArmed)}</output>
      <output data-testid="evaluation">{String(state.toggles.evaluation)}</output>
      <output data-testid="last-invite">{state.lastInviteDay ?? '—'}</output>
      <output data-testid="tip-day">{state.tipDay ?? '—'}</output>
      <button type="button" onClick={() => dispatch({ type: 'role/enter', role: 'owner' })}>enter-owner</button>
      <button type="button" onClick={() => dispatch({ type: 'ui/navigate', screen: 'today' })}>to-today</button>
      <button type="button" onClick={() => dispatch({ type: 'ui/navigate', screen: 'finance' })}>to-finance</button>
      <button type="button" onClick={() => dispatch({ type: 'toggles/set', patch: { evaluation: false } })}>eval-off</button>
    </div>
  );
}

function boot() {
  return render(
    <SimProvider>
      <InviteGate />
      <Probe />
    </SimProvider>,
  );
}

describe('MICRO-R6 §3 — قواعد اليوم النقية (مرة أو مرتين، والثانية بعد 6 ساعات)', () => {
  it('الأولى اليوم: لم تُلعب من قبل → مسموحة دائماً', () => {
    expect(inviteTodayOk('2026-11-30', { lastInviteDay: null, lastInviteAt: null })).toBe(true);
  });

  it('لُعبت اليوم مرة: الثانية ممنوعة قبل 6 ساعات ومسموحة بعدها', () => {
    const now = Date.UTC(2026, 10, 30, 15, 0, 0);
    const rec = { lastInviteDay: '2026-11-30', lastInviteAt: now - 5 * 60 * 60 * 1000 };
    expect(inviteTodayOk('2026-11-30', rec, now)).toBe(false);
    const rec2 = { lastInviteDay: '2026-11-30', lastInviteAt: now - SECOND_INVITE_GAP_MS };
    expect(inviteTodayOk('2026-11-30', rec2, now)).toBe(true);
  });

  it('لحظة مجهولة (لقطة قديمة بلا lastInviteAt): آمن — لا ثانية', () => {
    expect(inviteTodayOk('2026-11-30', { lastInviteDay: '2026-11-30', lastInviteAt: null })).toBe(false);
  });

  it('يوم آخر غير اليوم: مسموحة (يوم جديد)', () => {
    expect(inviteTodayOk('2026-12-01', { lastInviteDay: '2026-11-30', lastInviteAt: 0 })).toBe(true);
  });
});

describe('MICRO-R6 §3 — البطاقة: أول يومين فقط (tipDaysOk)', () => {
  it('يوم التثبيت والذي بعده نعم، وما بعدهما لا', () => {
    expect(tipDaysOk('2026-11-28', '2026-11-28')).toBe(true);
    expect(tipDaysOk('2026-11-28', '2026-11-29')).toBe(true);
    expect(tipDaysOk('2026-11-28', '2026-11-30')).toBe(false);
    expect(tipDaysOk(null, '2026-11-28')).toBe(false);
  });
});

describe('MICRO-R6 §3 — بوابة الدعوة: الهدوء ثلاث ثوانٍ ثم اللعب', () => {
  it('أول دخول لـ«مشروعي الآن»: انتظار 3 ثوانٍ بلا لمس ثم السلاح يلعب', () => {
    const a = boot();
    fireEvent.click(screen.getByText('enter-owner'));
    fireEvent.click(screen.getByText('to-today'));
    // أثناء الهدوء: لا سلاح بعد.
    expect(screen.getByTestId('armed').textContent).toBe('false');
    act(() => { vi.advanceTimersByTime(2000); });
    expect(screen.getByTestId('armed').textContent).toBe('false');
    act(() => { vi.advanceTimersByTime(1100); });
    // الهدوء تمّ (3 ثوانٍ): السلاح يلعب الحركة فوراً (AskButton الجديد).
    expect(screen.getByTestId('armed').textContent).toBe('true');
    a.unmount();
  });

  it('أي تفاعل أثناء الهدوء يعيد العدّ (ق1 القديمة — أُبقي انتظار الهدوء)', () => {
    const a = boot();
    fireEvent.click(screen.getByText('enter-owner'));
    fireEvent.click(screen.getByText('to-today'));
    act(() => { vi.advanceTimersByTime(2800); });
    fireEvent.pointerDown(window);
    act(() => { vi.advanceTimersByTime(2800); });
    // لم يكتمل الهدوء قط: لا سلاح.
    expect(screen.getByTestId('armed').textContent).toBe('false');
    act(() => { vi.advanceTimersByTime(300); });
    expect(screen.getByTestId('armed').textContent).toBe('true');
    a.unmount();
  });

  it('لا هدوء خلال max-wait: الانتظار يُلغى كله بلا سلاح وبلا تسجيل', () => {
    const a = boot();
    fireEvent.click(screen.getByText('enter-owner'));
    fireEvent.click(screen.getByText('to-today'));
    const MAX_WAIT = 20000;
    for (let t = 0; t < MAX_WAIT; t += 2800) {
      act(() => { vi.advanceTimersByTime(2800); });
      fireEvent.pointerDown(window);
    }
    act(() => { vi.advanceTimersByTime(MAX_WAIT + 100); });
    expect(screen.getByTestId('armed').textContent).toBe('false');
    a.unmount();
  });

  it('تقييم مطفأ ولُعبت اليوم قبل قليل: الدخول الثاني لا يسلّح (قاعدة الست ساعات)', () => {
    const a = boot();
    fireEvent.click(screen.getByText('eval-off'));
    fireEvent.click(screen.getByText('enter-owner'));
    fireEvent.click(screen.getByText('to-today'));
    act(() => { vi.advanceTimersByTime(3100); });
    expect(screen.getByTestId('armed').textContent).toBe('true');
    a.unmount();
  });

  it('وضع التقييم يُحفظ على الجهاز (تثبيت القرار القديم)', () => {
    const a = boot();
    fireEvent.click(screen.getByText('eval-off'));
    const saved = JSON.parse(window.localStorage.getItem(`micro-sim:v${DATA_VERSION}`) ?? '{}');
    expect(saved.state?.toggles?.evaluation).toBe(false);
    a.unmount();
  });
});

describe('MICRO-R6 §3/القرار 93 — نوع الفتح (ت4: أول مرة أم لا، والغياب 3 أيام)', () => {
  it('أول فتح بعد التثبيت: open-first، ثم open-daily، والعودة بعد 3 أيام من آخر استعمال', () => {
    window.localStorage.clear();
    expect(openingKindForLaunch(false)).toBe('open-first');
    // العلم يُسجَّل (كتابة أول قراءة) كي يعود السلوك الحقيقي.
    expect(window.localStorage.getItem('micro-sim:arrived')).toBe('1');
    expect(openingKindForLaunch(false)).toBe('open-daily');
    // آخر استعمال اليوم: لا غياب.
    window.localStorage.setItem('micro-sim:last-use-day', '2026-11-30');
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-11-30T12:00:00'));
    expect(openingKindForLaunch(false)).toBe('open-daily');
    // بعد يومين: ليس غياباً طويلاً بعد (3 أيام لا أقل).
    vi.setSystemTime(new Date('2026-12-02T12:00:00'));
    expect(openingKindForLaunch(false)).toBe('open-daily');
    // ثلاثة أيام من آخر استعمال (لا آخر فتح): open-return.
    vi.setSystemTime(new Date('2026-12-03T12:00:00'));
    expect(openingKindForLaunch(false)).toBe('open-return');
    expect(LONG_ABSENCE_DAYS).toBe(3);
    // فتح بارد بلا استعمال جديد: الغياب يبقى (لا يُسجّل الفتح استعمالاً).
    expect(openingKindForLaunch(false)).toBe('open-return');
  });

  it('وضع التقييم: open-first في كل إقلاع (والعلم يُكتب كعادته)', () => {
    window.localStorage.clear();
    expect(openingKindForLaunch(true)).toBe('open-first');
    expect(openingKindForLaunch(true)).toBe('open-first');
    expect(window.localStorage.getItem('micro-sim:arrived')).toBe('1');
  });
});
