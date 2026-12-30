/**
 * firstProject.test.tsx — MICRO-R8 (القسم 4: المشروع الجديد) في
 * «مشروعي الآن» و«المالية»: لا رقم قبل أول حركة تصنعه، ومكانه يعرض
 * الخطوة التي تصنعه. الحالات من README «متى يظهر كل قسم لأول مرة»:
 * H01 (البداية بلا رقم)، F01–F07 (كم معك الآن؟: ابدأ/لاحقاً/فشل
 * الحفظ/صفر حقيقي)، H02/H04/H05 (أول طلب/بيع/حجز)، H06 (صفر حقيقي)،
 * و«دين قديم» دائماً في المشروع الذي فيه حركات (البند 5).
 * الحالة تُزرع في تخزين الجهاز قبل render (النمط القائم — money-colors).
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { App } from '../../App';
import { SimProvider } from '../../state/store';
import { initialState } from '../../state/initial';
import { reducer } from '../../state/reducer';
import { MARKET_LISTINGS } from '../../data/marketData';
import { FUNDS } from '../../data';
import { DATA_VERSION } from '../../state/storage';
import { hasSaleOrExpense } from '../../state/projectStage';
import type { SimAction, SimState } from '../../state/types';

afterEach(() => {
  cleanup();
  window.localStorage.clear();
});

async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  fireEvent.click(target);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
}

function run(state: SimState, ...actions: SimAction[]): SimState {
  return actions.reduce((s, a) => reducer(s, a), state);
}

const enter = (stage: 'none' | 'empty' | 'active'): SimAction => ({ type: 'project/enter-stage', stage });
const EMPTY = () => run(initialState(), enter('empty'));
/** أول بيع: 25.000 د في الكاش اليوم (F06/H04). */
const SALE: SimAction = { type: 'movement/save', input: { type: 'in', op: 'sale', fund: 'cash', amount: 25000, party: 'رنا العبادي', note: '' } };
/** أول طلب: غداً 9:00 ص (H02). */
const ORDER: SimAction = { type: 'order/save', input: { customer: 'رنا العبادي', content: 'توزيعة عصارية، عبوة كونكريت', price: 150000, dueDate: '2026-11-28', time: '09:00', durationMinutes: null } };
const sale = (s: SimState = EMPTY()) => run(s, SALE);
const order = (s: SimState = EMPTY()) => run(s, ORDER);

/** زرع الحالة في تخزين الجهاز ثم فتح التطبيق مالكاً. صف «Zman Greens»
 *  يدخل السيناريو العادي (project/enter-stage 'active' — الوكيل الأول في
 *  RoleScreen) فيستعيد نسخة Zman Greens إن وُجدت: فحالات المرحلة تُزرع
 *  بلا نسخة (كمشروع مُسح أو دخل من صفحة السيناريوهات)، و«بلا مشروع»
 *  يدخل من صف السيناريوهات نفسه («مالك بلا مشروع»). */
async function mount(state: SimState, stageRow?: 'مالك بلا مشروع') {
  const { stageBackup: _backup, ...planted } = state;
  window.localStorage.setItem(
    `micro-sim:v${DATA_VERSION}`,
    JSON.stringify({ version: DATA_VERSION, state: stageRow ? state : planted }),
  );
  render(
    <SimProvider>
      <App />
    </SimProvider>,
  );
  await press(screen.getByText(stageRow ?? 'Zman Greens'));
}

async function goTab(label: string) {
  const tab = screen.getAllByRole('tab').find((b) => b.textContent === label)!;
  await press(tab);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 80));
  });
  return document.querySelector(`[data-sim-screen-body="${label === 'المالية' ? 'finance' : label === 'مشروعي الآن' ? 'today' : label}"]`) ?? document.body;
}

const sectionTitles = () => [...document.querySelectorAll('.mds-section-title')].map((e) => e.textContent?.trim());
const heroValue = () => document.querySelector('.mds-hero-value')?.textContent?.replace(/\s/g, '') ?? null;
const rowTitles = () => [...document.querySelectorAll('.mds-object-row-title')].map((e) => e.textContent?.trim());

