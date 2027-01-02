/**
 * voice.test.tsx — الضغطة الطويلة (القرار 86 — MICRO-ASK-VOICE-1.0):
 * آلة المحاكاة في voice.ts عبر AskScreen الحقيقية والمكتبة الحقيقية.
 *
 * ص7 (كل حالة في القسم 4 لها لقطة أو اختبار) — المختبر هنا jsdom،
 * واللمس الحقيقي (ص1 ص2 ص4-ص7 ص9 ص12 على chromium) في touch_audit.py:
 * - ص1: الضغطة الطويلة (سلاح askVoiceLongPress) تفتح مسجّلة: «ألغِ» +
 *   «لحظة…» بلا موجة (القاعدة 4)، ثم الالتقاط بعدها (الخطوة 4).
 * - ص2: رفع الإصبع لا ينهي التسجيل — الآلة لا تعرف الرفع أصلاً.
 * - ص4: لا إرسال بلا زر، و«نعم» منطوقة لا تؤكد بطاقة (حالة 7/ك4).
 * - ص5 (حالة 3): نص مكتوب + كلام = النص ثم الكلام بمسافة.
 * - ص6: «ألغِ» بعد الضغطة الطويلة يغلق المحادثة، وبعد mic يبقى.
 * - ص9: المواضع السبعة سطر واحد على askVoiceLongPress بذاتها.
 * - ص12: التلميح مرة واحدة بعد أول رسالة صوتية من mic، ومن استعمل
 *   الاختصار قبلها لا يراه.
 * والحالات هنا: 4 (تسجيل يفتح على busy والزر stop يرجع بعد ✓)،
 * 8 (طلب الإذن الأول مرة واحدة)، 9 (عدم البدء وسطره)، 10 (الرفض
 * وسطره وزره المكتوم)، 11 (عدم الدعم بلا زر وسطره)، 13 (✓ بلا كلام)،
 * 14 (الصمت — حارس العشر ثوانٍ)، 17 (الانقطاع: ما سُمع يبقى).
 * حالات القسم الباقية قائمة على عقد قائم مغطى بغيره: 1/2 (الجلسة لا
 * تفتح محادثة جديدة ولا تمس الدورات — القرار 74ب للتمرير)، 5/6 (مسار
 * الإرسال نفسه — journey.test)، 15 (الدقيقة — VoiceInput.test)،
 * 16 (الخروج يقتل المؤقتات في التنظيف — بلا «يكمل وحده»)، 18 (الشاشة
 * تحت الورقة لم تُفك — يُقاس باللمس في touch_audit)، 19 (الأجوبة
 * المخفية لا تلمس المسار — money-colors)، 20 (لا زر للزائر —
 * screens.test)، 21 (المواضع السبعة سطراً واحداً — ص9).
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useEffect, useState } from 'react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { SimProvider, useSim, useSimDispatch } from '../state/store';
import { AskWatcher } from '../motion/askWatcher';
import { AskScreen, __resetAskSession } from './AskScreen';
import { __resetAskVoiceArm, askVoiceLongPress, VOICE_ARMING_MS, VOICE_FIRST_WORD_MS, VOICE_WORD_GAP_MS } from './voice';
import type { SimAction, SimState } from '../state/types';

afterEach(cleanup);
beforeEach(() => {
  __resetAskSession();
  __resetAskVoiceArm();
  window.localStorage.clear();
  vi.useFakeTimers({ shouldAdvanceTime: true });
});
afterEach(() => vi.useRealTimers());

/** قراءة المخزن من داخل الشجرة (لا تخزين خارجي) + إرسال من خارجها. */
let probe: SimState | null = null;
let dispatchRef: ((action: SimAction) => void) | null = null;
function Probe() {
  const sim = useSim();
  const dispatch = useSimDispatch();
  /* البند 212ج (نمط orders-calendar): إسناد متغيري الوحدة أثناء الرسم
     ممنوع (react-hooks/globals) — الإسناد في أثر بلا قائمة فيحدث بعد كل
     عرض؛ كل الأقراء في الاختبار بعد كبسات act فالأثر يسبقها. */
  useEffect(() => {
    probe = sim;
    dispatchRef = dispatch;
  });
  return null;
}

/** الكلام المجهز للسيناريو الافتراضي (expense). */
const SCRIPT = 'سجّل مصروف 3 دنانير مواصلات من الكاش';
const SCRIPT_MS = VOICE_FIRST_WORD_MS + VOICE_WORD_GAP_MS * (SCRIPT.split(' ').length - 1) + 100;

