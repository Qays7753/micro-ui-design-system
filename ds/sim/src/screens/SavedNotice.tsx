/**
 * SavedNotice.tsx — قطعة «تم الحفظ» المشتركة فوق Toast الموجود
 * (أمر المالك 29/12/2026): بعد الحفظ من النموذج قطعة واحدة فوق
 * Toast الموجود 5 ثوانٍ، تقبل «تراجع» وتقبل «عرض» بوجهة.
 *
 * **العقد:**
 * - **مكانها فوق Toast:** التوست يجلس على toast-offset فوق الأشرطة؛
 *   هذه القطعة فوقه — ارتفاع التوست نفسه (زر فعل sm ‏48 + حشوته
 *   12+12) + مسافة space-12، فلا تطأه حين يجتمعان.
 * - **5 ثوانٍ ثم تختفي وحدها** — والمؤقت يقف مع التركيز داخلها كما
 *   Toast (23.12)، والجديد يحل محل القديم (مفتاح التركيب من
 *   notice.key يعيد حركة الدخول).
 * - **«تراجع»** فعل منفصل عن «إلغاء العملية»: يعكس الحفظ كاملاً
 *   (savedNotice/undo بصورة ما قبله المسجلة في الحالة) ولا يطلب
 *   اسماً. تظهر فقط حين يمرّر الحفظ undo.
 * - **«عرض»** تفتح وجهة (شاشة أو ورقة — صفحة الطلب المحفوظ للتو
 *   الجولة 4 البند 4) وتُخفي القطعة.
 * - **الشكل من عائلة التوست نفسها** (toast-bg وon-dark وradius-md
 *   وحشو التوست) — بلا نموذج مرجعي للمالك؛ أقرب لغة موجودة، ومقعد
 *   الفعل يملك on-dark كما يمتلكه مقعد التوست (Toast.css).
 * - حركة الدخول والخروج من رموز التوست نفسها (toast.in/out وshift
 *   وmicro/exit) في sim.css — ح27 نفسه.
 * - **إشعار واحد بعد الحفظ من «اسأل» (MICRO-R8 البند 1):** Toast
 *   الهبوط الخاص برحلة اسأل يُمتصّ حين تظهر القطعة — يبقى «تم الحفظ»
 *   ومعه «تراجع» لكل أنواع الحفظ.
 */
import { Button } from '@micro/ds';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useSim, useSimDispatch } from '../state/store';
import { MOTION } from '../motion/tokens';
import { journeyToastSet, useAskJourney } from '../ask/journey';

/** 5 ثوانٍ (أمر المالك 29/12/2026) — مهلة Toast ذاته مع فعل (23.12). */
const SAVED_NOTICE_MS = MOTION.toast['with-action-ms'];

type Phase = 'hold' | 'closing' | 'gone';

