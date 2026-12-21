/**
 * جولة المستخدم — Ask works (S4: «اسأل مايكرو» شاشة كاملة — K2):
 * الترحيب والاقتراحات في المحادثة الفارغة، س1 يجيب من البيانات الحية
 * بنتيجته المحسوبة وجدوله، س3 يسمّي المتأخر، س9 (ربح) الرفض المهذب،
 * سؤال مجهول يعرض اقتراحات الدور (تُرسل بالضغط مباشرة — K2.4)،
 * السائق عن المالية خارج صلاحيته، إخفاء المبالغ يسري على الأجوبة،
 * وبلا زر «ابدأ الاستماع» في المحتوى (K2.5: الصوت في مربع الكتابة
 * وحده).
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { App } from '../App';
import { SimProvider } from '../state/store';
import { __resetAskSession } from '../ask/AskScreen';

afterEach(cleanup);
beforeEach(() => {
  __resetAskSession();
  window.localStorage.clear();
  vi.useFakeTimers({ shouldAdvanceTime: true });
});
afterEach(() => vi.useRealTimers());

async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
}

function type(label: RegExp, value: string, selector?: string) {
  const field = screen.getByLabelText(label, selector ? { selector } : {}) as HTMLInputElement;
  fireEvent.change(field, { target: { value } });
}

async function openAsk(row: string) {
  render(
    <SimProvider>
      <App />
    </SimProvider>,
  );
  await press(screen.getByText(row));
  await press(screen.getAllByRole('button', { name: 'اسأل مايكرو' })[0]!);
  // K2.1: شاشة كاملة (القرار 47) — وبلا زر «ابدأ الاستماع» في المحتوى (K2.5)
  expect(document.querySelector('.mds-ask-panel-sheet--screen')).not.toBeNull();
  expect(screen.queryByRole('button', { name: 'ابدأ الاستماع' })).toBeNull();
}

async function askQuestion(q: string) {
  type(/اكتب سؤالك لمايكرو/, q, 'textarea');
  await press(screen.getByRole('button', { name: 'أرسل' }));
  // §5.3: the AskThinking delay (1200ms) then the answer.
  await act(async () => {
    await vi.advanceTimersByTimeAsync(1300);
  });
}

describe('جولة المستخدم — اسأل مايكرو (K2 كاملة)', () => {
  test('75ز1/K2.4: المحادثة الفارغة — التحية في الوسط واقتراحات الدور فوق مربع الكتابة', async () => {
    await openAsk('ورشة الياسمين للخياطة');
    // القرار 75(ز1): التحية عنقود اللوحة في المحادثة الفارغة (الرمز 48
    // ثم السؤال بنمط title-section) لا جواب AskAnswer.
    expect(
      (document.querySelector('.mds-ask-panel-welcome-text') as HTMLElement)?.textContent,
    ).toContain('كيف أساعدك في ورشة الياسمين للخياطة اليوم؟');
    expect(document.querySelector('.mds-ask-answer')).toBeNull();
    // اقتراحات المحادثة الفارغة: حتى 4، في المنطقة العائمة فوق المربع
    const chips = document.querySelectorAll('.mds-ask-suggestion');
    expect(chips.length).toBe(6); // §6: حتى 6 اقتراحات (79د)
    expect(chips[0]?.closest('.mds-ask-panel-writing')).not.toBeNull();
  });

  test('س1: دخل هذا الأسبوع 294.750 د من 7 حركات + الجدول اليومي', async () => {
    await openAsk('ورشة الياسمين للخياطة');
    await askQuestion('كم دخل هذا الأسبوع؟');
    expect(screen.getAllByText(/دخل هذا الأسبوع/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/294\.750/).length).toBeGreaterThanOrEqual(1);
    // AskComputedResult الحقيقي: المصدر خلف «كيف حُسبت؟» في ورقة ثانية
    //  (رابط onClick — نقرة توافقية، لا لمس usePress)
    fireEvent.click(screen.getByRole('button', { name: /كيف حُسبت/ }));
    await act(async () => { await vi.advanceTimersByTimeAsync(60); });
    // ف21 (إصلاح 167): جملة السياق تعزل مقاطع التاريخ/الوقت داخل bdi
    // dir=ltr — فتفكّك النص على عناصر متعددة ولا يجده محوّد النص البسيط.
    // الجملة المرسومة تُقاس على نص السطر كاملاً (textContent) كما رُسمت.
    const sourceLines = Array.from(
      document.querySelectorAll('.mds-ask-computed-way, .mds-ask-computed-context'),
    ).map((el) => (el as HTMLElement).textContent);
    expect(
      sourceLines.filter((t) => t === '7 حركات «داخل» من 22/11 إلى 27/11').length,
    ).toBeGreaterThan(0); // 79: جملة السياق ظاهرة تحت الرقم
  });

  test('س3: المستحقات تجيب بأبو محمد المتأخر وصف يفتح المتبقٍ عليه', async () => {
    await openAsk('ورشة الياسمين للخياطة');
    await askQuestion('مين عليه دين لي؟');
    expect(screen.getAllByText(/عند ثلاثة عملاء/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/متأخر/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/أبو محمد/).length).toBeGreaterThanOrEqual(1);
  });

  test('س9: «كم ربحت؟» يُجاب بالرفض المهذب', async () => {
    await openAsk('ورشة الياسمين للخياطة');
    await askQuestion('كم ربحت هالشهر؟');
    expect(screen.getByText('لا أملك بيانات كافية لهذا السؤال.')).toBeTruthy();
  });

  test('سؤال غير موجود: يعرض 3 اقتراحات للدور — والضغط يُرسلها مباشرة (K2.4)', async () => {
    await openAsk('ورشة الياسمين للخياطة');
    await askQuestion('كيف الطقس اليوم؟');
    expect(screen.getAllByText('لا أعرف جواب هذا السؤال في هذه النسخة.').length).toBeGreaterThanOrEqual(1);
    const chips = document.querySelectorAll('.mds-ask-suggestion');
    expect(chips.length).toBe(3);
    // K2.4: الضغط يُرسل السؤال مباشرة — لا يكتبه في الحقل
    const field = screen.getByLabelText(/اكتب سؤالك لمايكرو/, { selector: 'textarea' }) as HTMLInputElement;
    fireEvent.click(chips[0]!);
    await act(async () => { await vi.advanceTimersByTimeAsync(60); });
    expect(field.value).toBe('');
    await act(async () => { await vi.advanceTimersByTimeAsync(1300); });
    // السؤال أُرسل فأُجيب (لم يعد نص الرفض وحده آخر شيء)
    expect(screen.getAllByText(/دخل هذا الأسبوع|على السائق|المطلوب|توصيل/).length).toBeGreaterThanOrEqual(1);
  });

  test('س6: «سجّل مصروف 7 دنانير طباعة» → بطاقة مسودة تُحفظ فتُغلق الشاشة', async () => {
    await openAsk('ورشة الياسمين للخياطة');
    await askQuestion('سجّل مصروف 7 دنانير طباعة من الدرج');
    expect(screen.getByText(/هذه مسودة/)).toBeTruthy();
    /* 79 §6 (ف4): المسودة صفوف مفتاح وقيمة — «النوع: خارج»
       و«البند: طباعة» (لا سطرًا سائبًا «خارج · طباعة»). */
    expect(screen.getByText('خارج')).toBeTruthy();
    expect(screen.getAllByText(/طباعة/).length).toBeGreaterThan(0); // البند نصه أطول من كلمة
    await press(screen.getByText('احفظ')); // 79 §6: «احفظ» بلا عرض الشاشة
    // ح40: ✓ 300 + ثبات 200 فـonSaveShown يغلق الشاشة (ورقة المسودة)، ثم حركة الإغلاق.
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1200);
    });
    // الشاشة أُغلقت والحركة دخلت البيانات (رصيد الدرج 271.250 − 7 = 264.250)
    expect(document.querySelector('.mds-sheet')).toBeNull();
  });

  test('السائق يسأل عن المالية: خارج صلاحياتك', async () => {
    await openAsk('عمر الزعبي');
    await askQuestion('كم دخل هذا الأسبوع؟');
    expect(screen.getByText('هذا خارج صلاحياتك في هذا المشروع.')).toBeTruthy();
  });

  test('إخفاء المبالغ يسري على الأجوبة', async () => {
    await openAsk('ورشة الياسمين للخياطة');
    // المجموعة 3 مع 115/K4: زر القائمة يفتح اللوحة (مربع الحساب حُذف
    // من الشريط). أخفِ المبالغ منها (Toggle هو الصف نفسه — checkbox
    // حقيقي يقلبه click واحد)
    await press(screen.getByRole('button', { name: 'القائمة' }));
    await screen.findByText('مشاريعي');
    fireEvent.click(document.querySelector('.mds-side-panel .mds-toggle-input')!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 80));
    });
    await press(screen.getAllByRole('button', { name: 'اسأل مايكرو' })[0]!);
    await askQuestion('كم في الصناديق الآن؟');
    expect(screen.queryByText(/595\.500/)).toBeNull();
    // إصلاح سجل #5: المخفي يعرضه Money «•••• د» (قاعدة الصدق §8) لا «—».
    // الرمز والوحدة عنصران منفصلان داخل Money — نبحث عن الرمز نفسه.
    expect(screen.getAllByText('••••').length).toBeGreaterThanOrEqual(1);
  });
});
