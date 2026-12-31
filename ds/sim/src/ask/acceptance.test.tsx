/**
 * acceptance.test.tsx — جمل القبول الثلاث عشرة في الشاشة نفسها (جولة
 * «اسأل مايكرو» البند 1، أمر المالك 30/12/2026): الدليل «اختبار دائم
 * للجمل كلها يفحص النوع والمبلغ والاسم والصندوق والتاريخ، لا أن بطاقة
 * ظهرت» — النوع من عنوان البطاقة، والمبلغ من قيمتها، والصندوق وصفوفها،
 * والحفظ يتحقق في الحركات نفسها (فحص البند 1: لا مبلغ ولا نوع خاطئ
 * يصل إلى البطاقة بلا سؤال أو «تأكّد منه»).
 */
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { SimProvider, useSim, useSimDispatch } from '../state/store';
import type { SimState } from '../state/types';
import { AskWatcher } from '../motion/askWatcher';
import { AskJourneyToast, AskScreen, __resetAskSession } from './AskScreen';
import { __resetAskJourney } from './journey';

import { useEffect, useState } from 'react';

let lastState: SimState | null = null;
let simDispatch: ((action: { type: string } & Record<string, unknown>) => void) | null = null;

vi.useFakeTimers();

afterEach(cleanup);
beforeEach(() => {
  __resetAskSession();
  __resetAskJourney();
  simDispatch = null;
  window.localStorage.clear(); // الحالة المحفوظة لا تعبر الاختبارات
});

function StateProbe() {
  const s = useSim();
  useEffect(() => {
    lastState = s;
  });
  return null;
}

function Harness() {
  const dispatch = useSimDispatch();
  const [open, setOpen] = useState(true);
  useEffect(() => {
    dispatch({ type: 'role/change', role: 'owner' });
    simDispatch = dispatch as never;
    // eslint-disable-next-line react-hooks/exhaustive-deps -- مرة واحدة عند التركيب
  }, []);
  return (
    <>
      <StateProbe />
      <AskWatcher />
      {open ? <AskScreen onDismiss={() => setOpen(false)} /> : null}
      <AskJourneyToast />
    </>
  );
}

function renderAskScreen() {
  lastState = null;
  render(
    <SimProvider>
      <Harness />
    </SimProvider>,
  );
}

async function settle() {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(1500);
  });
}

function typeAndSend(q: string) {
  const field = screen.getByLabelText('اكتب سؤالك لمايكرو') as HTMLTextAreaElement;
  fireEvent.change(field, { target: { value: q } });
  fireEvent.pointerDown(screen.getByRole('button', { name: 'أرسل' }), { pointerId: 1 });
  fireEvent.pointerUp(screen.getByRole('button', { name: 'أرسل' }), { pointerId: 1 });
}

async function pickCategory(label: string) {
  fireEvent.click(screen.getByRole('button', { name: 'نوع آخر' }));
  await act(async () => {
    await vi.advanceTimersByTimeAsync(300);
  });
  const sheet = document.querySelector('[data-ds-check="ask-category-sheet"]') as HTMLElement;
  fireEvent.click(within(sheet).getByText(label));
  await settle();
}

const savedCount = () => lastState?.movements.filter((m) => m.saved).length ?? -1;

