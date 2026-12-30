/**
 * SearchNextReady.test.tsx — البحث الجديد والمفتاح مفتوح (vi.mock ساكن
 * — نمط البيت): مربع اسم الصفحة يكبر ويصير بحثاً (micro-r4/2-search
 * §0–§8): فتح وإلغاء، والنتائج بمجموعاتها، وبلا نتائج، وبعد البحث
 * شارة الكلمة، و«إلغاء» يبقيها ويرجع الصفحة، والبحث داخل صفحته وحدها.
 * على main لا شيء من هذا يصل (SearchNext.test.tsx يثبت اللا-مدخل).
 */
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { useEffect } from 'react';
import { App } from '../../App';
import { useSim, useSimDispatch, SimProvider } from '../../state/store';
import { SearchNextGuest } from './SearchNext';
import type { SimState } from '../../state/types';
import type * as FeatureFlags from '../../state/featureFlags';

vi.mock('../../state/featureFlags', async (importOriginal) => {
  const orig = await importOriginal<typeof FeatureFlags>();
  /* السوق يحتاج مفتاحيه معاً: جولة السوق الجديدة التي رُبط فيها البحث. */
  return { ...orig, SEARCH_NEXT_READY: true, MARKET_NEXT_READY: true };
});

afterEach(cleanup);
beforeEach(() => window.localStorage.clear());

/** الدخول بدور المالك ثم تبويب بالاسم. */
async function ownerTab(label: string) {
  render(
    <SimProvider>
      <App />
    </SimProvider>,
  );
  await press(screen.getByText('Zman Greens'));
  const tab = screen.getAllByRole('tab').find((b) => b.textContent === label)!;
  await press(tab);
  // انتقال الشاشة أطول من نقرة التبويب — المربع يُنتظر لا يُفترض
  await screen.findByRole('button', { name: /اضغط للبحث/ });
}

async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  // زر onClick المباشر (مربع البحث و«إلغاء») يحتاج النقرة نفسها؛
  // أزرار usePress تتجاهلها كصدى (نمط ds-states نفسه).
  fireEvent.click(target);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 120));
  });
}

/** مربع اسم الصفحة — زر الفتح داخل h1 باسم «اضغط للبحث». */
function searchBox(): HTMLElement {
  const btn = screen.getAllByRole('button').find((b) => (b.getAttribute('aria-label') ?? '').includes('اضغط للبحث'));
  if (!btn) throw new Error('مربع البحث غير موجود');
  return btn;
}

/* MICRO-R8 (الوكيل الأول البند 5أ): مضيف بحث الزائر SearchNextGuest لم
   يعد يُركَّب في صفحة الزائر (الشريط الثاني أُزل — البحث في الشريط العلوي
   وحده)، فمنطقه يُفحص بقيامته: يُركَّب داخل المخزن بدور الزائر. */
const guestProbe: { state: SimState | null } = { state: null };
function GuestHost() {
  const dispatch = useSimDispatch();
  const state = useSim();
  useEffect(() => {
    dispatch({ type: 'role/enter', role: 'guest' });
  }, [dispatch]);
  /* المسبار يُكتب في تأثير لا في الرسم (react-hooks/immutability). */
  useEffect(() => {
    guestProbe.state = state;
  }, [state]);
  return (
    <SearchNextGuest screen="market">
      <div>جسم الزائر</div>
    </SearchNextGuest>
  );
}

