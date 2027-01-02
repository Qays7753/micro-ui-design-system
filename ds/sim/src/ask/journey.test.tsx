/**
 * journey.test.tsx — اختبارات طبقة رحلة اسأل (MICRO-ASK-CHAT-1.0 §4/§5/§6):
 * - رحلة العرض الكاملة: «سجّل مصروف» بلا مبلغ ولا صندوق → «كم دفعت؟» في
 *   وضع المبلغ (§4.2) → «من أين دفعتها؟» بأزرار AskReplies (§4.1) →
 *   «راجعها قبل أن أحفظها:» + بطاقة AskDraftCard (§5) → «تأكيد».
 * - ك3: لا اقتراحات ما دام سؤال أو بطاقة ينتظر. و§3.3: النص الإرشادي
 *   «أو اكتب جوابك…» (ومنه بعد زر keyboard) ثم «أو اكتب ما تريد تغييره…».
 * - ك7: لا شيء يُحفظ قبل «تأكيد». ك8: ضغطتان = عملية واحدة. ك9: لا زر
 *   جواب باقٍ بعد الاختيار. ك10: الحركة لا تُسجَّل إلا بعد اكتمال خروج
 *   المحادثة. ك11: «تراجع» يعكس العملية الواحدة (Toast والإيصال سواء).
 * - ك12: saveError — المحادثة لا تُغلق والبيانات كما هي.
 * - أسئلة الأشخاص فيها «بدون اسم» (أمر المالك) — رحلة البيع.
 * - §5.3: التعديل بالكتابة («خليها 8») — البطاقة تنتقل لا تُنسخ، و«تعديل»
 *   بأدواتها، و«تُركت» حين يغيّر المستخدم الموضوع ثم «فتح».
 */
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { useEffect, useState } from 'react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { SimProvider, useSim, useSimDispatch } from '../state/store';
import { AskWatcher } from '../motion/askWatcher';
import { AskJourneyToast, AskScreen, __resetAskSession } from './AskScreen';
import { __resetAskJourney } from './journey';
import type { SimState } from '../state/types';

afterEach(cleanup);
beforeEach(() => {
  __resetAskSession();
  __resetAskJourney();
  window.localStorage.clear();
  vi.useFakeTimers({ shouldAdvanceTime: true });
});
afterEach(() => vi.useRealTimers());

/** مسبار الحالة: آخر حالة مرّت في المخزن أمام الاختبارات. */
let lastState: SimState | null = null;
function StateProbe() {
  const s = useSim();
  useEffect(() => {
    lastState = s;
  });
  return null;
}

/** تركيب الشاشة والمراقبين وToast الهبوط داخل المخزن مع دور المالك —
 *  وخروج الشاشة عند onDismiss كما يفعل التطبيق (ui/openSheet null):
 *  Toast الهبوط يبقى فوق الشاشات بعد نزول المحادثة (§6 خطوة 9). */
let dismissScreen: () => void = () => {};
let reopenScreen: () => void = () => {};
let simDispatch: ((action: { type: 'toggles/set'; patch: { saveError?: boolean } }) => void) | null = null;
function renderAskScreen() {
  function Harness() {
    const dispatch = useSimDispatch();
    const [open, setOpen] = useState(true);
    useEffect(() => {
      dispatch({ type: 'role/change', role: 'owner' });
      dismissScreen = () => setOpen(false);
      reopenScreen = () => setOpen(true);
      simDispatch = dispatch as never;
      // eslint-disable-next-line react-hooks/exhaustive-deps -- مرة واحدة عند التركيب
    }, []);
    return (
      <>
        <AskWatcher />
        <StateProbe />
        {open ? <AskScreen onDismiss={dismissScreen} /> : null}
        <AskJourneyToast />
      </>
    );
  }
  render(
    <SimProvider>
      <Harness />
    </SimProvider>,
  );
}

/** تقدمة الزمن حتى تسكن المؤقتات (تفكير الرحلة 1200 + هوامش). */
async function settle() {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(1500);
  });
}

function typeAndSend(q: string) {
  const field = screen.getByLabelText('اكتب سؤالك لمايكرو') as HTMLTextAreaElement;
  fireEvent.change(field, { target: { value: q } });
  const send = screen.getByRole('button', { name: 'أرسل' });
  fireEvent.pointerDown(send, { pointerId: 1 });
  fireEvent.pointerUp(send, { pointerId: 1 });
}

