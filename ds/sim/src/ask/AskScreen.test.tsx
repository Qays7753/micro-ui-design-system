/**
 * AskScreen (S4 / خطة 1.8) — اختبارات K2 كاملة:
 * - K2.1: شاشة كاملة (mds-ask-panel-sheet--screen)، رقاقة السياق، وبلا
 *   زر «ابدأ الاستماع» في المحتوى (K2.5: الصوت له مكان واحد — مربع
 *   الكتابة)، والاسم «اسأل مايكرو» يبقى للقارئ (القرار 22).
 * - K2.4: المحادثة الفارغة ترحيب + 6 اقتراحات (79د §6)، والاقتراح يُرسل مباشرة،
 *   وسؤال مجهول يعرض 3 اقتراحات لدور المستخدم.
 * - K2.5: الإيقاف يضيف «أوقفت الإجابة.» و«أعد السؤال» — والحقل يبقي ما
 *   كُتب بعده.
 * - K2.6: ورقة المحادثات السابقة — «محادثة جديدة» وصف الجلسة.
 * - 21.1: الزائر بلا أسئلة أصلاً (availableQuestions فارغة) فلا اقتراحات.
 * - 74(هـ): «انسخ» (خيار actions الرسمي في المكتبة) تحت آخر جواب
 *   مكتمل وحده — لا أثناء البث ولا تحت القديمة — والنص المنسوخ نص
 *   الجواب كله، والتأكيد «نُسخ» لثانيتين.
 */
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { useEffect, useState } from 'react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { SimProvider, useSim, useSimDispatch } from '../state/store';
import type { SimState } from '../state/types';
import { AskWatcher } from '../motion/askWatcher';
import { AskScreen, __resetAskSession } from './AskScreen';
import { availableQuestions, askRoleOf } from './ask';
import { ASSISTANT_SEND_MS, ASSISTANT_TEXTS, adviceFor, countSent, resetAssistantDay } from './assistant';
import { projectStage } from '../state/projectStage';
import { fundBalance } from '../data';

afterEach(cleanup);
beforeEach(() => {
  __resetAskSession();
  window.localStorage.clear();
  vi.useFakeTimers({ shouldAdvanceTime: true });
});
afterEach(() => vi.useRealTimers());

/** تركّب الشاشة داخل المخزن ويضبط الدور (الحالة الابتدائية بلا دور — شاشة
 *  الأدوار — فالدور يُدخل بالفعل نفسه كما تفعله شاشة الأدوار). */
/** آخر مخزن أُنشئ في الاختبار — اختبارات المساعد تبدّل مفاتيح المحاكاة. */
let lastDispatch: ReturnType<typeof useSimDispatch> | null = null;

function renderAskScreen(role: 'owner' | 'driver' | null = 'owner', probe?: (s: SimState) => string) {
  function Harness() {
    const dispatch = useSimDispatch();
    const state = useSim();
    useEffect(() => {
      lastDispatch = dispatch;
      if (role) dispatch({ type: 'role/change', role });
      // eslint-disable-next-line react-hooks/exhaustive-deps -- مرة واحدة عند التركيب
    }, []);
    return (
      <>
        {/* ت17: المراقب يحسم الطلب — الشاشة وحدها لا تحسم شيئاً (كما في التطبيق) */}
        <AskWatcher />
        <AskScreen onDismiss={() => {}} />
        {probe === undefined ? null : <output data-sim-probe="">{probe(state)}</output>}
      </>
    );
  }
  render(
    <SimProvider>
      <Harness />
    </SimProvider>,
  );
}

async function settle() {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(1400);
  });
}

/* MICRO-R8 (البند 4): أدوات اختبار المساعد الذكي. */
const consentOf = () => document.querySelector('[data-ds-check="ask-consent"]') as HTMLElement | null;
const consentText = () => document.querySelector('[data-sim-probe]')?.textContent ?? '';
const probeAssistant = (s: SimState) => s.ui.settingsEdits.assistant ?? 'none';
/** حتى يصله جواب المساعد: جواب المحرك (~1.5 ث)، ثم مهلة الإرسال — خطوات
 *  صغيرة فتُرسم الحالة بين كل مؤقت والذي بعده. */
async function settleAssistant() {
  const steps = Math.ceil((3200 + ASSISTANT_SEND_MS) / 400);
  for (let i = 0; i < steps; i += 1) {
    await act(async () => {
      await vi.advanceTimersByTimeAsync(400);
    });
  }
}
function press(name: string, root: HTMLElement | null = consentOf()) {
  if (root === null) throw new Error('لا بطاقة إذن');
  fireEvent.click(within(root).getByRole('button', { name }));
}

function typeAndSend(q: string) {
  const field = screen.getByLabelText('اكتب سؤالك لمايكرو') as HTMLTextAreaElement;
  fireEvent.change(field, { target: { value: q } });
  const send = screen.getByRole('button', { name: 'أرسل' });
  fireEvent.pointerDown(send, { pointerId: 1 });
  fireEvent.pointerUp(send, { pointerId: 1 });
}