/** تركيب الشاشة (كما يفعل ui/openSheet 'ask' مباشرة) مع أفعال تُرسل عند
 *  التركيب (تسلسل ضغطة عادية على زر الدور ثم ما يطلبه الاختبار). */
function renderAskScreen(
  actions: SimAction[] = [],
  onDismiss: () => void = () => {},
) {
  function Harness() {
    const dispatch = useSimDispatch();
    useEffect(() => {
      dispatch({ type: 'role/change', role: 'owner' });
      for (const a of actions) dispatch(a);
    }, []);
    return (
      <>
        <AskWatcher />
        <Probe />
        <AskScreen onDismiss={onDismiss} />
      </>
    );
  }
  render(
    <SimProvider>
      <Harness />
    </SimProvider>,
  );
}

/** تقدّم المؤقتات حتى الاستقرار — خطوات صغيرة لا قفزة واحدة:
 *  مؤقتات 0ms تُجدول من داخل دقات الساعة (حارس الصمت في المكتبة)،
 *  والقفزة الواحدة تبتلعها قبل أن تنطلق، فتجزئة التقدم جزء من عقد
 *  الوقت الحي لا مكرّرات. */
async function settle(ms = 1500) {
  let left = ms;
  while (left > 0) {
    const step = Math.min(left, 500);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(step);
    });
    left -= step;
  }
}

/** الكتابة والإرسال (نمط AskScreen.test نفسه). */
function typeAndSend(q: string) {
  const field = screen.getByLabelText('اكتب سؤالك لمايكرو') as HTMLTextAreaElement;
  fireEvent.change(field, { target: { value: q } });
  const send = screen.getByRole('button', { name: 'أرسل' });
  fireEvent.pointerDown(send, { pointerId: 1 });
  fireEvent.pointerUp(send, { pointerId: 1 });
}

/** ضغطة زر داخل صندوق المكتبة (mic/ألغِ/✓/أرسل). */
function press(name: string) {
  const btn = screen.getByRole('button', { name });
  fireEvent.pointerDown(btn, { pointerId: 1 });
  fireEvent.pointerUp(btn, { pointerId: 1 });
}

/** سلاح الضغطة الطويلة قبل التركيب (dispatch الشغّال معطل — السلاح
 *  وحده موضوع الاختبار؛ الفتح نفسه مسار ui/openSheet القائم). */
function armLongPress() {
  askVoiceLongPress(() => {});
}

/** الجهاز «سأل من قبل» — كي لا يعترض طلب الإذن (حالة 8) جولة الضغط
 *  الطويلة (اختبارها المستقل أدناه). */
const ASKED: SimAction[] = [{ type: 'ask/voiceAsked' }];

const liveWord = () => [...document.querySelectorAll('.mds-voice-live')].map((e) => e.textContent);