/** كتابة مبلغ في وضع المبلغ: القرار 81 (2027-01-02) — لوحة أرقام الهاتف
 * لا لوحة خاصة، فالكتابة على الحقل نفسه، ثم زر الإرسال. */
function keypadAmount(digits: string[]) {
  const field = screen.getByLabelText('أدخل المبلغ') as HTMLInputElement;
  expect(field.getAttribute('inputmode')).toBe('decimal');
  // أسماء الأرقام المعربة إلى الأرقام (لوحة الهاتف تكتب الأرقام)
  const map: Record<string, string> = { صفر: '0', واحد: '1', اثنان: '2', ثلاثة: '3', أربعة: '4', خمسة: '5', ستة: '6', سبعة: '7', ثمانية: '8', تسعة: '9', '٫': '.' };
  const typed = digits.map((d) => map[d] ?? d).join('');
  fireEvent.change(field, { target: { value: typed } });
  fireEvent.pointerDown(screen.getByRole('button', { name: 'أرسل' }), { pointerId: 1 });
  fireEvent.pointerUp(screen.getByRole('button', { name: 'أرسل' }), { pointerId: 1 });
}

/** اختيار نوع في ورقة «نوع آخر» (1ح: قائمة التصنيفات كلها). */
async function pickCategory(label: string) {
  fireEvent.click(screen.getByRole('button', { name: 'نوع آخر' }));
  // نبضة الجواب 200 قبل معالجة الضغطة (§4.1)
  await act(async () => {
    await vi.advanceTimersByTimeAsync(300);
  });
  const sheet = document.querySelector('[data-ds-check="ask-category-sheet"]') as HTMLElement;
  expect(sheet).not.toBeNull();
  fireEvent.click(within(sheet).getByText(label));
  await settle();
}

/** مسار الرحلة الكامل حتى البطاقة تنتظر (مصروف 7 دنانير من الكاش) —
 *  1ح: المبلغ ثم النوع (إجباري) ثم الصندوق. */
async function walkToCard() {
  typeAndSend('سجّل مصروف');
  await settle();
  keypadAmount(['سبعة']);
  await settle();
  expect(screen.getByText('أي نوع؟')).toBeTruthy();
  await pickCategory('أخرى');
  fireEvent.click(screen.getByRole('button', { name: 'نقد' }));
  await act(async () => {
    await vi.advanceTimersByTimeAsync(1800); // نبضة الجواب 200 + التفكير 1200
  });
}

const savedCount = () => lastState?.movements.filter((m) => m.saved).length ?? -1;

