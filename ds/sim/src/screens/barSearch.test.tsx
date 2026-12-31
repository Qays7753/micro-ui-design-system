/**
 * barSearch.test.tsx — S3 (K1.3، وL8، والقراران 27 و40): اختبارات بحث
 * مربع الشريط في المحاكاة: الفتح في الصفحة نفسها، والنتائج الحية،
 * والاعتماد وفلترة الشاشة وسطره، والمسح، والخروج بلا اعتماد = إلغاء،
 * ومغادرة الشاشة تمسح البحث، وعمليات البحث الأخيرة على الجهاز (لكل
 * شاشة، مع × لكل صف و«امسح الكل» — قرار المالك 62).
 */
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { App } from '../App';
import { SimProvider } from '../state/store';
import {
  clearRecentSearches,
  loadRecentSearches,
  pushRecentSearch,
  removeRecentSearch,
} from './barSearch';

afterEach(cleanup);
beforeEach(() => window.localStorage.clear());

async function press(el: Element) {
  const target = (el.closest('button') ?? el) as HTMLElement;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  fireEvent.click(target);
  await act();
}

async function act() {
  const { act: actFn } = await import('@testing-library/react');
  await actFn(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
}

async function enterOwner() {
  render(
    <SimProvider>
      <App />
    </SimProvider>,
  );
  await press(screen.getByText('Zman Greens'));
}

/** دخول السائق → تبويب «الطلبات». */
async function enterDriver() {
  render(
    <SimProvider>
      <App />
    </SimProvider>,
  );
  await press(screen.getByText('عمر الزعبي'));
}

/** دخول المراجع → تبويب «المراجعة». */
async function enterReviewer() {
  render(
    <SimProvider>
      <App />
    </SimProvider>,
  );
  await press(screen.getByText('مراجعة المنصة'));
}

/** فتح تبويب من شريط الأدوار. */
async function openTab(label: string) {
  const tab = screen.getAllByRole('tab').find((b) => b.textContent?.includes(label));
  expect(tab).toBeTruthy();
  await press(tab!);
}

/** يعتمد بحثاً من مربع الشريط في الشاشة الحالية ويعود من البحث. */
async function commitBarSearch(placeholder: string, query: string) {
  await press(boxButton());
  const input = screen.getByPlaceholderText(placeholder);
  fireEvent.change(input, { target: { value: query } });
  fireEvent.keyDown(input, { key: 'Enter' });
  await press(document.querySelector('.mds-context-bar-cancel')!);
  await waitFor(() => {
    expect(screen.getByText(`بحث: ${query}`)).toBeTruthy();
  });
}

function boxButton(): HTMLButtonElement {
  return document.querySelector('.mds-context-bar-box') as HTMLButtonElement;
}

describe('S3 — بحث مربع الشريط (K1.3) في المحاكاة', () => {
  it('الضغط على المربع يفتح البحث في الصفحة نفسها: الحقل بالاسم، والكتابة تعرض النتائج الحية، والمطابق بوزن 600', async () => {
    await enterOwner();
    const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'السوق')!;
    await press(tab);
    const box = boxButton();
    expect(box.getAttribute('aria-label')).toBe('السوق');
    await press(box);
    const input = screen.getByPlaceholderText('ابحث في السوق') as HTMLInputElement;
    expect(input).toBeTruthy();
    // النتائج الحية: صفوف النتائج تحت الشريط (فوق الغشاء).
    fireEvent.change(input, { target: { value: 'طحين' } });
    await waitFor(() => {
      expect(document.querySelectorAll('.mds-context-bar-panel .mds-object-row').length).toBeGreaterThan(0);
    });
    // المطابق بوزن 600 (K1.3): سبان التمييز داخل التسمية.
    expect(document.querySelector('.sim-barsearch-hit')).toBeTruthy();
    expect(document.querySelector('.sim-barsearch-hit')!.textContent).toBe('طحين');
  });

  it('لا نتائج: حالة empty بلغة المكتبة — «لا نتائج لـ«…» في السوق.»', async () => {
    await enterOwner();
    const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'السوق')!;
    await press(tab);
    await press(boxButton());
    const input = screen.getByPlaceholderText('ابحث في السوق');
    fireEvent.change(input, { target: { value: 'كلمة غير موجودة قطعاً' } });
    await waitFor(() => {
      expect(screen.getByText(/لا توجد نتائج لـ«كلمة غير موجودة قطعاً» في السوق/)).toBeTruthy();
    });
  });

  it('الاعتماد يفلتر الشاشة ويسطر «بحث: …»، والمسح من السطر يعيدها كاملة، ومغادرة الشاشة تمسح البحث', async () => {
    await enterOwner();
    const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'السوق')!;
    await press(tab);
    // S-سوق: شبكة أحدث الإعلانات من إعلانات السوق الحية (شريط المصغرة فوقها).
    const grid = '.sim-market-grid2 .mds-listing-card';
    const fullCount = document.querySelectorAll(grid).length;
    expect(fullCount).toBeGreaterThan(5);
    await press(boxButton());
    const input = screen.getByPlaceholderText('ابحث في السوق');
    fireEvent.change(input, { target: { value: 'ساتان' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    await waitFor(() => {
      expect(document.querySelectorAll(grid).length).toBe(1);
    });
    // الخروج من البحث (زر الرجوع) والسطر المعتمد تحت الشريط.
    await press(document.querySelector('.mds-context-bar-cancel')!);
    await waitFor(() => {
      expect(screen.getByText('بحث: ساتان')).toBeTruthy();
    });
    // المسح من السطر يعيد الشاشة كاملة (لا فلترة صامتة تبقى).
    const appliedClear = document.querySelector('.mds-context-bar-applied-clear') as HTMLButtonElement;
    expect(appliedClear).toBeTruthy();
    await press(appliedClear);
    await waitFor(() => {
      expect(document.querySelectorAll(grid).length).toBe(fullCount);
    });
    // مغادرة الشاشة تمسح البحث المعتمد (K1.3): ابحث ثم غادر ثم عُد.
    await press(boxButton());
    const input2 = screen.getByPlaceholderText('ابحث في السوق');
    fireEvent.change(input2, { target: { value: 'ساتان' } });
    fireEvent.keyDown(input2, { key: 'Enter' });
    await press(document.querySelector('.mds-context-bar-cancel')!);
    await waitFor(() => {
      expect(screen.getByText('بحث: ساتان')).toBeTruthy();
    });
    const todayTab = screen.getAllByRole('tab').find((b) => b.textContent?.includes('مشروعي الآن'))!;
    await press(todayTab);
    const marketTab = screen.getAllByRole('tab').find((b) => b.textContent === 'السوق')!;
    await press(marketTab);
    await waitFor(() => {
      expect(document.querySelectorAll(grid).length).toBe(fullCount);
    });
    expect(screen.queryByText('بحث: ساتان')).toBeNull();
  });

  it('الكتابة بلا اعتماد ثم الخروج = إلغاء: لا فلترة صامتة تخفي البيانات', async () => {
    await enterOwner();
    const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'السوق')!;
    await press(tab);
    await press(boxButton());
    const input = screen.getByPlaceholderText('ابحث في السوق');
    fireEvent.change(input, { target: { value: 'ساتان' } });
    // الخروج بلا Enter: الشاشة تعود كاملة (شبكة أحدث الإعلانات).
    await press(document.querySelector('.mds-context-bar-cancel')!);
    await waitFor(() => {
      expect(document.querySelectorAll('.sim-market-grid2 .mds-listing-card').length).toBeGreaterThan(5);
    });
    expect(screen.queryByText('بحث: ساتان')).toBeNull();
  });

  it('الصفحة التي لا بحث فيها: لا بحث في شريطها — السائقون (O-01) مربعه عنوان عارٍ لا زر', async () => {
    await enterOwner();
    // السائقون (21.1 عمود المالك): «السائقون بلا بحث — الفلاتر هي
    // الأداة» — مربعه عنوان عارٍ لا زر بحث. مدخله مربع «احجز توصيلاً»
    // (14 §1: الشيء نفسه).
    const deliveryTab = screen.getAllByRole('tab').find((b) => b.textContent === 'التوصيل')!;
    await press(deliveryTab);
    await press(screen.getByRole('button', { name: 'احجز توصيلاً' }));
    await waitFor(() => {
      expect(document.querySelector('[data-sim-screen-body="driverDirectory"]')).toBeTruthy();
    });
    expect(document.querySelector('.mds-context-bar-box')).toBeNull();
    expect(document.querySelector('.mds-search-field')).toBeNull();
  });

  it('عمليات البحث الأخيرة على الجهاز: لكل شاشة، تُحفظ بالاعتماد، و× لكل صف، و«امسح الكل» (قرار 62)', async () => {
    await enterOwner();
    const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'السوق')!;
    await press(tab);
    // ابحث فعلاً (اعتماد) — يُحفظ.
    await press(boxButton());
    const input = screen.getByPlaceholderText('ابحث في السوق');
    fireEvent.change(input, { target: { value: 'خيوط' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    await press(document.querySelector('.mds-context-bar-cancel')!);
    await waitFor(() => {
      expect(screen.getByText('بحث: خيوط')).toBeTruthy();
    });
    expect(loadRecentSearches('market')).toContain('خيوط');
    // امسح البحث المعتمد أولاً (فتح المربع ثانية يعيد نصه في الحقل —
    // K1.2: query يبذّر المسودة — فالسجلّ يظهر حين يكون الحقل فارغاً).
    const appliedClear = document.querySelector('.mds-context-bar-applied-clear') as HTMLButtonElement;
    await press(appliedClear);
    await waitFor(() => {
      expect(screen.queryByText('بحث: خيوط')).toBeNull();
    });
    // افتح البحث ثانية: السجلّ تحت الشريط مع × لكل صف و«امسح الكل».
    await press(boxButton());
    await waitFor(() => {
      expect(document.querySelectorAll('.mds-context-bar-recent-row').length).toBe(1);
      expect(document.querySelector('.mds-context-bar-recent-row')!.textContent).toContain('خيوط');
    });
    // امسح الكل (قرار المالك 62): القائمة تخلو والتخزين يخلو.
    const clearAll = [...document.querySelectorAll<HTMLButtonElement>('.mds-context-bar-panel button')]
      .find((b) => b.textContent === 'امسح الكل')!;
    expect(clearAll).toBeTruthy();
    await press(clearAll);
    await waitFor(() => {
      expect(document.querySelectorAll('.mds-context-bar-recent-row').length).toBe(0);
    });
    expect(loadRecentSearches('market')).toEqual([]);
  });

  it('وحدة التخزين: لكل شاشة سجلّها، بلا تكرار، وحتى 5 (quality.recent-searches-max)', () => {
    const key = 'movements' as const;
    clearRecentSearches(key);
    pushRecentSearch(key, 'أ');
    pushRecentSearch(key, 'ب');
    pushRecentSearch(key, 'أ'); // تكرار يصعد للأعلى لا يضاعف
    expect(loadRecentSearches(key)).toEqual(['أ', 'ب']);
    for (const w of ['ج', 'د', 'هـ', 'و', 'ز']) pushRecentSearch(key, w);
    expect(loadRecentSearches(key).length).toBe(5);
    expect(loadRecentSearches(key)[0]).toBe('ز');
    removeRecentSearch(key, 'ز');
    expect(loadRecentSearches(key)).not.toContain('ز');
    clearRecentSearches(key);
    expect(loadRecentSearches(key)).toEqual([]);
  });
});

describe('S3 — السائق والمراجع (21.1 عموداهما)', () => {
  it('السائق «الطلبات»: النتائج الحية بالمستلم (21.1: رقم الحجز أو المشروع أو المستلم)، والاعتماد يفلتر ويُسطر، والمسح يعيد', async () => {
    await enterDriver();
    const box = boxButton();
    expect(box.getAttribute('aria-label')).toBe('التوصيل — الطلبات');
    await press(box);
    const input = screen.getByPlaceholderText('ابحث في التوصيل — الطلبات');
    // المستلمة سلمى الحوراني في B-20931 وحدها (طلب جديد س1).
    fireEvent.change(input, { target: { value: 'سلمى' } });
    await waitFor(() => {
      expect(document.querySelectorAll('.mds-context-bar-panel .mds-object-row').length).toBe(1);
      expect(document.querySelector('.mds-context-bar-panel .mds-object-row')!.textContent).toContain('20931');
    });
    fireEvent.keyDown(input, { key: 'Enter' });
    await press(document.querySelector('.mds-context-bar-cancel')!);
    await waitFor(() => {
      expect(screen.getByText('بحث: سلمى')).toBeTruthy();
    });
    // الاعتماد يفلتر: طلبها يبقى، و«بانتظار موافقتهم على السعر» (B-20925 بلا سلمى) يسقط.
    /* أمر الجولة 3 (البند 3 — DIAGNOSIS 242): السطر الثاني في OrderRow
       نص خام بلا عقد أجزاء، فالرقم يُطابق احتواءً (exact: false) لا
       تطابقاً حرفياً لعقدة وحده. */
    await waitFor(() => {
      expect(screen.getAllByText('20931', { exact: false }).length).toBeGreaterThanOrEqual(1);
      expect(screen.queryByText('بانتظار موافقتهم على السعر')).toBeNull();
    });
    // المسح من السطر يعيد الشاشة كاملة.
    await press(document.querySelector('.mds-context-bar-applied-clear')!);
    await waitFor(() => {
      expect(screen.getByText('بانتظار موافقتهم على السعر')).toBeTruthy();
    });
  });

  it('السائق «عملي» و«سجلّي»: الاعتماد برقم الحجز يفلترهما بالنص المشترك نفسه', async () => {
    await enterDriver();
    await openTab('عملي');
    await commitBarSearch('ابحث في التوصيل — عملي', '20912');
    // عملي: بقي حجز 20912 وحده (بقية حجوزات العمل تسقط).
    await waitFor(() => {
      expect(screen.getAllByText('20912', { exact: false }).length).toBeGreaterThanOrEqual(1);
      expect(screen.queryByText('20897')).toBeNull();
      expect(screen.queryByText('20876')).toBeNull();
    });
    await press(document.querySelector('.mds-context-bar-applied-clear')!);
    await waitFor(() => {
      expect(screen.getAllByText('20897', { exact: false }).length).toBeGreaterThanOrEqual(1);
    });
    // سجلّي: الجزء الأول (توصيلاتي) يفلتر بالبحث المعتمد كذلك.
    await openTab('سجلّي');
    await commitBarSearch('ابحث في التوصيل — سجلّي', '20801');
    await waitFor(() => {
      expect(screen.getAllByText('20801', { exact: false }).length).toBeGreaterThanOrEqual(1);
      expect(screen.queryByText('20790')).toBeNull();
    });
  });

  it('السائق «ملفي» بلا بحث (21.1): مربعه عنوان عارٍ لا زر، ولا SearchField في المحتوى', async () => {
    await enterDriver();
    await openTab('ملفي');
    await waitFor(() => {
      expect(document.querySelector('[data-sim-screen-body="driverMine"]')).toBeTruthy();
    });
    expect(document.querySelector('.mds-context-bar-box')).toBeNull();
    expect(document.querySelector('.mds-search-field')).toBeNull();
  });

  it('المراجع «المراجعة»: الاعتماد بعنوان الإعلان يفلتر الطابور، والمسح يعيده', async () => {
    await enterReviewer();
    await commitBarSearch('ابحث في المراجعة', 'خبز صاج');
    await waitFor(() => {
      expect(screen.getByText('خبز صاج طازج — ربطة 10')).toBeTruthy();
      expect(screen.queryByText('مقلوبة مجمدة — صينية 4 أشخاص')).toBeNull();
      expect(screen.queryByText('كعك بالسمسم — كيس 1 كغ')).toBeNull();
    });
    await press(document.querySelector('.mds-context-bar-applied-clear')!);
    await waitFor(() => {
      expect(screen.getByText('مقلوبة مجمدة — صينية 4 أشخاص')).toBeTruthy();
      expect(screen.getByText('كعك بالسمسم — كيس 1 كغ')).toBeTruthy();
    });
  });

  it('المراجع «البلاغات»: الاعتماد بعنوان الإعلان المبلَّغ عنه يفلتر البلاغات', async () => {
    await enterReviewer();
    await openTab('البلاغات');
    await commitBarSearch('ابحث في البلاغات', 'قماش ساتان');
    await waitFor(() => {
      expect(screen.getByText(/قماش ساتان أبيض — لفّة 25 م/)).toBeTruthy();
    });
    const rows = document.querySelectorAll('[data-sim-screen-body="reports"] .mds-report-item');
    expect(rows.length).toBe(1);
  });

  it('المراجع «السائقون»: لا SearchField في المحتوى (L8/القرار 27)، والاعتماد بالاسم يفلتر الدليل (21.1: الاسم أو الهاتف أو اللوحة أو الرقم)', async () => {
    await enterReviewer();
    await openTab('السائقون');
    expect(document.querySelector('.mds-search-field')).toBeNull();
    await commitBarSearch('ابحث في السائقون', 'سائد');
    await waitFor(() => {
      expect(screen.getAllByText(/سائد الحوراني/).length).toBeGreaterThanOrEqual(1);
      expect(screen.queryByText(/عمر الزعبي/)).toBeNull();
    });
    await press(document.querySelector('.mds-context-bar-applied-clear')!);
    await waitFor(() => {
      expect(screen.getAllByText(/عمر الزعبي/).length).toBeGreaterThanOrEqual(1);
      expect(screen.getAllByText(/سائد الحوراني/).length).toBeGreaterThanOrEqual(1);
    });
  });
});

/* ── أمر الجولة 3 (البند 1): نتيجة البحث تفتح الشيء نفسه — كل نتيجة
   تنفذ فعل صفها في صفحتها (الطلب صفحته، والحركة ورقتها، والدين
   ورقته، والصندوق ورقته، والحجز صفحته)، ورجوع الهاتف من صفحة الحجز
   يعيد البحث بكلمته ونتائجه (§6). ── */
describe('S3 — نتيجة البحث تفتح الشيء نفسه (أمر الجولة 3، البند 1)', () => {
  /** يفتح مربع البحث ويكتب كلمة وينتظر صفوف النتائج. */
  async function typeLive(placeholder: string, query: string) {
    await press(boxButton());
    const input = screen.getByPlaceholderText( placeholder) as HTMLInputElement;
    fireEvent.change(input, { target: { value: query } });
    await waitFor(() => {
      expect(document.querySelectorAll('.mds-context-bar-panel .mds-object-row').length).toBeGreaterThan(0);
    });
    return input;
  }

  /** صف النتيجة الذي يحمل نصاً بعينه — ينتظره (مهلة ترديد الكتابة
   *  تحدّث الصفوف بعد 250، وصفوف الكلمة السابقة لا تزال ظاهرة حتى
   *  ذلك الحين فلا يكفي انتظار «صفوف أكثر من صفر»). */
  async function resultRow(text: string): Promise<HTMLElement> {
    let row: HTMLElement | undefined;
    await waitFor(() => {
      row = [...document.querySelectorAll('.mds-context-bar-panel .mds-object-row')].find((r) =>
        r.textContent!.includes(text),
      ) as HTMLElement | undefined;
      expect(row).toBeTruthy();
    });
    return row!;
  }

  it('الطلب: النتيجة تفتح صفحة الطلب نفسه (طلب 1210) لا شاشة الطلبات فقط', async () => {
    await enterOwner();
    await openTab('الطلبات');
    await typeLive('ابحث في الطلبات', '1210');
    await press(await resultRow('1210'));
    // ورقة الكائن نفسها فُتحت: عنوانها رقم الطلب المضغوط، لا الشاشة العامة
    await waitFor(() => {
      expect(document.querySelector('.mds-sheet')!.textContent).toContain('طلب 1210');
      expect(document.querySelector('.mds-sheet')!.textContent).toContain('سلمى الحوراني');
    });
  });

  it('الحركة والصندوق والدين في المالية: كل نتيجة تفتح ورقة الشيء نفسه', async () => {
    await enterOwner();
    await openTab('المالية');
    // الحركة: كلمة من ملاحظة ح25 وحدها
    await typeLive('ابحث في المالية', 'زريعة');
    await press(await resultRow('مشتل الزيتونة للزرايع'));
    await waitFor(() => {
      expect(document.querySelector('.mds-sheet')!.textContent).toContain('مشتل الزيتونة للزرايع');
    });
    // إغلاق الورقة يعيد البحث بكلمته ونتائجه (لم يغلق قط)
    await press(document.querySelector('.mds-sheet [aria-label="أغلق"]')!);
    await waitFor(() => expect(document.querySelector('.mds-sheet')).toBeNull());
    expect((screen.getByPlaceholderText('ابحث في المالية') as HTMLInputElement).value).toBe('زريعة');
    expect(document.querySelectorAll('.mds-context-bar-panel .mds-object-row').length).toBeGreaterThan(0);
    // الصندوق: ورقة الكاش (رصيده وحركاته)
    fireEvent.change(screen.getByPlaceholderText('ابحث في المالية'), { target: { value: 'نقد' } });
    await waitFor(() => {
      expect(document.querySelectorAll('.mds-context-bar-panel .mds-object-row').length).toBeGreaterThan(0);
    });
    await press(await resultRow('صندوق'));
    await waitFor(() => {
      expect(document.querySelector('.mds-sheet')!.getAttribute('aria-label')).toBe('نقد');
    });
    await press(document.querySelector('.mds-sheet [aria-label="أغلق"]')!);
    // الدين: د6 لأم جهاد وحدها
    fireEvent.change(screen.getByPlaceholderText('ابحث في المالية'), { target: { value: 'أم جهاد' } });
    await waitFor(() => {
      expect(document.querySelectorAll('.mds-context-bar-panel .mds-object-row').length).toBeGreaterThan(0);
    });
    await press(await resultRow('أم جهاد'));
    await waitFor(() => {
      expect(document.querySelector('.mds-sheet')!.getAttribute('aria-label')).toBe('أم جهاد');
    });
  });

  it('الحجز: النتيجة تفتح صفحة الحجز نفسه، ورجوع الهاتف يعيد البحث بكلمته ونتائجه (§6)', async () => {
    await enterOwner();
    await openTab('التوصيل');
    await typeLive('ابحث في التوصيل', '20931');
    await press(await resultRow('20931'));
    // صفحة الحجز نفسها (لا الشاشة العامة): رقم الحجز المضغوط ظاهر
    await waitFor(() => {
      expect(screen.getByText('الحجز 20931')).toBeTruthy();
    });
    // رجوع الهاتف (زر الرجوع في الصفحة يمر من ui/back نفسه): يعيد
    // البحث مفتوحاً بكلمته ونتائجه — لا بحثاً ميتاً ولا شاشة فارغة
    await press(screen.getByRole('button', { name: 'رجوع إلى التوصيل' }));
    await waitFor(() => {
      expect(document.querySelector('.mds-context-bar--searching')).not.toBeNull();
    });
    const input = screen.getByPlaceholderText('ابحث في التوصيل') as HTMLInputElement;
    expect(input.value).toBe('20931');
    await waitFor(() => {
      expect(document.querySelectorAll('.mds-context-bar-panel .mds-object-row').length).toBeGreaterThan(0);
    });
    // الرجوع الثاني يطوي البحث (إلغاء ما كُتب) لا يخرج من التطبيق
    await press(document.querySelector('.mds-context-bar-cancel')!);
    await waitFor(() => {
      expect(document.querySelector('.mds-context-bar--searching')).toBeNull();
    });
  });

  it('«مشروعي الآن»: نتيجة يتطلب إجراءً تفتح ورقة الكائن نفسه، ونتيجة طلب اليوم ورقة طلبه', async () => {
    await enterOwner();
    await typeLive('ابحث في مشروعي الآن', 'سلمى الحوراني');
    // عنصر يتطلب إجراءً (الدين المتأخر للطلب 1172 المسلّم غير المدفوع) — فتحه
    // ورقة الكائن (الدين د1: سلمى الحوراني) كما صفّه في البطاقة
    await press(await resultRow('حصّل'));
    await waitFor(() => {
      expect(document.querySelector('.mds-sheet')).not.toBeNull();
      expect(document.querySelector('.mds-sheet')!.textContent).toContain('سلمى الحوراني');
    });
    await press(document.querySelector('.mds-sheet [aria-label="أغلق"]')!);
    await waitFor(() => expect(document.querySelector('.mds-sheet')).toBeNull());
    // طلب اليوم وغداً (1210 اليوم): ورقة الطلب نفسها — الرقم يُحصد في
    // نص البحث (يجه عليه) والصف المعروض بالمنتج والاسم والموعد (B18)
    fireEvent.change(screen.getByPlaceholderText('ابحث في مشروعي الآن'), { target: { value: '1210' } });
    await waitFor(() => {
      expect(document.querySelectorAll('.mds-context-bar-panel .mds-object-row').length).toBeGreaterThan(0);
    });
    await press(await resultRow('جلسة اختيار'));
    await waitFor(() => {
      expect(document.querySelector('.mds-sheet')!.textContent).toContain('طلب 1210');
    });
  });
});