describe('AskScreen — K2 (S4، خطة 1.8)', () => {
  test('K2.1: شاشة كاملة برقاقة السياق، وبلا زر «ابدأ الاستماع» في المحتوى', () => {
    renderAskScreen('owner');
    expect(document.querySelector('.mds-ask-panel-sheet--screen')).not.toBeNull();
    // §2.1 (MICRO-ASK-CHAT-1.0): رقاقة السياق سطران — المشروع، وتحته «من: الشاشة»
    const chip = document.querySelector('.mds-ask-context-chip') as HTMLElement;
    expect(chip.textContent).toContain('Zman Greens');
    expect(chip.querySelector('.mds-ask-context-chip-caption')?.textContent).toMatch(/^من: /);
    // K2.5: الصوت له مكان واحد — لا زر استماع في المحتوى
    expect(screen.queryByRole('button', { name: 'ابدأ الاستماع' })).toBeNull();
    // أزرار الرأس: المحادثات السابقة + الإغلاق (K2.1)
    expect(screen.getByRole('button', { name: 'المحادثات السابقة' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'أغلق اسأل مايكرو' })).toBeTruthy();
    // الاسم للقارئ (القرار 22/K2.7) — عنوان الورقة «اسأل مايكرو»
    expect(document.querySelector('.mds-sheet-title')?.textContent).toBe('اسأل مايكرو');
  });

  test('§2.2/K2.4: المحادثة الفارغة — البداية في الوسط (الرمز 64 ثم السؤال) واقتراحات فوق مربع الكتابة، والاقتراح يُرسل مباشرة', async () => {
    renderAskScreen('owner');
    // §2.2 (MICRO-ASK-CHAT-1.0): البداية — الرمز 64 (size.ask-landing-symbol)
    // ثم «كيف أساعدك اليوم؟» بنمط title-screen (المشروع صار في الرأس).
    expect(
      (document.querySelector('.mds-ask-panel-welcome-text') as HTMLElement)?.textContent,
    ).toBe('كيف أساعدك اليوم؟');
    const mark = document.querySelector('.mds-ask-panel-welcome-mark svg') as SVGSVGElement;
    expect(mark.getAttribute('width')).toBe('64');
    // لا جواب في المحادثة الفارغة (لم يعد الترحيب AskAnswer)
    expect(document.querySelector('.mds-ask-answer')).toBeNull();
    const chips = document.querySelectorAll('.mds-ask-suggestion');
    // MICRO-R8 (Q01): ثلاثة أسئلة كاملة ثم «كل الأسئلة» — أربعة صفوف في عمود
    expect(chips.length).toBe(4);
    expect((chips[3] as HTMLElement).textContent).toContain('كل الأسئلة');
    // الاقتراحات في المنطقة العائمة فوق مربع الكتابة (75ز1) لا في المحادثة
    expect(
      document.querySelector('.mds-ask-panel-writing')?.contains(chips[0] as Node),
    ).toBe(true);
    expect(
      document.querySelector('.mds-ask-panel-conversation')?.contains(chips[0] as Node),
    ).toBe(false);
    // الضغط يُرسل مباشرة (K2.4) — لا يكتب في الحقل
    const field = screen.getByLabelText('اكتب سؤالك لمايكرو') as HTMLTextAreaElement;
    // صف البداية الأول: السؤال وسببه في الصف، والسؤال وحده هو ما يُرسل (MICRO-R8 Q01)
    fireEvent.click(chips[0]!);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(60);
    });
    expect(field.value).toBe('');
    expect(screen.getByText('شو أهم إشي أعمله اليوم؟')).toBeTruthy();
    await settle();
    // الجواب وصل من محرك SA4 (سؤال س1 أو ما يقابله للاقتراح الأول)
    expect(screen.queryByText('لا أعرف جواب هذا السؤال في هذه النسخة.')).toBeNull();
  });

  test('K2.5: الإيقاف أثناء التفكير يضيف «أوقفت الإجابة.» و«أعد السؤال» — والحقل يبقي ما كُتب بعده', async () => {
    renderAskScreen('owner');
    typeAndSend('كم دخل هذا الأسبوع؟');
    await act(async () => {
      await vi.advanceTimersByTimeAsync(60);
    });
    // busy: زر الإيقاف ظاهر (K2.5)
    const stop = screen.getByRole('button', { name: 'أوقف الإجابة' });
    fireEvent.pointerDown(stop, { pointerId: 1 });
    fireEvent.pointerUp(stop, { pointerId: 1 });
    await act(async () => {
      await vi.advanceTimersByTimeAsync(120);
    });
    expect(screen.getByText('أوقفت الإجابة.')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'أعد السؤال' })).toBeTruthy();
    // «يُبقي ما كُتب» (K2.5): نص كُتب بعد الإيقاف لا يمسحه «أعد السؤال»
    const field = screen.getByLabelText('اكتب سؤالك لمايكرو') as HTMLTextAreaElement;
    fireEvent.change(field, { target: { value: 'سؤال جديد بعده' } });
    fireEvent.click(screen.getByRole('button', { name: 'أعد السؤال' }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(60);
    });
    expect((screen.getByLabelText('اكتب سؤالك لمايكرو') as HTMLTextAreaElement).value).toBe('سؤال جديد بعده');
  });

  test('سؤال مجهول (MICRO-R8 C03): بطاقة الإذن — الجملة، وما يُرسل (نص السؤال وحده) وما لا يُرسل، بلا اقتراحات', async () => {
    renderAskScreen('owner');
    typeAndSend('كيف الطقس اليوم؟');
    await settle();
    // جملة الإذن الجديدة: خدمة خارج مايكرو — لا «أأذن أن أسأل» القديمة
    expect(screen.getByText(ASSISTANT_TEXTS.consentSentence)).toBeTruthy();
    expect(screen.queryByText(/أأذن أن أسأل/)).toBeNull();
    const card = consentOf();
    expect(card).not.toBeNull();
    expect(within(card!).getByText('كيف الطقس اليوم؟')).toBeTruthy();
    expect(within(card!).getByText('يُرسل')).toBeTruthy();
    expect(within(card!).getByText('لا يُرسل')).toBeTruthy();
    expect(within(card!).getByText('بياناتك المالية، وطلباتك، وأسماء زبائنك')).toBeTruthy();
    expect(within(card!).getByText(/بعد موافقتك، تُرسل الأسئلة التي لا يفهمها مايكرو/)).toBeTruthy();
    // لا اقتراحات مع بطاقة الإذن (كما كان مع الاستئذان القديم)
    expect(document.querySelectorAll('.mds-ask-suggestion').length).toBe(0);
  });

  test('السائق: سؤال المالية خارج صلاحياته (س9/محرك SA4)', async () => {
    renderAskScreen('driver');
    typeAndSend('كم دخل هذا الأسبوع؟');
    await settle();
    expect(screen.getByText('هذا خارج صلاحياتك في هذا المشروع.')).toBeTruthy();
  });

  test('K2.6: المحادثات السابقة — ورقة بـ«محادثة جديدة» وصف الجلسة', async () => {
    renderAskScreen('owner');
    typeAndSend('كم دخل هذا الأسبوع؟');
    await settle();
    const history = screen.getByRole('button', { name: 'المحادثات السابقة' });
    fireEvent.pointerDown(history, { pointerId: 1 });
    fireEvent.pointerUp(history, { pointerId: 1 });
    await act(async () => {
      await vi.advanceTimersByTimeAsync(80);
    });
    expect(screen.getByText('المحادثات السابقة')).toBeTruthy();
    expect(screen.getByRole('button', { name: /محادثة جديدة/ })).toBeTruthy();
    // صف الجلسة يحمل أول سؤالها — والدورة المفتوحة تحمله كذلك (اثنان)
    expect(screen.getAllByText('كم دخل هذا الأسبوع؟').length).toBeGreaterThanOrEqual(2);
  });

  test('21.1/P15: الزائر بلا «اسأل» أصلاً — لا اقتراحات على شاشته', () => {
    // المحرك يعرف س9 لكل دور إلا السائق (حتى الزائر) — لكن الزائر لا يصل
    // الشاشة أصلاً (P15: بلا AskButton)، والشاشة لا تقترح له شيئاً.
    expect(availableQuestions(askRoleOf({ role: 'guest' } as never)).length).toBe(1);
    renderAskScreen(null);
    expect(
      (document.querySelector('.mds-ask-panel-welcome-text') as HTMLElement)?.textContent,
    ).toBe('كيف أساعدك اليوم؟');
    expect(document.querySelectorAll('.mds-ask-suggestion').length).toBe(0);
  });

  test('74هـ: «انسخ» تحت آخر جواب مكتمل وحده — والنص المنسوخ نص الجواب كله، والتأكيد «نُسخ» لثانيتين', async () => {
    renderAskScreen('owner');
    typeAndSend('كم دخل هذا الأسبوع؟');
    // أثناء البث: الجواب لم يكتمل فلا زر
    await act(async () => {
      await vi.advanceTimersByTimeAsync(60);
    });
    expect(screen.queryByRole('button', { name: 'انسخ' })).toBeNull();
    await settle();
    // بعد الاكتمال: زر واحد تحت الأخير
    const copyBtn = screen.getByRole('button', { name: 'انسخ' });
    // النسخ: الحافظة تستقبل نص الجواب — الجملة والنتيجة المحسوبة والجدول
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
    fireEvent.pointerDown(copyBtn, { pointerId: 1 });
    fireEvent.pointerUp(copyBtn, { pointerId: 1 });
    await act(async () => {
      await vi.advanceTimersByTimeAsync(60);
    });
    expect(writeText).toHaveBeenCalledTimes(1);
    const copied = writeText.mock.calls[0]![0] as string;
    expect(copied).toContain('دخل هذا الأسبوع');
    expect(copied).toContain('النتيجة:');
    expect(copied).toContain('اليوم · الداخل');
    // التأكيد «نُسخ» لثانيتين ثم يعود «انسخ»
    expect(screen.getByRole('button', { name: 'نُسخ' })).toBeTruthy();
    await act(async () => {
      await vi.advanceTimersByTimeAsync(2100);
    });
    expect(screen.getByRole('button', { name: 'انسخ' })).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'نُسخ' })).toBeNull();
  });

  test('74هـ: دورة ثانية تنقل «انسخ» إلى جوابها — لا شيء تحت القديمة ولا أثناء البث الجديد', async () => {
    renderAskScreen('owner');
    typeAndSend('كم دخل هذا الأسبوع؟');
    await settle();
    expect(screen.getAllByRole('button', { name: 'انسخ' }).length).toBe(1);
    // سؤال ثانٍ حقيقي (س2)
    typeAndSend('كم في الصناديق الآن؟');
    await act(async () => {
      await vi.advanceTimersByTimeAsync(60);
    });
    // أثناء بث الثاني: القديم فقد أفعاله والجديد لم يكتمل — صفر أزرار
    expect(screen.queryByRole('button', { name: 'انسخ' })).toBeNull();
    await settle();
    // بعد اكتمال الثاني: زر وحيد تحت الأخير وحده
    const buttons = screen.getAllByRole('button', { name: 'انسخ' });
    expect(buttons.length).toBe(1);
    // وهو داخل آخر دورة لا الأولى
    const turns = document.querySelectorAll('.sim-ask-turn');
    expect(turns.length).toBe(2);
    expect(turns[0]!.querySelector('.mds-ask-actions')).toBeNull();
    expect(turns[1]!.querySelector('.mds-ask-actions')).not.toBeNull();
  });
});

