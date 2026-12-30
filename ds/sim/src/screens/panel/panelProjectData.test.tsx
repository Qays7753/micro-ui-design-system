/**
 * panelProjectData.test.tsx — الجولة 4 (الأول) البندان 2 و3 وقسم
 * الأجهزة من البند 4: «نزّل نسخة من بيانات مشروعك» آخر بنود
 * «إعدادات المشروع» (K08) بحالاته الثلاث (يجهّر/يجهّز، ونجح، وفشل مع
 * «حاول مرة ثانية»)، وورقة «ابدأ من جديد» بترتيب خطواتها (ما يُمسح
 * وما يبقى، ثم تنزيل النسخة إلزامي، ثم كتابة «ابدأ من جديد» حرفياً،
 * ثم زر المسح معطلاً وسببه ظاهر حتى إكمالها)، وقسم الأجهزة في K06
 * (MICRO-R8 §5: D01–D12 — قسم هذا الهاتف وخروجه، وأجهزة أخرى بأسمائها
 * أو «هاتف آخر» بتاريخ الدخول، والتحميل والفشل والتأكيدات والإشعار) —
 * وفعل project/wipe يمسح
 * المشروع المفتوح وحده: المشاريع الأخرى والحساب لا يتغيران، وفشل أي
 * خطوة لا يمسح شيئاً.
 */
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useEffect } from 'react';
import { SimProvider, useSim, useSimDispatch } from '../../state/store';
import { PanelScreen } from './PanelScreens';
import { DownloadDataRow, projectDataFile, StartFreshSheet } from './ProjectDataSheets';
import { initialState } from '../../state/initial';
import { projectView } from '../parts';
import type { SimAction, SimState } from '../../state/types';

beforeEach(() => {
  window.localStorage.clear();
  vi.useFakeTimers({ shouldAdvanceTime: true });
  /* تنزيل المتصفح في jsdom: createObjectURL غير موجود — يُستبدل
     بجاسوس يلتقط البلوب ليُقرأ الملف المنزّل نفسه. */
  (URL as unknown as Record<string, unknown>).createObjectURL = createObjectURLSpy;
  (URL as unknown as Record<string, unknown>).revokeObjectURL = vi.fn();
});
afterEach(() => {
  vi.useRealTimers();
  cleanup();
  createObjectURLSpy.mockClear();
});
afterEach(() => vi.clearAllMocks());

const createObjectURLSpy = vi.fn((_blob: Blob) => 'blob:micro-test');
const anchorClickSpy = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});

/** قراءة المخزن والإرسال من داخل الشجرة (نمط voice.test). */
let probe: SimState | null = null;
let dispatchRef: ((action: SimAction) => void) | null = null;
function Probe() {
  const sim = useSim();
  const dispatch = useSimDispatch();
  useEffect(() => {
    probe = sim;
    dispatchRef = dispatch;
  });
  return null;
}

/** التركيب بأفعال تُرسل عند الفتح (توليد الدور أو المفاتيح) — المرسِل
 *  نفسه داخل الProvider. */