describe('رحلة اسأل — الأفعال (§4/§5/§6)', () => {
  test('وضع المبلغ مع سؤاله لا قبله (النموذج: think ثم say ثم box(amount)): أثناء تفكير السؤال مربع الكتابة نصي بزر الإيقاف، وبعد القول تفتح اللوحة وحدها', async () => {
    renderAskScreen();
    typeAndSend('سجّل مصروف');
    // أثناء التفكير (قبل settle): لا وضع مبلغ ولا لوحة — مربع نصي
    // وزر «أوقف الإجابة» كما في النموذج (box('text', {busy:true})).
    expect(document.querySelector('.mds-ask-panel-amount-input')).toBeNull();
    expect(screen.queryByRole('button', { name: 'أوقف الإجابة' })).not.toBeNull();
    await settle();
    // بعد القول: السؤال نصاً ووضع المبلغ معه — والحقل جاهز للكتابة
    // بلوحة أرقام الهاتف (القرار 81: لا لوحة خاصة داخل «اسأل»).
    expect(screen.getByText('كم دفعت؟')).toBeTruthy();
    const amountField = screen.getByLabelText('أدخل المبلغ') as HTMLInputElement;
    expect(amountField.getAttribute('inputmode')).toBe('decimal');
    expect(document.querySelector('.mds-ask-panel-keypad')).toBeNull();
  });

  test('بند ما قبل النشر 4: «دفعت كهرباء» و«اشتريت قماش» تُفهمان — الفعل أمر بذاته، والبند من كلامه', async () => {
    renderAskScreen();
    // «دفعت كهرباء»: بلا «سجّل» أمامه — رحلة مصروف وسؤال المبلغ أول ناقص
    typeAndSend('دفعت كهرباء');
    await settle();
    expect(screen.getByText('كم دفعت؟')).toBeTruthy();
    keypadAmount(['سبعة']);
    await settle();
    fireEvent.click(screen.getByRole('button', { name: 'نقد' }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1800);
    });
    let card = document.querySelector('[data-ds-check="ask-draft-card"]') as HTMLElement;
    // البند من كلام المستخدم: «كهرباء» لا «مصروف»
    expect(card.textContent).toContain('كهرباء');
    // أغلق البطاقة أولًا (إلغاء) ثم الرحلة الثانية بكلامها
    fireEvent.click(screen.getByRole('button', { name: 'إلغاء' }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1200);
    });
    // «اشتريت قماش» كذلك — والبند «قماش»
    typeAndSend('اشتريت قماش');
    await settle();
    // سؤالا المبلغ كلاهما في المحادثة (الأولى بإيصالها الملغى)
    expect(screen.getAllByText('كم دفعت؟').length).toBe(2);
    keypadAmount(['اثنان']);
    await settle();
    // 1ح: قماش بلا تصنيف — سؤال النوع ثم الصندوق
    expect(screen.getByText('أي نوع؟')).toBeTruthy();
    await pickCategory('مواد وتغليف');
    fireEvent.click(screen.getByRole('button', { name: 'حساب' }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1800);
    });
    const cards = document.querySelectorAll('[data-ds-check="ask-draft-card"]');
    card = cards[cards.length - 1] as HTMLElement;
    expect(card.textContent).toContain('قماش');
  });

  test('بند 4 حرز السؤال: «كم دفعت؟» سؤالنا نفسه يذهب للمحرك لا للرحلة', async () => {
    renderAskScreen();
    typeAndSend('كم دفعت؟');
    await settle();
    // سؤال المحرك — لا رحلة: لا وضع مبلغ ولا سؤالها، والنص الإرشادي عادي
    expect(screen.queryByLabelText('أدخل المبلغ')).toBeNull();
    const field = screen.getByLabelText('اكتب سؤالك لمايكرو') as HTMLTextAreaElement;
    expect(field.placeholder).not.toBe('أو اكتب جوابك…');
    // «شو اشتريت اليوم؟» كذلك سؤال
    typeAndSend('شو اشتريت اليوم؟');
    await settle();
    expect(screen.queryByLabelText('أدخل المبلغ')).toBeNull();
    expect((screen.getByLabelText('اكتب سؤالك لمايكرو') as HTMLTextAreaElement).placeholder).not.toBe(
      'أو اكتب جوابك…',
    );
  });

  test('رحلة العرض: مصروف بلا مبلغ ولا صندوق → السؤالان → البطاقة → التأكيد بعملية واحدة', async () => {
    renderAskScreen();
    const before = savedCount();
    // §4.2: السؤال الأول «كم دفعت؟» والمربع في وضع المبلغ
    typeAndSend('سجّل مصروف');
    await settle();
    expect(screen.getByText('كم دفعت؟')).toBeTruthy();
    expect(screen.getByLabelText('أدخل المبلغ')).toBeTruthy();
    // ك3: لا اقتراحات في الصفحة ما دام سؤال ينتظر
    expect(document.querySelectorAll('.mds-ask-suggestion').length).toBe(0);
    // ك7: لم يُحفظ شيء بعد
    expect(savedCount()).toBe(before);
    // §4.1/1ح: السؤال الثاني «أي نوع؟» بأزرار التصنيفات (الأكثر
    //  استعمالاً ثم «نوع آخر»)، والثالث أزرار الصناديق
    keypadAmount(['سبعة']);
    await settle();
    expect(screen.getByText('أي نوع؟')).toBeTruthy();
    expect(document.querySelector('[data-ds-check="ask-replies"]')!.textContent).toContain('نوع آخر');
    await pickCategory('أخرى');
    expect(screen.getByText('من أين دفعتها؟')).toBeTruthy();
    const replies = document.querySelector('[data-ds-check="ask-replies"]');
    expect(replies).not.toBeNull();
    expect(replies!.textContent).toContain('نقد');
    expect(replies!.textContent).toContain('حساب');
    // ك3 ما زال: بطاقة/سؤال ينتظر
    expect(document.querySelectorAll('.mds-ask-suggestion').length).toBe(0);
    fireEvent.click(screen.getByRole('button', { name: 'نقد' }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1800);
    });
    // ك9: الأزرار زالت واختيار المستخدم صار رسالته
    expect(document.querySelector('[data-ds-check="ask-replies"]')).toBeNull();
    expect(screen.getByText('راجعها قبل أن أحفظها:')).toBeTruthy();
    // §5: البطاقة مكوّن المكتبة نفسه — عنوان وقيمة وصفوف وثلاثة أزرار
    const card = document.querySelector('[data-ds-check="ask-draft-card"]') as HTMLElement;
    expect(card).not.toBeNull();
    expect(card.textContent).toContain('تسجيل مصروف');
    expect(card.textContent).toContain('7.000');
    expect(card.textContent).toContain('البند');
    expect(card.textContent).toContain('الصندوق');
    expect(card.textContent).toContain('نقد');
    expect(screen.getByRole('button', { name: 'تأكيد' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'تعديل' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'إلغاء' })).toBeTruthy();
    // §3.3: النص الإرشادي لبطاقة تنتظر
    expect((screen.getByLabelText('اكتب سؤالك لمايكرو') as HTMLTextAreaElement).placeholder).toBe(
      'أو اكتب ما تريد تغييره…',
    );
    // ك7: البطاقة تنتظر ولا شيء محفوظ
    expect(savedCount()).toBe(before);
    // ك8: ضغطتان سريعتان على «تأكيد» — عملية واحدة
    const confirm = screen.getByRole('button', { name: 'تأكيد' });
    fireEvent.click(confirm);
    fireEvent.click(confirm);
    // §6 خطوة 1-2: «جارٍ الحفظ…» ثم الإيصال — ولا حركة قبل اكتمال الخروج (ك10)
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1000);
    });
    expect(savedCount()).toBe(before); // مسلّح فقط — الإيصال يثبت
    expect(document.querySelector('.mds-ask-draft-card--receipt')).not.toBeNull();
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1400); // receipt-hold 420 + الخروج + Toast 300
    });
    expect(savedCount()).toBe(before + 1); // فعل واحد رغم الضغطتين (ك8)
    const saved = lastState!.movements[lastState!.movements.length - 1]!;
    expect(saved.amount).toBe(7000);
    expect(saved.fund).toBe('cash');
    expect(saved.type).toBe('out');
    // §6 خطوة 9: Toast «سُجّل المصروف» وفيه «تراجع»
    expect(screen.getByText('سُجّل المصروف')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'تراجع' }));
    // ك11: العملية الواحدة عكست — الرصيد كما كان
    expect(savedCount()).toBe(before);
    expect(screen.getByText('تراجعت عن المصروف')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'تراجع' })).toBeNull();
  });

  test('§3.3: بعد زر keyboard النص الإرشادي «أو اكتب جوابك…» والكتابة جواب صحيح', async () => {
    renderAskScreen();
    typeAndSend('سجّل مصروف');
    await settle();
    // زر keyboard والمبلغ فارغ (DECISIONS 1): الميكروفون يبقى وبجانبه keyboard
    fireEvent.click(screen.getByRole('button', { name: 'رجوع إلى الكتابة' }));
    const field = screen.getByLabelText('اكتب سؤالك لمايكرو') as HTMLTextAreaElement;
    expect(field.placeholder).toBe('أو اكتب جوابك…');
    fireEvent.change(field, { target: { value: '7.5 دنانير' } });
    fireEvent.pointerDown(screen.getByRole('button', { name: 'أرسل' }), { pointerId: 1 });
    fireEvent.pointerUp(screen.getByRole('button', { name: 'أرسل' }), { pointerId: 1 });
    await settle();
    // الجواب المكتوب قيمة صحيحة: 7.500 د — ثم سؤال النوع فالصندوق (1ح)
    expect(screen.getByText('أي نوع؟')).toBeTruthy();
    await pickCategory('أخرى');
    expect(screen.getByText('من أين دفعتها؟')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'نقد' }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1800);
    });
    const card = document.querySelector('[data-ds-check="ask-draft-card"]') as HTMLElement;
    expect(card.textContent).toContain('7.500');
  });

  test('بيع بلا سؤال للزبون (1ح جولة اسأل مايكرو): المبلغ فالصندوق مباشرة، وصف «أضف اسماً» في البطاقة', async () => {
    renderAskScreen();
    const before = savedCount();
    typeAndSend('سجّل بيع');
    await settle();
    expect(screen.getByText('كم قبضت؟')).toBeTruthy();
    keypadAmount(['اثنان', 'خمسة']);
    await settle();
    // 1ح: لا يسأل عن الزبون — الصندوق مباشرة بعد المبلغ
    expect(screen.queryByText('ممن؟')).toBeNull();
    expect(screen.getByText('أين أضعها؟')).toBeTruthy();
    // قرار المالك 24/12/2026: صندوقان فقط (الكاش والحساب) — حُذفت
    // «المحفظة» فنضغط «الحساب» (سطر الصندوق وحده في ملف الخامس).
    fireEvent.click(screen.getByRole('button', { name: 'حساب' }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1800);
    });
    const card = document.querySelector('[data-ds-check="ask-draft-card"]') as HTMLElement;
    expect(card.textContent).toContain('تسجيل بيع');
    // 1ح: صف الزبون الاختياري — «أضف اسماً» لا «بدون اسم» ولا عميل فارغ
    expect(card.textContent).toContain('أضف اسماً');
    expect(card.textContent).not.toContain('بدون اسم');
    fireEvent.click(screen.getByRole('button', { name: 'تأكيد' }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(2400);
    });
    expect(savedCount()).toBe(before + 1);
    const saved = lastState!.movements[lastState!.movements.length - 1]!;
    expect(saved.type).toBe('in');
    expect(saved.fund).toBe('account'); // قرار المالك: صندوقان فقط
    expect(saved.party).toBeNull();
    expect(screen.getByText('سُجّل البيع')).toBeTruthy();
  });

  test('ك12: saveError — «لم يكتمل الحفظ» والمحادثة لا تُغلق والبيانات كما هي', async () => {
    renderAskScreen();
    act(() => {
      // المفتاح من لوحة المحاكاة (toggles/set saveError) — كما يقلبه المالك
      simDispatch!({ type: 'toggles/set', patch: { saveError: true } });
    });
    await walkToCard();
    const before = savedCount();
    fireEvent.click(screen.getByRole('button', { name: 'تأكيد' }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1000);
    });
    // ك12: سطر المشكلة بلا اهتزاز، والبطاقة باقية والمحادثة مفتوحة
    expect(screen.getByText('لم يكتمل الحفظ، ولم تتغير أرقامك.')).toBeTruthy();
    expect(document.querySelector('[data-ds-check="ask-draft-card"]')).not.toBeNull();
    expect(savedCount()).toBe(before);
    expect(screen.getByRole('button', { name: 'أعد المحاولة' })).toBeTruthy();
  });

  test('§5.3 التعديل بالكتابة: «خليها 8» — البطاقة تنتقل بقيمتها الجديدة ولا نسختين', async () => {
    renderAskScreen();
    await walkToCard();
    const cardsBefore = document.querySelectorAll('[data-ds-check="ask-draft-card"]').length;
    expect(cardsBefore).toBe(1);
    typeAndSend('خليها 8');
    await settle();
    expect(screen.getByText('عدّلتها:')).toBeTruthy();
    const cards = document.querySelectorAll('[data-ds-check="ask-draft-card"]');
    expect(cards.length).toBe(1); // لا نسختان — انتقلت إلى آخر المحادثة
    expect(cards[0]!.textContent).toContain('8.000');
    /* النموذج (o.remove()): البطاقة القديمة وحدها رحلت — وصفها
       «راجعها قبل أن أحفظها:» باقٍ نصاً في دورته بلا بطاقته (وصف
       الانتقال الذي يظهر بلا بطاقته)، لا جملة محذوفة مع بطاقتها. */
    expect(screen.getByText('راجعها قبل أن أحفظها:')).toBeTruthy();
    const turns = document.querySelectorAll('.sim-ask-turn');
    const oldTurn = turns[turns.length - 2] as HTMLElement;
    expect(oldTurn.querySelector('[data-ds-check="ask-draft-card"]')).toBeNull();
    expect(oldTurn.textContent).toContain('راجعها قبل أن أحفظها:');
  });

  test('§5.3 «تعديل» بأدواتها: المبلغ حقل والصندوق ورقته، و«تم» يعيد الانتظار', async () => {
    renderAskScreen();
    await walkToCard();
    fireEvent.click(screen.getByRole('button', { name: 'تعديل' }));
    // التعديل: المبلغ صار حقلاً (AmountField) والصف تفتح ورقة الصندوق
    const card = document.querySelector('[data-ds-check="ask-draft-card"]') as HTMLElement;
    expect(card.querySelector('input')).not.toBeNull();
    const fundRow = [...card.querySelectorAll('.mds-ask-draft-row')].find((r) =>
      r.textContent!.includes('الصندوق'),
    ) as HTMLElement;
    // صف الصندوق في التعديل هو نفسه زر (rowNodes يرسم الصف القابل للضغط زراً)
    fireEvent.click(fundRow.tagName === 'BUTTON' ? fundRow : (fundRow.querySelector('button') as HTMLElement));
    // ورقة الصندوق فوق البطاقة — النقر داخل الورقة نفسها لا صف البطاقة
    const fundSheet = document.querySelector('[aria-label="الصندوق"]') as HTMLElement;
    expect(fundSheet).not.toBeNull();
    fireEvent.click(within(fundSheet).getByRole('button', { name: 'حساب' }));
    // «تم» يعيد البطاقة للانتظار بالصندوق الجديد
    fireEvent.click(screen.getByRole('button', { name: 'تم' }));
    const pending = document.querySelector('[data-ds-check="ask-draft-card"]') as HTMLElement;
    expect(pending.textContent).toContain('حساب');
    expect(screen.getByRole('button', { name: 'تأكيد' })).toBeTruthy();
  });

  test('§5.3 «تُركت»: سؤال جديد يترك البطاقة إيصالاً ينتظر، و«فتح» تعيده', async () => {
    renderAskScreen();
    await walkToCard();
    const before = savedCount();
    typeAndSend('كم في الصناديق الآن؟');
    await settle();
    // البطاقة صارت إيصال «لم يُحفظ، بانتظار تأكيدك» والسؤال ذهب للمحرك
    expect(screen.getByText('لم يُحفظ، بانتظار تأكيدك')).toBeTruthy();
    expect(screen.getByText('في الصناديق')).toBeTruthy();
    expect(savedCount()).toBe(before); // الرحلة لا تحفظ شيئاً
    fireEvent.click(screen.getByRole('button', { name: 'فتح' }));
    // «فتح»: البطاقة تنتظر كما كانت بأزرارها
    expect(screen.getByRole('button', { name: 'تأكيد' })).toBeTruthy();
    const card = document.querySelector('[data-ds-check="ask-draft-card"]') as HTMLElement;
    expect(card.textContent).toContain('7.000');
  });

  test('ك3/DECISIONS 2: النص العادي «اسأل أو اطلب…» حين لا شيء ينتظر، و«إلغاء» يترك إيصالاً بلا حفظ', async () => {
    renderAskScreen();
    expect((screen.getByLabelText('اكتب سؤالك لمايكرو') as HTMLTextAreaElement).placeholder).toBe(
      'اسأل أو اطلب…',
    );
    const before = savedCount();
    await walkToCard();
    fireEvent.click(screen.getByRole('button', { name: 'إلغاء' }));
    expect(screen.getByText('أُلغيت العملية، ولم يُحفظ شيء')).toBeTruthy();
    expect(savedCount()).toBe(before);
    // بلا بطاقة تنتظر: النص الإرشادي عاد عادياً
    expect((screen.getByLabelText('اكتب سؤالك لمايكرو') as HTMLTextAreaElement).placeholder).toBe(
      'اسأل أو اطلب…',
    );
  });
});