/**
 * MICRO-R6 §4 (القرار 93) — حركات الشعار في المحادثة: العلامة الواحدة
 * بجانب الجواب (think → answer، وwait → saved مع البطاقة)، والسؤال
 * الأول وحده يأخذ لقطة شعار الوسط (from)، والإغلاق يسلّم اللقطة إلى
 * زر «اسأل» (ask/return)، و«تقليل الحركة» بلا طيران (لا طبقة انتقال).
 * jsdom يرسم مستطيلات صفرية فتُعطى هندسة شعار الوسط يدوياً قبل الإرسال
 * — captureMicroLogo يقرأ مستطيل svg نفسه (live.box → boxOf(svg))،
 * وطبقة الطيران (.mds-micro-logo-layer) خلقُها متزامن مع أول حركة
 * تحمل from (player.begin → beginTravel) فتُرصد بلا إطارات.
 */
describe('AskScreen — حركات الشعار في المحادثة (MICRO-R6 §4)', () => {
  /** هندسة حية لشعار الوسط: القطة تُقرأ قبل اختفاء الترحيب. */
  function giveLandingGeometry(left = 130, top = 210, size = 64) {
    const svg = document.querySelector('.mds-ask-panel-welcome-mark svg');
    expect(svg, 'شعار الوسط موجود في المحادثة الفارغة').not.toBeNull();
    (svg as SVGSVGElement).getBoundingClientRect = () =>
      ({
        left, top, width: size, height: size,
        right: left + size, bottom: top + size, x: left, y: top,
        toJSON: () => ({}),
      }) as DOMRect;
  }

  const turnMark = (i = 0): HTMLElement | null =>
    document.querySelectorAll('.sim-ask-turn .mds-ask-answer-first .mds-micro-logo')[i] as HTMLElement | null ?? null;
  const turnMarkMotion = (i = 0): string | null => turnMark(i)?.getAttribute('data-motion') ?? null;
  const turnMarkCount = (): number => document.querySelectorAll('.sim-ask-turn .mds-ask-answer-first .mds-micro-logo').length;
  const flyLayers = (): number => document.querySelectorAll('.mds-micro-logo-layer').length;

  /** تقدمة تُسكِن كل شيء: تفكير المحرك 1200 + وصول الجواب وحركته
   * (answer حتى سكونها ~420) — للطيران نهاية حتمية في stillAt.
   * خطوات صغيرة (لا قفزة واحدة): سلسلة إطارات الحركة تُعاد جدولتها
   * إطارًا بعد إطار، وكل خطوة تُفرِغ تحديثات React في act خاصتها —
   * القفزة الواحدة في بيئة jsdom قد لا تُشغّل السلسلة كلها. */
  async function settleAll(ms = 2400) {
    let left = ms;
    while (left > 0) {
      const step = Math.min(120, left);
      await act(async () => {
        await vi.advanceTimersByTimeAsync(step);
      });
      left -= step;
    }
  }

  test('§4: think ثم answer — علامة واحدة تنتقل بلا إعادة تركيب، والجملة الافتتاحية يكتبها الخط كاملة للقارئ', async () => {
    renderAskScreen('owner');
    giveLandingGeometry();
    typeAndSend('كم دخل هذا الأسبوع؟');
    await act(async () => {
      await vi.advanceTimersByTimeAsync(80);
    });
    // أثناء التفكير: العلامة الواحدة تفكر بجانب سطر العمل
    expect(turnMarkMotion()).toBe('think');
    expect(document.querySelector('.sim-ask-turn .mds-ask-thinking')).not.toBeNull();
    // السؤال الأول: الطيران من شعار الوسط — طبقة فوق الصفحة (from)
    expect(flyLayers()).toBeGreaterThan(0);
    await settleAll(2200); // 1200 تفكير + حركة الجواب حتى سكونها + هامش
    // الجواب: نفس العلامة، بلا خلق ثانية — motion تغيّر في مكانه
    expect(turnMark()).toBe(document.querySelectorAll('.sim-ask-turn .mds-ask-answer-first .mds-micro-logo')[0]);
    expect(turnMarkMotion()).toBe('answer');
    expect(document.querySelector('.sim-ask-turn .mds-ask-thinking')).toBeNull();
    // الطيران انتهى بانتقال الحركة: لا طبقة باقية
    expect(flyLayers()).toBe(0);
    // الجملة الافتتاحية يكتبها الخط (MicroLogoWrite) — النص كامل في
    // الصفحة من أول لحظة، الكشف للرسم وحده
    const write = document.querySelector('.sim-ask-sentence .mds-micro-logo-write') as HTMLElement;
    expect(write).not.toBeNull();
    expect(write.querySelector('.mds-micro-logo-write-text')!.textContent).toContain('دخل هذا الأسبوع');
  });

  test('§4: from للسؤال الأول وحده — الثاني بلا لقطة جديدة، والإغلاق يعيد لقطة الأول', async () => {
    renderAskScreen('owner');
    giveLandingGeometry(130, 210, 64);
    typeAndSend('كم دخل هذا الأسبوع؟');
    await act(async () => {
      await vi.advanceTimersByTimeAsync(80);
    });
    expect(flyLayers()).toBeGreaterThan(0); // الأول طار
    await settleAll(2200);
    expect(flyLayers()).toBe(0);
    typeAndSend('كم في الصناديق الآن؟');
    await act(async () => {
      await vi.advanceTimersByTimeAsync(80);
    });
    // الثانية: علامة جديدة بلا from — لا طيران (شعار الوسط رحل أصلاً)
    expect(flyLayers()).toBe(0);
    expect(turnMarkCount()).toBe(2);
    expect(turnMarkMotion(0)).toBe('answer'); // الأولى بقيت جوابها
    expect(turnMarkMotion(1)).toBe('think'); // الثانية تفكر
    await settleAll(2200);
    expect(turnMarkMotion(1)).toBe('answer');
    expect(flyLayers()).toBe(0);
  });

  test('§4: wait ثم saved — علامة البطاقة تنتظر تأكيدك وتحفظ معه', async () => {
    renderAskScreen('owner');
    // رحلة العرض نفسها (journey.test): مصروف بلا مبلغ ولا صندوق → البطاقة
    typeAndSend('سجّل مصروف');
    await settle();
    expect(screen.getByText('كم دفعت؟')).toBeTruthy();
    // القرار 81: لوحة أرقام الهاتف على الحقل — لا لوحة خاصة
    const amountField = screen.getByLabelText('أدخل المبلغ') as HTMLInputElement;
    expect(amountField.getAttribute('inputmode')).toBe('decimal');
    fireEvent.change(amountField, { target: { value: '7' } });
    fireEvent.pointerDown(screen.getByRole('button', { name: 'أرسل' }), { pointerId: 1 });
    fireEvent.pointerUp(screen.getByRole('button', { name: 'أرسل' }), { pointerId: 1 });
    await settle();
    // 1ح (جولة اسأل مايكرو): النوع إجباري بين المبلغ والصندوق
    expect(screen.getByText('أي نوع؟')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'نوع آخر' }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(300);
    });
    fireEvent.click(screen.getByText('أخرى'));
    await settle();
    expect(screen.getByText('من أين دفعتها؟')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'نقد' }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1800); // نبضة الجواب 200 + التفكير 1200
    });
    // البطاقة تنتظر: علامتها wait — البطاقة على آخر دورة (اختيار
    // الصندوق صار رسالة مستخدم جديدة فالعقدة عندها)
    expect(document.querySelector('[data-ds-check="ask-draft-card"]')).not.toBeNull();
    const cardMark = turnMarkCount() - 1;
    expect(turnMarkMotion(cardMark)).toBe('wait');
    fireEvent.click(screen.getByRole('button', { name: 'تأكيد' }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1000);
    });
    expect(document.querySelector('.mds-ask-draft-card--receipt')).not.toBeNull();
    // الإيصال: العلامة حفظت معه
    expect(turnMarkMotion(cardMark)).toBe('saved');
  });

  test('§4: الإغلاق أثناء التفكير — نظيف، ويسلّم لقطة السؤال الأول إلى زر «اسأل» (ask/return)', async () => {
    let lastState: SimState | null = null;
    let dismissed = 0;
    /* كما يفعل التطبيق: onDismiss يُنزل الشاشة (فتُهدم علامة الدورة
     * وتُرفع طبقة طيرانها فورًا) — والمراقب حي فوق المخزن. */
    let lower: () => void = () => {};
    function Harness() {
      const dispatch = useSimDispatch();
      const s = useSim();
      const [open, setOpen] = useState(true);
      useEffect(() => {
        dispatch({ type: 'role/change', role: 'owner' });
        // eslint-disable-next-line react-hooks/exhaustive-deps -- dispatch ثابت من المخزن والدخول مرة واحدة (نمط الملف)
      }, []);
      useEffect(() => {
        lastState = s;
      });
      lower = () => setOpen(false);
      return (
        <>
          <AskWatcher />
          {open ? (
            <AskScreen
              onDismiss={() => {
                dismissed += 1;
                lower();
              }}
            />
          ) : null}
        </>
      );
    }
    render(
      <SimProvider>
        <Harness />
      </SimProvider>,
    );
    giveLandingGeometry(140, 220, 64);
    typeAndSend('كم دخل هذا الأسبوع؟');
    await act(async () => {
      await vi.advanceTimersByTimeAsync(80);
    });
    expect(turnMarkMotion()).toBe('think');
    fireEvent.click(screen.getByRole('button', { name: 'أغلق اسأل مايكرو' }));
    // لقطة السؤال الأول سُلّمت للزر، والعداد رُفع مرة واحدة لكل إغلاق
    expect(lastState!.ui.askReturnShot).toMatchObject({ left: 140, top: 220, size: 64 });
    expect(lastState!.ui.askReturnRun).toBe(1);
    expect(dismissed).toBe(1);
    // الشاشة نزلت نظيفًا: هدم العلامة رفع طبقة طيرانها فورًا، والجواب
    // حين يصل إلى المخزن لا يكسر شيئًا (المراقب حي فوق الشاشة النازلة)
    expect(flyLayers()).toBe(0);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1400);
    });
    expect(flyLayers()).toBe(0);
    expect(dismissed).toBe(1);
  });

  test('§4 «تقليل الحركة»: بلا طيران — لا طبقة انتقال خلقها أي شعار', async () => {
    const real = window.matchMedia;
    window.matchMedia = ((query: string) =>
      ({
        matches: query.includes('prefers-reduced-motion'),
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => false,
      })) as typeof window.matchMedia;
    try {
      renderAskScreen('owner');
      giveLandingGeometry();
      typeAndSend('كم دخل هذا الأسبوع؟');
      await act(async () => {
        await vi.advanceTimersByTimeAsync(80);
      });
      expect(turnMarkMotion()).toBe('think');
      // القاعدة (player.begin): from && !reduced — فالقناة المخفضة لا
      // تخلق الطبقة أصلاً
      expect(flyLayers()).toBe(0);
      await settle();
      expect(turnMarkMotion()).toBe('answer');
      expect(flyLayers()).toBe(0);
    } finally {
      window.matchMedia = real;
    }
  });
});