function Harness({
  actions = [],
  children,
}: {
  actions?: SimAction[];
  children: React.ReactNode;
}) {
  return (
    <SimProvider>
      <Inner actions={actions}>{children}</Inner>
    </SimProvider>
  );
}
function Inner({ actions, children }: { actions: SimAction[]; children: React.ReactNode }) {
  const dispatch = useSimDispatch();
  useEffect(() => {
    for (const a of actions) dispatch(a);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <Probe />
      {children}
    </>
  );
}

const COUNTS = (s: SimState) => ({
  ordersYasmine: s.orders.filter((o) => o.project === 'yasmine').length,
  ordersReef: s.orders.filter((o) => o.project === 'reef').length,
  movements: s.movements.length,
  debts: s.debts.length,
});

/* ── البند 2: النسخة ملف حقيقي من المشروع المفتوح وحده ───────────── */

describe('البند 2 — نسخة بيانات المشروع (projectDataFile)', () => {
  it('ياسمين: ملف JSON ببياناته وحده — طلباته وحركاته وديونه وتوصيلاته واسمه', () => {
    const s = initialState();
    const { filename, json } = projectDataFile(s);
    const data = JSON.parse(json) as {
      project: { name: string };
      counts: Record<string, number>;
      orders: Array<{ project: string }>;
    };
    expect(filename).toBe('micro-yasmine-data-2026-11-27.json');
    expect(data.project.name).toBe('Zman Greens');
    expect(data.counts.orders).toBe(COUNTS(s).ordersYasmine);
    expect(data.counts.movements).toBe(COUNTS(s).movements);
    expect(data.counts.debts).toBe(COUNTS(s).debts);
    expect(data.counts.deliveries).toBe(s.deliveries.length);
    expect(data.orders.length).toBeGreaterThan(0);
    expect(data.orders.every((o) => o.project === 'yasmine')).toBe(true);
  });

  it('الريف: نسخته وحده — طلباته الاثنان وحركاته الثلاثة وبلا ديون غيره', () => {
    const s = { ...initialState(), project: 'reef' as const };
    const data = JSON.parse(projectDataFile(s).json) as {
      project: { name: string };
      counts: Record<string, number>;
    };
    expect(data.project.name).toBe('حلويات بيت الريف');
    expect(data.counts.orders).toBe(2);
    expect(data.counts.movements).toBe(3);
    expect(data.counts.debts).toBe(0);
    expect(data.counts.deliveries).toBe(0);
  });
});

describe('البند 2 — صف التنزيل في K08 بحالاته الثلاث', () => {
  it('يجهّز ثم فشل بلا اتصال مع «حاول مرة ثانية»، ثم نجح بعد المحاولة بملف يُقرأ', async () => {
    render(
      <Harness actions={[{ type: 'toggles/set', patch: { offline: true } }]}>
        <DownloadDataRow />
      </Harness>,
    );
    /* الخمول: العنوان والملاحظة الدائمة، وبلا زر استيراد. */
    expect(screen.getByText('نزّل نسخة من بيانات مشروعك')).toBeTruthy();
    expect(screen.getByText('للاحتفاظ فقط. لا يمكن استعادتها داخل مايكرو حالياً.')).toBeTruthy();
    expect(screen.queryByText(/استيراد/)).toBeNull();
    /* يجهّز: الضغط ثم سطر التجهيز. */
    await act(async () => {
      fireEvent.click(document.querySelector('button.sim-ppage-dl') as HTMLElement);
    });
    expect(screen.getByText('يجهّز النسخة…')).toBeTruthy();
    /* فشل بلا اتصال: السطر و«حاول مرة ثانية» زر حقيقي. */
    await act(async () => {
      vi.advanceTimersByTime(700);
    });
    expect(screen.getByText('لم يُنزَّل الملف.')).toBeTruthy();
    const retry = screen.getByText('حاول مرة ثانية');
    expect(retry.tagName).toBe('BUTTON');
    /* رجوع الاتصال ثم المحاولة: نجح — والملف المنزّل نفسه يُقرأ. */
    await act(async () => {
      dispatchRef?.({ type: 'toggles/set', patch: { offline: false } });
    });
    await act(async () => {
      fireEvent.click(retry);
    });
    expect(screen.getByText('يجهّز النسخة…')).toBeTruthy();
    await act(async () => {
      vi.advanceTimersByTime(700);
    });
    expect(screen.getByText('نجح — نُزّلت النسخة إلى جهازك.')).toBeTruthy();
    expect(createObjectURLSpy).toHaveBeenCalled();
    const blob = createObjectURLSpy.mock.calls[0]![0] as Blob;
    const text = await act(async () => blob.text());
    const data = JSON.parse(text as unknown as string) as { project: { name: string } };
    expect(data.project.name).toBe('Zman Greens');
    expect(anchorClickSpy).toHaveBeenCalled();
  });
});

/* ── البند 3: ورقة «ابدأ من جديد» ─────────────────────────────── */

describe('البند 3 — ورقة «ابدأ من جديد» بترتيب خطواتها', () => {
  const open = (actions: SimAction[] = [], onDismiss = () => {}) =>
    render(
      <Harness actions={actions}>
        <StartFreshSheet onDismiss={onDismiss} />
      </Harness>,
    );

  it('ما يُمسح وما يبقى أولاً، وزر المسح معطّل وسببه ظاهر قبل كل خطوة', async () => {
    open();
    expect(screen.getByText('يُمسح')).toBeTruthy();
    expect(screen.getByText('يبقى')).toBeTruthy();
    expect(screen.getByText(/امسح بيانات المشروع/)).toBeTruthy();
    /* قبل التنزيل: التعطيل بسبب التنزيل الإلزامي. */
    const erase = screen.getByText('امسح بيانات المشروع').closest('button') as HTMLButtonElement;
    expect(erase.disabled).toBe(true);
    expect(screen.getByText('نزّل نسخة بيانات المشروع أولاً — الخطوة إلزامية.')).toBeTruthy();
    /* كتابة خاطئة: السبب نفسه (الترتيب: التنزيل أولاً). */
    await act(async () => {
      fireEvent.change(screen.getByRole('textbox'), { target: { value: 'ابدأ' } });
    });
    expect(erase.disabled).toBe(true);
    /* التنزيل ينجح: السبب يصير الكتابة الحرفية. */
    await act(async () => {
      fireEvent.click(screen.getByText('نزّل نسخة بيانات المشروع'));
    });
    await act(async () => {
      vi.advanceTimersByTime(700);
    });
    expect(screen.getByText('نجح — النسخة في جهازك.')).toBeTruthy();
    expect(erase.disabled).toBe(true);
    expect(screen.getByText('اكتب «ابدأ من جديد» في الحقل للتأكيد.')).toBeTruthy();
    /* الكتابة الحرفية: يُفعَّل الزر وبلا سبب. */
    await act(async () => {
      fireEvent.change(screen.getByRole('textbox'), { target: { value: 'ابدأ من جديد' } });
    });
    expect(erase.disabled).toBe(false);
    expect(screen.queryByText('اكتب «ابدأ من جديد» في الحقل للتأكيد.')).toBeNull();
  });

  it('فشل كل خطوة يوقف العملية ولا يمسح شيئاً: تنزيل فاشل، ومسح فاشل بمفتاح خطأ الحفظ', async () => {
    open([{ type: 'toggles/set', patch: { saveError: true } }]);
    const before = COUNTS(probe!);
    /* تنزيل إلزامي ينجح (بلا اتصال مقفل، خطأ الحفظ لا يمنع القراءة). */
    await act(async () => {
      fireEvent.click(screen.getByText('نزّل نسخة بيانات المشروع'));
    });
    await act(async () => {
      vi.advanceTimersByTime(700);
    });
    await act(async () => {
      fireEvent.change(screen.getByRole('textbox'), { target: { value: 'ابدأ من جديد' } });
    });
    /* المسح يفشل بمفتاح خطأ الحفظ: لا يُمسح شيء و«حاول مرة ثانية» بيده. */
    await act(async () => {
      fireEvent.click(screen.getByText('امسح بيانات المشروع'));
    });
    await act(async () => {
      vi.advanceTimersByTime(700);
    });
    expect(screen.getByText('لم يُمسح شيء — حاول مرة ثانية')).toBeTruthy();
    expect(COUNTS(probe!)).toEqual(before);
    /* وفشل المسح نفسه مرة ثانية (بلا اتصال هذه المرة) لا يمسح شيئاً
       أيضاً — السبب الظاهر يبقى بيد المحاولة. */
    await act(async () => {
      dispatchRef?.({ type: 'toggles/set', patch: { saveError: false, offline: true } });
      fireEvent.click(screen.getByText('لم يُمسح شيء — حاول مرة ثانية'));
    });
    await act(async () => {
      vi.advanceTimersByTime(700);
    });
    expect(screen.getByText('لم يُمسح شيء — حاول مرة ثانية')).toBeTruthy();
    expect(COUNTS(probe!)).toEqual(before);
  });

  it('النجاح يمسح المشروع المفتوح وحده: ياسمين صفر والريف كما هو وتُغلق الورقة بعد ✓', async () => {
    const onDismiss = vi.fn();
    open([], onDismiss);
    const before = COUNTS(probe!);
    expect(before.ordersReef).toBe(2);
    await act(async () => {
      fireEvent.click(screen.getByText('نزّل نسخة بيانات المشروع'));
    });
    await act(async () => {
      vi.advanceTimersByTime(700);
    });
    await act(async () => {
      fireEvent.change(screen.getByRole('textbox'), { target: { value: 'ابدأ من جديد' } });
    });
    await act(async () => {
      fireEvent.click(screen.getByText('امسح بيانات المشروع'));
    });
    await act(async () => {
      vi.advanceTimersByTime(800);
    });
    /* المشروع المفتوح (ياسمين) مُسح بياناته، والآخر كما هو. */
    expect(COUNTS(probe!)).toEqual({
      ordersYasmine: 0,
      ordersReef: before.ordersReef,
      movements: 0,
      debts: 0,
    });
    expect((probe as SimState & { wipedProjects?: string[] }).wipedProjects).toContain('yasmine');
    /* ✓ ثم تُغلق (P14 — زر المكتبة يعلن اكتماله بعد check-draw + hold). */
    await act(async () => {
      vi.advanceTimersByTime(900);
    });
    expect(onDismiss).toHaveBeenCalled();
  });

  it('مسح الريف وحده: طلباته تُمسح وحركاته الثابتة تعرض فارغة، وياسمين كما هو', async () => {
    open([{ type: 'project/switch', project: 'reef' }]);
    const before = COUNTS(probe!);
    await act(async () => {
      fireEvent.click(screen.getByText('نزّل نسخة بيانات المشروع'));
    });
    await act(async () => {
      vi.advanceTimersByTime(700);
    });
    await act(async () => {
      fireEvent.change(screen.getByRole('textbox'), { target: { value: 'ابدأ من جديد' } });
    });
    await act(async () => {
      fireEvent.click(screen.getByText('امسح بيانات المشروع'));
    });
    await act(async () => {
      vi.advanceTimersByTime(800);
    });
    expect(COUNTS(probe!)).toEqual({
      ordersYasmine: before.ordersYasmine,
      ordersReef: 0,
      movements: before.movements,
      debts: before.debts,
    });
    /* projectView للريف الممسوح: حركاته الثابتة تعرض فارغة. */
    expect(projectView(probe!).movements).toHaveLength(0);
  });
});

/* ── MICRO-R8 §5: أجهزة الدخول في «الدخول والأمان» (D01–D12) ───── */

/** لمسة على مكوّن usePress: pointerDown/Up/click على الزر الأقرب. */
async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  fireEvent.click(target);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
}

