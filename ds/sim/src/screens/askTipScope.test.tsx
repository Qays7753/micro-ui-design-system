/**
 * فقاعة «اسأل مايكرو عن مشروعك» (MicroLogoTip في parts.tsx) — عيب
 * المنسق 27/12: كانت تُرسم فوق محتوى الشاشات الفرعية (غطّت فلاتر دليل
 * السائقين وأول صف في المساعدة ومبدّل الفترة في «أرقام مشروعك»).
 * المطلوب: تظهر في شاشات التبويبات الخمس فقط، ولا تظهر في شاشة فرعية،
 * وتختفي عند الانتقال. الشكل والحركة كما هما (المكوّن لم يُمسّ).
 *
 * البطاقة مرة واحدة في اليوم (r6 §3 — invite/arm يسجل يومها)، فكل
 * مشهد في اختبار مستقل يبدأ بذاكرة نظيفة وسلاح جديد.
 */
import { act, cleanup, fireEvent, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { SimProvider, useSim, useSimDispatch } from '../state/store';
import { initialState } from '../state/initial';
import { reducer } from '../state/reducer';
import { ContextBarShell } from './parts';
import { todayISO } from '../state/clock';

afterEach(() => {
  cleanup();
  window.localStorage.clear();
});

function Probe({ variant }: { variant: 'main' | 'sub' }) {
  const dispatch = useSimDispatch();
  const state = useSim();
  return (
    <>
      <output data-testid="tip-open">{String(state.ui.tipOpen)}</output>
      <ContextBarShell variant={variant} backTo="المالية" />
      <button type="button" onClick={() => dispatch({ type: 'role/enter', role: 'owner' })}>enter-owner</button>
      <button type="button" onClick={() => dispatch({ type: 'invite/arm', day: todayISO() })}>arm</button>
      <button type="button" onClick={() => dispatch({ type: 'ui/navigate', screen: 'finance' })}>to-tab</button>
      <button type="button" onClick={() => dispatch({ type: 'ui/navigate', screen: 'movements', kind: 'forward' })}>to-sub</button>
      <button type="button" onClick={() => dispatch({ type: 'ui/back' })}>back</button>
    </>
  );
}

function boot(variant: 'main' | 'sub') {
  window.localStorage.clear();
  const r = render(
    <SimProvider>
      <Probe variant={variant} />
    </SimProvider>,
  );
  act(() => {
    fireEvent.click(r.getByText('enter-owner'));
    fireEvent.click(r.getByText('arm'));
  });
  return r;
}

describe('فقاعة «اسأل مايكرو عن مشروعك» — تظهر في شاشات التبويبات الخمس فقط (المنسق 27/12)', () => {
  it('سلاح الدعوة يفتحها في الشاشة الرئيسية', () => {
    const { getByTestId } = boot('main');
    expect(getByTestId('tip-open').textContent).toBe('true');
    expect(document.querySelector('.mds-micro-logo-tip')).not.toBeNull();
  });

  it('انتقال التبويب يطفئها — لا تعود مع الرجوع إلى التبويب', () => {
    const { getByTestId, getByText } = boot('main');
    expect(getByTestId('tip-open').textContent).toBe('true');
    act(() => {
      fireEvent.click(getByText('to-tab'));
    });
    expect(getByTestId('tip-open').textContent).toBe('false');
  });

  it('الانتقال الأمامي إلى شاشة فرعية يطفئها كذلك', () => {
    const { getByTestId, getByText } = boot('main');
    expect(getByTestId('tip-open').textContent).toBe('true');
    act(() => {
      fireEvent.click(getByText('to-sub'));
    });
    expect(getByTestId('tip-open').textContent).toBe('false');
  });

  it('رجوع النظام بلا ضغطة يطفئها كالضغطة (لا تبقى في السلسلة)', () => {
    // حالتها مفتوحة فوق شاشة فرعية (بنية يصلها رجوع النظام): ui/back
    // بلا أي ضغطة يطفئها كما تفعل الضغطة — لا تبقى فتظهر مع الرجوع.
    const armed = reducer(
      reducer(initialState(), { type: 'role/enter', role: 'owner' }),
      { type: 'invite/arm', day: todayISO() },
    );
    expect(armed.ui.tipOpen).toBe(true);
    const deep: typeof armed = {
      ...armed,
      ui: { ...armed.ui, screen: 'movements', prevScreen: 'today', navStack: ['today'] },
    };
    const back = reducer(deep, { type: 'ui/back' });
    expect(back.ui.tipOpen).toBe(false);
  });

  it('الشاشة الفرعية لا ترسم البطاقة أصلاً — الحالة مفتوحة ولا عنصر في DOM', () => {
    const sub = boot('sub');
    // الحالة مفتوحة (سلاح الدعوة عمل) لكن الشريط الفرعي لا يرسمها.
    expect(sub.getByTestId('tip-open').textContent).toBe('true');
    expect(document.querySelector('.mds-micro-logo-tip')).toBeNull();
  });
});
