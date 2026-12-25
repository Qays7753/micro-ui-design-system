/**
 * أدواتي-5 «راجع فكرتك» — الشاشة الحية على قالب §3: معيار 41 (كل شرط
 * في 4.4 يعطي نصه وحده، بالترتيب، وخطوة واحدة فقط) ومعيار 42 (لا رقم
 * ولا نسبة ولا شريط تقدم في النتيجة، والإجابات لا توجد في تخزين
 * الجهاز)، مع قواعد القالب: 6 (لا مراجعة قبل الزر)، والأقسام الثلاثة
 * بأسمائها، وقسم بلا صفوف لا يظهر، وإجابة المسافات وحدها غير مجابة،
 * والضغط على صف «ما يحتاج توضيحاً» يعيد إلى سؤاله ويركّز عليه، وشارة
 * «مراجعة قديمة» فوق الجملة تعود حديثة بضغط جديد، و«ابدأ من جديد»
 * بتوست و«تراجع»، وزر «افتح التكلفة والسعر» يفتح الأداة 1 فارغة
 * والرجوع منها يعيد إلى المراجعة كما تُركت (ذاكرة الجلسة — بند 6).
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { App } from '../../App';
import { SimProvider } from '../../state/store';
import { resetToolMemory } from '../../tools/toolsMemory';
import { DATA_VERSION } from '../../state/storage';

afterEach(cleanup);
beforeEach(() => {
  window.localStorage.clear();
  resetToolMemory();
});

async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1, pointerType: 'touch' });
  fireEvent.pointerUp(target, { pointerId: 1, pointerType: 'touch' });
  fireEvent.click(target);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
}

function renderApp() {
  return render(
    <SimProvider>
      <App />
    </SimProvider>,
  );
}

/** الدخول من لوحة المطوّر (لا مدخل ظاهر قبل شاشة «أدواتي»). */
async function openIdeaTool() {
  cleanup();
  renderApp();
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
  const badge = document.querySelector('[data-sim-version]')!;
  await act(async () => {
    fireEvent.pointerDown(badge, { pointerId: 1 });
    await new Promise((r) => setTimeout(r, 600));
    fireEvent.pointerUp(badge, { pointerId: 1 });
  });
  const key = screen.getByRole('switch', { name: 'إظهار شريط المطوّر' }) as HTMLInputElement;
  await act(async () => {
    fireEvent.pointerDown(key, { pointerId: 1 });
    fireEvent.pointerUp(key, { pointerId: 1 });
    fireEvent.click(key);
  });
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
  fireEvent.pointerDown(document.querySelector('.mds-sheet-scrim') ?? document.querySelector('.mds-sheet')!, { pointerId: 2 });
  await act(async () => {
    await new Promise((r) => setTimeout(r, 300));
  });
  await press(screen.getByText('ورشة الياسمين للخياطة'));
  const barBadge = document.querySelector('[data-sim-bar] [data-sim-version]')!;
  await act(async () => {
    fireEvent.pointerDown(barBadge, { pointerId: 1 });
    await new Promise((r) => setTimeout(r, 600));
    fireEvent.pointerUp(barBadge, { pointerId: 1 });
  });
  await press(document.querySelector('[data-sim-open-idea-tool]')!);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 120));
  });
  expect(document.querySelector('[data-sim-screen-body="ideaTool"]')).toBeTruthy();
}

const QUESTIONS = [
  'ماذا ستبيع أو تقدم؟',
  'من سيشتري؟',
  'كم تتوقع تكلفة الوحدة وسعرها؟',
  'كيف ستصل لأول عميل؟',
  'ما الذي تحتاج التأكد منه قبل البدء؟',
];

function area(label: string): HTMLTextAreaElement {
  return screen.getByLabelText(label) as HTMLTextAreaElement;
}

async function type(label: string, text: string) {
  fireEvent.change(area(label), { target: { value: text } });
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
}

async function review() {
  await press(screen.getByRole('button', { name: 'راجع الإجابات' }));
}