describe('جمل القبول الثلاث عشرة في الشاشة (البند 1)', () => {
  test('«بعت كيكة بـ5 دنانير كاش»: كاملة من كلامه — بطاقة بلا سؤال', async () => {
    renderAskScreen();
    typeAndSend('بعت كيكة بـ5 دنانير كاش');
    await settle();
    // لا سؤال: المبلغ والصندوق والبند كلها من كلامه
    const card = document.querySelector('[data-ds-check="ask-draft-card"]') as HTMLElement;
    expect(card).not.toBeNull();
    expect(card.textContent).toContain('تسجيل بيع');
    expect(card.textContent).toContain('5.000');
    expect(card.textContent).toContain('كيكة');
    expect(card.textContent).toContain('الكاش');
  });

  test('«مبيعات 5» وحدها: «هل تقصد تسجيل بيع بـ5.000 د؟» — نعم تدخل الرحلة', async () => {
    renderAskScreen();
    typeAndSend('مبيعات 5');
    await settle();
    expect(screen.getByText(/هل تقصد تسجيل بيع/)).toBeTruthy(); // منسّق المبلغ يتقن أرقامه
    fireEvent.click(screen.getByRole('button', { name: 'نعم' }));
    await settle();
    // المبلغ معروف (5) فالناقص الوحيد الصندوق (1ح: سؤال واحد كل مرة)
    expect(screen.getByText('أين أضعها؟')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'الكاش' }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1800);
    });
    const card = document.querySelector('[data-ds-check="ask-draft-card"]') as HTMLElement;
    expect(card.textContent).toContain('5.000');
  });

  test('«سجّل بيع 25 لرنا على الحساب»: الاسم «رنا» ويسأل عن الحساب (1هـ)', async () => {
    renderAskScreen();
    typeAndSend('سجّل بيع 25 لرنا على الحساب');
    await settle();
    expect(screen.getByText('الحساب البنكي أم دين؟')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'الحساب البنكي' }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1800);
    });
    // «الحساب البنكي» حسم الصندوق (account) — البطاقة مباشرة بلا سؤال آخر
    const card = document.querySelector('[data-ds-check="ask-draft-card"]') as HTMLElement;
    expect(card.textContent).toContain('رنا');
    expect(card.textContent).toContain('25.000');
    expect(card.textContent).toContain('الحساب');
  });

  test('«دفعت خمس دنانير غاز»: المبلغ بالكلمات، والنوع غاز مع «تأكّد منه»', async () => {
    renderAskScreen();
    typeAndSend('دفعت خمس دنانير غاز');
    await settle();
    // المبلغ كلمة: خمس دنانير = 5.000 — النوع من الوصف (غاز) فلا سؤاله
    expect(screen.getByText(/من أين دفعتها/)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'الكاش' }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1800);
    });
    const card = document.querySelector('[data-ds-check="ask-draft-card"]') as HTMLElement;
    expect(card.textContent).toContain('5.000');
    // 1ح: النوع من الوصف — «تأكّد منه» (uncertain) بجانب غاز
    expect(card.textContent).toContain('غاز');
    expect(card.textContent).toContain('يتطلب التحقق');
  });

  test('«دفعت 3 كهرباء مبارح»: تاريخ أمس في صف التاريخ (1د)', async () => {
    renderAskScreen();
    typeAndSend('دفعت 3 كهرباء مبارح');
    await settle();
    expect(screen.getByText(/من أين دفعتها/)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'الكاش' }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1800);
    });
    const card = document.querySelector('[data-ds-check="ask-draft-card"]') as HTMLElement;
    // مبارح: SIM_TODAY 27/11 → 26/11 في صف التاريخ
    expect(card.textContent).toContain('26/11');
  });

  test('«سجّل تحصيل 20 من أبو محمد»: التحصيل من قائمة أصحاب الديون ثم الحفظ (بند 2)', async () => {
    renderAskScreen();
    const before = savedCount();
    typeAndSend('سجّل تحصيل 20 من أبو محمد');
    await settle();
    // أبو محمد له دين «لك» والصيغة صريحة (تحصيل) → الصندوق ناقصه الوحيد
    expect(screen.getByText('أين أضعها؟')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'الكاش' }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1800);
    });
    const card = document.querySelector('[data-ds-check="ask-draft-card"]') as HTMLElement;
    expect(card.textContent).toContain('تحصيل');
    expect(card.textContent).toContain('أبو محمد'); // اسم الدين الكامل كما في سجله
    // بند 2: البطاقة تعرض الدين المقصود والباقي بعده
    expect(card.textContent).toContain('الباقي');
    fireEvent.click(screen.getByRole('button', { name: 'تأكيد' }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(2600);
    });
    expect(savedCount()).toBe(before + 1);
    const saved = lastState!.movements[lastState!.movements.length - 1]!;
    expect(saved.type).toBe('in');
    expect(saved.amount).toBe(20000);
    expect(saved.party).toContain('محمد');
  });

  test('«قبضت من سلمى الحوراني 20»: لها دين → «الدين أم عملية جديدة؟» (1ب)', async () => {
    renderAskScreen();
    typeAndSend('قبضت من سلمى الحوراني 20');
    await settle();
    expect(screen.getByText(/دين مفتوح/)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'دين' }));
    await settle();
    expect(screen.getByText('أين أضعها؟')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'الكاش' }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1800);
    });
    const card = document.querySelector('[data-ds-check="ask-draft-card"]') as HTMLElement;
    expect(card.textContent).toContain('تحصيل');
    expect(card.textContent).toContain('سلمى الحوراني'); // اسم الدين الكامل كما في سجله
  });

  test('«سجّل مصروف 3 كهرباء و5 غاز»: «هاتان عمليتان» — بطاقة بعد بطاقة (1ز)', async () => {
    renderAskScreen();
    const before = savedCount();
    typeAndSend('سجّل مصروف 3 كهرباء و5 غاز');
    await settle();
    expect(screen.getByText(/هاتان عمليتان/)).toBeTruthy();
    // الأولى: كهرباء (نوعها من كلامه) — سؤال الصندوق الوحيد
    expect(screen.getByText(/من أين دفعتها/)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'الكاش' }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1800);
    });
    let card = document.querySelector('[data-ds-check="ask-draft-card"]') as HTMLElement;
    expect(card.textContent).toContain('3.000');
    expect(card.textContent).toContain('كهرباء ومياه');
    fireEvent.click(screen.getByRole('button', { name: 'تأكيد' }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(2600);
    });
    // الثانية تبدأ فوراً — والمحادثة مفتوحة (لا نزول بعد الأولى)
    expect(savedCount()).toBe(before + 1);
    expect(screen.getAllByText(/والثانية/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/من أين دفعتها/).length).toBe(2); // سؤالا العمليتين
    fireEvent.click(screen.getByRole('button', { name: 'الكاش' }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1800);
    });
    // البطاقة الثانية آخر بطاقتين (الأولى إيصالها)
    const cards2 = document.querySelectorAll('[data-ds-check="ask-draft-card"]');
    card = cards2[cards2.length - 1] as HTMLElement;
    expect(card.textContent).toContain('5.000');
    expect(card.textContent).toContain('غاز');
    fireEvent.click(screen.getByRole('button', { name: 'تأكيد' }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(2600);
    });
    expect(savedCount()).toBe(before + 2);
  });

  test('«اشتريت طحين بـ30 بالدين»: يفتح النموذج الكامل (1و)', async () => {
    renderAskScreen();
    typeAndSend('اشتريت طحين بـ30 بالدين');
    await settle();
    expect(screen.getByText(/بالدين — هذه تحتاج النموذج الكامل/)).toBeTruthy();
  });

  test('«كم دفعت؟» سؤال لا تسجيل — لا وضع مبلغ ولا بطاقة (1أ)', async () => {
    renderAskScreen();
    typeAndSend('كم دفعت؟');
    await settle();
    expect(document.querySelector('[data-ds-check="ask-draft-card"]')).toBeNull();
    // المحرك لا رحلة: لا وضع مبلغ في المربع (سؤالنا هو نص المستخدم)
    expect(document.querySelector('.mds-ask-panel-amount-input')).toBeNull();
  });
});

