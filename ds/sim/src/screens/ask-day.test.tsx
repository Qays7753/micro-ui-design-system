/**
 * جولة المستخدم — Ask works (S4: «اسأل مايكرو» شاشة كاملة — K2):
 * الترحيب والاقتراحات في المحادثة الفارغة، س1 يجيب من البيانات الحية
 * بنتيجته المحسوبة وجدوله، س3 يسمّي المتأخر وعمر ديون تُعرض «منذ …» (بند 3)، س9 (ربح) من حساب المؤشرات نفسه،
 * سؤال مجهول يعرض اقتراحات الدور (تُرسل بالضغط مباشرة — K2.4)،
 * السائق عن المالية خارج صلاحيته، إخفاء المبالغ يسري على الأجوبة،
 * وبلا زر «ابدأ الاستماع» في المحتوى (K2.5: الصوت في مربع الكتابة
 * وحده).
 */
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { App } from '../App';
import { SimProvider } from '../state/store';
import { __resetAskSession } from '../ask/AskScreen';
import { __resetAskJourney } from '../ask/journey';

afterEach(cleanup);
beforeEach(() => {
  __resetAskSession();
  __resetAskJourney();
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
  test('§2.2/K2.4: المحادثة الفارغة — البداية في الوسط (الرمز 64) واقتراحات الدور فوق مربع الكتابة', async () => {
    await openAsk('Zman Greens');
    // §2.2 (MICRO-ASK-CHAT-1.0): البداية — الرمز 64 ثم «كيف أساعدك اليوم؟»
    // بنمط title-screen (المشروع صار في سطر الرأس الأول) لا جواب AskAnswer.
    expect(
      (document.querySelector('.mds-ask-panel-welcome-text') as HTMLElement)?.textContent,
    ).toBe('كيف أساعدك اليوم؟');
    expect(document.querySelector('.mds-ask-answer')).toBeNull();
    // اقتراحات المحادثة الفارغة: ثلاثة أسئلة ثم «كل الأسئلة» (MICRO-R8
    // القسم 2 — صف أفقي الـ79د أُلغي)، فوق مربع الكتابة
    const chips = document.querySelectorAll('.mds-ask-suggestion');
    expect(chips.length).toBe(4);
    expect(chips[0]?.closest('.mds-ask-panel-writing')).not.toBeNull();
  });

  test('س1: دخل هذا الأسبوع 409.750 د من 7 حركات + الجدول اليومي', async () => {
    await openAsk('Zman Greens');
    await askQuestion('كم دخل هذا الأسبوع؟');
    expect(screen.getAllByText(/دخل هذا الأسبوع/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/409\.750/).length).toBeGreaterThanOrEqual(1);
    // AskComputedResult الحقيقي: المصدر خلف «كيف حُسبت؟» في ورقة ثانية
    //  (رابط onClick — نقرة توافقية، لا لمس usePress)
    fireEvent.click(screen.getByRole('button', { name: /كيف حُسبت/ }));
    await act(async () => { await vi.advanceTimersByTimeAsync(60); });
    /* 167: سطر السياق يعزل تاريخه داخل bdi (13.21) فالمطابقة
       تقرأ نص السطر كاملًا من عنصر السياق بدل getByText المجزأ. */
    const ctxLines = [...document.querySelectorAll('.mds-ask-computed-context')]
      .map((el) => el.textContent);
    /* نافذة الأسبوع كما ترسمها الشاشات: WEEK_START..WEEK_END (الأحد إلى
       السبت) — صدق الأرقام: الجواب من مصدر شاشته لا نافذة يدوية. */
    expect(ctxLines.filter((t) => t === '7 حركات «داخل» من 22/11 إلى 28/11').length).toBeGreaterThanOrEqual(1);
  });

  test('س3: المستحقات تجيب بأبو محمد المتأخر وصف يفتح المتبقٍ عليه', async () => {
    await openAsk('Zman Greens');
    await askQuestion('مين عليه دين لي؟');
    /* DIAGNOSIS 219: جملة العدّ صارت أجزاء (الكلمة في جزئها والعدد في
       قناته) فقراءة الجملة تُقرأ من نصها الكامل كما يقرؤه قارئ الشاشة —
       getNodeText للاختبار يقرأ النص المباشر وحده فلا يرى العبارة المجزأة. */
    const sentence = (document.querySelector('.sim-ask-sentence') as HTMLElement)?.textContent ?? '';
    expect(sentence).toContain('عند ثلاثة زبائن');
    expect(screen.getAllByText(/متأخر/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/أبو محمد/).length).toBeGreaterThanOrEqual(1);
    /* بند 3 (أمر المالك 30/12/2026): الجدول يعرض عمر الدين «منذ …»
       لا تاريخ استحقاقه — د1 منذ 20/11/2026 => «منذ 7 أيام» على
       SIM_TODAY ‏27/11 (كلمة debtAgeWord من الشاشات نفسها). */
    expect(screen.getAllByText(/منذ (\d+ أيام|\d+ يوماً|يوم|يومين|أسبوعين|شهر|شهرين)/).length).toBeGreaterThanOrEqual(1);
    expect(screen.queryByText(/الاستحقاق/)).toBeNull();
  });

  test('س9: «كم ربحت؟» من حساب المؤشرات نفسه (بند 3)', async () => {
    await openAsk('Zman Greens');
    await askQuestion('كم ربحت هالشهر؟');
    /* MICRO-R8 (السؤال 11): الجملة المعتمدة «ربحت هذا الشهر.» وتحتها صافي
       المبيعات والمصاريف — من حساب المؤشرات نفسها («كيف حُسبت؟»). */
    expect(screen.getAllByText(/ربحت هذا الشهر/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/صافي المبيعات/).length).toBeGreaterThanOrEqual(1);
  });

  test('سؤال غير مفهوم: استئذان المساعد الذكي (بند 7) — «لا» ثم أقرب سؤال يُرسل مباشرة', async () => {
    await openAsk('Zman Greens');
    await askQuestion('كيف الطقس اليوم؟');
    /* بند 7 (أمر المالك 30/12/2026): أول سؤال غير مفهوم يستأذن
       «المساعد الذكي» بما سيُرسل (نص السؤال وحده) بزري موافق/لا —
       بند 4 القديم (النص و3 اقتراحات) صار هذا. */
    expect(screen.getAllByText(/لم أفهم سؤالك/).length).toBeGreaterThanOrEqual(1);
    const consent = document.querySelector('[data-sim-ask-assistant-consent]');
    expect(consent).not.toBeNull();
    fireEvent.click(within(consent as HTMLElement).getByRole('button', { name: 'لا' }));
    await act(async () => { await vi.advanceTimersByTimeAsync(80); });
    expect(screen.getByText('هذا السؤال يحتاج المساعد الذكي.')).toBeTruthy();
    // أقرب الأسئلة أزراراً: الضغط يرسل السؤال مباشرة — لا يكتبه في الحقل
    const field = screen.getByLabelText(/اكتب سؤالك لمايكرو/, { selector: 'textarea' }) as HTMLInputElement;
    const refused = document.querySelector('[data-sim-ask-assistant-refused]') as HTMLElement;
    const btn = within(refused).getAllByRole('button')[0]!;
    fireEvent.click(btn);
    await act(async () => { await vi.advanceTimersByTimeAsync(60); });
    expect(field.value).toBe('');
    await act(async () => { await vi.advanceTimersByTimeAsync(1300); });
    // السؤال أُرسل فأُجيب (لم يعد نص الرفض وحده آخر شيء)
    expect(screen.getAllByText(/دخل هذا الأسبوع|على السائق|المطلوب|توصيل/).length).toBeGreaterThanOrEqual(1);
  });

  test('س6: «سجّل مصروف 7 دنانير طباعة من الدرج» → رحلة كاملة: بطاقة ثم تأكيد واحد', async () => {
    await openAsk('Zman Greens');
    await askQuestion('سجّل مصروف 7 دنانير طباعة من الدرج');
    /* جولة «اسأل مايكرو» (أمر المالك 30/12/2026) البند 1ح: النوع
       إلزامي في المصروف — المبلغ (7 دنانير) والصندوق (الدرج = كاش)
       والبند (طباعة) من كلامه، والنوع لا يدل عليه الوصف فسؤاله
       الوحيد «أي نوع؟» (سؤال واحد كل مرة) ثم البطاقة. */
    expect(screen.queryByText(/هذه مسودة/)).toBeNull();
    expect(screen.getByText('أي نوع؟')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'نوع آخر' }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(300);
    });
    const sheet = document.querySelector('[data-ds-check="ask-category-sheet"]') as HTMLElement;
    fireEvent.click(within(sheet).getByText('أخرى'));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1300);
    });
    expect(screen.getByText('راجعها قبل أن أحفظها:')).toBeTruthy();
    const card = document.querySelector('[data-ds-check="ask-draft-card"]') as HTMLElement;
    expect(card.textContent).toContain('تسجيل مصروف');
    expect(card.textContent).toContain('7.000');
    expect(card.textContent).toContain('طباعة'); // البند من كلام المستخدم لا نصاً ثابتاً
    expect(card.textContent).toContain('أخرى'); // النوع من سؤاله (1ح)
    expect(card.textContent).toContain('الكاش');
    /* ك7: لا «احفظ» بعرض شاشة قديم — الزر الوحيد «تأكيد» وهو وحده
       يحفظ (لا شيء قبله). */
    expect(screen.queryByRole('button', { name: 'احفظ' })).toBeNull();
    await press(screen.getByRole('button', { name: 'تأكيد' }));
    /* §6 (بلا الصف 5): «يحفظ…» ثم الإيصال يثبت (receipt-hold) ثم تنزل
       المحادثة معتمة فتسجَّل الحركة عند اكتمال الخروج ثم Toast التراجع. */
    await act(async () => {
      await vi.advanceTimersByTimeAsync(2500);
    });
    // المحادثة نزلت (خروج الورقة اكتمل) والحركة دخلت البيانات بفعل واحد
    expect(document.querySelector('.mds-sheet')).toBeNull();
    /* MICRO-R8 البند 1 (أمر المالك 30/12/2026): إشعار واحد بعد الحفظ من
       «اسأل» — «تم الحفظ» ومعه «تراجع»؛ قطعة SavedNotice المشتركة تمتصّ
       Toast الهبوط القديم («سُجّل المصروف») فلا يجتمع إشعاران. */
    expect(screen.queryByText('سُجّل المصروف')).toBeNull();
    expect(screen.getByText('تم الحفظ')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'تراجع' })).toBeTruthy();
  });

  /* أمر الجولة 3 البند 6: زر «اسأل» في شريط السائق صار شعاراً ساكناً
     (بلا ضغط ولا ضغطة طويلة) فلا مدخل للسائق إلى اسأل من شريطه —
     اختبار «السائق يسأل عن المالية: خارج صلاحياتك» حُذف لأن مشهده
     (فتح السائق اسأل من الشريط) لم يعد موجوداً بالتصميم المعتمد. */

  test('إخفاء المبالغ يسري على الأجوبة', async () => {
    await openAsk('Zman Greens');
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