describe('أدواتي-5 «راجع فكرتك»', () => {
  test('معيار 41: كل شرط يعطي نصه وحده بالترتيب وخطوة واحدة فقط — والأقسام الثلاثة بأسمائها', async () => {
    await openIdeaTool();
    // بند 9 في 1.2: السطر بدل «اختياري» على الأسئلة الخمسة.
    expect(screen.getByText('أجب عمّا تعرفه فقط.')).toBeTruthy();
    for (const q of QUESTIONS) expect(area(q).value).toBe('');
    // 6: لا مراجعة قبل الزر.
    expect(screen.queryByText('خطوتك التالية')).toBeNull();

    // لا إجابة.
    await review();
    expect(screen.getByText('أجب عن سؤال واحد الآن.')).toBeTruthy();
    // الأقسام الثلاثة: الخطوة أولاً ثم «ما يحتاج توضيحاً» (الخمسة كلها)
    // — و«ما حددته» قسم بلا صفوف لا يظهر.
    expect(screen.queryByText('ما حددته')).toBeNull();
    expect(screen.getAllByText('ما تبيعه').length).toBe(1);

    // بلا مشترٍ.
    await type(QUESTIONS[0], 'صناديق هدايا جاهزة');
    await review();
    expect(screen.getByText('اسأل عميلاً محتملاً عن رأيه.')).toBeTruthy();
    expect(screen.queryByText('ما حددته')).toBeTruthy();
    // الإجابة في صف «ما حددته» تحت موضوعها.
    expect(screen.getByText('صناديق هدايا جاهزة', { selector: '.mds-object-row-caption' })).toBeTruthy();

    // بلا طريقة وصول.
    await type(QUESTIONS[1], 'أصدقاء المدرسة');
    await review();
    expect(screen.getByText('اسأل عميلاً محتملاً عن رأيه.')).toBeTruthy();

    // بلا تكلفة وسعر — سطر الجدول الثالث فيه زر الأداة 1.
    await type(QUESTIONS[3], 'إنستغرام');
    await review();
    expect(screen.getByText('احسب تكلفة أول نموذج في أداة «التكلفة والسعر».')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'افتح التكلفة والسعر' })).toBeTruthy();

    // بلا ما تتأكد منه.
    await type(QUESTIONS[2], 'التكلفة 7 والسعر 10');
    await review();
    expect(screen.getByText('حدد أصغر معلومة تحتاج التأكد منها قبل أول التزام مالي.')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'افتح التكلفة والسعر' })).toBeNull();

    // الكل مجاب — السطر الأخير فيه الزر أيضاً.
    await type(QUESTIONS[4], 'هل يشتري أحد بالفعل');
    await review();
    expect(screen.getByText('جرّب حساب تكلفة أول نسخة فعلية وقارنها بتقديرك.')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'افتح التكلفة والسعر' })).toBeTruthy();
    // «ما يحتاج توضيحاً» بلا صفوف لا يظهر، و«ما حددته» فيه الخمسة.
    expect(screen.queryByText('ما يحتاج توضيحاً')).toBeNull();
    expect(screen.getAllByText('ما تتأكد منه').length).toBe(1);
    // خطوة واحدة فقط: لا يظهر في الشاشة كلها سطر خطوة آخر.
    const sentences = [
      'أجب عن سؤال واحد الآن.',
      'اسأل عميلاً محتملاً عن رأيه.',
      'احسب تكلفة أول نموذج في أداة «التكلفة والسعر».',
      'حدد أصغر معلومة تحتاج التأكد منها قبل أول التزام مالي.',
    ];
    for (const s of sentences) expect(screen.queryByText(s)).toBeNull();
  }, 20000);

  test('معيار 42: لا رقم ولا نسبة ولا شريط تقدم — والإجابات بلا تخزين على الجهاز، وذاكرة الجلسة تبقى', async () => {
    await openIdeaTool();
    await type(QUESTIONS[0], '  صناديق هدايا  ');
    await type(QUESTIONS[1], '   ');
    await review();
    // إجابة المسافات وحدها غير مجابة: صفها في «ما يحتاج توضيحاً».
    expect(screen.getByText('من يشتري')).toBeTruthy();
    // لا رقم ولا نسبة ولا شريط تقدم ولا «N من 5» ولا ✓ في المراجعة —
    // داخل الأداة وحدها (لوحة المطوّر خارجها).
    const toolEl = document.querySelector('.sim-tool')!;
    expect(toolEl.querySelector('[role="progressbar"]')).toBeNull();
    expect(toolEl.textContent).not.toMatch(/من 5/);
    expect(toolEl.querySelector('svg[class*="done"]')).toBeNull();
    // لا شيء في تخزين الجهاز (بند 6: ذاكرة الجلسة وحدها) — المفاتيح
    // المحفوظة كلها للمحاكاة العامة، والشريحة لا تعرف الأداة أصلاً.
    const snapshot = window.localStorage.getItem(`micro-sim:v${DATA_VERSION}`);
    expect(snapshot).not.toContain('"tool-idea"');
    expect(snapshot).not.toContain('صناديق هدايا');

    // الخروج والعودة: يجد ما كتب (ذاكرة الجلسة) والمراجعة كما تُركت.
    await press(screen.getByRole('button', { name: 'رجوع إلى أدواتي' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 150));
    });
    expect(document.querySelector('[data-sim-screen-body="ideaTool"]')).toBeFalsy();
    await openIdeaTool();
    expect(area(QUESTIONS[0]).value).toBe('  صناديق هدايا  ');
    expect(screen.getByText('اسأل عميلاً محتملاً عن رأيه.')).toBeTruthy();
  }, 20000);

  test('الضغط على صف «ما يحتاج توضيحاً» يعيد إلى سؤاله ويركّز عليه — و«مراجعة قديمة» فوق الجملة ثم تعود حديثة', async () => {
    await openIdeaTool();
    await type(QUESTIONS[0], 'صناديق هدايا');
    await review();
    // التركيز بعد الضغط على جملة الخطوة (3.2) — ثم الضغط على صف غير
    // مجاب يعيد إلى سؤاله.
    expect(document.activeElement?.getAttribute('data-sim-idea-step-name')).toBeTruthy();
    await press(screen.getByText('من يشتري'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 60));
    });
    expect(document.activeElement).toBe(area(QUESTIONS[1]));

    // تغيير إجابة يُظهر «مراجعة قديمة» فوق جملة الخطوة داخل سطحها،
    // والمراجعة القديمة نفسها باقية.
    await type(QUESTIONS[1], 'أصدقاء المدرسة');
    expect(screen.getByText('مراجعة قديمة')).toBeTruthy();
    expect(screen.getByText('اسأل عميلاً محتملاً عن رأيه.')).toBeTruthy();
    // الإعلال مرة واحدة.
    expect(screen.queryAllByText('تغيّرت الإجابات. المراجعة قديمة.').length).toBeLessThanOrEqual(1);
    // ضغط جديد يحدّث الخطوة ويزيل الشارة — والطريقة ما زالت ناقصة
    // (الجدول بالترتيب: بلا طريقة وصول قبل التكلفة).
    await review();
    expect(screen.queryByText('مراجعة قديمة')).toBeNull();
    expect(screen.getByText('اسأل عميلاً محتملاً عن رأيه.')).toBeTruthy();
    await type(QUESTIONS[3], 'إنستغرام');
    await review();
    expect(screen.getByText('احسب تكلفة أول نموذج في أداة «التكلفة والسعر».')).toBeTruthy();
  }, 20000);

  test('«افتح التكلفة والسعر» يفتح الأداة 1 فارغة والرجوع منها يعيد إلى المراجعة كما تُركت', async () => {
    await openIdeaTool();
    await type(QUESTIONS[0], 'صناديق هدايا');
    await type(QUESTIONS[1], 'أصدقاء المدرسة');
    await type(QUESTIONS[3], 'إنستغرام');
    await review();
    expect(screen.getByText('احسب تكلفة أول نموذج في أداة «التكلفة والسعر».')).toBeTruthy();
    await press(screen.getByRole('button', { name: 'افتح التكلفة والسعر' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    expect(document.querySelector('[data-sim-screen-body="pricingTool"]')).toBeTruthy();
    // فارغة ولا ينقل إليها شيئاً.
    expect((screen.getByLabelText('تكلفة الوحدة') as HTMLInputElement).value).toBe('');
    // الرجوع يعيد إلى المراجعة كما تُركت.
    await press(screen.getByRole('button', { name: 'رجوع إلى راجع فكرتك' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    expect(document.querySelector('[data-sim-screen-body="ideaTool"]')).toBeTruthy();
    expect(area(QUESTIONS[0]).value).toBe('صناديق هدايا');
    expect(screen.getByText('احسب تكلفة أول نموذج في أداة «التكلفة والسعر».')).toBeTruthy();
  }, 20000);

  test('«ابدأ من جديد» يفرّغ بلا سؤال و«تراجع» يعيد الحقول والمراجعة (3.5)', async () => {
    await openIdeaTool();
    await type(QUESTIONS[0], 'صناديق هدايا');
    await review();
    await press(screen.getByText('ابدأ من جديد'));
    expect(screen.getByText('فُرّغت الحقول.')).toBeTruthy();
    expect(area(QUESTIONS[0]).value).toBe('');
    expect(screen.queryByText('خطوتك التالية')).toBeNull();
    await press(screen.getByText('تراجع'));
    expect(area(QUESTIONS[0]).value).toBe('صناديق هدايا');
    expect(screen.getByText('اسأل عميلاً محتملاً عن رأيه.')).toBeTruthy();
  }, 20000);
});
