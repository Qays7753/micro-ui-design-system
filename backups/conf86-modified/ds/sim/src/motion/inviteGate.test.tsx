/**
 * وضع التقييم وسلاح الدعوة (ملحق 1.1 — أمر المالك، البند 9): الحالة
 * الافتراضية، وسلاح InviteGate عند دخول «مشروعي الآن» (كل دخول بالتقييم،
 * وأهلية الملحق بإطفائه)، وسجلّ الأهلية في الموزّع، وarrivalKindForLaunch.
 */
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SimProvider, useSim, useSimDispatch } from '../state/store';
import { InviteGate } from './inviteGate';
import { arrivalKindForLaunch } from './arrivalGate';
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
      <output data-testid="ask-days">{state.askOpenDays.join(',')}</output>
      <output data-testid="label-used">{String(state.askLabelUsed)}</output>
      <output data-testid="last-invite">{state.lastInviteDay ?? '—'}</output>
      <button type="button" onClick={() => dispatch({ type: 'role/enter', role: 'owner' })}>enter-owner</button>
      <button type="button" onClick={() => dispatch({ type: 'ui/navigate', screen: 'today' })}>to-today</button>
      <button type="button" onClick={() => dispatch({ type: 'ui/navigate', screen: 'finance' })}>to-finance</button>
      <button type="button" onClick={() => dispatch({ type: 'toggles/set', patch: { evaluation: false } })}>eval-off</button>
      <button type="button" onClick={() => dispatch({ type: 'invite/end', day: '2026-11-30' })}>invite-end</button>
      <button type="button" onClick={() => dispatch({ type: 'ask/openedDay', day: '2026-11-30' })}>ask-open</button>
    </div>
  );
}

function boot(evaluation?: boolean) {
  return render(
    <SimProvider>
      <InviteGate />
      <Probe />
      <button type="button" onClick={() => (evaluation === undefined ? undefined : undefined)}>noop</button>
    </SimProvider>,
  );
}

describe('وضع التقييم (البند 9) — الافتراضي والسلاح', () => {
  it('الافتراضي مفعّل، وarrivalKindForLaunch(true) ح32 في كل فتح', () => {
    const a = boot();
    expect(screen.getByTestId('evaluation').textContent).toBe('true');
    expect(arrivalKindForLaunch(true)).toBe('first-launch');
    expect(arrivalKindForLaunch(true)).toBe('first-launch');
    // والعلم يُكتب حتى يعود السلوك الحقيقي بإطفائه (ت4).
    expect(window.localStorage.getItem('micro-sim:arrived')).toBe('1');
    a.unmount();
  });

  it('تقييم مفعّل: الدعوة تُسلَّح في كل دخول لـ«مشروعي الآن» حتى بعد لعب اليوم', () => {
    const a = boot();
    fireEvent.click(screen.getByText('enter-owner'));
    fireEvent.click(screen.getByText('to-today'));
    expect(screen.getByTestId('armed').textContent).toBe('true');
    // لُعبت اليوم (onInviteEnd): آخر يوم مسجّل والسلاح ينقشع.
    fireEvent.click(screen.getByText('invite-end'));
    expect(screen.getByTestId('armed').textContent).toBe('false');
    expect(screen.getByTestId('last-invite').textContent).toBe('2026-11-30');
    // دخول ثانٍ في اليوم نفسه: التقييم يسلّح من جديد (تخطي الأهلية).
    fireEvent.click(screen.getByText('to-finance'));
    fireEvent.click(screen.getByText('to-today'));
    expect(screen.getByTestId('armed').textContent).toBe('true');
    a.unmount();
  });

  it('تقييم مطفأ: الأهلية الحقيقية — لعب اليوم يحجب الدخول التالي', () => {
    const a = boot();
    fireEvent.click(screen.getByText('eval-off'));
    expect(screen.getByTestId('evaluation').textContent).toBe('false');
    fireEvent.click(screen.getByText('enter-owner'));
    fireEvent.click(screen.getByText('to-today'));
    // غير مثبّت اليوم (التثبيت في الاختبار نفسه) — أهلية الملحق تحجب:
    // اليوم يوم التثبيت (قاعدة 2).
    expect(screen.getByTestId('armed').textContent).toBe('false');
    a.unmount();
  });

  it('فتح Ask يسجّل يومه وينطوي تسمية «اسأل» (يحفظ أنه حدث)', () => {
    const a = boot();
    fireEvent.click(screen.getByText('ask-open'));
    expect(screen.getByTestId('ask-days').textContent).toBe('2026-11-30');
    expect(screen.getByTestId('label-used').textContent).toBe('true');
    // اليوم نفسه لا يتكرر في السجل.
    fireEvent.click(screen.getByText('ask-open'));
    expect(screen.getByTestId('ask-days').textContent).toBe('2026-11-30');
    a.unmount();
  });

  it('وضع التقييم يُحفظ على الجهاز (تثبيت القرار)', () => {
    const a = boot();
    fireEvent.click(screen.getByText('eval-off'));
    const saved = JSON.parse(window.localStorage.getItem(`micro-sim:v${DATA_VERSION}`) ?? '{}');
    expect(saved.state?.toggles?.evaluation).toBe(false);
    a.unmount();
  });
});