export function SavedNotice() {
  const state = useSim();
  const notice = state.ui.savedNotice;
  const dispatch = useSimDispatch();
  const [phase, setPhase] = useState<Phase>('gone');
  const timer = useRef<number | null>(null);
  const remaining = useRef(SAVED_NOTICE_MS);
  const startedAt = useRef(0);
  /* المفتاح يتصاعد مع كل إظهار (والصفر حين لا قطعة) — هو وحده يعيد
   * تشغيل العقد: إظهار جديد يحل محل القديم كما Toast (23.12). */
  const noticeKey = notice?.key ?? 0;

  /* «اضبط حالة عند تغيّر خاصية» — النمط الرسمي (بلا setState متزامن
   * داخل أثر، react-hooks/set-state-in-effect — نمط بند 237 نفسه):
   * الطور يُشتق عند الرسم حين تتغير القطعة، والمؤقتات وحدها ترفعه
   * بعدها (استدعاء غير متزامن داخل رد المؤقت لا يمسه القانون). */
  const [prevKey, setPrevKey] = useState(noticeKey);
  if (prevKey !== noticeKey) {
    setPrevKey(noticeKey);
    setPhase(notice === null ? 'gone' : 'hold');
  }

  /* مؤقت البقاء 5 ثوانٍ: يبدأ مع كل إظهار (تغيّر المفتاح) ويُرفع مع
   * اختفاء القطعة — جسم الأثر بلا setState (المراجع والمؤقت وحده). */
  useEffect(() => {
    if (notice === null) return undefined;
    remaining.current = SAVED_NOTICE_MS;
    startedAt.current = Date.now();
    timer.current = window.setTimeout(() => setPhase('closing'), SAVED_NOTICE_MS);
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = null;
    };
  }, [noticeKey, notice === null]); // eslint-disable-line react-hooks/exhaustive-deps

  /* طور الإغلاق: الخروج toast.out ثم إخفاء القطعة وتنظيف الحالة. */
  useEffect(() => {
    if (phase !== 'closing') return undefined;
    const t = window.setTimeout(() => {
      setPhase('gone');
      dispatch({ type: 'savedNotice/dismiss' });
    }, MOTION.toast.out);
    return () => window.clearTimeout(t);
  }, [phase, dispatch]);

  /* وقف المؤقت مع التركيز داخل القطعة واستئنافه عند مغادرتها
   * (23.12 — عقد Toast نفسه: قارئ لوحة المفاتيح يقرر قبل الاختفاء). */
  const pause = () => {
    if (!timer.current) return;
    window.clearTimeout(timer.current);
    timer.current = null;
    remaining.current -= Date.now() - startedAt.current;
  };
  const resume = () => {
    if (timer.current || remaining.current <= 0) return;
    startedAt.current = Date.now();
    timer.current = window.setTimeout(() => setPhase('closing'), Math.max(0, remaining.current));
  };

  /* MICRO-R8 (البند 1): إشعار واحد بعد الحفظ من «اسأل» — «تم الحفظ»
   * ومعه «تراجع». رحلة اسأل تُظهر Toast هبوطها الخاص («تم التحصيل»
   * وفيه «تراجع») بعد إغلاق المحادثة بـ300، فيجتمع إشعاران فوق
   * الشاشة. Toast الهبوط يُمتصّ هنا حين تكون القطعة الظاهرة هي
   * إشعار الحفظ نفسه: قبل الرسم (layout effect) فلا يومض، و«تراجع»
   * القطعة يعكس الحفظ كاملاً (savedNotice/undo). Toast التراجع بعده
   * («تراجعت عن التحصيل»، بلا زر) ليس إشعار حفظ فيبقى لصاحبه. */
  const askToast = useAskJourney().toast;
  useLayoutEffect(() => {
    if (askToast === null || !askToast.action) return;
    if (notice !== null && phase === 'hold') {
      journeyToastSet(null);
      return;
    }
    /* هبوط بحركة وحدها (بيع، أو مصروف من الصندوق): الموزّع لا يرفع
     * قطعة لهذه الأفعال فترتفع هنا، وتراجعها يرفع الحركة نفسها كما
     * كان تراجع Toast الرحلة يفعل (movement/undo). */
    dispatch({
      type: 'savedNotice/show',
      label: 'تم الحفظ',
      undo: { movementIds: [askToast.movementId] },
    });
    journeyToastSet(null);
  }, [askToast, noticeKey, phase, notice === null]); // eslint-disable-line react-hooks/exhaustive-deps

  /* وقفة أخرى: ورقة مفتوحة فوق القطعة (نموذج الحفظ نفسه) — الخمس
   * ثوانٍ تبدأ حين تراها عين المستخدم لا حين يضغط «حفظ»: الحفظ يغلق
   * الورقة (✓ ثم خروج) فتظهر القطعة فوق الشاشة، والورقة توقف عدّتها
   * حتى تغلق. عقد 23.15 يجعل ما حول الورقة inert فلا تركيز ينافس. */
  const sheetOpen = state.ui.sheet !== null;
  useEffect(() => {
    if (notice === null || phase !== 'hold') return undefined;
    if (sheetOpen) pause();
    else resume();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sheetOpen, phase, noticeKey]);

  if (notice === null || phase === 'gone') return null;
  return (
    <div
      className={`sim-saved-notice${phase === 'closing' ? ' sim-saved-notice--closing' : ''}`}
      role="status"
      data-ds-check="saved-notice"
      onFocus={pause}
      onBlur={resume}
    >
      <span className="sim-saved-notice__text">{notice.label}</span>
      <span className="sim-saved-notice__actions">
        {notice.view ? (
          <Button
            variant="text"
            size="sm"
            mode="on-dark"
            onPress={() => {
              /* «عرض» بوجهة: تفتحها وتُخفي القطعة — فعل واحد. الوجهة
               * شاشة تُنتقل إليها، أو ورقة تُفتح فوق الشاشة (صفحة
               * الطلب المحفوظ للتو — الجولة 4 البند 4). */
              const dest = notice.view!;
              dispatch({ type: 'savedNotice/dismiss' });
              if ('sheet' in dest) {
                /* الورقة مفتوحة أصلاً (تعديل فوق صفحة الطلب نفسها)؟ لا
                 * دفع نسخة فوقها — القطعة وحدها تُخفى. */
                if (state.ui.sheet !== dest.sheet) {
                  dispatch({ type: 'ui/openSheet', id: dest.sheet });
                }
              } else {
                dispatch({ type: 'ui/navigate', screen: dest.screen, kind: 'forward' });
              }
            }}
          >
            عرض
          </Button>
        ) : null}
        {notice.undo ? (
          <Button
            variant="text"
            size="sm"
            mode="on-dark"
            onPress={() => {
              /* «تراجع» — فعل منفصل عن «إلغاء العملية»: يعكس الحفظ
               * كاملاً بصورة ما قبله ولا يطلب اسماً (29/12/2026). */
              dispatch({ type: 'savedNotice/undo' });
            }}
          >
            تراجع
          </Button>
        ) : null}
      </span>
    </div>
  );
}
