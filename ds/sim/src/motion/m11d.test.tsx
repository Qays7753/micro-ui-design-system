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

describe('المدخلات العالقة — رجوع «المحفوظة» (أمر المنسق 27/12)', () => {
  /* المغادرة بالتبويب من سلسلة السوق العميقة تترك مدخلات simFlow عالقة
   * فوق الجذر (رصد الخامس: أول رجوع يُبتلع والثاني يخرج من التطبيق) —
   * الآن: المغادرة تنظفها (go واحد)، والعودة إلى السوق تدفعها من جديد،
   * ورجوع النظام من القسم المستعاد يرقّي خطوة. */
  function StrandHarness() {
    const dispatch = useSimDispatch();
    const state = useSim();
    return (
      <>
        <HistoryBridge />
        <span data-testid="screen">{state.ui.screen}</span>
        <span data-testid="depth">{state.market.nextFlow.views.length}</span>
        <span data-testid="view">{state.market.nextFlow.views[state.market.nextFlow.views.length - 1]?.name ?? 'none'}</span>
        <span data-testid="cal">{state.ui.ordersView}</span>
        <span data-testid="prev">{state.ui.prevScreen ?? 'null'}</span>
        <span data-testid="kind">{state.ui.navKind}</span>
        <button type="button" data-testid="saved-in" onClick={() => dispatch({ type: 'ui/navigate', screen: 'savedListings', kind: 'forward' })}>
          saved
        </button>
        <button type="button" data-testid="flow-deep" onClick={() => dispatch({ type: 'market/nextFlow', views: [{ name: 'home' }, { name: 'section', categoryId: 'c1' }], forward: true })}>
          deep
        </button>
        <button type="button" data-testid="tab-out" onClick={() => dispatch({ type: 'ui/navigate', screen: 'today', kind: 'tab' })}>
          out
        </button>
        <button type="button" data-testid="market-tab" onClick={() => dispatch({ type: 'market/pressTab' })}>
          market
        </button>
        <button type="button" data-testid="cal-off" onClick={() => dispatch({ type: 'ui/ordersView', view: 'list' })}>
          list
        </button>
        <button type="button" data-testid="cal-on" onClick={() => dispatch({ type: 'ui/ordersView', view: 'calendar' })}>
          cal
        </button>
        <button type="button" data-testid="orders-tab" onClick={() => dispatch({ type: 'ui/navigate', screen: 'orders', kind: 'tab' })}>
          orders
        </button>
      </>
    );
  }

  function renderStrand() {
    return render(
      <SimProvider>
        <StrandHarness />
      </SimProvider>,
    );
  }

  it('مغادرة السوق بالتبويب من داخل القسم تنظف مدخلات السلسلة (go)', () => {
    const go = vi.spyOn(window.history, 'go').mockImplementation(() => {});
    const a = renderStrand();
    act(() => {
      a.getByTestId('market-tab').click();
    });
    act(() => {
      a.getByTestId('flow-deep').click();
    });
    expect(window.history.state?.simFlow).toBe(2);
    act(() => {
      a.getByTestId('tab-out').click();
    });
    expect(go).toHaveBeenCalledWith(-1);
    // صدى go يُستهلك — لا أثر آخر.
    act(() => {
      firePop();
    });
    expect(a.getByTestId('screen').textContent).toBe('today');
    a.unmount();
    go.mockRestore();
  });

  it('العودة إلى السوق بالتبويب تدفع مدخلات السلسلة من جديد ويعمل الرجوع منها', () => {
    const go = vi.spyOn(window.history, 'go').mockImplementation(() => {});
    const pushes: unknown[][] = [];
    vi.spyOn(window.history, 'pushState').mockImplementation((st) => {
      pushes.push([st]);
      return undefined;
    }) as unknown as typeof window.history.pushState;
    const a = renderStrand();
    act(() => {
      a.getByTestId('market-tab').click();
    });
    act(() => {
      a.getByTestId('flow-deep').click();
    });
    act(() => {
      a.getByTestId('tab-out').click();
    });
    act(() => {
      firePop();
    });
    // العودة بالتبويب إلى السوق: القسم كما تُرك (ت9) ومدخله يُدفع من جديد.
    act(() => {
      a.getByTestId('market-tab').click();
    });
    expect(a.getByTestId('view').textContent).toBe('section');
    expect(pushes.some((args) => (args[0] as { simFlow?: number })?.simFlow === 2)).toBe(true);
    // رجوع النظام من القسم المستعاد: ترقية خطوة إلى الرئيسية (بلا back).
    const back = vi.spyOn(window.history, 'back').mockImplementation(() => {});
    act(() => {
      firePop();
    });
    expect(a.getByTestId('view').textContent).toBe('home');
    expect(back).not.toHaveBeenCalled();
    a.unmount();
    go.mockRestore();
  });

  it('البند 233: العودة بالتبويب إلى شاشة سوق عميقة (المحفظة) تدخل forward من السوق فيدفع الجسر مدخلاً — رجوع النظام يعيد إلى رئيسية السوق أولاً لا يخرج من التطبيق', () => {
    const go = vi.spyOn(window.history, 'go').mockImplementation(() => {});
    const pushes: unknown[][] = [];
    vi.spyOn(window.history, 'pushState').mockImplementation((st) => {
      pushes.push([st]);
      return undefined;
    }) as unknown as typeof window.history.pushState;
    const a = renderStrand();
    // إلى السوق ثم المحفظة دخولاً forward من الرئيسية (نمط المالك).
    act(() => {
      a.getByTestId('market-tab').click();
    });
    act(() => {
      a.getByTestId('saved-in').click();
    });
    expect(a.getByTestId('screen').textContent).toBe('savedListings');
    // مغادرة بالتبويب إلى مشروعي الآن ثم استهلاك صدى التنظيف.
    act(() => {
      a.getByTestId('tab-out').click();
    });
    act(() => {
      firePop();
    });
    expect(a.getByTestId('screen').textContent).toBe('today');
    // العودة بتبويب السوق: المحفظة كما تُركت لكن الآن دخولاً forward من
    // السوق (prevScreen='market') فيدفع الجسر مدخل الشاشة.
    act(() => {
      a.getByTestId('market-tab').click();
    });
    expect(a.getByTestId('screen').textContent).toBe('savedListings');
    expect(a.getByTestId('prev').textContent).toBe('market');
    expect(a.getByTestId('kind').textContent).toBe('forward');
    expect(pushes.some((args) => (args[0] as { simScreen?: string })?.simScreen === 'market')).toBe(true);
    // رجوع الهاتف الأول: يعيد إلى رئيسية السوق (لا خروج من «المحفظة»).
    act(() => {
      firePop();
    });
    expect(a.getByTestId('screen').textContent).toBe('market');
    expect(a.getByTestId('prev').textContent).toBe('null');
    // جذر التبويب: لا مدخل فوقه — رجوع النظام الثاني لا يجد شيئاً يغلقه
    // (الخروج من التطبيق من الجذر كما في كل التبويبات).
    a.unmount();
    go.mockRestore();
  });

  it('مغادرة الطلبات بالتبويب والتقويم مفتوح تنظف مدخله، والعودة تدفعه من جديد', () => {
    const back = vi.spyOn(window.history, 'back').mockImplementation(() => {});
    const a = renderStrand();
    act(() => {
      a.getByTestId('orders-tab').click();
    });
    act(() => {
      a.getByTestId('cal-off').click();
    });
    act(() => {
      a.getByTestId('cal-on').click();
    });
    expect(window.history.state?.simOrdersView).toBe(1);
    act(() => {
      a.getByTestId('tab-out').click();
    });
    expect(back).toHaveBeenCalledTimes(1);
    act(() => {
      firePop();
    });
    // العودة إلى الطلبات: التقويم كما تُرك ومدخله يعود.
    const pushes: unknown[][] = [];
    vi.spyOn(window.history, 'pushState').mockImplementation((st) => {
      pushes.push([st]);
      return undefined;
    }) as unknown as typeof window.history.pushState;
    act(() => {
      a.getByTestId('orders-tab').click();
    });
    expect(a.getByTestId('cal').textContent).toBe('calendar');
    expect(pushes.some((args) => (args[0] as { simOrdersView?: number })?.simOrdersView === 1)).toBe(true);
    // رجوع النظام من التقويم المستعاد: يعود إلى القائمة (بلا back إضافي).
    act(() => {
      firePop();
    });
    expect(a.getByTestId('cal').textContent).toBe('list');
    a.unmount();
  });
});

