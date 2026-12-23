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
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useEffect } from 'react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { SimProvider, useSimDispatch } from '../state/store';
import { AskWatcher } from '../motion/askWatcher';
import { AskScreen, __resetAskSession } from './AskScreen';
import { availableQuestions, askRoleOf } from './ask';

afterEach(cleanup);
beforeEach(() => {
  __resetAskSession();
  window.localStorage.clear();
  vi.useFakeTimers({ shouldAdvanceTime: true });
});
afterEach(() => vi.useRealTimers());

/** تركّب الشاشة داخل المخزن ويضبط الدور (الحالة الابتدائية بلا دور — شاشة
 *  الأدوار — فالدور يُدخل بالفعل نفسه كما تفعله شاشة الأدوار). */
function renderAskScreen(role: 'owner' | 'driver' | null = 'owner') {
  function Harness() {
    const dispatch = useSimDispatch();
    useEffect(() => {
      if (role) dispatch({ type: 'role/change', role });
    }, []);
    return (
      <>
        {/* ت17: المراقب يحسم الطلب — الشاشة وحدها لا تحسم شيئاً (كما في التطبيق) */}
        <AskWatcher />
        <AskScreen onDismiss={() => {}} />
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
    expect(chip.textContent).toContain('ورشة الياسمين للخياطة');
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
    expect(chips.length).toBe(6); // §6: حتى 6 اقتراحات (79د)
    // الاقتراحات في المنطقة العائمة فوق مربع الكتابة (75ز1) لا في المحادثة
    expect(
      document.querySelector('.mds-ask-panel-writing')?.contains(chips[0] as Node),
    ).toBe(true);
    expect(
      document.querySelector('.mds-ask-panel-conversation')?.contains(chips[0] as Node),
    ).toBe(false);
    // الضغط يُرسل مباشرة (K2.4) — لا يكتب في الحقل
    const field = screen.getByLabelText('اكتب سؤالك لمايكرو') as HTMLTextAreaElement;
    const first = chips[0]!.textContent!;
    fireEvent.click(chips[0]!);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(60);
    });
    expect(field.value).toBe('');
    expect(screen.getByText(first)).toBeTruthy();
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

  test('سؤال مجهول: نص الرفض و3 اقتراحات لدور المستخدم', async () => {
    renderAskScreen('owner');
    typeAndSend('كيف الطقس اليوم؟');
    await settle();
    expect(screen.getByText('لا أعرف جواب هذا السؤال في هذه النسخة.')).toBeTruthy();
    expect(document.querySelectorAll('.mds-ask-suggestion').length).toBe(3);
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