describe('بند 4 — لا يجيب سؤال غير سؤاله (أمر المالك 30/12/2026)', () => {
  test('محتمل: «مبيعات الشهر الماضي؟» → يسأل الفترة الناقصة، والضغط يرسل الخيار فتجيب فترته (MICRO-R8)', async () => {
    renderAskScreen('owner');
    typeAndSend('مبيعات الشهر الماضي؟');
    await settle();
    // لا جواب مباشراً لسؤال غير سؤاله — الفترة الناقصة تُسأل بخيارين
    expect(screen.getByText('تشرين الأول، أم آخر 30 يوماً؟')).toBeTruthy();
    // AskReplies يختار بـclick
    fireEvent.click(screen.getByRole('button', { name: 'مبيعات تشرين الأول؟' }));
    await settle();
    await settle();
    // الضغط أرسل الخيار فأجاب فترته (تشرين الأول) — وتبقى جملة السؤال
    // نصاً في دورتها (تاريخ المحادثة)
    expect(screen.getByText('صافي مبيعات تشرين الأول:')).toBeTruthy();
    expect(screen.getByText('تشرين الأول، أم آخر 30 يوماً؟')).toBeTruthy();
  });

  test('أثناء الكتابة: أقرب ثلاثة أسئلة تظهر (دين → أسئلة الديون)', async () => {
    renderAskScreen('owner');
    const field = screen.getByLabelText('اكتب سؤالك لمايكرو') as HTMLTextAreaElement;
    fireEvent.change(field, { target: { value: 'دين' } });
    await act(async () => {
      await vi.advanceTimersByTimeAsync(80);
    });
    const chips = [...document.querySelectorAll('.mds-ask-suggestion')].map((c) => c.textContent ?? '');
    // أقرب الأسئلة (حتى ثلاثة — بكلمة الموضوع المشتركة)
    expect(chips.length).toBeGreaterThanOrEqual(1);
    expect(chips.length).toBeLessThanOrEqual(3);
    expect(chips.some((c) => c.includes('مين عليه دين لي؟'))).toBe(true);
    // MICRO-R8 (Q03): البحث من حرفين في الأسئلة الـ84 — «اليوم» يجيب أسئلة
    // فيها الكلمة، ثلاثة على الأكثر، وتحتها موضوع كل سؤال
    fireEvent.change(field, { target: { value: 'اليوم' } });
    await act(async () => {
      await vi.advanceTimersByTimeAsync(80);
    });
    const todayChips = [...document.querySelectorAll('.mds-ask-suggestion')].map((c) => c.textContent ?? '');
    expect(todayChips.length).toBeGreaterThanOrEqual(1);
    expect(todayChips.length).toBeLessThanOrEqual(3);
    expect(todayChips.every((c) => c.includes('اليوم'))).toBe(true);
    // حرف واحد لا يظهر قائمة (من حرفين)
    fireEvent.change(field, { target: { value: 'ش' } });
    await act(async () => {
      await vi.advanceTimersByTimeAsync(80);
    });
    expect(document.querySelectorAll('.mds-ask-suggestion').length).toBe(0);
  });

  test('أثناء الكتابة (فحص المنسق 31/12): السؤال المكتوب كاملاً يظهر مرة واحدة، والقائمة للمكتوب الآن وحده وثلاثة على الأكثر', async () => {
    renderAskScreen('owner');
    const field = screen.getByLabelText('اكتب سؤالك لمايكرو') as HTMLTextAreaElement;
    const chipsNow = () => [...document.querySelectorAll('.mds-ask-panel-suggestions .mds-ask-suggestion-label')].map((c) => (c.firstChild?.textContent ?? c.textContent) ?? '');
    const type = async (text: string) => {
      fireEvent.change(field, { target: { value: text } });
      await act(async () => {
        await vi.advanceTimersByTimeAsync(80);
      });
    };
    // السؤال كاملاً: اقتراح واحد به لا اثنان (كان يتكرر من الجدولين)
    await type('مين أحصّل منه أول؟');
    let chips = chipsNow();
    expect(chips.filter((c) => c.includes('مين أحصّل منه أول'))).toHaveLength(1);
    expect(chips.length).toBeLessThanOrEqual(3);
    expect(chips.every((c) => c.includes('أحصّل'))).toBe(true);
    // ثم سؤال آخر: القائمة الجديدة للمكتوب الآن وحده — لا قديم يبقى ولا تراكم
    await type('كم ربحت هالشهر؟');
    chips = chipsNow();
    expect(chips.length).toBeGreaterThanOrEqual(1);
    expect(chips.length).toBeLessThanOrEqual(3);
    expect(chips.some((c) => c.includes('أحصّل'))).toBe(false);
    expect(chips.every((c) => c.includes('ربحت'))).toBe(true);
    expect(new Set(chips).size).toBe(chips.length);
    await type('مين متأخر علي؟');
    chips = chipsNow();
    expect(chips.every((c) => c.includes('متأخر'))).toBe(true);
    expect(new Set(chips).size).toBe(chips.length);
    expect(chips.length).toBeLessThanOrEqual(3);
  });
});

