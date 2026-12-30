/**
 * panelProjectData.test.tsx — الجولة 4 (الأول) البندان 2 و3 وقسم
 * الأجهزة من البند 4: «نزّل نسخة من بيانات مشروعك» آخر بنود
 * «إعدادات المشروع» (K08) بحالاته الثلاث (يجهّر/يجهّز، ونجح، وفشل مع
 * «حاول مرة ثانية»)، وورقة «ابدأ من جديد» بترتيب خطواتها (ما يُمسح
 * وما يبقى، ثم تنزيل النسخة إلزامي، ثم كتابة «ابدأ من جديد» حرفياً،
 * ثم زر المسح معطلاً وسببه ظاهر حتى إكمالها)، وقسم الأجهزة في K06
 * (تحميل، وخطأ مع «حاول مرة ثانية»، وجهاز واحد بعد «أخرجه»، وتأكيد
 * «سجّل الخروج من كل الأجهزة» variant=choice) — وفعل project/wipe يمسح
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

/* ── البند 4: قسم الأجهزة في K06 ─────────────────────────────── */

describe('البند 4 — قسم الأجهزة في «الدخول والأمان»', () => {
  const open = (actions: SimAction[] = []) =>
    render(
      <Harness actions={actions}>
        <PanelScreen id="k06" />
      </Harness>,
    );

  it('تحميل (هيكل) ثم ثلاثة أجهزة: الحالي بشارة «هذا الجهاز» والآخران بـ«أخرجه»', async () => {
    open();
    expect(document.querySelector('.sim-ppage-dev[aria-busy="true"]')).toBeTruthy();
    await act(async () => {
      vi.advanceTimersByTime(700);
    });
    expect(screen.getByText('هاتفك الحالي')).toBeTruthy();
    expect(screen.getByText('آخر استعمال: الآن')).toBeTruthy();
    expect(screen.getByText('هذا الجهاز')).toBeTruthy();
    expect(screen.getByText('آيفون مها')).toBeTruthy();
    expect(screen.getByText('هاتف المتجر القديم')).toBeTruthy();
    expect(screen.getAllByText('أخرجه')).toHaveLength(2);
  });

  it('«أخرجه» لكل جهاز آخر: جهاز واحد فقط يبقى (الحالي) بلا «أخرجه»', async () => {
    open();
    await act(async () => {
      vi.advanceTimersByTime(700);
    });
    for (const b of screen.getAllByText('أخرجه')) {
      await act(async () => {
        fireEvent.click(b);
      });
    }
    expect(screen.queryByText('آيفون مها')).toBeNull();
    expect(screen.queryByText('هاتف المتجر القديم')).toBeNull();
    expect(screen.getByText('هاتفك الحالي')).toBeTruthy();
    expect(screen.queryByText('أخرجه')).toBeNull();
  });

  it('خطأ بلا اتصال مع «حاول مرة ثانية»، والمحاولة بعد رجوع الاتصال تجلب الأجهزة', async () => {
    open([{ type: 'toggles/set', patch: { offline: true } }]);
    await act(async () => {
      vi.advanceTimersByTime(700);
    });
    expect(screen.getByText('تعذّر جلب الأجهزة.')).toBeTruthy();
    expect(screen.getByText('لا يوجد اتصال الآن.')).toBeTruthy();
    await act(async () => {
      dispatchRef?.({ type: 'toggles/set', patch: { offline: false } });
    });
    await act(async () => {
      fireEvent.click(screen.getByText('حاول مرة ثانية'));
    });
    expect(document.querySelector('.sim-ppage-dev[aria-busy="true"]')).toBeTruthy();
    await act(async () => {
      vi.advanceTimersByTime(700);
    });
    expect(screen.getByText('هاتفك الحالي')).toBeTruthy();
  });

  it('«سجّل الخروج من كل الأجهزة» بتأكيد variant=choice: السؤال والزران، و«إبقاء» يغلق بلا خروج', async () => {
    open();
    await act(async () => {
      vi.advanceTimersByTime(700);
    });
    await act(async () => {
      fireEvent.click(screen.getByText('سجّل الخروج من كل الأجهزة'));
    });
    /* التأكيد حوار مستقل (variant=choice، role=alertdialog) — زر
       «سجّل الخروج» فيه غير صف «سجّل الخروج» في الصفحة، فالاستعلام
       محصور بالحوار. */
    const dialog = screen.getByRole('alertdialog', { name: 'سجّل الخروج من كل الأجهزة؟' });
    expect(within(dialog).getByText(/حسابك يُخرج من كل جهاز/)).toBeTruthy();
    expect(within(dialog).getByText('إبقاء')).toBeTruthy();
    expect(within(dialog).getByText('سجّل الخروج')).toBeTruthy();
    await act(async () => {
      fireEvent.click(within(dialog).getByText('إبقاء'));
    });
    expect(screen.queryByRole('alertdialog', { name: 'سجّل الخروج من كل الأجهزة؟' })).toBeNull();
    expect(screen.getByText('هاتفك الحالي')).toBeTruthy();
  });
});