describe('MICRO-R8 §5 — الأجهزة في «الدخول والأمان»', () => {
  const open = (id = 'k06', actions: SimAction[] = []) =>
    render(
      <Harness actions={actions}>
        <PanelScreen id={id} />
      </Harness>,
    );
  const settle = async () => {
    await act(async () => {
      vi.advanceTimersByTime(700);
    });
  };

  it('D01: هذا الهاتف وحده في قسم ومعه خروجه، والآخرون بأسمائهم و«أخرجه» وصف الكل وتحته الجملة', async () => {
    open();
    await settle();
    expect(screen.getByText('أنت هنا الآن')).toBeTruthy();
    expect(screen.getByText('هذا الهاتف')).toBeTruthy();
    expect(screen.getByText('Samsung S25')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'سجّل الخروج من هذا الهاتف' })).toBeTruthy();
    expect(screen.getByText('أجهزة أخرى')).toBeTruthy();
    expect(screen.getByText('آيفون مها')).toBeTruthy();
    expect(screen.getByText('آخر استعمال أمس')).toBeTruthy();
    expect(screen.getByText('هاتف المتجر القديم')).toBeTruthy();
    expect(screen.getByText('آخر استعمال قبل أسبوعين')).toBeTruthy();
    expect(screen.getAllByRole('button', { name: 'أخرجه' })).toHaveLength(2);
    expect(screen.getByRole('button', { name: 'أخرج الأجهزة الأخرى كلها' })).toBeTruthy();
    expect(screen.getByText('أنت تبقى داخلاً على هذا الهاتف.')).toBeTruthy();
    /* صف «سجّل الخروج» القديم حُذف من بطاقة الحساب حتى لا يتكرر، ولا
       مدينة ولا «هاتفك الحالي» ولا «هذا الجهاز». */
    expect(screen.queryByText('سجّل الخروج')).toBeNull();
    expect(screen.queryByText(/هاتفك الحالي|هذا الجهاز|عمّان/)).toBeNull();
    /* بطاقة الحساب كما هي (ما لا يُلمس) و«احذف الحساب» تحتها. */
    expect(screen.getByText('حساب Google')).toBeTruthy();
    expect(screen.getByText('مرتبط')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'بدّل الحساب' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'احذف الحساب' })).toBeTruthy();
  });

  it('D02: حين لا يُعرف الاسم — «هاتف آخر» مع تاريخ الدخول، وهذا الهاتف بلا سطر ثانٍ، ولا مدينة', async () => {
    open('k06-unknown');
    await settle();
    expect(screen.getAllByText('هاتف آخر')).toHaveLength(2);
    /* أرقام التاريخ معزولة (bdi من IsolatedText) فالنص يُقرأ كاملاً من
       السطر نفسه لا من عقدته المباشرة. */
    const captions = () => [...document.querySelectorAll('.mds-object-row-caption')].map((c) => c.textContent);
    expect(captions()).toContain('آخر استعمال أمس، ودخل في 03/11/2026');
    expect(captions()).toContain('آخر استعمال قبل أسبوعين، ودخل في 20/06/2026');
    expect(screen.queryByText('Samsung S25')).toBeNull();
    expect(screen.queryByText(/عمّان/)).toBeNull();
  });

  it('D02 (مكمّل): مع الاسم المعروف لا تاريخ دخول', async () => {
    open();
    await settle();
    expect(screen.queryByText(/دخل في/)).toBeNull();
    expect(screen.queryByText('هاتف آخر')).toBeNull();
  });

  it('D03: هذا الهاتف وحده — «لا يوجد جهاز آخر» بلا «أخرجه» ولا صف للكل ولا جملة', async () => {
    open('k06-alone');
    await settle();
    expect(screen.getByText('لا يوجد جهاز آخر داخل بحسابك.')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'أخرجه' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'أخرج الأجهزة الأخرى كلها' })).toBeNull();
    expect(screen.queryByText('أنت تبقى داخلاً على هذا الهاتف.')).toBeNull();
    expect(screen.getByText('هذا الهاتف')).toBeTruthy();
  });

  it('D04: التحميل هيكلان داخل سطح aria-busy، وقسم هذا الهاتف كامل قبله', async () => {
    open();
    const busy = document.querySelector('[aria-busy="true"]');
    expect(busy).toBeTruthy();
    expect(busy!.querySelectorAll('[data-ds-check="skeleton"]')).toHaveLength(2);
    expect(screen.getByText('هذا الهاتف')).toBeTruthy();
    expect(screen.queryByText('آيفون مها')).toBeNull();
    await settle();
    expect(document.querySelector('[aria-busy="true"]')).toBeNull();
    expect(screen.getByText('آيفون مها')).toBeTruthy();
  });

  it('D05: تعذّر الجلب بلا اتصال مع «أعد المحاولة»، والمحاولة بعد رجوع الاتصال تجلب القائمة', async () => {
    open('k06', [{ type: 'toggles/set', patch: { offline: true } }]);
    await settle();
    const error = document.querySelector('[data-ds-check="error-state"]');
    expect(error).toBeTruthy();
    expect(error!.getAttribute('role')).toBe('status');
    expect(screen.getByText('تعذّر جلب الأجهزة.')).toBeTruthy();
    const retry = screen.getByRole('button', { name: 'أعد المحاولة' });
    expect(retry.tagName).toBe('BUTTON');
    expect(screen.queryByText('لا يوجد اتصال الآن.')).toBeNull();
    await act(async () => {
      dispatchRef?.({ type: 'toggles/set', patch: { offline: false } });
    });
    await press(retry);
    expect(document.querySelector('[aria-busy="true"]')).toBeTruthy();
    await settle();
    expect(screen.getByText('آيفون مها')).toBeTruthy();
    expect(screen.queryByText('تعذّر جلب الأجهزة.')).toBeNull();
  });

  it('D06: «أخرجه» بتأكيد واحد — «رجوع» يغلق بلا تغيير، والتأكيد يخرج الجهاز ويبقي الباقي', async () => {
    open();
    await settle();
    await press(screen.getAllByRole('button', { name: 'أخرجه' })[0]!);
    const dialog = screen.getByRole('alertdialog', { name: 'تُخرج «آيفون مها»؟' });
    expect(within(dialog).getByText('من يستعمله يحتاج إلى الدخول بحساب Google من جديد.')).toBeTruthy();
    expect(within(dialog).getByRole('button', { name: 'رجوع' })).toBeTruthy();
    expect(within(dialog).getByRole('button', { name: 'أخرجه' })).toBeTruthy();
    await press(within(dialog).getByRole('button', { name: 'رجوع' }));
    await act(async () => {
      vi.advanceTimersByTime(400);
    });
    expect(screen.queryByRole('alertdialog')).toBeNull();
    expect(screen.getByText('آيفون مها')).toBeTruthy();
    /* التأكيد: الجهاز يختفي والآخر يبقى — ومع جهاز واحد يكفي «أخرجه». */
    await press(screen.getAllByRole('button', { name: 'أخرجه' })[0]!);
    await press(within(screen.getByRole('alertdialog')).getByRole('button', { name: 'أخرجه' }));
    await act(async () => {
      vi.advanceTimersByTime(400);
    });
    expect(screen.queryByText('آيفون مها')).toBeNull();
    expect(screen.getByText('هاتف المتجر القديم')).toBeTruthy();
    expect(screen.getAllByRole('button', { name: 'أخرجه' })).toHaveLength(1);
    expect(screen.queryByRole('button', { name: 'أخرج الأجهزة الأخرى كلها' })).toBeNull();
    expect(screen.getByText('هذا الهاتف')).toBeTruthy();
    /* ما بقيت غيرها: لا إشعار. */
    expect(screen.queryByText('خرجت الأجهزة الأخرى.')).toBeNull();
  });

  it('D07: «أخرج الأجهزة الأخرى كلها» بتأكيد — «رجوع» يغلق، والتأكيد يخرج الاثنين وهذا الهاتف يبقى (D08)', async () => {
    open();
    await settle();
    await press(screen.getByRole('button', { name: 'أخرج الأجهزة الأخرى كلها' }));
    const dialog = screen.getByRole('alertdialog', { name: 'تُخرج جهازين؟' });
    expect(within(dialog).getByText('أنت تبقى داخلاً على هذا الهاتف.')).toBeTruthy();
    expect(within(dialog).getByRole('button', { name: 'رجوع' })).toBeTruthy();
    expect(within(dialog).getByRole('button', { name: 'أخرج الجهازين' })).toBeTruthy();
    await press(within(dialog).getByRole('button', { name: 'رجوع' }));
    await act(async () => {
      vi.advanceTimersByTime(400);
    });
    expect(screen.queryByRole('alertdialog')).toBeNull();
    expect(screen.getByText('آيفون مها')).toBeTruthy();
    /* التأكيد: الإشعار تحت العنوان، والقائمة فارغة، وهذا الهاتف باقٍ —
       لا عودة إلى شاشة الأدوار (الصفحة كما هي). */
    await press(screen.getByRole('button', { name: 'أخرج الأجهزة الأخرى كلها' }));
    await press(within(screen.getByRole('alertdialog')).getByRole('button', { name: 'أخرج الجهازين' }));
    await act(async () => {
      vi.advanceTimersByTime(400);
    });
    const banner = screen.getByText('خرجت الأجهزة الأخرى.');
    expect(banner.closest('[role="status"]')).toBeTruthy();
    expect(banner.closest('.mds-inline-banner--done')).toBeTruthy();
    expect(document.querySelector('.sim-ppage-title')!.textContent).toBe('الدخول والأمان');
    expect(screen.getByText('هذا الهاتف')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'سجّل الخروج من هذا الهاتف' })).toBeTruthy();
    expect(screen.getByText('لا يوجد جهاز آخر داخل بحسابك.')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'أخرجه' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'أخرج الأجهزة الأخرى كلها' })).toBeNull();
    expect(screen.queryByText('أنت تبقى داخلاً على هذا الهاتف.')).toBeNull();
  });

  it('D09: فشل الإخراج (خطأ الحفظ) — «لم يخرج «آيفون مها». أعد المحاولة.» والقائمة كما كانت', async () => {
    open('k06', [{ type: 'toggles/set', patch: { saveError: true } }]);
    await settle();
    await press(screen.getAllByRole('button', { name: 'أخرجه' })[0]!);
    await press(within(screen.getByRole('alertdialog')).getByRole('button', { name: 'أخرجه' }));
    await act(async () => {
      vi.advanceTimersByTime(400);
    });
    const banner = screen.getByText('لم يخرج «آيفون مها». أعد المحاولة.');
    expect(banner.closest('.mds-inline-banner--problem')).toBeTruthy();
    expect(banner.closest('[role="status"]')).toBeTruthy();
    expect(screen.getByText('آيفون مها')).toBeTruthy();
    expect(screen.getByText('هاتف المتجر القديم')).toBeTruthy();
    expect(screen.getAllByRole('button', { name: 'أخرجه' })).toHaveLength(2);
    /* وفشل الكل كذلك: لا يُخرج شيء. */
    await press(screen.getByRole('button', { name: 'أخرج الأجهزة الأخرى كلها' }));
    await press(within(screen.getByRole('alertdialog')).getByRole('button', { name: 'أخرج الجهازين' }));
    await act(async () => {
      vi.advanceTimersByTime(400);
    });
    expect(screen.getByText('لم تخرج الأجهزة الأخرى. أعد المحاولة.')).toBeTruthy();
    expect(screen.getByText('آيفون مها')).toBeTruthy();
  });

  it('D10: أسماء طويلة — سطر هذا الهاتف واحداً، والآخر بلا صف للكل ومعه الجملة', async () => {
    open('k06-long');
    await settle();
    expect(screen.getByText('Samsung Galaxy S25 Ultra 5G Dual SIM')).toBeTruthy();
    expect(screen.getByText('هاتف المتجر القديم عند باب المستودع')).toBeTruthy();
    expect(screen.getAllByRole('button', { name: 'أخرجه' })).toHaveLength(1);
    expect(screen.queryByRole('button', { name: 'أخرج الأجهزة الأخرى كلها' })).toBeNull();
    expect(screen.getByText('أنت تبقى داخلاً على هذا الهاتف.')).toBeTruthy();
  });

  it('آخر جهاز يخرج بـ«أخرجه»: الإشعار «خرجت الأجهزة الأخرى.» يظهر حين تفرغ القائمة', async () => {
    open();
    await settle();
    for (let i = 0; i < 2; i += 1) {
      await press(screen.getAllByRole('button', { name: 'أخرجه' })[0]!);
      await press(within(screen.getByRole('alertdialog')).getByRole('button', { name: 'أخرجه' }));
      await act(async () => {
        vi.advanceTimersByTime(400);
      });
    }
    expect(screen.getByText('خرجت الأجهزة الأخرى.')).toBeTruthy();
    expect(screen.getByText('لا يوجد جهاز آخر داخل بحسابك.')).toBeTruthy();
  });
});