describe('بند 5 — أشكال الأجوبة في الشاشة (أمر المالك 30/12/2026)', () => {
  test('ملخص «كيف وضعي المالي؟»: الأسطر الخمسة تفتح شاشاتها (دعوة لا صفر)', async () => {
    let lastState: SimState | null = null;
    function Probe() {
      const s = useSim();
      useEffect(() => {
        lastState = s;
      });
      return null;
    }
    function Inner() {
      const dispatch = useSimDispatch();
      useEffect(() => {
        dispatch({ type: 'role/change', role: 'owner' });
        // eslint-disable-next-line react-hooks/exhaustive-deps -- مرة واحدة عند التركيب
      }, []);
      return (
        <>
          <AskWatcher />
          <AskScreen onDismiss={() => {}} />
        </>
      );
    }
    render(
      <SimProvider>
        <Probe />
        <Inner />
      </SimProvider>,
    );
    await settle();
    typeAndSend('كيف وضعي المالي؟');
    await settle();
    // MICRO-R8 (ملخص): أسطر تفتح شاشاتها — «الرصيد المتاح …» ينقل إلى المالية
    expect(document.querySelector('[data-sim-a84-shape="summary"]')).not.toBeNull();
    expect(screen.queryByText('وضعك المالي بخمس نقاط:')).toBeNull();
    const row = screen.getByText(/الرصيد المتاح/);
    fireEvent.pointerDown(row, { pointerId: 1 });
    fireEvent.pointerUp(row, { pointerId: 1 });
    await act(async () => {
      await vi.advanceTimersByTimeAsync(200);
    });
    expect((lastState as SimState | null)?.ui.screen).toBe('finance');
  });

  test('تجربة «بكم أبيع عشان أربح 30%؟»: AskTrial بنسبته ونتيجته — ولا شيء يُخزن', async () => {
    renderAskScreen('owner');
    typeAndSend('بكم أبيع عشان أربح 30%؟');
    await settle();
    // الشكل تجربة (901): النسبة والنتيجة والسطر «للتجربة فقط»، ولا جدول ولا حفظ
    expect(document.querySelector('[data-sim-a84-shape="trial"]')).not.toBeNull();
    expect(screen.getByText(/للتجربة فقط\. لا يُحفظ شيء/)).toBeTruthy();
    expect(screen.getByText('فوق التكلفة')).toBeTruthy();
    expect(document.querySelector('.sim-ask-table')).toBeNull();
  });
});

describe('MICRO-R8 · البند 2 — لا فلوس بضغطة: تحصيل من جواب يمرّ ببطاقة المراجعة، و«تراجع» يعيده', () => {
  test('«كم لي عند الناس؟» → «سجّل تحصيل» → «تأكيد» يغيّر الدين والصندوق، و«تراجع» يستعيد ما كان', async () => {
    let lastState: SimState | null = null;
    function Probe() {
      const s = useSim();
      useEffect(() => {
        lastState = s;
      });
      return null;
    }
    function Inner() {
      const dispatch = useSimDispatch();
      useEffect(() => {
        dispatch({ type: 'role/change', role: 'owner' });
        // eslint-disable-next-line react-hooks/exhaustive-deps -- مرة واحدة عند التركيب
      }, []);
      return (
        <>
          <AskWatcher />
          <AskScreen onDismiss={() => {}} />
        </>
      );
    }
    render(
      <SimProvider>
        <Probe />
        <Inner />
      </SimProvider>,
    );
    await settle();
    // صف «سجّل تحصيل» الأول لأقدم دين لك (الأقدم أولاً — قاعدة 2)
    const owed = [...lastState!.debts].filter((d) => d.side === 'forYou' && !d.settled && d.remaining > 0).sort((a, b) => a.since.localeCompare(b.since))[0]!;
    const partyTotal = () => lastState!.debts.filter((d) => d.side === 'forYou' && d.party === owed.party).reduce((t, d) => t + (d.settled ? 0 : d.remaining), 0);
    const cash = () => fundBalance(lastState!.movements, 'cash');
    const beforeDebt = partyTotal();
    const beforeCash = cash();
    typeAndSend('كم لي عند الناس؟');
    await settle();
    // السؤال وحده لا يغيّر شيئاً
    expect(partyTotal()).toBe(beforeDebt);
    expect(cash()).toBe(beforeCash);
    expect(document.querySelector('[data-sim-a84-shape="numberDetail"]')).not.toBeNull();
    // «سجّل تحصيل» تفتح بطاقة المراجعة ولا تحفظ شيئاً (قاعدة 2)
    fireEvent.click(screen.getAllByRole('button', { name: 'سجّل تحصيل' })[0]!);
    await settle();
    expect(document.querySelector('[data-ds-check="ask-draft-card"]')).not.toBeNull();
    expect(partyTotal()).toBe(beforeDebt);
    expect(cash()).toBe(beforeCash);
    // الحفظ من «تأكيد» وحدها
    fireEvent.click(screen.getByRole('button', { name: 'تأكيد' }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1000);
    });
    await settle();
    expect(beforeDebt - partyTotal()).toBe(owed.remaining);
    expect(cash() - beforeCash).toBe(owed.remaining);
    // «تراجع» يعيد الدين والصندوق كما كانا
    fireEvent.click(await screen.findByRole('button', { name: 'تراجع' }));
    await settle();
    expect(partyTotal()).toBe(beforeDebt);
    expect(cash()).toBe(beforeCash);
  });
});

