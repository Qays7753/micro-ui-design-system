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
import { DownloadDataRow, projectDataFile, wipeCounts, WipeProjectSheet, type WipeSheetVariant } from './ProjectDataSheets';
import { initialState } from '../../state/initial';
import { projectView } from '../parts';
import { projectStage } from '../../state/projectStage';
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
    expect(screen.getByText(/يجهّز النسخة…/)).toBeTruthy();
    /* فشل بلا اتصال: السطر و«حاول مرة ثانية» زر حقيقي. */
    await act(async () => {
      vi.advanceTimersByTime(700);
    });
    expect(screen.getByText(/لم يُنزَّل الملف./)).toBeTruthy();
    const retry = screen.getByRole('button', { name: 'حاول مرة ثانية' });
    expect(retry.tagName).toBe('BUTTON');
    /* رجوع الاتصال ثم المحاولة: نجح — والملف المنزّل نفسه يُقرأ. */
    await act(async () => {
      dispatchRef?.({ type: 'toggles/set', patch: { offline: false } });
    });
    await act(async () => {
      fireEvent.click(retry);
    });
    expect(screen.getByText(/يجهّز النسخة…/)).toBeTruthy();
    await act(async () => {
      vi.advanceTimersByTime(700);
    });
    expect(screen.getByText(/نجح — نُزّلت النسخة إلى جهازك./)).toBeTruthy();
    expect(createObjectURLSpy).toHaveBeenCalled();
    const blob = createObjectURLSpy.mock.calls[0]![0] as Blob;
    const text = await act(async () => blob.text());
    const data = JSON.parse(text as unknown as string) as { project: { name: string } };
    expect(data.project.name).toBe('Zman Greens');
    expect(anchorClickSpy).toHaveBeenCalled();
  });
});

/* ── MICRO-R8 §5: ورقة «امسح بيانات المشروع» (W02–W14) ───────────── */