describe('SearchNext والمفتاح مفتوح', () => {
  test('الطلبات: المربع اسم الصفحة، والفتح يظهر «ابحث في الطلبات»، والكتابة تجد بمجموعتها، والإلغاء يغلق', async () => {
    await ownerTab('الطلبات');
    // المربع يحمل اسم الصفحة (§0) والقارئ يسمعه (§9)
    expect(screen.getAllByText('الطلبات').length).toBeGreaterThanOrEqual(1);
    expect(searchBox().getAttribute('aria-expanded')).toBe('false');
    await press(searchBox());
    // الحقل مأخوذ التركيز باسم «ابحث في الطلبات» (§9)
    expect(document.activeElement?.getAttribute('aria-label')).toBe('ابحث في الطلبات');
    // الكتابة: بعد المهلة تظهر النتائج بمجموعتها (طلبات) والجزء عريض
    const input = document.activeElement as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'عصارية' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });
    await waitFor(() => expect(screen.getByText('طلبات', { selector: '.sim-searchnext-group__title' })).toBeTruthy());
    expect(screen.getAllByText(/عصارية|عصاريات/).length).toBeGreaterThanOrEqual(1);
    // الإلغاء يغلق ويرجع اسم الصفحة
    await press(screen.getByRole('button', { name: 'إلغاء' }));
    expect(searchBox().getAttribute('aria-expanded')).toBe('false');
  });

  test('الطلبات: بلا نتائج — «لا يوجد …» وجملة «هذا البحث في هذه الصفحة فقط»', async () => {
    await ownerTab('الطلبات');
    await press(searchBox());
    const input = document.activeElement as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'زربرشن' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });
    expect(screen.getByText('لا يوجد «زربرشن» في الطلبات')).toBeTruthy();
    expect(screen.getByText('هذا البحث في هذه الصفحة فقط. جرّب كلمة أقصر.')).toBeTruthy();
  });

  test('الطلبات: «بحث» يعتمد الكلمة — شارة تحت الشريط بعدد، والمسح يعيد الصفحة كاملة، و«إلغاء» يبقيها (§7)', async () => {
    await ownerTab('الطلبات');
    await press(searchBox());
    const input = document.activeElement as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'عصارية' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });
    fireEvent.keyDown(input, { key: 'Enter' });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 100));
    });
    // §7: المربع رجع اسم الصفحة، والكلمة نزلت تحته بشارة مع العدد
    expect(searchBox().getAttribute('aria-expanded')).toBe('false');
    const chip = document.querySelector('.sim-searchnext-applied__chip');
    expect(chip).not.toBeNull();
    expect(chip!.textContent).toContain('عصارية');
    expect(document.querySelector('.sim-searchnext-applied__count')?.textContent).toMatch(/طلب|طلبان|\d+ طلبات/);
    // «إلغاء» بعد البحث يبقي الكلمة المعتمدة (§7) — الفتح بعد لحظة
    // مستخدم حقيقية (الواقي في المضيف يتجاهل صدى مفتاح الإرسال نفسه)
    await act(async () => {
      await new Promise((r) => setTimeout(r, 260));
    });
    await press(searchBox());
    await press(screen.getByRole('button', { name: 'إلغاء' }));
    expect(document.querySelector('.sim-searchnext-applied__chip')).not.toBeNull();
    // الضغط على الشارة في أي مكان منها يمسح ويعيد الصفحة كاملة
    await fireEvent.click(document.querySelector('.sim-searchnext-applied__chip')!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 80));
    });
    expect(document.querySelector('.sim-searchnext-applied__chip')).toBeNull();
  });

  test('التوصيل: البحث داخل صفحته — كلمة موجودة في السوق وحدها لا تجد شيئاً هنا (§0)', async () => {
    await ownerTab('التوصيل');
    await press(searchBox());
    const input = document.activeElement as HTMLInputElement;
    // «قماش ساتان» موجود في السوق وحده — لا نتيجة في التوصيل
    fireEvent.change(input, { target: { value: 'ساتان' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });
    expect(screen.getByText('لا يوجد «ساتان» في التوصيل')).toBeTruthy();
    // وكلمة سائقة موجودة في بيانات التوصيل تجد (المطابقة بتطبيع micro-r4)
    fireEvent.change(input, { target: { value: 'عمر الزعبي' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });
    expect(screen.getByText('توصيلات', { selector: '.sim-searchnext-group__title' })).toBeTruthy();
    /* سطر النتيجة الثاني «السائق · حجز N · حالته» (القرار 83 — 728c34cb):
       الاسم داخل جملة السطر لا وحده — المطابقة جزئية على سطر النتيجة،
       لا تطابق حرفياً لاسم وحيد (كان ينجو قديماً بصفوف الشاشة خلف
       البحث قبل رفعة مربعي 14-delivery — B21). */
    expect(screen.getAllByText(/عمر الزعبي/).length).toBeGreaterThanOrEqual(1);
  });

  test('المالية ومشروعي الآن: المربع اسم الصفحة في كل منهما، والنتائج في نطاقها', async () => {
    await ownerTab('المالية');
    expect(searchBox().getAttribute('aria-label')).toContain('المالية');
    await press(searchBox());
    const input = document.activeElement as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'الكاش' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });
    expect(screen.getAllByText(/الكاش/).length).toBeGreaterThanOrEqual(1);
    await press(screen.getByRole('button', { name: 'إلغاء' }));
    cleanup();
    window.localStorage.clear();
    await ownerTab('مشروعي الآن');
    expect(searchBox().getAttribute('aria-label')).toContain('مشروعي الآن');
    await press(searchBox());
    const input2 = document.activeElement as HTMLInputElement;
    // مشروعي الآن يبحث في ظاهرها وحده (§0): ما ليس فيها لا يُوجد
    fireEvent.change(input2, { target: { value: 'زربرشن' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });
    expect(screen.getByText('لا يوجد «زربرشن» في مشروعي الآن')).toBeTruthy();
  });

  test('السوق (مفتاحاه معاً): الأقسام دائماً في الفارغ، والنتائج مجموعات قسم وإعلانات، ولا شريط بحث ثانياً للزائر', async () => {
    await ownerTab('السوق');
    await press(searchBox());
    // §6: السوق دائماً — الأقسام في شاشة البحث الفارغة
    expect(document.querySelector('.sim-searchnext-cats')).not.toBeNull();
    const input = document.activeElement as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'كراتين' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });
    expect(screen.getByText('إعلانات', { selector: '.sim-searchnext-group__title' })).toBeTruthy();
    expect(screen.getAllByText(/كراتين/).length).toBeGreaterThanOrEqual(1);
    await press(screen.getByRole('button', { name: 'إلغاء' }));
    /* MICRO-R8 (الوكيل الأول البند 5أ — أمر المالك): صفحة الزائر بحثها في
       الشريط العلوي وحده — الشريط الثاني (SearchNextGuest تحت GuestShell
       بplacement=below) أُزل من MarketNextFlow: لا مضيف PageSearch في
       صفحتها، ومدخل الشريط «ابحث في السوق» واحداً يفتح «السوق» كاملة
       وحقلها فيها (الأقسام دائماً في الفارغ كان حقه تحته — ذهب معه). */
    cleanup();
    window.localStorage.clear();
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('بلا حساب'));
    expect(document.querySelector('.mds-page-search')).toBeNull();
    const barSearch = document.querySelectorAll('.mds-guest-search');
    expect(barSearch.length).toBe(1);
    expect(barSearch[0].textContent).toContain('ابحث في السوق');
    await press(barSearch[0]);
    expect(document.querySelector('input[placeholder="ابحث في السوق"]')).toBeTruthy();
    expect(document.querySelector('.mds-page-search')).toBeNull();
  });

  test('أمر المالك 28/12 §6: نتيجة ← شاشتها ← رجوع يعيد شاشة البحث بكلمتها ونتائجها بلا تركيز، ثم الرجعة الثانية الصفحة (السوق)', async () => {
    await ownerTab('السوق');
    await press(searchBox());
    const input = document.activeElement as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'كراتين' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });
    // نتيجة إعلان تفتح شاشة تفاصيلها فوق البحث (الصفحة تحت النتائج
    // تعرض العنوان نفسه — الفصل بسياق شاشة البحث لا getAllByText العام)
    const row = document.querySelector('.mds-page-search-results .mds-object-row') as HTMLElement;
    expect(row?.textContent).toContain('كراتين شحن');
    await press(row);
    expect(document.querySelector('[data-sim-screen="marketListing"], [data-sim-screen-body="marketListing"], [data-sim-screen]')?.getAttribute('data-sim-screen')).toBe('marketListing');
    // رجوع الهاتف (popstate): يهبط على مدخل البحث — شاشة البحث كما كانت
    // بكلمتها ونتائجها، ولا لوحة مفاتيح (الحقل ليس مركزاً — §6).
    act(() => {
      window.dispatchEvent(new window.PopStateEvent('popstate'));
    });
    const resultsText = document.querySelector('.mds-page-search-results')?.textContent ?? '';
    expect(document.querySelector('.mds-page-search')?.classList.contains('mds-page-search--open')).toBe(true);
    const inputBack = document.querySelector('.mds-page-search-input') as HTMLInputElement;
    expect(inputBack.value).toBe('كراتين');
    expect(resultsText).toContain('كراتين');
    expect(document.activeElement).not.toBe(inputBack);
    // الرجعة الثانية: يطوي البحث «إلغاء ما كُتب» والصفحة كما كانت
    act(() => {
      window.dispatchEvent(new window.PopStateEvent('popstate'));
    });
    expect(document.querySelector('.mds-page-search')?.classList.contains('mds-page-search--open')).toBe(false);
    expect(screen.getAllByText(/كراتين شحن/).length).toBeGreaterThanOrEqual(1);
  });

  test('أمر المالك 28/12 الجزء 2: البحث بالسوق يجد الإعلانات بأقسامها (كلمة القسم تجد إعلاناته)، والهمزة لا تمنع، وبلا نتيجة كلمة صحيحة', async () => {
    await ownerTab('السوق');
    await press(searchBox());
    const input = document.activeElement as HTMLInputElement;
    // كلمة القسم «التغليف» تجد إعلانات قسم التغليف (بأسمائها لا بكلمة القسم في عنوانها)
    fireEvent.change(input, { target: { value: 'التغليف' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });
    const catResults = document.querySelector('.mds-page-search-results')?.textContent ?? '';
    expect(catResults).toContain('إعلانات');
    // بهمزة وبلا همزة كلمة واحدة (التسامح micro-r4): «أقمشة» المنشورة
    // — إعلانها منشورة فتجدها الكلمتان معاً.
    fireEvent.change(input, { target: { value: 'اقمشة' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });
    expect(document.querySelector('.mds-page-search-results')?.textContent ?? '').toContain('أقمشة');
    fireEvent.change(input, { target: { value: 'أقمشة' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });
    expect(document.querySelector('.mds-page-search-results')?.textContent ?? '').toContain('أقمشة');
    // كلمة لا نتيجة لها
    fireEvent.change(input, { target: { value: 'غواصة' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });
    const none = document.querySelector('.mds-page-search-results')?.textContent ?? '';
    expect(none).toContain('لا يوجد');
    expect(none).toContain('هذا البحث في هذه الصفحة فقط');
  });

  test('أمر المالك 28/12 الجزء 3: الزائر يجد إعلانات السوق في بحثه، ولا يرى كلمات المالك في «بحثت عنه» — في مضيفه SearchNextGuest بقيامته (لا يُركَّب في صفحة الزائر بعد MICRO-R8 البند 5أ)', async () => {
    /* منطق مضيف الزائر باقٍ في المكوّن (نتائجه سوقه وحده، وسجلّه «بحثت
       عنه» بمفتاحه guest:market) ويُفحص بقيامته — وسجلّ المالك مزروع في
       التخزين باسمه (مفتاح الشاشة وحدها) ويجب ألا يظهر للزائر ولا
       يُكتب فوقه. */
    window.localStorage.setItem(
      'sim.recentSearches.v1',
      JSON.stringify({ market: ['تغليف'], 'guest:market': [] }),
    );
    render(
      <SimProvider>
        <GuestHost />
      </SimProvider>,
    );
    const guestBox = await screen.findByRole('button', { name: /اضغط للبحث/ });
    expect(guestBox.closest('.mds-page-search')?.classList.contains('mds-page-search--below')).toBe(true);
    await press(guestBox);
    // «بحثت عنه» للزائر فارغ — لا كلمات المالك فيه
    expect(document.querySelector('.sim-searchnext-recents')).toBeNull();
    // وكتابة كلمة تجد إعلانات السوق العامة (نتائج الزائر سوقه وحده)
    const gInput = document.activeElement as HTMLInputElement;
    fireEvent.change(gInput, { target: { value: 'كراتين' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });
    const gText = document.querySelector('.mds-page-search-results')?.textContent ?? '';
    expect(gText).toContain('إعلانات');
    expect(gText).toContain('كراتين');
    // ولا شيء من صفحات المالك في نتائجه
    expect(gText).not.toContain('لك وعليك');
    expect(gText).not.toContain('حركات');
    // نتيجة الزائر: تفتح تفاصيلها وتسجّل جلسته (§6 له أيضاً — رجوع شاشة
    // النتيجة يعيد شاشة بحثه بكلمتها)
    const gRow = document.querySelector('.mds-page-search-results .mds-object-row') as HTMLElement;
    expect(gRow?.textContent).toContain('كراتين شحن');
    await press(gRow);
    expect(guestProbe.state!.ui.searchReturn?.query).toBe('كراتين');
    expect(guestProbe.state!.ui.searchReturn?.screen).toBe('market');
    /* والسجلّ: كلمة الزائر في مفتاحه guest:market وحده، وسجلّ المالك كما
       بُزرع لم يُمسّ (قبل الأمر 28/12 كان مفتاح السجل الشاشة وحدها فتظهر
       كلمات المالك للزائر). */
    const map = JSON.parse(window.localStorage.getItem('sim.recentSearches.v1') ?? '{}') as Record<string, string[]>;
    expect(map['guest:market']).toEqual(['كراتين']);
    expect(map.market).toEqual(['تغليف']);
  });

  test('عيوب المنسق 2+3: نتائج التوصيل غرضها أولاً والسائق والرقم ثانياً، و«خالد» في المالية يجد حركاته ودينه بمبالغها', async () => {
    await ownerTab('التوصيل');
    await press(searchBox());
    const input = document.activeElement as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'عصاريات' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });
    // القرار 83: الغرض أولاً — لا «20931 / عمر الزعبي» أرقاماً وحدها
    const rows = [...document.querySelectorAll('.sim-searchnext-group .mds-object-row')];
    expect(rows.length).toBeGreaterThan(0);
    for (const r of rows) {
      const label = r.querySelector('.mds-object-row-label, b, [class*="label"]')?.textContent ?? r.textContent ?? '';
      expect(label.trim().length).toBeGreaterThan(0);
      expect(label).not.toMatch(/^\d+$/);
    }
    expect(document.querySelector('.sim-searchnext-group .mds-object-row')?.textContent ?? '').toMatch(/حجز/);
    // المالية: «خالد» يجد حركاته (دينار/بيع/تحصيل) ودينه بمبلغه لا بتكرار «لك وعليك»
    cleanup();
    window.localStorage.clear();
    await ownerTab('المالية');
    await press(searchBox());
    const input2 = document.activeElement as HTMLInputElement;
    fireEvent.change(input2, { target: { value: 'خالد' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });
    const text = document.querySelector('.mds-page-search-results')?.textContent ?? '';
    expect(text).toContain('حركات');
    expect(text).toContain('لك وعليك');
    // سطره الثاني مبلغ (لك X د) لا تكرار للمجموعة
    expect(text).toMatch(/لك [\d.]+/);
    const groupTitles = [...document.querySelectorAll('.sim-searchnext-group__title')].map((e) => e.textContent);
    expect(groupTitles).toContain('حركات');
  });

  /* أمر الجولة 3 (البند 1 — نتيجة البحث تفتح الشيء نفسه): نتيجة الحركة
   * تفتح ورقة الحركة فوق البحث المفتوح (لا انتقالاً إلى الشاشة العامة)
   * — والبحث يبقى مفتوحاً بكلمته تحتها، وإغلاق الورقة يعيده بكلمته
   * ونتائجه. (كانت النتيجة قبل الأمر تفتح «المالية» أمامياً ويغلق
   * البحث — سلوك الشاشة العامة الذي ألغاه الأمر.) */
  test('المالية: ضغط نتيجة حركة يفتح ورقتها فوق البحث — والبحث باقٍ بكلمته ونتائجه', async () => {
    await ownerTab('المالية');
    await press(searchBox());
    const input = document.activeElement as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'خالد' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });
    const resultsBefore = document.querySelector('.mds-page-search-results')?.textContent ?? '';
    expect(resultsBefore).toContain('حركات');
    const row = document.querySelector('.mds-page-search-results .mds-object-row') as HTMLElement;
    expect(row).toBeTruthy();
    fireEvent.pointerDown(row, { pointerId: 1 });
    fireEvent.pointerUp(row, { pointerId: 1 });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 150));
    });
    // ورقة الحركة المضغوطة نفسها فوق البحث — والبحث باقٍ مفتوحاً بكلمته
    const sheet = document.querySelector('.mds-sheet');
    expect(sheet).toBeTruthy();
    expect(sheet!.textContent).toContain('خالد');
    expect(searchBox().getAttribute('aria-expanded')).toBe('true');
    // إغلاق الورقة (✕) يعيد البحث كما كان: الكلمة ونتائجها.
    const close = sheet!.querySelector('[aria-label="أغلق"]') as HTMLElement;
    expect(close).toBeTruthy();
    fireEvent.pointerDown(close, { pointerId: 1 });
    fireEvent.pointerUp(close, { pointerId: 1 });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    expect(document.querySelector('.mds-sheet')).toBeNull();
    expect(searchBox().getAttribute('aria-expanded')).toBe('true');
    const box = screen.getByRole('searchbox') as HTMLInputElement;
    expect(box.value).toContain('خالد');
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });
    expect(document.querySelector('.mds-page-search-results')?.textContent ?? '').toContain('حركات');
  });

  /* أمر الجولة 3 (البند 1): الطلب ورقته فوق البحث (كالحركة)، والحجز
   * صفحته أماماً — فالبحث يغلق، ورجوع الهاتف (popstate) يهبط على مدخل
   * البحث فيعيده بكلمته (§6 «نتيجة ← شاشتها ← رجوع»). */
  test('الطلبات: نتيجة الطلب ورقته فوق البحث — والتوصيل: الحجز صفحته ورجوع الهاتف يعيد البحث بكلمته', async () => {
    // الطلبات: الطلب 1172 (توزيعة عصارية) ورقته — والبحث باقٍ بكلمته.
    cleanup();
    window.localStorage.clear();
    await ownerTab('الطلبات');
    await press(searchBox());
    const input = document.activeElement as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'عصارية' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });
    const row = document.querySelector('.mds-page-search-results .mds-object-row') as HTMLElement;
    expect(row).toBeTruthy();
    fireEvent.pointerDown(row, { pointerId: 1 });
    fireEvent.pointerUp(row, { pointerId: 1 });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 150));
    });
    const sheet = document.querySelector('.mds-sheet');
    expect(sheet).toBeTruthy();
    expect(sheet!.textContent).toContain('طلب 1172');
    expect(searchBox().getAttribute('aria-expanded')).toBe('true');

    // التوصيل: الحجز صفحته أماماً — البحث يغلق، ورجوع الهاتف يعيده بكلمته.
    cleanup();
    window.localStorage.clear();
    await ownerTab('التوصيل');
    await press(searchBox());
    const input2 = document.activeElement as HTMLInputElement;
    fireEvent.change(input2, { target: { value: 'عمر الزعبي' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });
    const row2 = document.querySelector('.mds-page-search-results .mds-object-row') as HTMLElement;
    expect(row2).toBeTruthy();
    fireEvent.pointerDown(row2, { pointerId: 1 });
    fireEvent.pointerUp(row2, { pointerId: 1 });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 150));
    });
    // الحجز صفحته نفسها أماماً (لا مربع بحث: شاشة الحجز حلّت محل التوصيل)
    await waitFor(() => {
      expect(document.querySelector('[data-sim-screen-body="bookingDetail"]')).toBeTruthy();
    });
    window.dispatchEvent(new window.PopStateEvent('popstate'));
    await waitFor(
      () => expect(searchBox().getAttribute('aria-expanded')).toBe('true'),
      { timeout: 3000 },
    );
    const box = screen.getByRole('searchbox') as HTMLInputElement;
    expect(box.value).toContain('عمر الزعبي');
  });
});