describe('بند 6 — «كل الأسئلة» (أمر المالك 30/12/2026)', () => {
  test('الورقة (MICRO-R8 Q05–Q09): 11 موضوعاً مع سؤال مثال، وداخل الموضوع أسئله، والبحث يعرض السؤال وتحته موضوعه، والضغط يرسل السؤال ويجيب', async () => {
    renderAskScreen('owner');
    // صف الدخول في المحادثة الفارغة (آخر صفوف قائمة البداية؛ وعنوان القائمة في الرأس يحمل الاسم نفسه)
    fireEvent.click(screen.getAllByText('كل الأسئلة').at(-1)!);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(200);
    });
    const sheet = document.querySelector('[data-ds-check="ask-questions-sheet"]') as HTMLElement;
    expect(sheet).not.toBeNull();
    // الموضوعات الأحد عشر بالترتيب، وتحت كل واحد سؤال كمثال
    const topics = [...sheet.querySelectorAll('[data-sim-ask-topic]')].map((x) => x.getAttribute('data-sim-ask-topic'));
    expect(topics).toEqual(['الفلوس الموجودة', 'الربح', 'المبيعات', 'المصاريف', 'لي عند الناس', 'عليّ', 'الطلبات', 'المنتجات والأسعار', 'الزبائن والموردون', 'فلوسي والمشروع', 'صورة كاملة']);
    expect(within(sheet).getByText('كم معي الآن؟')).toBeTruthy();
    // داخل موضوع: أسئله كلها (Q08)
    fireEvent.click(within(sheet).getByText('لي عند الناس'));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(100);
    });
    expect(within(sheet).getByText('مين متأخر علي؟')).toBeTruthy();
    // البحث (Q06): السؤال وتحته موضوعه
    const search = within(sheet).getByLabelText('ابحث في الأسئلة') as HTMLInputElement;
    fireEvent.change(search, { target: { value: 'صناديق' } });
    await act(async () => {
      await vi.advanceTimersByTimeAsync(100);
    });
    expect(within(sheet).getByText('كم دخل للصناديق وكم خرج هالشهر؟')).toBeTruthy();
    // لا نتيجة (Q07): زر يرسل الكلمة إلى مايكرو
    fireEvent.change(search, { target: { value: 'طيران' } });
    await act(async () => {
      await vi.advanceTimersByTimeAsync(100);
    });
    expect(within(sheet).getByRole('button', { name: /اسأل مايكرو عن/ })).toBeTruthy();
    fireEvent.change(search, { target: { value: '' } });
    await act(async () => {
      await vi.advanceTimersByTimeAsync(100);
    });
    // الضغط على سؤال داخل الموضوع يرسله إلى المحادثة نفسها
    fireEvent.click(within(sheet).getByText('مين متأخر علي؟'));
    await settle();
    expect(screen.getAllByText(/متأخر/).length).toBeGreaterThanOrEqual(1);
    expect(document.querySelector('[data-ds-check="ask-questions-sheet"]')).toBeNull();
  });

  test('البداية (MICRO-R8 Q01–Q02): ثلاثة أسئلة من حال المشروع اليوم، والأول ومعه سببه — دفعة فات موعدها أولاً', async () => {
    renderAskScreen('owner');
    const chips = [...document.querySelectorAll('.mds-ask-suggestion')].map((c) => c.textContent ?? '');
    // ثلاثة أسئلة ثم «كل الأسئلة»
    expect(chips.length).toBe(4);
    // البذرة فيها دفعات فات موعدها فالسؤال الأول «شو أهم إشي أعمله اليوم؟» وسببه مكتوب
    expect(chips[0]).toContain('شو أهم إشي أعمله اليوم؟');
    expect(chips[0]).toContain('دفعة فات موعدها');
    // والثاني والثالث من موضوعين مختلفين
    expect(chips[1]).not.toBe(chips[2]);
  });

  test('سؤال فيه [اسم] (MICRO-R8 Q10–Q11): يفتح قائمة الأسماء أولاً ثم يُرسل السؤال كاملاً', async () => {
    renderAskScreen('owner');
    fireEvent.click(screen.getAllByText('كل الأسئلة').at(-1)!);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(200);
    });
    const sheet = document.querySelector('[data-ds-check="ask-questions-sheet"]') as HTMLElement;
    fireEvent.click(within(sheet).getByText('لي عند الناس'));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(100);
    });
    // السؤال في القائمة بمكان الاسم شرطة بارزة (Q07)
    const row = sheet.querySelector('[data-sim-ask-question="42"]') as HTMLElement;
    expect(row.textContent).toBe('كم ضل على اسم؟');
    expect(row.querySelector('.sim-a84-q-slot')?.textContent).toBe('اسم');
    fireEvent.click(row);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(200);
    });
    // قائمة الأسماء (Q10): عنوانها السؤال و«من؟»، وبحث بالاسم، وكل صف فيه الاسم كما كُتب ومبلغ الدين وعمره
    const pick = document.querySelector('[data-ds-check="ask-pick-sheet"]') as HTMLElement;
    expect(pick).not.toBeNull();
    const names = within(pick)
      .getAllByRole('button')
      .map((b) => b.textContent ?? '')
      .filter((text) => text !== '');
    expect(names.length).toBeGreaterThan(0);
    expect(names.some((n) => n.includes('خالد الزعبي'))).toBe(true);
    // عنوان الورقة: السؤال ومكان الاسم «من»
    expect(within(pick).getByRole('heading', { name: 'كم ضل على من؟' })).toBeTruthy();
    // كل صف فيه مبلغ دين فمعه عمره — والمبالغ تمرّ في Money (تخفى مع «إخفاء المبالغ»)
    // كل صف دين مبلغه في Money (فتخفى مع «إخفاء المبالغ» — Q12)، وصف الزبون بلا دين بلا مبلغ
    expect(pick.querySelectorAll('.mds-object-row .mds-money').length).toBe(names.filter((n) => n.includes('قبل')).length);
    expect(names.some((n) => !n.includes('قبل'))).toBe(true);
    const search = within(pick).getByLabelText('ابحث بالاسم') as HTMLInputElement;
    fireEvent.change(search, { target: { value: 'خالد' } });
    await act(async () => {
      await vi.advanceTimersByTimeAsync(100);
    });
    const one = within(pick).getByRole('button', { name: /خالد الزعبي/ });
    expect(one.textContent).toContain('خالد الزعبي');
    fireEvent.click(one);
    await settle();
    // السؤال أُرسل كاملاً بالاسم كما كُتب — همزاته باقية
    expect(screen.getByText('كم ضل على خالد الزعبي؟')).toBeTruthy();
    expect(screen.getByText(/بقي عليه هذا|لا دين باسم خالد الزعبي/)).toBeTruthy();
    expect(document.querySelector('[data-ds-check="ask-pick-sheet"]')).toBeNull();
    expect(document.querySelector('[data-ds-check="ask-questions-sheet"]')).toBeNull();
  });

  test('بعد كل جواب سؤالان مرتبطان من موضوعه', async () => {
    renderAskScreen('owner');
    typeAndSend('كم مبيعات اليوم؟');
    await settle();
    const chips = [...document.querySelectorAll('.mds-ask-suggestion')].map((c) => c.textContent ?? '');
    expect(chips.length).toBe(2);
    // من موضوع الدخل والمبيعات: الدخل أو المعدل أو الخرج — لا الديون
    expect(chips.every((c) => ['كم دخل هذا الأسبوع؟', 'كم معدل الطلب عندي؟', 'كم خرج هذا الأسبوع؟'].some((q) => c.includes(q)))).toBe(true);
  });
});