describe('MICRO-R8 §5 — ورقة «امسح بيانات المشروع» بثلاث خطوات ثابتة', () => {
  const open = (actions: SimAction[] = [], onWiped = vi.fn(), variant?: WipeSheetVariant) => {
    const onDismiss = vi.fn();
    render(
      <Harness actions={actions}>
        <WipeProjectSheet onDismiss={onDismiss} onWiped={onWiped} variant={variant} />
      </Harness>,
    );
    return { onDismiss, onWiped };
  };
  const settle = async (ms = 700) => {
    await act(async () => {
      vi.advanceTimersByTime(ms);
    });
  };
  /** الوصول إلى الخطوة 3: تنزيل ناجح ثم الاسم و«التالي». */
  const reachStep3 = async (name = 'Zman Greens') => {
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'نزّل النسخة' }));
    });
    await settle();
    await act(async () => {
      fireEvent.change(screen.getByRole('textbox'), { target: { value: name } });
    });
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'التالي' }));
    });
  };

  it('W02: الخطوة 1 مفتوحة وحدها — الأعداد من بيانات المشروع، والزر الأحمر و«التالي» غير موجودين قبل دورهما', () => {
    open();
    expect(screen.getByRole('dialog', { name: 'امسح بيانات المشروع' })).toBeTruthy();
    expect(screen.getByText('سيُمسح من «Zman Greens»')).toBeTruthy();
    /* MICRO-R8/3: الجملة قصرت، وتحتها «يبقى كما هو» دائماً (وبعدد التوصيلات إن وُجدت). */
    expect(screen.getByText('لا يمكن إرجاعها داخل مايكرو.')).toBeTruthy();
    expect(screen.getByText('يبقى كما هو')).toBeTruthy();
    expect(screen.getByText(`توصيلاتك (${probe!.deliveries.length})، وما نشرته في السوق، واسم المشروع، ومشاريعك الأخرى، وحسابك.`)).toBeTruthy();
    /* الأعداد من بيانات المشروع نفسها (projectView) — الرقم وصيغة الاسم. */
    const counts = wipeCounts(probe!);
    expect(counts.length).toBeGreaterThan(0);
    for (const c of counts) {
      expect(screen.getByText(String(c.n))).toBeTruthy();
      expect(screen.getByText(c.word)).toBeTruthy();
    }
    expect(counts.map((c) => c.word)).toEqual(expect.arrayContaining(['طلباً', 'حركة', 'ديون']));
    /* أمر المالك (31/12): المسح لا يشمل التوصيل — التوصيلات لا تُعدّ. */
    expect(counts.map((c) => c.word).some((w) => w.startsWith('توصيل'))).toBe(false);
    /* MICRO-R8/3: التوصيلات ليست في البطاقة الحمراء (سيُمسح) بل في «يبقى كما هو» وحدها. */
    expect((document.querySelector('.sim-wipe-what') as HTMLElement).textContent ?? '').not.toMatch(/^توصيل|توصيلات/);
    expect(screen.getByText(/^توصيلاتك \(/)).toBeTruthy();
    expect(screen.getByRole('list', { name: 'خطوات المسح · 3 خطوات' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'نزّل النسخة' })).toBeTruthy();
    expect(screen.getByText('ملف تحتفظ به. لا يُمسح شيء قبله.')).toBeTruthy();
    /* الزر الأحمر و«التالي» لا يوجدان قبل دورهما — الاسم يظهر مرة (العنوان). */
    expect(screen.queryByRole('button', { name: 'التالي' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'امسح بيانات المشروع' })).toBeNull();
    expect(screen.queryByRole('textbox')).toBeNull();
    expect(document.querySelector('[aria-current="step"]')!.textContent).toContain('نزّل نسخة');
    /* لا زر استيراد، ولا «ابدأ من جديد». */
    expect(screen.queryByText(/استيراد|ابدأ من جديد/)).toBeNull();
  });

  it('W11: ما عدده صفر لا يظهر — العدد وصيغته (3 طلبات، 1 طلب)', () => {
    const base = initialState();
    const onlyOrders = { ...base, movements: [], debts: [], deliveries: [], orders: base.orders.slice(0, 3) };
    expect(wipeCounts(onlyOrders)).toEqual([{ n: 3, word: 'طلبات' }]);
    expect(wipeCounts({ ...onlyOrders, orders: base.orders.slice(0, 1) })).toEqual([{ n: 1, word: 'طلب' }]);
    expect(wipeCounts({ ...onlyOrders, orders: [] })).toEqual([]);
  });

  it('W03/W04: تنزيل يجهّز ثم يفشل بلا اتصال — «لم تُنزَّل النسخة. لم يُمسح شيء.» و«أعد المحاولة»، والخطوة تبقى مفتوحة', async () => {
    open([{ type: 'toggles/set', patch: { offline: true } }]);
    const before = COUNTS(probe!);
    const btn = screen.getByRole('button', { name: 'نزّل النسخة' });
    await act(async () => {
      fireEvent.click(btn);
    });
    expect(btn.getAttribute('aria-busy')).toBe('true');
    expect(COUNTS(probe!)).toEqual(before);
    await settle();
    expect(screen.getByText('لم تُنزَّل النسخة. لم يُمسح شيء.')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'أعد المحاولة' })).toBeTruthy();
    expect(screen.queryByRole('textbox')).toBeNull();
    expect(screen.queryByRole('button', { name: 'امسح بيانات المشروع' })).toBeNull();
    expect(COUNTS(probe!)).toEqual(before);
    /* رجوع الاتصال ثم المحاولة: نجح — وفتحت الخطوة 2. */
    await act(async () => {
      dispatchRef?.({ type: 'toggles/set', patch: { offline: false } });
    });
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'أعد المحاولة' }));
    });
    await settle();
    expect(screen.getByText('النسخة في هاتفك')).toBeTruthy();
    expect(screen.getByText(/اليوم \d{1,2}:\d{2}\s?[صم]/u)).toBeTruthy();
    expect(screen.getByRole('textbox')).toBeTruthy();
  });

  it('W05–W08: بعد التنزيل تفتح الخطوة 2 — «التالي» معطّل حتى يطابق الاسم (بعد قص الفراغ)، ثم الخطوة 3 وزرها الأحمر', async () => {
    open();
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'نزّل النسخة' }));
    });
    await settle();
    expect(createObjectURLSpy).toHaveBeenCalled();
    /* W05: الحقل ب تسمية «اكتب: Zman Greens» و«التالي» معطّل. */
    const field = screen.getByRole('textbox', { name: 'اكتب: Zman Greens' });
    const next = screen.getByRole('button', { name: 'التالي' }) as HTMLButtonElement;
    expect(next.disabled).toBe(true);
    expect(screen.queryByRole('button', { name: 'امسح بيانات المشروع' })).toBeNull();
    /* W06: اسم مختلف — الخطأ والجملة، والزر معطّل. */
    await act(async () => {
      fireEvent.change(field, { target: { value: 'Zman' } });
    });
    expect(screen.getByText('الاسم مختلف. اكتبه كما هو فوق.')).toBeTruthy();
    expect(document.querySelector('.mds-text-field--error')).toBeTruthy();
    expect((screen.getByRole('button', { name: 'التالي' }) as HTMLButtonElement).disabled).toBe(true);
    /* W07: الاسم كما هو فوق مع فراغ من الطرفين (واللصق كالكتابة) — يُفعَّل. */
    await act(async () => {
      fireEvent.change(field, { target: { value: '  Zman Greens  ' } });
    });
    expect(screen.queryByText('الاسم مختلف. اكتبه كما هو فوق.')).toBeNull();
    expect((screen.getByRole('button', { name: 'التالي' }) as HTMLButtonElement).disabled).toBe(false);
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'التالي' }));
    });
    /* W08: الخطوة 2 ✓ «كتبت اسم المشروع»، والخطوة 3 مفتوحة — الجملة والزر الأحمر. */
    expect(screen.getByText('كتبت اسم المشروع')).toBeTruthy();
    expect(screen.getByText('لا يوجد تراجع بعد هذا الزر.')).toBeTruthy();
    const red = screen.getByRole('button', { name: 'امسح بيانات المشروع' });
    /* جولة المكوّنات (البند 3): الزر الأحمر الممتلئ من المكتبة —
       Button variant="danger" tone="filled" (DIAGNOSIS 269) — لا صنف
       شاشة يلوّنه من خارجه. */
    expect(red.classList.contains('mds-button--danger')).toBe(true);
    expect(red.classList.contains('mds-button--tone-filled')).toBe(true);
    expect(red.classList.contains('sim-danger-fill')).toBe(false);
    expect(screen.queryByRole('textbox')).toBeNull();
    expect(document.querySelector('[aria-current="step"]')!.textContent).toContain('امسح');
  });

  it('W10: السيرفر رفض ولم يمسح شيئاً — «لم يُمسح شيء. أعد المحاولة.» والبيانات كما هي، والزر يعود', async () => {
    open([], vi.fn(), 'refused');
    const before = COUNTS(probe!);
    expect(screen.getByText('لم يُمسح شيء. أعد المحاولة.')).toBeTruthy();
    expect(COUNTS(probe!)).toEqual(before);
    const red = screen.getByRole('button', { name: 'امسح بيانات المشروع' });
    expect(red).toBeTruthy();
  });

  it('W21: انقطع الاتصال أثناء المسح — «لا أعرف هل اكتمل» و«تحقّق الآن»؛ بلا اتصال تبقى، وبعده يكتمل', async () => {
    const { onWiped } = open();
    const before = COUNTS(probe!);
    await reachStep3();
    /* انقطع الاتصال قبل الضغط على الزر الأحمر (النسخة نُزّلت قبله). */
    await act(async () => {
      dispatchRef?.({ type: 'toggles/set', patch: { offline: true } });
    });
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'امسح بيانات المشروع' }));
    });
    await settle();
    expect(screen.getByText('انقطع الاتصال، ولا أعرف هل اكتمل المسح.')).toBeTruthy();
    expect(screen.queryByText('لم يُمسح شيء. أعد المحاولة.')).toBeNull();
    expect(COUNTS(probe!)).toEqual(before);
    /* «تحقّق الآن» بلا اتصال: تبقى الحالة نفسها. */
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'تحقّق الآن' }));
    });
    await settle();
    expect(screen.getByText('انقطع الاتصال، ولا أعرف هل اكتمل المسح.')).toBeTruthy();
    expect(COUNTS(probe!)).toEqual(before);
    /* عاد الاتصال: السيرفر يقول اكتمل — تنظيف الهاتف ثم onWiped. */
    await act(async () => {
      dispatchRef?.({ type: 'toggles/set', patch: { offline: false } });
    });
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'تحقّق الآن' }));
    });
    await settle(1600);
    expect(COUNTS(probe!).ordersYasmine).toBe(0);
    expect(onWiped).toHaveBeenCalledTimes(1);
  });

  it('W17/W18: المسح نجح وتنظيف الهاتف فشل — الخطوة 4 «نظّف هذا الهاتف»، والبطاقة الحمراء تختفي، و«أعد المحاولة» تنظّف الهاتف وحده', async () => {
    const { onWiped } = open([{ type: 'toggles/set', patch: { saveError: true } }]);
    await reachStep3();
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'امسح بيانات المشروع' }));
    });
    await settle(1200);
    /* مُسحت البيانات، وبقي التنظيف معلقاً. */
    expect(COUNTS(probe!).ordersYasmine).toBe(0);
    expect(probe!.ui.phoneCleanupPending).toBe(true);
    expect(onWiped).not.toHaveBeenCalled();
    expect(screen.getByText('مُسحت بيانات المشروع، وبقي تنظيف هذا الهاتف.')).toBeTruthy();
    expect(screen.getByText('نظّف هذا الهاتف', { selector: 'h1, h2, .mds-sheet-title, .mds-sheet-header *' })).toBeTruthy();
    expect(screen.queryByText(/^سيُمسح من/)).toBeNull();
    expect(screen.getByText('يبقى كما هو')).toBeTruthy();
    expect(screen.getByText('مُسحت بيانات المشروع', { selector: '[class*="step"] *, li *, span' })).toBeTruthy();
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'أعد المحاولة' }));
    });
    expect(probe!.ui.phoneCleanupPending).toBe(false);
    expect(onWiped).toHaveBeenCalledTimes(1);
  });

  it('W15/W16: نسخة قديمة — الخطوة 1 «نزّل نسخة جديدة» والاسم ✓ باقٍ؛ وبعد النسخة الجديدة إلى الخطوة 3 مباشرة', async () => {
    open([], vi.fn(), 'versionOld');
    expect(screen.getByText('نزّل نسخة جديدة')).toBeTruthy();
    expect(screen.getByText('سُجّل شيء جديد بعد النسخة السابقة، فلم يُمسح شيء.')).toBeTruthy();
    expect(screen.getByText('كتبت اسم المشروع')).toBeTruthy();
    expect(screen.getByText('Zman Greens')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'التالي' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'امسح بيانات المشروع' })).toBeNull();
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'نزّل النسخة الجديدة' }));
    });
    await settle();
    /* الزر الأحمر حاضر من جديد، ولا شيء يُمسح تلقائياً. */
    expect(screen.getByRole('button', { name: 'امسح بيانات المشروع' })).toBeTruthy();
    expect(COUNTS(probe!).ordersYasmine).toBeGreaterThan(0);
  });

  it('النجاح يمسح المشروع المفتوح وحده، ثم ✓ ويُغلق اللوح إلى «مشروعي الآن» (onWiped)', async () => {
    const { onWiped, onDismiss } = open();
    const before = COUNTS(probe!);
    const beforeDeliveries = probe!.deliveries;
    const beforeBookings = probe!.bookings;
    expect(beforeDeliveries.length).toBeGreaterThan(0);
    expect(before.ordersReef).toBe(2);
    await reachStep3();
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'امسح بيانات المشروع' }));
    });
    await settle(800);
    /* المشروع المفتوح (ياسمين) مُسح بياناته، والآخر كما هو. */
    expect(COUNTS(probe!)).toEqual({ ordersYasmine: 0, ordersReef: before.ordersReef, movements: 0, debts: 0 });
    expect((probe as SimState & { wipedProjects?: string[] }).wipedProjects).toContain('yasmine');
    /* المسح لا يشمل التوصيل: التوصيلات والحجوزات باقية كما كانت (تبقى
       ظاهرة في «التوصيل») — والمشروع بعده «فارغ» (شاشة البداية). */
    expect(probe!.deliveries).toBe(beforeDeliveries);
    expect(probe!.bookings).toBe(beforeBookings);
    expect(projectStage(probe!)).toBe('empty');
    /* ✓ ثم يُغلق اللوح (زر المكتبة يعلن اكتماله بعد check-draw + hold). */
    expect(onWiped).not.toHaveBeenCalled();
    await settle(900);
    expect(onWiped).toHaveBeenCalledTimes(1);
    expect(onDismiss).not.toHaveBeenCalled();
  });

  it('مسح الريف وحده: يعرض فارغاً من علم wipedProjects، وياسمين كما هو', async () => {
    open([{ type: 'project/switch', project: 'reef' }]);
    const before = COUNTS(probe!);
    expect(screen.getByText('سيُمسح من «حلويات بيت الريف»')).toBeTruthy();
    await reachStep3('حلويات بيت الريف');
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'امسح بيانات المشروع' }));
    });
    await settle(800);
    expect(COUNTS(probe!)).toEqual({ ordersYasmine: before.ordersYasmine, ordersReef: 0, movements: before.movements, debts: before.debts });
    expect(projectView(probe!).movements).toHaveLength(0);
  });

  it('إن أُغلق اللوح بعد التنزيل فالمرة القادمة تبدأ من الخطوة 1 — و✕ فوق كتابة غير محفوظة يسأل أولاً', async () => {
    const first = open();
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'نزّل النسخة' }));
    });
    await settle();
    await act(async () => {
      fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Z' } });
    });
    /* ✕ فوق نص مكتوب: يسأل أولاً — «أكمل الكتابة» يبقيها. */
    await press(document.querySelector('.mds-sheet-contextbar button[aria-label="أغلق"]')!);
    expect(screen.getByRole('alertdialog', { name: 'تترك ما كتبته؟' })).toBeTruthy();
    await press(screen.getByRole('button', { name: 'أكمل الكتابة' }));
    expect(screen.queryByRole('alertdialog')).toBeNull();
    expect((screen.getByRole('textbox') as HTMLInputElement).value).toBe('Z');
    /* الإغلاق ثم الفتح: الخطوة 1 من جديد (لا يتذكر تنزيلاً ولا نصاً). */
    cleanup();
    open();
    expect(screen.getByRole('button', { name: 'نزّل النسخة' })).toBeTruthy();
    expect(screen.queryByRole('textbox')).toBeNull();
    expect(screen.queryByRole('button', { name: 'امسح بيانات المشروع' })).toBeNull();
    void first;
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
