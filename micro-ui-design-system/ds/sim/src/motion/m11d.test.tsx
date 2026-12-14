/**
 * اختبارات M11-د — جسر التاريخ (ت6) وبوابة standalone:
 *  - كل ورقة/شاشة فرعية تدفع مدخلاً (null→قيمة) والقيمة→قيمة تستبدل بلا دفع.
 *  - popstate يغلق الورقة العليا أولًا ثم يرجع من الشاشة — بلا استدعاء back
 *    إضافي (الصمت علم)، والإغلاق من الواجهة يعود بالتاريخ ويتجاهل الصدى.
 *  (jsdom لا ينفّذ التنقل الحقيقي في history — العقد يُقاس بالاستدعاءات
 *   والمخزن، والتنقل الحقيقي فحص اللمس على المحركين.)
 *  - SimEdgeBack: بلا شاشة سابقة الطبقة لا تحمل «on» (البوابة ت6).
 */
import { act, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { HistoryBridge } from './historyBridge';
import { SimProvider, useSim, useSimDispatch } from '../state/store';
import { SimEdgeBack } from './edgeBack';

beforeEach(() => {
  window.history.replaceState({}, '');
  window.localStorage.clear();
  vi.spyOn(window.history, 'back').mockImplementation(() => {});
});

afterEach(() => {
  vi.restoreAllMocks();
  window.localStorage.clear();
});

function firePop() {
  window.dispatchEvent(new window.PopStateEvent('popstate'));
}

function Harness() {
  const dispatch = useSimDispatch();
  const state = useSim();
  return (
    <>
      <HistoryBridge />
      <span data-testid="sheet">{state.ui.sheet ?? 'none'}</span>
      <span data-testid="prev">{state.ui.prevScreen ?? 'none'}</span>
      <button type="button" data-testid="open" onClick={() => dispatch({ type: 'ui/openSheet', id: 'ask' })}>
        open
      </button>
      <button type="button" data-testid="close" onClick={() => dispatch({ type: 'ui/openSheet', id: null })}>
        close
      </button>
      <button type="button" data-testid="fwd" onClick={() => dispatch({ type: 'ui/navigate', screen: 'movements', kind: 'forward' })}>
        fwd
      </button>
      <button type="button" data-testid="back" onClick={() => dispatch({ type: 'ui/back' })}>
        back
      </button>
    </>
  );
}

function renderHarness() {
  return render(
    <SimProvider>
      <Harness />
    </SimProvider>,
  );
}

describe('ت6 — جسر التاريخ', () => {
  it('فتح ورقة يدفع مدخلاً؛ استبدال ورقة بأخرى بلا دفع ثانٍ', () => {
    const a = renderHarness();
    act(() => {
      a.getByTestId('open').click();
    });
    expect(window.history.state?.simSheet).toBe('ask');
    // open مرة ثانية (الورقة مفتوحة → استبدال بنفسها): لا دفع إضافي.
    const pushes = vi.spyOn(window.history, 'pushState').mockImplementation(() => {});
    act(() => {
      a.getByTestId('open').click();
    });
    expect(pushes).not.toHaveBeenCalled();
    pushes.mockRestore();
    a.unmount();
  });

  it('الإغلاق من الواجهة يعود بالتاريخ (back) ويتجاهل صدى popstate', () => {
    const a = renderHarness();
    act(() => {
      a.getByTestId('open').click();
    });
    expect(a.getByTestId('sheet').textContent).toBe('ask');
    act(() => {
      a.getByTestId('close').click();
    });
    expect(a.getByTestId('sheet').textContent).toBe('none');
    expect(window.history.back).toHaveBeenCalledTimes(1);
    // الصدى: يُستهلك — لا إغلاق ثانٍ ولا back إضافي.
    act(() => {
      firePop();
    });
    expect(a.getByTestId('sheet').textContent).toBe('none');
    expect(window.history.back).toHaveBeenCalledTimes(1);
    a.unmount();
  });

  it('popstate يغلق الورقة العليا أولًا (بلا back — الصمت علم) ثم يرجع من الشاشة', () => {
    const a = renderHarness();
    act(() => {
      a.getByTestId('fwd').click();
    });
    expect(a.getByTestId('prev').textContent).toBe('today');
    expect(window.history.state?.simScreen).toBe('today');
    act(() => {
      a.getByTestId('open').click();
    });
    expect(window.history.state?.simSheet).toBe('ask');
    // popstate الأول: الورقة العليا تغلق — والشاشة الفرعية تبقى.
    act(() => {
      firePop();
    });
    expect(a.getByTestId('sheet').textContent).toBe('none');
    expect(a.getByTestId('prev').textContent).toBe('today');
    expect(window.history.back).not.toHaveBeenCalled();
    // popstate الثاني: الرجوع من الشاشة الفرعية — بلا back إضافي.
    act(() => {
      firePop();
    });
    expect(a.getByTestId('prev').textContent).toBe('none');
    expect(window.history.back).not.toHaveBeenCalled();
    a.unmount();
  });

  it('الرجوع من الواجهة (زر الشريط) يعود بالتاريخ بلا صدى مكرر', () => {
    const a = renderHarness();
    act(() => {
      a.getByTestId('fwd').click();
    });
    expect(a.getByTestId('prev').textContent).toBe('today');
    act(() => {
      a.getByTestId('back').click();
    });
    expect(a.getByTestId('prev').textContent).toBe('none');
    expect(window.history.back).toHaveBeenCalledTimes(1);
    // صدى popstate من back الحقيقي — يُتجاهل ولا يكرر الرجوع.
    act(() => {
      firePop();
    });
    expect(a.getByTestId('prev').textContent).toBe('none');
    expect(window.history.back).toHaveBeenCalledTimes(1);
    a.unmount();
  });

  it('قصة عرض السوق تدفع وتعود بالتوازن نفسه', () => {
    function ListingHarness() {
      const dispatch = useSimDispatch();
      const state = useSim();
      return (
        <>
          <HistoryBridge />
          <span data-testid="listing">{state.ui.openListing ?? 'none'}</span>
          <button type="button" onClick={() => dispatch({ type: 'ui/openListing', id: 'l1' })}>
            openL
          </button>
          <button type="button" onClick={() => dispatch({ type: 'ui/openListing', id: null })}>
            closeL
          </button>
        </>
      );
    }
    const a = render(
      <SimProvider>
        <ListingHarness />
      </SimProvider>,
    );
    act(() => {
      a.getByText('openL').click();
    });
    expect(window.history.state?.simListing).toBe('l1');
    act(() => {
      a.getByText('closeL').click();
    });
    expect(a.getByTestId('listing').textContent).toBe('none');
    expect(window.history.back).toHaveBeenCalledTimes(1);
    a.unmount();
  });

  it('ح39 — النقرة الشبحية: فتحٌ أثناء رجوعٍ في الطريق يؤجل دفعه حتى يحط الرجوع فيبقى التوازن', () => {
    const a = renderHarness();
    act(() => {
      a.getByTestId('open').click();
    });
    expect(window.history.state?.simSheet).toBe('ask');
    const pushes = vi.spyOn(window.history, 'pushState');
    // الإغلاق من الواجهة: رجوعٌ في الطريق (popstate لم يصل بعد).
    act(() => {
      a.getByTestId('close').click();
    });
    expect(window.history.back).toHaveBeenCalledTimes(1);
    // النقرة الشبحية: ورقة تُفتح قبل وصول صدى popstate — لا دفع فوق العبور.
    act(() => {
      a.getByTestId('open').click();
    });
    expect(a.getByTestId('sheet').textContent).toBe('ask');
    expect(pushes).not.toHaveBeenCalled();
    // صدى الرجوع يصل: يُستهلك، ومدخل الورقة الشبحية يُدفع الآن (مرة واحدة).
    act(() => {
      firePop();
    });
    expect(pushes).toHaveBeenCalledTimes(1);
    expect(window.history.state?.simSheet).toBe('ask');
    // إغلاقها من الواجهة: رجوع واحد فقط — لا خطوة زائدة تخرج من التطبيق.
    act(() => {
      a.getByTestId('close').click();
    });
    expect(window.history.back).toHaveBeenCalledTimes(2);
    act(() => {
      firePop();
    });
    expect(a.getByTestId('sheet').textContent).toBe('none');
    expect(window.history.back).toHaveBeenCalledTimes(2);
    pushes.mockRestore();
    a.unmount();
  });
});

describe('ت6 — بوابة standalone على حافة الرجوع', () => {
  it('بلا شاشة سابقة: الطبقة تُركَّب بلا «on» — والبوابة تقرأ display-mode', () => {
    const a = render(
      <SimProvider>
        <SimEdgeBack>
          <div>شاشة</div>
        </SimEdgeBack>
      </SimProvider>,
    );
    expect(a.container.querySelector('.sim-edge-layer')).not.toBeNull();
    expect(a.container.querySelector('.sim-edge-layer')?.hasAttribute('data-sim-edge-layer')).toBe(false);
    a.unmount();
  });
});