describe('حرز البطاقة (البند 1: لا مبلغ ولا نوع خاطئ يصل بلا سؤال أو «تأكّد منه»)', () => {
  test('«بعت 3 كيكات»: الكمية 3 والمبلغ يُسأل — لا مبلغ مخترع', async () => {
    renderAskScreen();
    typeAndSend('بعت 3 كيكات');
    await settle();
    expect(screen.getByText('كم قبضت؟')).toBeTruthy();
    const card = document.querySelector('[data-ds-check="ask-draft-card"]');
    expect(card).toBeNull(); // لا بطاقة قبل المبلغ
  });

  test('«ندخل مصاريف 3 دنانير»: النوع يُسأل قبل الصندوق (1ح)', async () => {
    renderAskScreen();
    typeAndSend('ندخل مصاريف 3 دنانير');
    await settle();
    // المبلغ في كلامه (3 دنانير) — فالنوع أول ناقص (1ح)
    expect(screen.getByText('أي نوع؟')).toBeTruthy();
    await pickCategory('أخرى');
    expect(screen.getByText(/من أين دفعتها/)).toBeTruthy();
    // مصروف من مالي الشخصي خيار ثالث (1ح)
    const replies = document.querySelector('[data-ds-check="ask-replies"]');
    expect(replies!.textContent).toContain('من مالي الشخصي');
  });
});