describe('MICRO-R8 · البند 4 — حين لا يفهم مايكرو: الإذن مرة واحدة، والمساعد الذكي بأمثلة ثابتة (C03–C15)', () => {
  test('«لا ترسل» (C12): لم يُرسل شيء وأقرب سؤالين و«كل الأسئلة» — والرفض للحساب فلا يُسأل ثانية (C13)', async () => {
    renderAskScreen('owner', probeAssistant);
    typeAndSend('كيف الطقس اليوم؟');
    await settle();
    press('لا ترسل');
    await act(async () => {
      await vi.advanceTimersByTimeAsync(80);
    });
    expect(consentText()).toBe('refused');
    expect(screen.getByText(ASSISTANT_TEXTS.refused)).toBeTruthy();
    expect(consentOf()).toBeNull();
    const refused = document.querySelector('[data-sim-ask-assistant-refused]') as HTMLElement;
    expect(refused).not.toBeNull();
    // أقرب سؤالين صفاً، ثم «كل الأسئلة» — والضغط يرسل السؤال المقصود
    const rows = within(refused).getAllByRole('button');
    expect(rows.length).toBeGreaterThanOrEqual(3);
    expect(within(refused).getByText('كل الأسئلة')).toBeTruthy();
    // سؤال غير مفهوم آخر: لا بطاقة ثانية — الرفض يُذكر (C13)
    typeAndSend('وين أرخص محل قهوة؟');
    await settle();
    expect(screen.getAllByText(ASSISTANT_TEXTS.refused).length).toBe(2);
    expect(consentOf()).toBeNull();
    fireEvent.click(within(document.querySelector('[data-sim-ask-assistant-refused]') as HTMLElement).getAllByRole('button')[0]!);
    await settle();
    // السؤال أُرسل فأُجيب جوابه من البيانات — لم يُكتب في الحقل
    const field = screen.getByLabelText('اكتب سؤالك لمايكرو') as HTMLTextAreaElement;
    expect(field.value).toBe('');
    expect(screen.getAllByText(/\d/).length).toBeGreaterThanOrEqual(1);
  });

  test('«أرسل السؤال» (C06→C08): الإذن يُذكر للحساب، والجواب نصيحة عامة بإطار بلا شعار ولا رقم كبير — والتالي بلا بطاقة', async () => {
    renderAskScreen('owner', probeAssistant);
    typeAndSend('كيف الطقس اليوم؟');
    await settle();
    press('أرسل السؤال');
    // C06: «يُرسل الآن» — البطاقة باقية وزراها لا يعملان، وحركة التفكير الموجودة
    const busy = consentOf();
    expect(busy).not.toBeNull();
    expect(within(busy!).getByRole('button', { name: 'أرسل السؤال' }).getAttribute('aria-busy')).toBe('true');
    expect((within(busy!).getByRole('button', { name: 'لا ترسل' }) as HTMLButtonElement).disabled).toBe(true);
    expect(document.querySelector('[data-sim-ask-assistant="sending"]')).not.toBeNull();
    expect(consentText()).toBe('granted');
    await settleAssistant();
    expect(consentOf()).toBeNull();
    // C08: «نصيحة عامة» بإطار، ومصدره يقول إنه لا يعرف المشروع — بلا شعار وبلا رقم كبير
    const advice = document.querySelector('.mds-ask-answer--advice') as HTMLElement;
    expect(advice).not.toBeNull();
    expect(advice.textContent).toContain('نصيحة عامة');
    expect(advice.textContent).toContain(adviceFor('طقس'));
    /* MICRO-R8/3 library-common.patch (جولة المكوّنات — البند 6): سطر المصدر صار فوق النصية وبكلام جديد. */
    expect(advice.textContent).toContain('نصيحة عامة من المساعد الذكي. لم يطّلع على أرقامك، وقد يخطئ.');
    expect(advice.querySelector('.mds-ask-answer-first')).toBeNull();
    expect(document.querySelector('.mds-ask-computed')).toBeNull();
    expect(consentText()).toBe('granted');
    // سؤال غير مفهوم آخر: يُرسل نصه وحده فوراً بلا بطاقة (C05)
    typeAndSend('وين أرخص محل قهوة؟');
    await settleAssistant();
    expect(document.querySelectorAll('.mds-ask-answer--advice').length).toBe(2);
    expect(consentOf()).toBeNull();
  });

  test('«عدّل» (C04): يغيّر ما يُرسل وحده — وفقاعة السؤال تأخذ النص الجديد بعد الإرسال (قاعدة 6)', async () => {
    renderAskScreen('owner', probeAssistant);
    typeAndSend('كيف الطقس اليوم؟');
    await settle();
    press('عدّل');
    const field = within(consentOf()!).getByLabelText('يُرسل') as HTMLInputElement;
    fireEvent.change(field, { target: { value: 'كيف أصوّر المنتج؟' } });
    // قبل الإرسال: فقاعة السؤال القديمة كما هي
    expect(screen.getByText('كيف الطقس اليوم؟')).toBeTruthy();
    fireEvent.click(within(consentOf()!).getByRole('button', { name: 'أرسل السؤال' }));
    await settleAssistant();
    expect(screen.getByText('كيف أصوّر المنتج؟')).toBeTruthy();
    expect(screen.queryByText('كيف الطقس اليوم؟')).toBeNull();
    expect(document.querySelector('.mds-ask-answer--advice')?.textContent).toContain('خلفية فاتحة');
  });

  test('فهمه (C07): السؤال واحد من الـ84 — أول جملة تقول ما فهمه، والرقم من بيانات مايكرو ومصدره «من بياناتك»', async () => {
    renderAskScreen('owner', probeAssistant);
    typeAndSend('كيف الطقس اليوم؟');
    await settle();
    press('أرسل السؤال');
    await settleAssistant();
    typeAndSend('أرباحي هالشهر شو صارت؟');
    await settleAssistant();
    expect(screen.getByText('تسأل عن ربح مشروعك هذا الشهر.')).toBeTruthy();
    // جواب واحد من الـ84 ليس نصيحة عامة: النصائح في المحادثة واحدة (الطقس)
    expect(document.querySelectorAll('.mds-ask-answer--advice').length).toBe(1);
    expect(screen.getAllByText('من بياناتك، تشرين الثاني حتى اليوم').length).toBeGreaterThanOrEqual(1);
  });

  test('عن المشروع ولا نعرف جوابه (C09) — أقرب سؤالين تحت الجملة، والضغط يرسل', async () => {
    renderAskScreen('owner', probeAssistant);
    typeAndSend('كيف الطقس اليوم؟');
    await settle();
    press('أرسل السؤال');
    await settleAssistant();
    typeAndSend('مصاري الشغل صارت كيف؟');
    await settleAssistant();
    expect(screen.getByText(ASSISTANT_TEXTS.project)).toBeTruthy();
    expect(document.querySelectorAll('.mds-ask-answer--advice').length).toBe(1);
    const nearest = document.querySelector('[data-sim-ask-assistant-nearest]') as HTMLElement;
    expect(nearest).not.toBeNull();
    const options = within(nearest).getAllByRole('button');
    expect(options.length).toBe(2);
    const answersBefore = document.querySelectorAll('.mds-ask-answer').length;
    fireEvent.click(options[0]!);
    await settleAssistant();
    // أُجيب من بيانات المشروع — ليس من المساعد
    expect(document.querySelectorAll('.mds-ask-answer').length).toBe(answersBefore + 1);
    expect(document.querySelectorAll('[data-sim-ask-assistant]').length).toBe(2);
  });

  test('الإيقاف من «الخصوصية» يسري فوراً (C13/C17): والمساعد متوقف، وزر التشغيل يرسل — وحتى أثناء الإرسال', async () => {
    renderAskScreen('owner', probeAssistant);
    typeAndSend('كيف الطقس اليوم؟');
    await settle();
    press('أرسل السؤال');
    await settleAssistant();
    // الإيقاف من الإعدادات (نفس ما يرسله المفتاح)
    act(() => {
      lastDispatch!({ type: 'settings/apply', patch: { assistant: 'stopped' } });
    });
    expect(consentText()).toBe('stopped');
    typeAndSend('وين أرخص محل قهوة؟');
    await settleAssistant();
    expect(screen.getByText(ASSISTANT_TEXTS.stopped)).toBeTruthy();
    expect(consentOf()).toBeNull();
    expect(document.querySelectorAll('.mds-ask-answer--advice').length).toBe(1);
    press(ASSISTANT_TEXTS.turnOn, document.querySelector('[data-sim-ask-assistant-stopped]')!.parentElement as HTMLElement);
    expect(consentText()).toBe('granted');
    await settleAssistant();
    expect(document.querySelectorAll('.mds-ask-answer--advice').length).toBe(2);
    // الإيقاف أثناء «يُرسل الآن»: لا جواب، بل «المساعد الذكي متوقف»
    act(() => {
      lastDispatch!({ type: 'settings/apply', patch: { assistant: 'granted' } });
    });
    typeAndSend('كيف أحسب ضريبة الدخل؟');
    await act(async () => {
      await vi.advanceTimersByTimeAsync(700);
    });
    act(() => {
      lastDispatch!({ type: 'settings/apply', patch: { assistant: 'stopped' } });
    });
    await settleAssistant();
    // الدورة المتوقفة الأولى صارت نصيحة بعد «شغّل»، فالواقفة الآن وحدها
    expect(screen.getAllByText(ASSISTANT_TEXTS.stopped).length).toBe(1);
    expect(document.querySelectorAll('[data-sim-ask-assistant="stopped"]').length).toBe(1);
    expect(document.querySelectorAll('.mds-ask-answer--advice').length).toBe(2);
  });

  test('فشل الإرسال (C11): «لم يكتمل الجواب» و«أعد المحاولة» — والإذن باقٍ (قاعدة 7)', async () => {
    renderAskScreen('owner', probeAssistant);
    typeAndSend('كيف الطقس اليوم؟');
    await settle();
    press('أرسل السؤال');
    await settleAssistant();
    act(() => {
      lastDispatch!({ type: 'toggles/set', patch: { assistantFail: true } });
    });
    typeAndSend('وين أرخص محل قهوة؟');
    await settleAssistant();
    expect(screen.getByText(ASSISTANT_TEXTS.failed)).toBeTruthy();
    expect(consentText()).toBe('granted');
    expect(consentOf()).toBeNull();
    expect(document.querySelectorAll('.mds-ask-answer--advice').length).toBe(1);
    act(() => {
      lastDispatch!({ type: 'toggles/set', patch: { assistantFail: false } });
    });
    fireEvent.click(screen.getByRole('button', { name: ASSISTANT_TEXTS.retry }));
    await settleAssistant();
    expect(screen.queryByText(ASSISTANT_TEXTS.failed)).toBeNull();
    expect(document.querySelectorAll('.mds-ask-answer--advice').length).toBe(2);
  });

  test('بلا إنترنت (C15) وحد اليوم (C14): جملتان — والإذن باقٍ، وأسئلة مشروعك بلا حد', async () => {
    renderAskScreen('owner', probeAssistant);
    typeAndSend('كيف الطقس اليوم؟');
    await settle();
    press('أرسل السؤال');
    await settleAssistant();
    // جهاز بلا إنترنت: جهاز الهاتف يقول ذلك (navigator.onLine)
    const onLine = Object.getOwnPropertyDescriptor(window.navigator, 'onLine');
    Object.defineProperty(window.navigator, 'onLine', { configurable: true, get: () => false });
    try {
      typeAndSend('وين أرخص محل قهوة؟');
      await settleAssistant();
      expect(screen.getByText(ASSISTANT_TEXTS.offline)).toBeTruthy();
      expect(consentText()).toBe('granted');
    } finally {
      if (onLine === undefined) delete (window.navigator as { onLine?: boolean }).onLine;
      else Object.defineProperty(window.navigator, 'onLine', onLine);
    }
    for (let i = 0; i < 20; i += 1) countSent();
    typeAndSend('كيف أنظم وقتي؟');
    await settleAssistant();
    expect(screen.getByText(ASSISTANT_TEXTS.limit)).toBeTruthy();
    // سؤال مشروع: يجيب من البيانات بلا حد
    resetAssistantDay();
    typeAndSend('كم مبيعات اليوم؟');
    await settle();
    expect(screen.getByText(/^مبيعات اليوم/)).toBeTruthy();
  });

  test('الجاهز بلا استئذان: سؤال مطمئن عليه يجاب جوابه ولا يظهر الاستئذان أصلاً', async () => {
    renderAskScreen('owner');
    typeAndSend('كم مبيعات اليوم؟');
    await settle();
    expect(document.querySelector('[data-sim-ask-assistant-consent]')).toBeNull();
    // س12 يجاب جوابه (الممحّك لم يغيره) — بيدأ بـ«مبيعات اليوم»
    expect(screen.getByText(/^مبيعات اليوم/)).toBeTruthy();
  });
});

