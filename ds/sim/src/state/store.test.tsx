/**
 * SA3 — the provider: ONE store above the app, hydrated from the device on
 * mount, saved on every change (owner decision 2).
 */
import { act, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { ReactNode } from 'react';
import { SimProvider, useSim, useSimDispatch, userIsMidWork } from './store';
import { initialState } from './initial';
import type { SimState } from './types';

/** حالة حية بترقيع خفيف فوق البذرة — كما تفعل الشاشات في اختباراتها. */
function liveStateOf(patch: {
  role?: 'owner';
  sheet?: string;
  openListing?: string;
  pricingDirty?: boolean;
  screen?: string;
}): SimState {
  const base = initialState();
  const screen = (patch.screen as SimState['ui']['screen']) ?? base.ui.screen;
  return {
    ...base,
    pricing: patch.pricingDirty ? { ...base.pricing, dirty: true } : base.pricing,
    ui: {
      ...base.ui,
      screen,
      sheet: (patch.sheet as SimState['ui']['sheet']) ?? null,
      openListing: patch.openListing ?? null,
    },
  };
}

function Probe() {
  const state = useSim();
  const dispatch = useSimDispatch();
  return (
    <div>
      <output data-testid="role">{state.role ?? 'none'}</output>
      <output data-testid="movements">{state.movements.length}</output>
      <button type="button" onClick={() => dispatch({ type: 'role/enter', role: 'owner' })}>
        enter
      </button>
      <button type="button" onClick={() => dispatch({ type: 'movement/save', input: { type: 'in', fund: 'cash', amount: 25_000, party: 'رنا العبادي', note: 'بيع' } })}>
        save
      </button>
      <button type="button" onClick={() => dispatch({ type: 'data/reset' })}>
        reset
      </button>
    </div>
  );
}

function renderProbe() {
  const ui: ReactNode = (
    <SimProvider>
      <Probe />
    </SimProvider>
  );
  return render(ui);
}

describe('SA3 · the store provider', () => {
  it('starts from the trial data and records into the store', async () => {
    window.localStorage.clear();
    renderProbe();
    expect(screen.getByTestId('role').textContent).toBe('none');
    expect(screen.getByTestId('movements').textContent).toBe('67'); // 66 saved + draft (تاريخ اللوحة)
    await act(async () => {
      screen.getByText('enter').click();
    });
    expect(screen.getByTestId('role').textContent).toBe('owner');
    await act(async () => {
      screen.getByText('save').click();
    });
    expect(screen.getByTestId('movements').textContent).toBe('68');
  });

  it('persists on change and rehydrates on the next mount, then resets', async () => {
    window.localStorage.clear();
    const { unmount } = renderProbe();
    await act(async () => {
      screen.getByText('enter').click();
      screen.getByText('save').click();
    });
    unmount();

    const second = renderProbe();
    // The device state came back: the recorded movement is still there.
    expect(screen.getByTestId('movements').textContent).toBe('68');
    await act(async () => {
      screen.getByText('reset').click();
    });
    expect(screen.getByTestId('movements').textContent).toBe('67'); // 66 saved + draft (تاريخ اللوحة)
    second.unmount();
    const third = renderProbe();
    expect(screen.getByTestId('movements').textContent).toBe('67'); // 66 saved + draft (تاريخ اللوحة)
    third.unmount();
  });
});

describe('أمر المالك 28/12 — الجزء 2: تأجيل إعادة الفتح بعد التحديث', () => {
  /* userIsMidWork هو فيصل main.tsx: ورقة أو نموذج مفتوح ينتظر إغلاقه
   * قبل إعادة التحميل. تُختبر كدالة نقية على الحالة — لا متصفح. */
  it('لا انتظار على جلسة هادئة: لا ورقة ولا قصة ولا مسودة ولا شاشة نموذج', () => {
    const s = liveStateOf({ role: 'owner' });
    expect(userIsMidWork(s)).toBe(false);
  });

  it('ورقة مفتوحة تنتظر (كل نماذج المال أوراق) والقصة المفتوحة كذلك', () => {
    expect(userIsMidWork(liveStateOf({ sheet: 'ask' }))).toBe(true);
    expect(userIsMidWork(liveStateOf({ openListing: '20931' }))).toBe(true);
  });

  it('مسودة تسعير غير محفوظة تنتظر، والمحفوظة النظيفة لا', () => {
    expect(userIsMidWork(liveStateOf({ pricingDirty: true }))).toBe(true);
    expect(userIsMidWork(liveStateOf({}))).toBe(false);
  });

  it('شاشات النماذج تنتظر: الحجز ومحرر الإعلان والمشروع السريع والتقديم والقصّتان', () => {
    for (const screen of ['bookingForm', 'listingEditor', 'quickProject', 'driverApply', 'cropProject', 'cropPerson']) {
      expect(userIsMidWork(liveStateOf({ screen }))).toBe(true);
    }
    expect(userIsMidWork(liveStateOf({ screen: 'finance' }))).toBe(false);
  });
});