describe('بند 2 — التحصيل والسداد من المحادثة', () => {
  test('أكثر من دين للاسم: الأقدم أولاً، والبطاقة تقول ذلك', async () => {
    renderAskScreen();
    // دين ثانٍ مفتوح لأبو محمد أقدم من د2 (منذ 1/11 مقابل 25/11)
    await act(async () => {
      simDispatch?.({
        type: 'form/priorDebt',
        input: { direction: 'collect', party: 'أبو محمد (محل النور للهدايا)', amount: 45000, since: '2026-11-01' },
      } as never);
    });
    typeAndSend('سجّل تحصيل 30 من أبو محمد');
    await settle();
    expect(screen.getByText('أين أضعها؟')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'الكاش' }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1800);
    });
    const card = document.querySelector('[data-ds-check="ask-draft-card"]') as HTMLElement;
    // البطاقة تقول الدينين معاً وأن الأقدم أولاً (بند 2)
    expect(card.textContent).toContain('90.000');
    expect(card.textContent).toContain('دينين');
    expect(card.textContent).toContain('الأقدم أولاً');
    expect(card.textContent).toContain('الباقي 60.000');
    fireEvent.click(screen.getByRole('button', { name: 'تأكيد' }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(2600);
    });
    // الحفظ وزّع الأقدم أولاً: الدين الأقدم (منذ 1/11) قبض منه 30.000
    // ودين 25/11 لم يُمسّ.
    const debts = lastState!.debts;
    const oldest = debts.find((d) => d.party === 'أبو محمد (محل النور للهدايا)' && d.since === '2026-11-01');
    const newer = debts.find((d) => d.id === 'د2');
    expect(oldest!.remaining).toBe(15000);
    expect(newer!.remaining).toBe(45000);
  });

  test('مبلغ أكبر من المتبقي: لا يُحفظ، ويقول المتبقي (بند 2)', async () => {
    renderAskScreen();
    const before = savedCount();
    typeAndSend('سجّل تحصيل 100 من أبو محمد');
    await settle();
    fireEvent.click(screen.getByRole('button', { name: 'الكاش' }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1800);
    });
    const card = document.querySelector('[data-ds-check="ask-draft-card"]') as HTMLElement;
    expect(card.textContent).toContain('100.000');
    fireEvent.click(screen.getByRole('button', { name: 'تأكيد' }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(2600);
    });
    // لم يُحفظ شيء — والبطاقة صارت سؤال المبلغ يقول المتبقي (45.000)
    expect(savedCount()).toBe(before);
    expect(document.querySelector('[data-ds-check="ask-draft-card"]')).toBeNull();
    expect(screen.getByText(/المتبقي عند أبو محمد 45\.000 د/)).toBeTruthy();
    expect(screen.getByText(/كم حصّلت\؟/)).toBeTruthy();
    // المبلغ الأصح يُقبل بعدها في وضع المبلغ (§4.2 — لوحة الأرقام مع
    // السؤال، والمبلغ 40)
    expect(document.querySelector('.mds-ask-panel-keypad')).not.toBeNull();
    for (const key of ['أربعة', 'صفر']) {
      fireEvent.click(screen.getByRole('button', { name: key }));
    }
    fireEvent.pointerDown(screen.getByRole('button', { name: 'أرسل' }), { pointerId: 1 });
    fireEvent.pointerUp(screen.getByRole('button', { name: 'أرسل' }), { pointerId: 1 });
    await settle();
    const card2 = document.querySelector('[data-ds-check="ask-draft-card"]') as HTMLElement;
    expect(card2.textContent).toContain('40.000');
    expect(card2.textContent).toContain('الباقي 5.000');
  });

  test('اسم بلا دين مفتوح: يقولها ويعرض النموذج الكامل، لا ينشئ ديناً', async () => {
    renderAskScreen();
    typeAndSend('حصّلت 20 من رنا');
    await settle();
    expect(screen.getByText(/لا دين مفتوح عند رنا/)).toBeTruthy();
    expect(screen.getByText(/نموذج التحصيل الكامل/)).toBeTruthy();
    // النموذج الكامل فُتح (movement:collect)
    expect(lastState!.ui.sheet).toBe('movement:collect');
    // لا دين أُنشئ لرنا ولا حركة حُفظت
    expect(lastState!.debts.some((d) => d.party.includes('رنا') && !d.settled && d.remaining > 0)).toBe(false);
    const saved = lastState!.movements.filter((m) => m.saved).length;
    expect(saved).toBeGreaterThan(0); // البذرة نفسها
  });

  test('الصندوق تحت الصفر: تحذير في البطاقة لا يمنع الحفظ', async () => {
    renderAskScreen();
    // الكاش 892.750 — مصروف 893.000 يجعله تحت الصفر بـ250 فلس
    await act(async () => {
      simDispatch?.({
        type: 'movement/save',
        input: { type: 'out', op: 'expense', fund: 'cash', amount: 893000, date: '2026-11-26', note: 'عجز الصندوق' },
      } as never);
    });
    typeAndSend('صرفت 3 كهرباء');
    await settle();
    fireEvent.click(screen.getByRole('button', { name: 'الكاش' }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1800);
    });
    const card = document.querySelector('[data-ds-check="ask-draft-card"]') as HTMLElement;
    expect(card.textContent).toContain('تنبيه');
    expect(card.textContent).toContain('تحت الصفر');
    // التحذير لا يمنع (بند 2): التأكيد يعمل ويحفظ
    const before = savedCount();
    fireEvent.click(screen.getByRole('button', { name: 'تأكيد' }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(2600);
    });
    expect(savedCount()).toBe(before + 1);
  });

  test('السداد بلا اسم: «لمين؟» من أصحاب الديون ثم الصندوق (بند 2)', async () => {
    renderAskScreen();
    typeAndSend('سدّدت 30');
    await settle();
    expect(screen.getByText('لمين؟')).toBeTruthy();
    // الخيارات من «عليك» المفتوحة: أم جهاد بينها
    const replies = document.querySelector('[data-ds-check="ask-replies"]');
    expect(replies!.textContent).toContain('أم جهاد');
    fireEvent.click(screen.getByRole('button', { name: 'أم جهاد' }));
    await settle();
    expect(screen.getByText(/من أين دفعتها/)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'الكاش' }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1800);
    });
    const card = document.querySelector('[data-ds-check="ask-draft-card"]') as HTMLElement;
    expect(card.textContent).toContain('سداد');
    expect(card.textContent).toContain('أم جهاد');
    expect(card.textContent).toContain('30.000');
    expect(card.textContent).toContain('الباقي 0.000');
  });

  test('جواب الطرف بلا دين مفتوح: يقولها ويعرض النموذج الكامل', async () => {
    renderAskScreen();
    typeAndSend('حصّلت 20');
    await settle();
    expect(screen.getByText('ممن؟')).toBeTruthy();
    // جواب حر باسم لا دين مفتوح له: النموذج الكامل لا دين جديد
    typeAndSend('رنا');
    await settle();
    expect(screen.getByText(/لا دين مفتوح عند رنا/)).toBeTruthy();
    expect(lastState!.ui.sheet).toBe('movement:collect');
    expect(lastState!.debts.some((d) => d.party.includes('رنا') && !d.settled)).toBe(false);
  });

  test('حالات البطاقة على التحصيل: التعديل بالإدخال ثم الإلغاء (بند 2)', async () => {
    renderAskScreen();
    typeAndSend('سجّل تحصيل 20 من أبو محمد');
    await settle();
    fireEvent.click(screen.getByRole('button', { name: 'الكاش' }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1800);
    });
    let card = document.querySelector('[data-ds-check="ask-draft-card"]') as HTMLElement;
    expect(card.textContent).toContain('الباقي 25.000'); // 45.000 - 20.000
    // §5.3 التعديل بالكتابة: «خليها 10» — البطاقة تنتقل بقيمتها الجديدة
    typeAndSend('خليها 10');
    await settle();
    expect(screen.getByText('عدّلتها:')).toBeTruthy();
    card = document.querySelector('[data-ds-check="ask-draft-card"]') as HTMLElement;
    expect(card.textContent).toContain('10.000');
    expect(card.textContent).toContain('الباقي 35.000');
    // إلغاء: لا شيء يُحفظ ولا يتغير دين أبو محمد
    const before = savedCount();
    fireEvent.click(screen.getByRole('button', { name: 'إلغاء' }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1200);
    });
    expect(savedCount()).toBe(before);
    expect(lastState!.debts.find((d) => d.id === 'د2')!.remaining).toBe(45000);
  });
});