describe('MICRO-R8 · البند 5 — «اسأل» في المشروع الفارغ (K01–K02) وبلا مشروع (N05)', () => {
  const stageProbe = (s: SimState) => `${projectStage(s)}|${s.ui.screen ?? ''}|${s.ui.sheet ?? ''}`;
  const stageText = () => document.querySelector('[data-sim-probe]')?.textContent ?? '';
  async function enterStage(stage: 'empty' | 'none') {
    renderAskScreen('owner', stageProbe);
    await settle();
    act(() => {
      lastDispatch!({ type: 'project/enter-stage', stage });
    });
    await settle();
  }
  const stageButton = () => document.querySelector('[data-sim-ask-stage-action]') as HTMLButtonElement | null;
  const chips = () => [...document.querySelectorAll('.mds-ask-suggestion')].map((c) => c.textContent ?? '');

  test('K01: المشروع الفارغ — ثلاثة أسئلة بلا سبب، ثم «كل الأسئلة»', async () => {
    await enterStage('empty');
    expect(stageText().startsWith('empty|')).toBe(true);
    expect(chips()).toEqual(['سجّل بيع 25 دينار', 'سجّل مصروف 7 دنانير', 'كيف أضيف طلباً؟', 'كل الأسئلة']);
  });

  test('K02: سؤال رقم ولا بيانات — «لم تسجّل أي بيع أو مصروف بعد» بلا رقم، وزر «سجّل أول بيع» يبدأ الرحلة', async () => {
    await enterStage('empty');
    typeAndSend('كم ربحت هالشهر؟');
    await settle();
    expect(screen.getByText('لم تسجّل أي بيع أو مصروف بعد، فلا ربح أحسبه.')).toBeTruthy();
    expect(stageButton()?.textContent).toBe('سجّل أول بيع');
    expect(document.querySelector('.mds-ask-computed')).toBeNull();
    expect(screen.queryByText(/\d\.\d{3}/)).toBeNull();
    fireEvent.click(stageButton()!);
    await settle();
    // الرحلة بدأت في المحادثة نفسها: سؤال المستخدم «سجّل بيع» دخل دورة
    expect(screen.getByText('سجّل بيع')).toBeTruthy();
    expect(document.querySelectorAll('[data-sim-ask-stage-action]').length).toBe(1);
  });

  test('«كيف أضيف طلباً؟» في المشروع الفارغ: كيف يُصنع الطلب، وزره يفتح ورقة طلب جديد', async () => {
    await enterStage('empty');
    typeAndSend('كيف أضيف طلباً؟');
    await settle();
    expect(screen.getByText('افتح «الطلبات» واضغط «سجّل أول طلب»: اسم الزبون، وما يطلب، وموعده.')).toBeTruthy();
    expect(stageButton()?.textContent).toBe('سجّل أول طلب');
    fireEvent.click(stageButton()!);
    await settle();
    expect(stageText()).toContain('newOrder:');
  });

  test('N05: بلا مشروع — «اسأل مايكرو / بلا مشروع»، والجواب «هذا يحتاج مشروعاً» وزر «أنشئ مشروعك» يفتح شاشة الاسم', async () => {
    await enterStage('none');
    expect(stageText().startsWith('none|')).toBe(true);
    expect(screen.getByText('بلا مشروع')).toBeTruthy();
    typeAndSend('كم مبيعات اليوم؟');
    await settle();
    expect(screen.getByText('هذا يحتاج مشروعاً، وليس عندك مشروع بعد.')).toBeTruthy();
    const button = stageButton();
    expect(button?.textContent).toBe('أنشئ مشروعك');
    expect(document.querySelector('.mds-ask-computed')).toBeNull();
    fireEvent.click(button!);
    await settle();
    expect(stageText()).toContain('|quickProject|');
  });
});

describe('البند 4 (أمر الوكيل الخامس) — سؤال المتابعة بعد جواب ربح', () => {
  test('«وبالشهر الماضي؟» بعد «كم ربحت هالشهر؟»: جواب ربح الشهر الماضي، بلا بطاقة إذن ولا «لم أفهم»', async () => {
    renderAskScreen('owner');
    typeAndSend('كم ربحت هالشهر؟');
    await settle();
    expect(document.querySelectorAll('.sim-ask-turn').length).toBe(1);
    typeAndSend('وبالشهر الماضي؟');
    await settle();
    const turns = document.querySelectorAll('.sim-ask-turn');
    expect(turns.length).toBe(2);
    const last = turns[1]!;
    expect(last.textContent).toContain('الشهر الماضي.');
    expect(last.querySelector('[data-sim-ask-assistant-consent]')).toBeNull();
    expect(last.textContent).not.toContain('لم أفهم');
    expect(last.textContent).not.toContain('عن أي شيء');
    // المصدر اسم الشهر الماضي لا «حتى اليوم»
    expect(last.textContent).not.toContain('حتى اليوم');
  });

  test('بلا سؤال سابق: «ومبارح؟» أول كلام → «عن أي شيء؟» بخيارات، لا بطاقة إذن', async () => {
    renderAskScreen('owner');
    typeAndSend('ومبارح؟');
    await settle();
    const fresh = document.querySelector('.sim-ask-turn')!;
    expect(fresh.textContent).toContain('عن أي شيء؟');
    expect(fresh.querySelector('[data-sim-ask-assistant-consent]')).toBeNull();
    expect(fresh.querySelectorAll('[data-sim-ask-plausible] button').length).toBeGreaterThan(0);
  });
});