describe('شاشة البحث المفتوح — أمر المالك 28/12 (الجزء 2، §3/§6)', () => {
  /* البحث المفتوح مدخل كالأوراق: الفتح يدفع، والإغلاق من الواجهة يعود،
   * ورجوع النظام يطويه «إلغاء ما كُتب» بدل الخروج من التطبيق. وفتح
   * نتيجة شاشةً فوقه يبقي مدخله تحت مدخل الشاشة فرجوعها يهبط عليه
   * ويستعيد ui/back شاشة البحث بجلستها (كلمتها ونتائجها). */
  function SearchHarness() {
    const dispatch = useSimDispatch();
    const state = useSim();
    return (
      <>
        <HistoryBridge />
        <span data-testid="screen">{state.ui.screen}</span>
        <span data-testid="open">{String(state.ui.searchOpen)}</span>
        <span data-testid="session">{state.ui.searchReturn ? `${state.ui.searchReturn.screen}:${state.ui.searchReturn.query}` : 'none'}</span>
        <button type="button" data-testid="search-open" onClick={() => dispatch({ type: 'ui/searchOpen' })}>
          open
        </button>
        <button type="button" data-testid="search-close" onClick={() => dispatch({ type: 'ui/searchClose' })}>
          close
        </button>
        <button
          type="button"
          data-testid="result-open"
          onClick={() => {
            dispatch({ type: 'ui/searchSession', screen: 'today', query: 'كراتين' });
            dispatch({ type: 'market/openListing', id: 'l1' });
          }}
        >
          result
        </button>
        <button
          type="button"
          data-testid="cats-pick"
          onClick={() => {
            dispatch({ type: 'ui/searchClose' });
            dispatch({ type: 'ui/navigate', screen: 'marketAllCats', kind: 'forward' });
          }}
        >
          cats
        </button>
        <button type="button" data-testid="tab-out" onClick={() => dispatch({ type: 'ui/navigate', screen: 'orders', kind: 'tab' })}>
          out
        </button>
      </>
    );
  }

  function renderSearch() {
    return render(
      <SimProvider>
        <SearchHarness />
      </SimProvider>,
    );
  }

  it('فتح البحث يدفع مدخلاً واحداً، وإغلاقه من الواجهة يعود به ويتجاهل الصدى', () => {
    const a = renderSearch();
    act(() => {
      a.getByTestId('search-open').click();
    });
    expect(window.history.state?.simSearchOpen).toBe(1);
    act(() => {
      a.getByTestId('search-close').click();
    });
    expect(a.getByTestId('open').textContent).toBe('false');
    expect(window.history.back).toHaveBeenCalledTimes(1);
    act(() => {
      firePop();
    });
    expect(a.getByTestId('open').textContent).toBe('false');
    expect(window.history.back).toHaveBeenCalledTimes(1);
    a.unmount();
  });

  it('رجوع النظام والبحث مفتوح يطويه «إلغاء ما كُتب» بلا خروج ولا back إضافي', () => {
    const a = renderSearch();
    act(() => {
      a.getByTestId('search-open').click();
    });
    act(() => {
      firePop();
    });
    expect(a.getByTestId('open').textContent).toBe('false');
    expect(window.history.back).not.toHaveBeenCalled();
    a.unmount();
  });

  it('فتح نتيجة يبقي مدخل البحث تحت مدخل الشاشة، ورجوعها يستعيد البحث المفتوح بجلسته', () => {
    const a = renderSearch();
    act(() => {
      a.getByTestId('search-open').click();
    });
    expect(window.history.state?.simSearchOpen).toBe(1);
    act(() => {
      a.getByTestId('result-open').click();
    });
    // مدخل شاشة النتيجة فوق مدخل البحث — لا دفعة للبحث ثانية ولا رجعة.
    expect(window.history.state?.simScreen).toBe('today');
    expect(a.getByTestId('open').textContent).toBe('false');
    expect(window.history.back).not.toHaveBeenCalled();
    // رجوع النظام من الشاشة: يهبط على مدخل البحث ويستعيده بجلسته.
    act(() => {
      firePop();
    });
    expect(a.getByTestId('open').textContent).toBe('true');
    expect(a.getByTestId('screen').textContent).toBe('today');
    expect(a.getByTestId('session').textContent).toBe('today:كراتين');
    // الرجعة الثانية تطوي البحث (ولا مسح للجلسة بعد استهلاكها في الإغلاق).
    act(() => {
      firePop();
    });
    expect(a.getByTestId('open').textContent).toBe('false');
    expect(a.getByTestId('session').textContent).toBe('none');
    a.unmount();
  });

  it('«الأقسام» من شاشة البحث تستبدل مدخله بمدخل الشاشة (لا مدخل ميت يبتلع رجعة)', () => {
    const a = renderSearch();
    act(() => {
      a.getByTestId('search-open').click();
    });
    expect(window.history.state?.simSearchOpen).toBe(1);
    act(() => {
      a.getByTestId('cats-pick').click();
    });
    expect(window.history.state?.simScreen).toBe('today');
    expect(window.history.state?.simSearchOpen).toBeUndefined();
    expect(a.getByTestId('open').textContent).toBe('false');
    a.unmount();
  });

  it('مغادرة التبويب تلغي جلسة البحث (لا تعود كلمة ميتة مع العودة)', () => {
    const a = renderSearch();
    act(() => {
      a.getByTestId('search-open').click();
    });
    act(() => {
      a.getByTestId('result-open').click();
    });
    act(() => {
      firePop();
    });
    expect(a.getByTestId('session').textContent).toBe('today:كراتين');
    act(() => {
      a.getByTestId('tab-out').click();
    });
    expect(a.getByTestId('session').textContent).toBe('none');
    a.unmount();
  });
});