describe('MICRO-R8 — القسم 4: المشروع الجديد في «مشروعي الآن» و«المالية»', () => {
  it('H01 — المشروع الفارغ: شاشة البداية داخل «مشروعي الآن» بلا أي رقم: لا بطاقة مبيعات ولا «رصيدك» ولا رقم على الجرس', async () => {
    await mount(EMPTY());
    expect(document.querySelector('[data-sim-screen-body="today"] .sim-first')).toBeTruthy();
    expect(screen.getByText('من أين تحب أن تبدأ؟')).toBeTruthy();
    expect(document.querySelector('.sim-first .sim-start-title')?.textContent).toBe('Zman Greens');
    expect([...document.querySelectorAll('.sim-first .sim-start-j07-tile-title')].map((e) => e.textContent)).toEqual([
      'سجّل أول طلب',
      'ابحث عن مورّد',
      'احجز توصيلاً',
      'اسأل مايكرو',
    ]);
    expect(document.querySelector('.mds-hero-surface')).toBeNull();
    expect(document.querySelector('.mds-quick-actions-drawer')).toBeNull();
    expect(sectionTitles()).not.toContain('رصيدك');
    expect(sectionTitles()).not.toContain('أكمل متى شئت');
    expect(screen.queryByText(/أعلى من أمس/)).toBeNull();
    // الجرس بلا رقم (الإشعارات المزروعة ليست لمشروع جديد).
    expect(screen.queryByRole('button', { name: /غير مقروءة/ })).toBeNull();
    // بطاقة «كم معك الآن؟» في آخر البداية.
    expect(screen.getByText('اكتب المبلغ متى شئت.')).toBeTruthy();
  });

  it('F01 — المالية في المشروع الفارغ: بطاقة «كم معك الآن؟» مكان «رصيدك 0.000»، «ابدأ» معطأ، وزرا «بيع» و«مصروف» بلا درج', async () => {
    await mount(EMPTY());
    await goTab('المالية');
    expect(screen.getByRole('heading', { name: 'كم معك الآن؟' })).toBeTruthy();
    expect(document.querySelector('.mds-hero-surface')).toBeNull();
    const start = screen.getByRole('button', { name: 'ابدأ' });
    expect(start.hasAttribute('disabled')).toBe(true);
    expect(screen.getByRole('button', { name: 'لاحقاً' })).toBeTruthy();
    expect(document.querySelectorAll('.mds-quick-actions-chip').length).toBe(2);
    expect(document.querySelector('.mds-quick-actions-drawer')).toBeNull();
    expect(rowTitles()).not.toContain('دين قديم لك');
    expect(sectionTitles()).not.toContain('الحركات');
  });

  it('F02/F04 — «ابدأ» بعد مبلغين: «رصيدك 370.000 د» و«في صندوقين» و«رصيدك في» 120.000 و250.000 — ولا قسم «الحركات» (الافتتاح مال لا عمل)', async () => {
    await mount(EMPTY());
    await goTab('المالية');
    fireEvent.change(screen.getByLabelText('الكاش'), { target: { value: '120.000' } });
    fireEvent.change(screen.getByLabelText('الحساب'), { target: { value: '250.000' } });
    const start = screen.getByRole('button', { name: 'ابدأ' });
    expect(start.hasAttribute('disabled')).toBe(false);
    await press(start);
    expect(screen.queryByRole('heading', { name: 'كم معك الآن؟' })).toBeNull();
    expect(document.querySelector('.mds-hero-headline-name')?.textContent).toBe('رصيدك');
    expect(heroValue()).toBe('370.000');
    expect(document.querySelector('.mds-hero-source')?.textContent).toBe('في صندوقين');
    expect(sectionTitles()).toContain('رصيدك في');
    expect(rowTitles()).toEqual(expect.arrayContaining(['الكاش', 'الحساب']));
    expect(document.querySelector('[data-section-kind="history"]')).toBeNull();
    expect(document.querySelector('.mds-quick-actions-drawer')).toBeNull();
  });

  it('F05 — «لاحقاً»: «رصيدك —» بلا وحدة ولا رقم من الحركات وحدها، و«اكتب كم معك» يرجع إلى البطاقة نفسها', async () => {
    await mount(EMPTY());
    await goTab('المالية');
    await press(screen.getByRole('button', { name: 'لاحقاً' }));
    expect(heroValue()).toBe('—');
    expect(document.querySelector('.mds-hero-unit')).toBeNull();
    const write = screen.getByRole('button', { name: 'اكتب كم معك' });
    expect(sectionTitles()).not.toContain('رصيدك في');
    await press(write);
    expect(screen.getByRole('heading', { name: 'كم معك الآن؟' })).toBeTruthy();
  });

  it('F03 — فشل الحفظ: «لم يُحفظ. أعد المحاولة.» وما كتبه باقٍ في مكانه، والبطاقة لا تُغلق', async () => {
    await mount({ ...EMPTY(), toggles: { ...EMPTY().toggles, saveError: true } });
    await goTab('المالية');
    fireEvent.change(screen.getByLabelText('الكاش'), { target: { value: '120.000' } });
    await press(screen.getByRole('button', { name: 'ابدأ' }));
    expect(screen.getByText('لم يُحفظ. أعد المحاولة.')).toBeTruthy();
    expect((screen.getByLabelText('الكاش') as HTMLInputElement).value).toBe('120.000');
    expect(screen.getByRole('heading', { name: 'كم معك الآن؟' })).toBeTruthy();
    expect(document.querySelector('.mds-hero-surface')).toBeNull();
  });

  it('F07 — صفر حقيقي: كتب صفراً في الصندوقين فالصفر جوابه (لا «—»)، والحقل الفارغ يبقى «—»', async () => {
    await mount(EMPTY());
    await goTab('المالية');
    fireEvent.change(screen.getByLabelText('الكاش'), { target: { value: '0' } });
    fireEvent.change(screen.getByLabelText('الحساب'), { target: { value: '0' } });
    await press(screen.getByRole('button', { name: 'ابدأ' }));
    expect(heroValue()).toBe('0.000');
    const amounts = [...document.querySelectorAll('#finance-funds .mds-object-row-value')].map((e) => e.textContent ?? '');
    expect(amounts.length).toBe(2);
    expect(amounts[0]).toContain('0.000');
    expect(amounts[1]).toContain('0.000');
  });

  it('الفارغ يبقى «—»: كتب الكاش صفراً وترك الحساب — الكاش 0.000 والحساب «—» والمجموع «—»', async () => {
    await mount(EMPTY());
    await goTab('المالية');
    fireEvent.change(screen.getByLabelText('الكاش'), { target: { value: '0' } });
    await press(screen.getByRole('button', { name: 'ابدأ' }));
    expect(heroValue()).toBe('—');
    const amounts = [...document.querySelectorAll('#finance-funds .mds-object-row-value')].map((e) => e.textContent?.replace(/\s/g, ''));
    expect(amounts.length).toBe(2);
    expect(amounts[0]).toContain('0.000');
    expect(amounts[1]).toBe('—');
  });

  it('H04/F06 — أول بيع: تظهر بطاقة «مبيعات اليوم» «من حركة واحدة» بلا «0% أعلى من أمس» ولا خط مستقيم، والدرج بعدها — والرصيد «—» حتى يُكتب', async () => {
    await mount(sale());
    expect(document.querySelector('.mds-hero-headline-name')?.textContent).toBe('مبيعات اليوم');
    expect(heroValue()).toBe('25.000');
    expect(document.querySelector('.mds-hero-source')?.textContent).toBe('من حركة واحدة');
    expect(screen.queryByText(/أعلى من أمس|أدنى من أمس|%/)).toBeNull();
    expect(document.querySelector('.mds-hero-sparkline')).toBeNull();
    expect(document.querySelector('.mds-quick-actions-drawer')).toBeTruthy();
    expect(sectionTitles()).toContain('رصيدك');
    expect(document.querySelector('.mds-tile .mds-money-missing')).toBeTruthy();
    expect(rowTitles()).toEqual(expect.arrayContaining(['كم معك الآن؟', 'سجّل أول طلب', 'ابحث عن مورّد', 'احجز توصيلاً']));
    // المالية قبل أن يجيب: البطاقة نفسها لا تزال مكان البطل (لم يُكتب ولم
    // يُتخطَّ)، وأزرار الدرج بعد البيع.
    await goTab('المالية');
    expect(screen.getByRole('heading', { name: 'كم معك الآن؟' })).toBeTruthy();
    expect(document.querySelector('.mds-quick-actions-drawer')).toBeTruthy();
  });

  it('بيع النموذج («حفظ وتم التسليم») بيع: بطاقة «مبيعات اليوم» والأزرار تظهران بعده (حركة التسليم إيراد)، والدفع المقدمة وحدها لا تُظهرها', async () => {
    // الرحلة بلمس حقيقي كشفت أن «بيع» في المحاكاة يسجّل حركة deliver
    // («تسليم — إيراد»، القرار 80ب) لا sale — فلا بطاقة بعده أبداً.
    const directSale: SimState = run(EMPTY(), {
      type: 'order/saveDelivered',
      input: { customer: 'رنا العبادي', content: 'باشون توت', price: 10000, dueDate: '2026-11-27', time: null, durationMinutes: null },
      collect: { fund: 'cash', amount: 10000 },
    });
    expect(directSale.movements.some((m) => m.op === 'deliver')).toBe(true);
    expect(directSale.movements.some((m) => m.op === 'sale')).toBe(false);
    await mount(directSale);
    expect(document.querySelector('.mds-hero-headline-name')?.textContent).toBe('مبيعات اليوم');
    expect(document.querySelector('.sim-hero-delta')).toBeNull();
    expect(document.querySelector('.mds-hero-sparkline')).toBeNull();
    expect(document.querySelector('.mds-quick-actions-drawer')).toBeTruthy();
    expect(sectionTitles()).toContain('رصيدك');
    await goTab('المالية');
    expect(document.querySelector('.mds-quick-actions-drawer')).toBeTruthy();
    expect(sectionTitles()).toContain('الحركات');
    // طلب مستقبلي بدفعته (الافتراضي في النموذج «المبلغ كاملاً»): مال دخل لا
    // بيع — «رصيدك» يظهر (أول حركة) وبطاقة المبيعات لا.
    const prepaid: SimState = run(EMPTY(), ORDER, {
      type: 'movement/save',
      input: { type: 'in', op: 'prepayment', fund: 'cash', amount: 150000, party: 'رنا العبادي', note: 'دفعة مقدمة', linkedOrderId: '1001' },
    });
    expect(prepaid.movements.length).toBe(1);
    expect(hasSaleOrExpense(prepaid)).toBe(false);
  });

  it('F06 — «لاحقاً» ثم بيعاً: «رصيدك — اكتب كم معك» لا 25.000 من الحركة وحدها، والدرج، و«الحركات» بصف البيع وصفّا «دين قديم لك/عليك»', async () => {
    await mount(run(EMPTY(), { type: 'project/openingSkip' }, SALE));
    await goTab('المالية');
    expect(heroValue()).toBe('—');
    expect(screen.getByRole('button', { name: 'اكتب كم معك' })).toBeTruthy();
    expect(document.querySelector('.mds-quick-actions-drawer')).toBeTruthy();
    expect(sectionTitles()).toContain('الحركات');
    expect(document.querySelector('[data-section-kind="history"] .mds-object-row-title')?.textContent).toContain('رنا العبادي');
    expect(sectionTitles()).not.toContain('رصيدك في');
    expect(rowTitles()).toEqual(expect.arrayContaining(['دين قديم لك', 'دين قديم عليك']));
    expect(sectionTitles()).not.toContain('فلوسك');
  });

  it('H02 — أول طلب: «سجّلت أول طلب. موعده غداً 9:00 ص.» مرة واحدة، و«طلبات غداً»، وصف «سجّل أول طلب» يختفي — واللافتة تذهب عند الخروج', async () => {
    await mount(order());
    const banner = document.querySelector('.mds-inline-banner--done');
    expect(banner?.textContent?.replace(/\s/g, '')).toContain('سجّلتأولطلب.موعدهغداً9:00ص.');
    expect(sectionTitles()).toContain('طلبات غداً');
    expect(sectionTitles()).not.toContain('طلبات اليوم');
    expect(rowTitles()).toEqual(expect.arrayContaining(['كم معك الآن؟', 'ابحث عن مورّد', 'احجز توصيلاً']));
    expect(rowTitles()).not.toContain('سجّل أول طلب');
    // الخروج من «مشروعي الآن» والرجوع: اللافتة ذهبت ولا تعود.
    await goTab('المالية');
    await goTab('مشروعي الآن');
    expect(document.querySelector('.mds-inline-banner--done')).toBeNull();
    expect(screen.getByText('توزيعة عصارية، عبوة كونكريت')).toBeTruthy();
  });

  it('«ابحث عن مورّد» يختفي بعد أول فتح للسوق', async () => {
    await mount(sale());
    expect(rowTitles()).toContain('ابحث عن مورّد');
    await goTab('السوق');
    await goTab('مشروعي الآن');
    expect(rowTitles()).not.toContain('ابحث عن مورّد');
  });

  it('H05 — بعد أول حجز: «التوصيل» في «مشروعي الآن» مع «الكل»، واللافتة «حجزت أول توصيلة…»', async () => {
    const base = initialState();
    const withBooking: SimState = { ...sale(), bookings: [base.bookings[0]!] };
    await mount(withBooking);
    const banner = document.querySelector('.mds-inline-banner--done');
    expect(banner?.textContent).toContain('حجزت أول توصيلة. ينتظر موافقة السائق.');
    expect(sectionTitles()).toContain('التوصيل');
    const section = [...document.querySelectorAll('.mds-section')].find((sec) => sec.querySelector('.mds-section-title')?.textContent === 'التوصيل')!;
    expect(section.querySelector('.mds-section-see-all')).toBeTruthy();
    expect(section.querySelector('.mds-object-row-title')?.textContent).toMatch(/^إلى /);
  });

  it('السيناريو العادي كما كان: النسبة عن أمس في بطاقة مبيعات اليوم، وصفّا «دين قديم لك/عليك» ظاهران في المالية مع الديون', async () => {
    await mount(initialState());
    expect(document.querySelector('.mds-hero-headline-name')?.textContent).toBe('مبيعات اليوم');
    expect(document.querySelector('.sim-hero-delta')).toBeTruthy();
    expect(sectionTitles()).toEqual(expect.arrayContaining(['رصيدك', 'طلبات اليوم', 'التوصيل']));
    await goTab('المالية');
    expect(sectionTitles()).toEqual(expect.arrayContaining(['فلوسك', 'مين عليه لك', 'لمين عليك', 'الحركات']));
    expect(rowTitles()).toEqual(expect.arrayContaining(['دين قديم لك', 'دين قديم عليك']));
  });

  it('N01–N04 — بلا مشروع: بطاقة المشروع في الأربعة بلا رقم ولا شاشة بداية، وزر «أنشئ مشروعك» يفتح شاشة الاسم وبعدها المشروع فارغ باسمه', async () => {
    await mount(run(initialState(), enter('none')), 'مالك بلا مشروع');
    const cards: Array<[string, string, string]> = [
      ['مشروعي الآن', 'كل مشروعك في مكان واحد', 'أنشئ مشروعك، ويلزم اسمه فقط.'],
      ['المالية', 'هنا فلوس مشروعك', 'أنشئ مشروعك، ثم سجّل البيع والمصروف.'],
      ['الطلبات', 'هنا طلبات مشروعك', 'أنشئ مشروعك، ثم أضف طلباتك بمواعيدها.'],
      ['التوصيل', 'هنا توصيلات مشروعك', 'أنشئ مشروعك، ثم احجز مع أي سائق.'],
    ];
    expect(document.querySelector('.sim-first')).toBeNull();
    expect(document.querySelector('.mds-hero-surface')).toBeNull();
    expect(sectionTitles()).toEqual([]);
    for (const [tabName, heading, label] of cards) {
      if (tabName !== 'مشروعي الآن') await goTab(tabName);
      const card = document.querySelector('.mds-empty-state--art');
      expect(card).toBeTruthy();
      expect(card!.querySelector('.mds-empty-state-heading')?.textContent).toBe(heading);
      expect(card!.querySelector('.mds-empty-state-sentence')?.textContent).toBe(label);
      expect(card!.querySelector('.mds-start-art')?.getAttribute('role')).toBe('img');
      expect(screen.getAllByRole('button', { name: 'أنشئ مشروعك' }).length).toBeGreaterThan(0);
      expect(document.querySelector('.mds-hero-surface, .mds-section, .mds-quick-actions-drawer, .mds-week-strip')).toBeNull();
    }
    await goTab('مشروعي الآن');
    await press(screen.getByRole('button', { name: 'أنشئ مشروعك' }));
    // شاشة الاسم J06 المستخرجة من رحلة الدخول كما هي (MICRO-R8 البند 2):
    // «ما اسم مشروعك؟» والحقل placeholder وحده، و«أنشئ المشروع» يدخل
    // المشروع فارغاً باسمه.
    expect(document.querySelector('[data-start-screen="projectName"]')).toBeTruthy();
    expect(screen.getByText('ما اسم مشروعك؟')).toBeTruthy();
    // الرجوع من شاشة الاسم يعيد إلى المكان الذي جاء منه (بلا مشروع:
    // بطاقة «مشروعي الآن»).
    await press(screen.getAllByRole('button', { name: 'رجوع' })[0]!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 650));
    });
    expect(screen.getAllByRole('button', { name: 'أنشئ مشروعك' }).length).toBeGreaterThan(0);
    // ومن المالية: تفتح شاشة الاسم نفسها والرجوع يعيد إلى المالية.
    await goTab('المالية');
    await act(async () => {
      await new Promise((r) => setTimeout(r, 650));
    });
    await press(screen.getByRole('button', { name: 'أنشئ مشروعك' }));
    expect(document.querySelector('[data-start-screen="projectName"]')).toBeTruthy();
    await press(screen.getAllByRole('button', { name: 'رجوع' })[0]!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 700));
    });
    // الرجوع يعيد إلى المالية بلا مشروع كما هي — بطاقة «أنشئ مشروعك».
    expect(screen.getAllByRole('button', { name: 'أنشئ مشروعك' }).length).toBeGreaterThan(0);
    expect(screen.getByText('هنا فلوس مشروعك')).toBeTruthy();
    // الإنشاء: «أنشئ المشروع» من شاشة الاسم.
    await press(screen.getByRole('button', { name: 'أنشئ مشروعك' }));
    expect(document.querySelector('[data-start-screen="projectName"]')).toBeTruthy();
    fireEvent.change(screen.getByPlaceholderText('اسم مشروعك'), { target: { value: 'ورشة الريم' } });
    await press(screen.getByRole('button', { name: 'أنشئ المشروع' }));
    expect(document.querySelector('[data-sim-screen-body="today"] .sim-first')).toBeTruthy();
    expect(document.querySelector('.sim-first .sim-start-title')?.textContent).toBe('ورشة الريم');
    expect(screen.queryByText('كل مشروعك في مكان واحد')).toBeNull();
    expect(sectionTitles()).toEqual([]);
    await goTab('المالية');
    expect(screen.getByRole('heading', { name: 'كم معك الآن؟' })).toBeTruthy();
  });

  it('بلا مشروع: السوق مفتوح كاملاً كما في السيناريو العادي', async () => {
    const market = async () => {
      await goTab('السوق');
      return { sections: sectionTitles(), first: screen.getAllByText(MARKET_LISTINGS[0]!.title).length > 0, cards: document.querySelectorAll('[data-ds-check="listing-card"], .mds-listing-card').length };
    };
    await mount(initialState());
    const normal = await market();
    cleanup();
    window.localStorage.clear();
    await mount(run(initialState(), enter('none')), 'مالك بلا مشروع');
    const none = await market();
    expect(none.sections).toEqual(normal.sections);
    expect(none.sections.length).toBeGreaterThan(0);
    expect(none.first).toBe(true);
    expect(document.querySelector('.mds-empty-state--art')).toBeNull();
  });

  it('R01 — الطلبات قبل أول طلب: شريط أسبوع بلا نقاط وبطاقة «كل طلب يظهر في يومه» وزرها يفتح نموذج الطلب، وبعد أول طلب التقويم كما كان', async () => {
    await mount(EMPTY());
    await goTab('الطلبات');
    const strip = document.querySelector('.mds-week-strip');
    expect(strip).toBeTruthy();
    expect(strip!.querySelectorAll('[role="radio"]').length).toBe(7);
    expect(strip!.querySelector('.mds-week-strip-day--selected')?.textContent).toContain('27');
    expect(screen.getByRole('heading', { name: 'كل طلب يظهر في يومه' })).toBeTruthy();
    expect(screen.getByText('سجّل أول طلب، ويذكّرك مايكرو بموعده.')).toBeTruthy();
    expect(document.querySelector('[data-ds-check="month-grid-tile"]')).toBeNull();
    expect(document.querySelector('.sim-ordcal-tools')).toBeNull();
    await press(screen.getByRole('button', { name: 'سجّل أول طلب' }));
    expect(screen.getByText('أضف بنداً واحداً على الأقل.')).toBeTruthy();
    cleanup();
    window.localStorage.clear();
    await mount(order());
    await goTab('الطلبات');
    expect(document.querySelector('[data-ds-check="month-grid-tile"]')).toBeTruthy();
    expect(screen.queryByText('كل طلب يظهر في يومه')).toBeNull();
    // الطلب غداً 9:00 ص: عدّاده في عنوان يومه حين يُختار (اليوم بلا طلبات).
    expect(document.querySelector('.sim-ordcal-hd')?.textContent).toContain('لا طلبات');
  });

  it('T01 — التوصيل قبل أول حجز: بطاقة «سائقون من كل المحافظات» بلا مربعين وزرها يفتح دليل السائقين؛ وبعد أول حجز «حجوزاتي» كما كانت', async () => {
    await mount(EMPTY());
    await goTab('التوصيل');
    expect(screen.getByRole('heading', { name: 'سائقون من كل المحافظات' })).toBeTruthy();
    expect(screen.getByText('تختار السائق، وتتفق معه على السعر، وتتابع الغرض حتى يصل.')).toBeTruthy();
    expect(document.querySelector('.sim-delivery-tiles')).toBeNull();
    expect(document.querySelector('[data-section-kind="upcoming"]')).toBeNull();
    await press(screen.getByRole('button', { name: 'احجز توصيلاً' }));
    expect(document.querySelector('[data-sim-screen-body="driverDirectory"]')).toBeTruthy();
    cleanup();
    window.localStorage.clear();
    await mount({ ...sale(), bookings: [initialState().bookings[0]!] });
    await goTab('التوصيل');
    expect(screen.queryByText('سائقون من كل المحافظات')).toBeNull();
    expect(document.querySelector('.sim-delivery-tiles')).toBeTruthy();
  });

  it('السيناريو العادي كما كان: لا بطاقة فارغة في الأربعة ولا شريط أسبوع في الطلبات', async () => {
    await mount(initialState());
    expect(document.querySelector('.mds-empty-state--art')).toBeNull();
    await goTab('الطلبات');
    expect(document.querySelector('.mds-empty-state--art, .mds-week-strip')).toBeNull();
    expect(document.querySelector('[data-ds-check="month-grid-tile"]')).toBeTruthy();
    await goTab('التوصيل');
    expect(document.querySelector('.mds-empty-state--art')).toBeNull();
    await goTab('المالية');
    expect(document.querySelector('.mds-empty-state--art')).toBeNull();
  });
});