describe('الضغطة الطويلة (القرار 86 — voice.ts)', () => {
  test('ص1: الضغطة الطويلة تفتح مسجّلة — «ألغِ» و«لحظة…» بلا موجة ولا ساعة ولا ✓، ثم الالتقاط بعده', async () => {
    armLongPress();
    renderAskScreen(ASKED);
    // استهلاك السلاح مهمة مجدولة (نمط البيت: لا setState في جسم effect)
    await settle(100);
    // الخطوة 3 (المسلّح): «ألغِ» + «لحظة…» — لا موجة ولا وقت ولا ✓ (القاعدة 4/ص3)
    expect(screen.getByRole('button', { name: 'ألغِ التسجيل' })).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'أنهِ التسجيل' })).toBeNull();
    expect(document.querySelector('.mds-voice-logo .mds-micro-logo[data-motion="listen"]')).toBeNull();
    expect(document.querySelector('.mds-voice-clock')).toBeNull();
    expect(liveWord()).toContain('جارٍ المعالجة…');
    // الخطوة 4: بعد «لحظة…» يلتقط — الموجة و«يسجّل» والساعة من 0:00 و✓
    await settle(VOICE_ARMING_MS + 100);
    expect(document.querySelector('.mds-voice-logo .mds-micro-logo[data-motion="listen"]')).not.toBeNull();
    expect(screen.getByRole('button', { name: 'أنهِ التسجيل' })).toBeTruthy();
    expect(document.querySelector('.mds-voice-clock')?.textContent).toBe('0:00');
    expect(liveWord()).toContain('جارٍ التسجيل');
  });

  test('ص2: رفع الإصبع لا ينهي التسجيل ولا يضغط ما تحته — الجلسة تستمر وحدها حتى زر ينهيها', async () => {
    armLongPress();
    renderAskScreen(ASKED);
    await settle(VOICE_ARMING_MS + 100);
    // لا مدخل «رفع» في الآلة أصلاً: بلا أي حدث، الوقت يمضي والتسجيل حي
    await settle(4000);
    expect(document.querySelector('.mds-voice-logo .mds-micro-logo[data-motion="listen"]')).not.toBeNull();
    expect(screen.getByRole('button', { name: 'أنهِ التسجيل' })).toBeTruthy();
    expect(document.querySelector('.mds-voice-clock')?.textContent).toBe('0:04');
    // ولا رسالة أُرسلت (لا زر ضُغط) — «الرفع لا يُحسب ضغطة»
    expect(document.querySelectorAll('.mds-ask-user-message').length).toBe(0);
  });

  test('الخطوات 4→6: الكلام يصل كلمة كلمة ثم ✓ يضعه للمراجعة — ولا إرسال وحده (ك7)', async () => {
    armLongPress();
    renderAskScreen(ASKED);
    await settle(VOICE_ARMING_MS + VOICE_FIRST_WORD_MS + 100);
    expect(liveWord()).toContain(SCRIPT.split(' ')[0]);
    await settle(VOICE_WORD_GAP_MS * (SCRIPT.split(' ').length - 1) + 100);
    expect(liveWord()).toContain(SCRIPT);
    // ✓: النص للمراجعة في الحقل، وزر الإرسال ظاهر، ولا رسالة أُرسلت
    press('أنهِ التسجيل');
    const field = screen.getByLabelText('اكتب سؤالك لمايكرو') as HTMLTextAreaElement;
    expect(field.value).toBe(SCRIPT);
    expect(screen.getByRole('button', { name: 'أرسل' })).toBeTruthy();
    expect(document.querySelectorAll('.mds-ask-user-message').length).toBe(0);
    // والإرسال فعل مستقل بعده (§3 خطوة 7): جواب رحلة كامل على جملة س6
    press('أرسل');
    await settle(4500);
    expect(document.querySelector('[data-sim-ask-card]')).not.toBeNull();
  });

  test('ص4/حالة 4: سؤال معلّق (يعبر الإغلاق — ت17) ثم ضغطة طويلة تفتح على busy — التسجيل يعمل و✓ يرجع زر stop', async () => {
    // مزوّد واحد لا يُفك: الجواب المعلق شريحة ui عابرة (saveState تسقطها)
    // فبقاؤه رهن بقاء المخزن حياً — الشاشة وحدها تُفك (كما يفعل إغلاق
    // الورقة في التطبيق) ثم تفتحها الضغطة الطويلة ثانية.
    function Harness4() {
      const dispatch = useSimDispatch();
      const [open, setOpen] = useState(true);
      useEffect(() => {
        dispatch({ type: 'role/change', role: 'owner' });
        dispatch({ type: 'ask/voiceAsked' });
      }, []);
      return (
        <>
          <Probe />
          {open ? <AskScreen onDismiss={() => setOpen(false)} /> : null}
          <button type="button" data-open-again="" onClick={() => setOpen(true)}>open</button>
        </>
      );
    }
    render(
      <SimProvider>
        <Harness4 />
      </SimProvider>,
    );
    // جولة أولى: أرسل سؤالاً وأغلق المحادثة والجواب معلّق في المخزن
    typeAndSend('كم رصيد الكاش؟');
    await settle(200);
    expect(probe!.ui.askPending).not.toBeNull();
    // إغلاق المحادثة (الورقة) — الجواب المعلق يعبر إغلاقها (ت17)
    press('أغلق اسأل مايكرو');
    await settle(400);
    // الضغطة الطويلة تفتح المحادثة والميكروفون يجيب (busy) — التسجيل يعمل
    armLongPress();
    fireEvent.click(document.querySelector('[data-open-again]')!);
    await settle(VOICE_ARMING_MS + 100);
    expect(document.querySelector('.mds-voice-logo .mds-micro-logo[data-motion="listen"]')).not.toBeNull();
    // ✓: النص في الحقل، وعنقود التسجيل يسقط والزر يرجع stop (busy)
    await settle(VOICE_FIRST_WORD_MS + VOICE_WORD_GAP_MS * (SCRIPT.split(' ').length - 1) + 100);
    press('أنهِ التسجيل');
    const field = screen.getByLabelText('اكتب سؤالك لمايكرو') as HTMLTextAreaElement;
    expect(field.value).toBe(SCRIPT);
    expect(document.querySelector('.mds-ask-panel-stop')).not.toBeNull();
    // الإرسال ينتظر (لا زر إرسال أثناء busy — 3.2 «مايكرو يجيب»)
    expect(screen.queryByRole('button', { name: 'أرسل' })).toBeNull();
  });

  test('ص4/حالة 7: «نعم» منطوقة لا تؤكد بطاقة — لا حركة تُحفظ والزر وحده يؤكد', async () => {
    // رحلة إلى بطاقة تنتظر: جملة س6 كاملة (مبلغ + صندوق) مكتوبة
    renderAskScreen([{ type: 'toggles/set', patch: { voiceScript: 'yes' } }]);
    typeAndSend(SCRIPT);
    await settle(4500);
    expect(document.querySelector('[data-sim-ask-card]')).not.toBeNull();
    const before = probe!.movements.length;
    // mic داخل المحادثة (الحقل فارغ بعد الإرسال) ثم «نعم» ثم ✓ ثم أرسل
    press('ابدأ التسجيل');
    await settle(VOICE_FIRST_WORD_MS + VOICE_WORD_GAP_MS + 400);
    expect(liveWord()).toContain('نعم');
    press('أنهِ التسجيل');
    const field = screen.getByLabelText('اكتب سؤالك لمايكرو') as HTMLTextAreaElement;
    expect(field.value).toBe('نعم');
    press('أرسل');
    await settle(2500);
    // ك4: «نعم» لم تحفظ حركة ولم تؤكد البطاقة (الزر وحده يؤكد)
    expect(probe!.movements.length).toBe(before);
  });

  test('ص5/حالة 3: نص مكتوب لم يُرسل + كلام = النص ثم الكلام بمسافة', async () => {
    armLongPress();
    renderAskScreen(ASKED);
    await settle(VOICE_ARMING_MS + 100);
    // التسجيل حي والنص المكتوب في الحقل (الحقل يبقى مكانه — 74هـ)
    const field0 = screen.getByLabelText('اكتب سؤالك لمايكرو') as HTMLTextAreaElement;
    fireEvent.change(field0, { target: { value: 'مرحباً مايكرو' } });
    await settle(VOICE_FIRST_WORD_MS + VOICE_WORD_GAP_MS * (SCRIPT.split(' ').length - 1) + 100);
    press('أنهِ التسجيل');
    const field = screen.getByLabelText('اكتب سؤالك لمايكرو') as HTMLTextAreaElement;
    expect(field.value).toBe(`مرحباً مايكرو ${SCRIPT}`);
  });

  test('ص5/«ألغِ»: يحذف التسجيل وحده ولا يمس النص المكتوب (§3)', async () => {
    armLongPress();
    renderAskScreen(ASKED);
    await settle(VOICE_ARMING_MS + 100);
    const field0 = screen.getByLabelText('اكتب سؤالك لمايكرو') as HTMLTextAreaElement;
    fireEvent.change(field0, { target: { value: 'مرحباً مايكرو' } });
    await settle(VOICE_FIRST_WORD_MS + 200);
    press('ألغِ التسجيل');
    const field = screen.getByLabelText('اكتب سؤالك لمايكرو') as HTMLTextAreaElement;
    expect(field.value).toBe('مرحباً مايكرو');
  });

  test('ص6: «ألغِ» بعد الضغطة الطويلة يرجع للشاشة السابقة (إغلاق المحادثة)، وبعد mic يبقى فيها', async () => {
    const dismissShortcut = vi.fn();
    armLongPress();
    renderAskScreen(ASKED, dismissShortcut);
    await settle(VOICE_ARMING_MS + 100);
    press('ألغِ التسجيل');
    expect(dismissShortcut).toHaveBeenCalledTimes(1);
    cleanup();
    __resetAskSession();
    __resetAskVoiceArm();
    probe = null;
    dispatchRef = null;

    // بعد mic: يبقى في المحادثة والعنقود يسقط والميكروفون يرجع
    const dismissMic = vi.fn();
    renderAskScreen(ASKED, dismissMic);
    press('ابدأ التسجيل');
    await settle(VOICE_FIRST_WORD_MS + 200);
    press('ألغِ التسجيل');
    await settle(200);
    expect(dismissMic).not.toHaveBeenCalled();
    expect(document.querySelector('.mds-voice-logo .mds-micro-logo[data-motion="listen"]')).toBeNull();
    expect(screen.getByRole('button', { name: 'ابدأ التسجيل' })).toBeTruthy();
  });

  test('حالة 8: طلب الإذن الأول يظهر مرة على أول ضغطة طويلة — السماح يبدأ والرفض يتركها للكتابة، ولا يعود', async () => {
    // أول ضغطة طويلة والجهاز لم يسأل بعد: المحادثة تفتح ثم طلب الهاتف
    // (استهلاك السلاح مهمة مجدولة — نهدأ إطاراً قبل قراءة الطلب)
    armLongPress();
    renderAskScreen();
    await settle(100);
    expect(document.querySelector('[data-sim-voice-ask]')).not.toBeNull();
    expect(screen.getByRole('button', { name: 'السماح' })).toBeTruthy();
    expect(document.querySelector('.mds-voice-logo .mds-micro-logo[data-motion="listen"]')).toBeNull();
    // السماح: يبدأ التسجيل («لحظة…» ثم الموجة) والجهاز يتذكر — أزرار
    // الطلب أزرار onClick خام (طلب هاتف محاكى لا مكوّن مكتبة)
    fireEvent.click(screen.getByRole('button', { name: 'السماح' }));
    await settle(VOICE_ARMING_MS + 100);
    expect(document.querySelector('.mds-voice-logo .mds-micro-logo[data-motion="listen"]')).not.toBeNull();
    expect(probe!.askVoice.asked).toBe(true);
    press('ألغِ التسجيل');
    await settle(300);
    // ضغطة طويلة ثانية: لا طلب مرة أخرى (الجهاز يتذكر) — التسجيل مباشرة
    cleanup();
    __resetAskSession();
    __resetAskVoiceArm();
    probe = null;
    dispatchRef = null;
    armLongPress();
    renderAskScreen([], () => {});
    await settle(VOICE_ARMING_MS + 100);
    expect(document.querySelector('[data-sim-voice-ask]')).toBeNull();
    expect(document.querySelector('.mds-voice-logo .mds-micro-logo[data-motion="listen"]')).not.toBeNull();
    cleanup();
    __resetAskSession();
    __resetAskVoiceArm();
    probe = null;
    dispatchRef = null;

    // الرفض: المحادثة للكتابة (حالة 10) والسطر القائم يظهر
    window.localStorage.clear();
    armLongPress();
    renderAskScreen();
    await settle(100);
    expect(document.querySelector('[data-sim-voice-ask]')).not.toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'رفض' }));
    await settle(300);
    expect(probe!.askVoice.asked).toBe(true);
    expect(probe!.toggles.voice).toBe('deny');
    expect([...document.querySelectorAll('.mds-ask-panel-voice-notice')].map((e) => e.textContent)).toContain(
      'لا يملك مايكرو إذن استخدام الميكروفون. فعّله من إعدادات المتصفح.',
    );
    expect(document.querySelector('.mds-voice-logo .mds-micro-logo[data-motion="listen"]')).toBeNull();
  });

  test('حالة 9 (عدم البدء): الضغطة الطويلة تفتح بلا تسجيل وسطر «اضغط الميكروفون»، وmic يعمل بعدها', async () => {
    armLongPress();
    renderAskScreen([{ type: 'toggles/set', patch: { voice: 'nostart' } }, { type: 'ask/voiceAsked' }]);
    await settle(1600);
    expect(document.querySelector('.mds-voice-logo .mds-micro-logo[data-motion="listen"]')).toBeNull();
    expect(document.querySelector('[data-voice-notice="press"]')?.textContent).toBe('اضغط الميكروفون للتسجيل.');
    expect(screen.getByRole('button', { name: 'ابدأ التسجيل' })).toBeTruthy();
    // mic يعمل بعد الضغط (مسار اليوم: الالتقاط فوري)
    press('ابدأ التسجيل');
    await settle(VOICE_FIRST_WORD_MS + 200);
    expect(document.querySelector('.mds-voice-logo .mds-micro-logo[data-motion="listen"]')).not.toBeNull();
    expect(liveWord()).toContain(SCRIPT.split(' ')[0]);
  });

  test('حالة 10 (الرفض): المحادثة للكتابة، سطر voice.permission، وزر mic مكتوم لا يسجل', async () => {
    renderAskScreen([{ type: 'toggles/set', patch: { voice: 'deny' } }]);
    await settle(300);
    expect(document.querySelector('.mds-voice-logo .mds-micro-logo[data-motion="listen"]')).toBeNull();
    expect([...document.querySelectorAll('.mds-ask-panel-voice-notice')].map((e) => e.textContent)).toContain(
      'لا يملك مايكرو إذن استخدام الميكروفون. فعّله من إعدادات المتصفح.',
    );
    const mic = screen.queryByRole('button', { name: 'ابدأ التسجيل' }) as HTMLButtonElement | null;
    expect(mic).not.toBeNull();
    expect(mic!.disabled).toBe(true);
  });

  // ASK-2 §4 البند 12 (1/1/2027): إخفاء صامت حين لا يكون الصوت جاهزاً — كان سطر
  // «التسجيل غير متاح في هذا المتصفح. اكتب طلبك.» يظهر؛ الآن لا زر ولا سطر.
  test('حالة 11 (عدم الدعم): إخفاء صامت — لا زر mic ولا سطر، والمحادثة للكتابة', async () => {
    renderAskScreen([{ type: 'toggles/set', patch: { voice: 'unsupported' } }]);
    await settle(300);
    expect(screen.queryByRole('button', { name: 'ابدأ التسجيل' })).toBeNull();
    expect(document.querySelector('.mds-ask-panel-voice-notice')).toBeNull();
    expect(screen.queryByText(/التسجيل غير متاح/)).toBeNull();
    expect(screen.getByLabelText('اكتب سؤالك لمايكرو')).toBeTruthy();
    expect(document.querySelector('.mds-voice-logo .mds-micro-logo[data-motion="listen"]')).toBeNull();
  });

  test('حالة 13: ✓ بلا كلام يُسمع — سطر «لم يُسمع كلام» والميكروفون يرجع (مسار الصمت اليدوي)', async () => {
    renderAskScreen([{ type: 'toggles/set', patch: { voiceScript: 'yes' } }, ...ASKED]);
    press('ابدأ التسجيل');
    await settle(300);
    press('أنهِ التسجيل');
    await settle(200);
    expect([...document.querySelectorAll('.mds-ask-panel-voice-notice')].map((e) => e.textContent)).toContain(
      'لم يُلتقط صوت واضح. حاول مرة أخرى.',
    );
    expect(screen.getByRole('button', { name: 'ابدأ التسجيل' })).toBeTruthy();
    const field = screen.getByLabelText('اكتب سؤالك لمايكرو') as HTMLTextAreaElement;
    expect(field.value).toBe('');
  });

  test('حالة 14 (الصمت): التسجيل يعمل ولا كلام — حارس العشر ثوانٍ يوقفه وحده', async () => {
    renderAskScreen([{ type: 'toggles/set', patch: { voice: 'silence' } }]);
    press('ابدأ التسجيل');
    await settle(200);
    expect(document.querySelector('.mds-voice-logo .mds-micro-logo[data-motion="listen"]')).not.toBeNull();
    // لا كلام أبداً (الصمت سيناريو الهاتف) — العشر ثوانٍ († القيم في
    // المكتبة) توقفه وحده وسطر الحالة 13 يظهر
    await settle(11000);
    expect(document.querySelector('.mds-voice-logo .mds-micro-logo[data-motion="listen"]')).toBeNull();
    expect([...document.querySelectorAll('.mds-ask-panel-voice-notice')].map((e) => e.textContent)).toContain(
      'لم يُلتقط صوت واضح. حاول مرة أخرى.',
    );
    expect(screen.getByRole('button', { name: 'ابدأ التسجيل' })).toBeTruthy();
  });

  test('حالة 17 (الانقطاع): يتوقف وما سُمع يبقى في الحقل والمحادثة تبقى للكتابة (لا إغلاق)', async () => {
    const dismiss = vi.fn();
    renderAskScreen(ASKED, dismiss);
    press('ابدأ التسجيل');
    await settle(VOICE_FIRST_WORD_MS + VOICE_WORD_GAP_MS + 200);
    // كلمتان وصلتا ثم انقطع الاتصال (مفتاح اللوحة نفسه)
    expect(liveWord()[0]?.split(' ').length).toBeGreaterThanOrEqual(2);
    const heard = liveWord()[0] ?? '';
    act(() => {
      dispatchRef!({ type: 'toggles/set', patch: { offline: true } });
    });
    await settle(400);
    expect(document.querySelector('.mds-voice-logo .mds-micro-logo[data-motion="listen"]')).toBeNull();
    expect(dismiss).not.toHaveBeenCalled();
    const field = screen.getByLabelText('اكتب سؤالك لمايكرو') as HTMLTextAreaElement;
    expect(field.value).toBe(heard);
    // وسطر «الاتصال انقطع.» فوق المربع (سطر المكتبة ask.offline)،
    // والإرسال موجود مكتوم (3.2: «arrow-up بdisabled-bg — الكتابة متاحة»)
    expect(screen.queryByText('انقطع الاتصال بالإنترنت.')).not.toBeNull();
    const send = screen.queryByRole('button', { name: 'أرسل' }) as HTMLButtonElement | null;
    expect(send).not.toBeNull();
    expect(send!.disabled).toBe(true);
  });

  test('ص12: التلميح مرة واحدة بعد أول رسالة صوتية من mic، يختفي بلمسة، ولا يظهر لمن استعمل الاختصار قبلها', async () => {
    // الطريق الأول: mic → كلام → ✓ → إرسال → التلميح، ثم يختفي بلمسة
    renderAskScreen(ASKED);
    press('ابدأ التسجيل');
    await settle(SCRIPT_MS);
    press('أنهِ التسجيل');
    press('أرسل');
    await settle(300);
    expect(document.querySelector('[data-voice-notice="hint"]')?.textContent).toBe(
      'للتسجيل مباشرةً، اضغط مطولاً على شعار مايكرو.',
    );
    expect(probe!.askVoice.hintDone).toBe(true);
    // يختفي مع أول لمسة
    act(() => {
      window.dispatchEvent(new Event('pointerdown'));
    });
    expect(document.querySelector('[data-voice-notice="hint"]')).toBeNull();
    // رسالة صوتية ثانية: لا يعود أبداً (سُجل لحظة ظهوره) — والرحلة تتنفس
    // أولاً (نافذة تفكيرها busy فالزر stop لا mic)
    await settle(2500);
    press('ابدأ التسجيل');
    await settle(SCRIPT_MS);
    press('أنهِ التسجيل');
    press('أرسل');
    await settle(300);
    expect(document.querySelector('[data-voice-notice="hint"]')).toBeNull();
    cleanup();
    __resetAskSession();
    __resetAskVoiceArm();
    probe = null;
    dispatchRef = null;
    // الرفض لا يعرض التلميح أصلاً (لا رسالة صوتية أصلاً) — والطريق
    // الثاني: من استعمل الاختصار قبلها لا يراه أبداً (المخزن يبقى
    // عبر localStorage بين التركيبين)
    armLongPress();
    renderAskScreen([], () => {});
    await settle(VOICE_ARMING_MS + 100);
    press('ألغِ التسجيل');
    await settle(300);
    expect(probe!.askVoice.shortcut).toBe(true);
    expect(probe!.askVoice.hintDone).toBe(true);
    cleanup();
    __resetAskSession();
    __resetAskVoiceArm();
    probe = null;
    dispatchRef = null;
    renderAskScreen([], () => {});
    press('ابدأ التسجيل');
    await settle(SCRIPT_MS);
    press('أنهِ التسجيل');
    press('أرسل');
    await settle(300);
    expect(document.querySelector('[data-voice-notice="hint"]')).toBeNull();
  });

  test('ص9: المكان المشترك — سلاح askVoiceLongPress هو نفسه في المواضع السبعة (مسار واحد يختبر الجميع)', () => {
    const calls: string[] = [];
    askVoiceLongPress((action) => calls.push(action.type));
    expect(calls).toEqual(['ui/openSheet']);
    // المواضع السبعة كلها سطر واحد على هذه الدالة بذاتها (الملفات
    // السبعة تفتح بui/openSheet نفسها من الضغطة العادية — والسلاح
    // يستهلكه تركيب الشاشة مرة واحدة كما في ص1 أعلاه).
  });
});