describe('رحلة اسأل — ألوان المال (القرار 85 §2.6)', () => {
  test('س1: الجملة بلون النص، والنتيحة وحدها وصفوف الجدول تأخذان معناها (داخل أخضر)', async () => {
    renderAskScreen();
    typeAndSend('كم دخل هذا الأسبوع؟');
    await settle();
    // §2.6: الجواب المكتوب جملة — مبلغها بلا مكوّن مالي ولا لون
    const sentence = document.querySelector('.sim-ask-sentence') as HTMLElement;
    expect(sentence.querySelector('.mds-money')).toBeNull();
    // النتيجة وحدها تأخذ لونها: سطر الطريق يقول «حركات «داخل»» → أخضر
    /* ع5 (التصليح 0.20.0): صنف المعنى يركب العزلَ الداخلي للرقم داخل
       عنقود القيمة — والعنقود نفسه يحمل نوع number-lg الحقيقي. */
    const computed = document.querySelector('.mds-ask-computed-value') as HTMLElement;
    expect(computed).not.toBeNull();
    expect(computed.className).toContain('mds-number-lg');
    expect(computed.querySelector('bdi')!.className).toContain('mds-ask-computed-value--in');
    /* ع5: الوحدة أخت العزل خارجه — الأرقام وحدها داخل العزل. */
    expect(computed.querySelector('bdi')!.textContent).not.toContain('د');
    expect(computed.querySelector('.mds-ask-computed-unit')!.textContent).toBe('د');
    // صفوف الجدول: رأسه «اليوم · الداخل» → أخضر
    const tableMoney = document.querySelector('.sim-ask-table .mds-money') as HTMLElement;
    expect(tableMoney.className).toContain('mds-money--in');
  });

  test('س2: أرصدة الصناديق معناها مجهول — النتيجة والجدول عاديان بلا لون', async () => {
    renderAskScreen();
    typeAndSend('كم في الصناديق الآن؟');
    await settle();
    const computed = document.querySelector('.mds-ask-computed-value') as HTMLElement;
    expect(computed).not.toBeNull();
    expect(computed.className).not.toContain('mds-ask-computed-value--in');
    expect(computed.className).not.toContain('mds-ask-computed-value--out');
    const tableMoney = document.querySelector('.sim-ask-table .mds-money') as HTMLElement;
    expect(tableMoney.className).not.toContain('mds-money--in');
  });

  test('البطاقة والإيصال يأخذان لونهما، والإيصال الميت رمادي، والنسبة بلا «+»', async () => {
    renderAskScreen();
    // س1: النسبة في الجملة بلا إشارة «+» (§2.6: ليست مبلغاً)
    typeAndSend('كم دخل هذا الأسبوع؟');
    await settle();
    expect(document.body.textContent).toMatch(/\d+% من الأسبوع الماضي/);
    expect(document.body.textContent).not.toContain('+');
    // رحلة مصروف: البطاقة بترولية (خارج) والإيصال المحفوظ بترولي ثم رمادي بعد التراجع
    await walkToCard();
    const card = document.querySelector('[data-ds-check="ask-draft-card"]') as HTMLElement;
    expect(card.querySelector('.mds-money--out')).not.toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'تأكيد' }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(2600);
    });
    // المحادثة نزلت (الشاشة أُغلقت كما في التطبيق) — يعاد فتحها
    // والإيصال المحفوظ آخرها بلونه (كما يفتحه زر «اسأل»).
    act(() => {
      reopenScreen();
    });
    const receipt = document.querySelector('.mds-ask-draft-card--receipt') as HTMLElement;
    expect(receipt).not.toBeNull();
    // §2.6: الإيصال يأخذ لونه — والمطفأة للإيصالات الميتة وحدها
    expect(receipt.querySelector('.mds-money--out')).not.toBeNull();
    expect(receipt.querySelector('.mds-money--muted')).toBeNull();
    // ك11 من الإيصال نفسه (Toast يغطيه اختبار الرحلة): زر الإيصال وحده
    fireEvent.click(within(receipt).getByRole('button', { name: 'تراجع' }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(300);
    });
    // «تم التراجع» إيصال ميت: القيمة رمادية (§5.3)
    const undoneReceipt = document.querySelector('.mds-ask-draft-card--receipt') as HTMLElement;
    expect(undoneReceipt.querySelector('.mds-money--muted')).not.toBeNull();
  });
});