/* ── MICRO-R8 البند 1 — الدالة الواحدة للمبيعات: البيع المسلَّم يُحسب
   مرة واحدة بسعره كاملاً ولو بقي منه دين، والطلب غير المسلَّم والعربون
   وحده ليسا بيعاً. البطاقة و«أعلى من أمس» والخط الصغير من daySalesOf. */
describe('MICRO-R8 البند 1 — أول بيع يظهر في «مبيعات اليوم» من الدالة الواحدة', () => {
  /** «حفظ وتم التسليم» من نموذج «بيع أو طلب» — فعل واحد يركّب الحفظ
   *  والتحصيل والتسليم (الجولة 3 البند 2). */
  const saveDelivered = (collect: number): SimAction => ({
    type: 'order/saveDelivered',
    input: { customer: 'رنا العبادي', content: 'باشون توت', price: 25000, dueDate: '2026-11-27', time: null, durationMinutes: null },
    ...(collect > 0 ? { collect: { fund: 'cash', amount: collect } } : {}),
  });

  it('بيع مسلَّم مدفوع: يظهر 25.000 مرة واحدة — حركة التحصيل لا تُضاف على التسليم', async () => {
    const s = run(EMPTY(), saveDelivered(25000));
    // القيدان (تحصيل وتسليم) في السجل، والبيع رقم واحد بالسعر كله.
    expect(s.movements.filter((m) => m.op === 'deliver' && m.type === 'in').length).toBe(1);
    expect(s.movements.some((m) => m.op === 'prepayment')).toBe(true);
    await mount(s);
    expect(document.querySelector('.mds-hero-headline-name')?.textContent).toBe('مبيعات اليوم');
    expect(heroValue()).toBe('25.000');
  });

  it('مسلَّم بدين: يُحسب بسعره الكاملاً ولو بقي منه دين (متبقٍ على طلب)', async () => {
    const s = run(EMPTY(), saveDelivered(5000));
    const debt = s.debts.find((d) => d.kind === 'saleRemainder');
    expect(debt?.remaining).toBe(20000);
    await mount(s);
    expect(heroValue()).toBe('25.000');
  });

  it('طلب لغد (بلا تسليم): ليس بيعاً — لا بطاقة ولا رقم ولا «أعلى من أمس»', async () => {
    const s = run(EMPTY(), { type: 'order/save', input: { customer: 'رنا العبادي', content: 'باشون توت', price: 25000, dueDate: '2026-11-28', time: '09:00', durationMinutes: null } });
    await mount(s);
    expect(document.querySelector('.mds-hero-headline-name')).toBeNull();
    expect(screen.queryByText('مبيعات اليوم')).toBeNull();
  });

  it('إلغاء بيع بدفعة محتفَظ بها: ليس بيعاً — لا بطاقة، والعربون المحتفَظ ليس في المبيعات', async () => {
    const saved = run(EMPTY(), { type: 'order/save', input: { customer: 'رنا العبادي', content: 'باشون توت', price: 25000, dueDate: '2026-11-28', time: null, durationMinutes: null } });
    const withDeposit = run(saved, { type: 'movement/save', input: { type: 'in', op: 'prepayment', fund: 'cash', amount: 12000, party: 'رنا العبادي', note: 'دفعة مقدمة', linkedOrderId: saved.orders[saved.orders.length - 1]!.id } });
    const cancelled = run(withDeposit, { type: 'order/cancelSale', id: withDeposit.orders[withDeposit.orders.length - 1]!.id, kept: 12000, refund: { mode: 'later' } });
    expect(cancelled.movements.some((m) => m.op === 'cancelSale' && m.type === 'in')).toBe(true);
    // المبيعات من الدالة الواحدة: لا بيع هنا — والعربون المحتفَظ إيراد
    // في صافي المبيعات وحده (أرقام مشروعك).
    const { periodFigures, periodRange } = await import('../../indicators');
    const f = periodFigures({ movements: cancelled.movements, debts: cancelled.debts, orders: cancelled.orders, funds: FUNDS, today: '2026-11-27' }, periodRange('month', '2026-11-27', '2026-11-01'), { unknownOpening: false });
    expect(f.sales).toBe(0);
    expect(f.keptPrepayments).toBe(12000);
    expect(f.netSales).toBe(12000);
    await mount(cancelled);
    expect(document.querySelector('.mds-hero-headline-name')).toBeNull();
  });

  it('مرتجع على مُسلَّم: البيع يبقى مرة واحدة بسعره (المرتجع في «المرجّع والخصم» لا في البطاقة)', async () => {
    const s = run(EMPTY(), saveDelivered(25000));
    const id = s.orders[s.orders.length - 1]!.id;
    const returned = run(s, { type: 'order/return', id, amount: 10000, refund: { mode: 'later' } });
    expect(returned.movements.some((m) => m.op === 'return' && m.type === 'out' && m.fund === undefined)).toBe(true);
    await mount(returned);
    expect(heroValue()).toBe('25.000');
    const { periodFigures, periodRange } = await import('../../indicators');
    const f = periodFigures({ movements: returned.movements, debts: returned.debts, orders: returned.orders, funds: FUNDS, today: '2026-11-27' }, periodRange('month', '2026-11-27', '2026-11-01'), { unknownOpening: false });
    expect(f.sales).toBe(25000);
    expect(f.returnsAndDiscounts).toBe(-10000);
    expect(f.netSales).toBe(15000);
  });
});

/* ── MICRO-R8 البند 4 وDIAGNOSIS 259 ──────────────────────────────── */
describe('MICRO-R8 البند 4 — رصيد معروف في صندوق واحد فقط، وDIAGNOSIS 259', () => {
  /** كتب الكاش (صفر) وترك الحساب فارغاً: صندوق معروف واحد. */
  const oneFund = () =>
    run(run(EMPTY(), { type: 'project/opening', cash: 0, account: null }), { type: 'ui/openingCard', open: false });

  it('المالية بصندوق معروف واحد: رقم الصندوق يظهر والمجموع «—» ومعه «اكتب كم معك»', async () => {
    const s = oneFund();
    expect(s.openingState).toBe('written');
    expect(s.openingUnknown).toEqual(['account']);
    await mount(s);
    await goTab('المالية');
    expect(document.querySelector('.mds-hero-headline-name')?.textContent).toBe('رصيدك');
    expect(heroValue()).toBe('—');
    expect(document.querySelector('.mds-hero-unit')).toBeNull();
    expect(document.querySelector('.mds-hero-source')?.textContent).toContain('اكتب كم معك');
    const amounts = [...document.querySelectorAll('#finance-funds .mds-object-row-value')].map((e) => e.textContent?.replace(/\s/g, ''));
    expect(amounts[0]).toContain('0.000');
    expect(amounts[1]).toBe('—');
  });

  it('مواعيد الدفع بصندوق معروف واحد: «عليك حتى …» وحده بلا «رصيدك» وبلا «يبقى بعدها»', async () => {
    const s = run(oneFund(), {
      type: 'paymentSchedule/add',
      input: { id: 'م1', name: 'الإيجار', amount: 60000, firstDueOn: '2026-11-30', repeat: 'none', category: 'rent', stoppedOn: null, source: 'user' },
    });
    await mount(s);
    const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'المالية')!;
    await press(tab);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 650));
    });
    await press(screen.getByRole('button', { name: 'مواعيد الدفع' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 650));
    });
    expect(document.querySelector('[data-sim-screen-body="paymentSchedules"]')).toBeTruthy();
    const labels = [...document.querySelectorAll('[data-sim-screen-body="paymentSchedules"] .mds-key-value-term')].map((e) => e.textContent?.trim());
    expect(labels).toEqual([expect.stringContaining('عليك حتى')]);
    expect(labels?.some((l) => l === 'رصيدك')).toBe(false);
    expect(labels?.some((l) => l === 'يبقى بعدها' || l === 'ينقصك')).toBe(false);
  });

  it('DIAGNOSIS 259 — شاشة البداية داخل «مشروعي الآن»: الاسم h2، و«اكتبه» يفتح «كم معك الآن؟» في «المالية» لا الطلبات', async () => {
    await mount(EMPTY());
    expect(document.querySelector('.sim-first .sim-start-title')?.tagName).toBe('H2');
    await press(screen.getByRole('button', { name: 'اكتبه' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 700));
    });
    expect(screen.getByRole('heading', { name: 'كم معك الآن؟' })).toBeTruthy();
  });
});
