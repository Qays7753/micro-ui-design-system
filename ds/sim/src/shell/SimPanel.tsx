/**
 * SimPanel — لوحة المحاكاة (§5.7): المهام، المحاكاة (six toggles), the
 * hidden identity section (§5.6), التبويبات, الدور, البيانات, and the
 * version footer. Opens by a long press on the version (owner decision 4) —
 * the panel itself carries no product role (data-sim-panel).
 */
import { useState } from 'react';
import { Button, ConfirmSheet, Disclosure, Radio, Section, Sheet, StatusBadge, Surface, Toggle } from '@micro/ds';
import { useSim, useSimDispatch } from '../state/store';
import { tasksProgress } from '../tasks/tasks';
import { setMotionPrefs, useMotionPrefs } from '../motion/motionPrefs';
import { setSimulatedReduced } from '../motion/reducedSim';
import { IdentitySection } from './IdentitySection';
import { VersionBadge } from './VersionBadge';

export function SimPanel({
  onDismiss,
  onOpenTasks,
  onOpenLab,
}: {
  onDismiss: () => void;
  onOpenTasks: () => void;
  onOpenLab: () => void;
}) {
  const { toggles, amountsHidden, tabOrder, tasks, identity, reviews, market } = useSim();
  const { driverApply: apply, bookings } = useSim();
  /* S-سائق: أول اعتراض تقييم معلّق (إن وُجد) — عليه يعمل مفتاح قرار الإدارة. */
  const objectionBooking = bookings.find((b) => b.events.rating?.objection === 'pending')?.id ?? '';
  const objectionDecision = objectionBooking
    ? bookings.find((b) => b.id === objectionBooking)?.events.rating?.objection
    : undefined;
  const motion = useMotionPrefs();
  const dispatch = useSimDispatch();
  const [confirmOpen, setConfirmOpen] = useState(false);
  // «الهوية» تُطوى بالـDisclosure الحقيقي (§5.7 بند 3) — مفتوحة افتراضيًا
  // كقسم عامل في اللوحة.
  const [identityOpen, setIdentityOpen] = useState(true);

  return (
    <>
      <Sheet label="لوحة المحاكاة" onDismiss={onDismiss} className="sim-panel">
        <div className="sim-panel__body">
        <Section label="المهام">
          <Surface>
            <button type="button" className="sim-panel__row" onClick={onOpenTasks}>
              <span>المهام</span>
              <span className="sim-panel__row-end">{tasksProgress(tasks.statuses)}/17</span>
            </button>
          </Surface>
        </Section>

        <Section label="المحاكاة">
          <Surface>
            <Toggle
              label="بلا اتصال"
              selected={toggles.offline}
              onChange={(v) => dispatch({ type: 'toggles/set', patch: { offline: v } })}
            />
            <Toggle
              label="تحميل بطيء"
              selected={toggles.slow}
              onChange={(v) => dispatch({ type: 'toggles/set', patch: { slow: v } })}
            />
            <Toggle
              label="خطأ في الحفظ"
              selected={toggles.saveError}
              onChange={(v) => dispatch({ type: 'toggles/set', patch: { saveError: v } })}
            />
            {/* MICRO-R8 (البند 4، C11): كل إرسال إلى المساعد الذكي يفشل ما دام
                التبديل مفتوحاً — والإذن باقٍ. */}
            <Toggle
              label="فشل إرسال المساعد الذكي"
              selected={toggles.assistantFail === true}
              onChange={(v) => dispatch({ type: 'toggles/set', patch: { assistantFail: v } })}
            />
            <Toggle
              label="إخفاء المبالغ"
              selected={amountsHidden}
              onChange={(v) => dispatch({ type: 'amountsHidden/set', hidden: v })}
            />
            <Toggle
              label="وضع السائق"
              selected={toggles.driverMode}
              onChange={(v) => dispatch({ type: 'toggles/set', patch: { driverMode: v } })}
            />
            {/* O-16 (3.3 §7.3): حالة إدارية تصل إشعاراً — مفتاح المحاكاة
                وحده يعرضها هنا (لا بيانات توقف مشروعاً في المحاكاة). */}
            <Toggle
              label="إيقاف حجز التوصيل (O-16)"
              selected={toggles.deliverySuspended}
              onChange={(v) => dispatch({ type: 'toggles/set', patch: { deliverySuspended: v } })}
            />
            {/* S-سائق (خطة 1.3): قرار الإدارة في تقديم السائق واعتراضه —
                يصلان إشعاراً في التطبيق الحقيقي؛ هنا مفتاحا محاكاة. */}
            <Toggle
              label="قبلت الإدارة تقديم السائق (D-03)"
              selected={apply.status === 'accepted'}
              onChange={(v) =>
                dispatch({
                  type: 'driver/applyOutcome',
                  outcome: v ? 'accepted' : 'rejected',
                  reason: v ? undefined : 'الصورة غير واضحة — أعد رفعها.',
                })
              }
            />
            {objectionBooking ? (
              <Toggle
                label="أزالت الإدارة الاعتراض من المعدل (D-12)"
                selected={objectionDecision === 'removed'}
                onChange={(v) =>
                  dispatch({
                    type: 'driver/ratingObjectionDecision',
                    bookingId: objectionBooking,
                    decision: v ? 'removed' : 'kept',
                  })
                }
              />
            ) : null}
            {/* S-سوق (S-04، أمر الجولة 3 البند 7): حالات التوثيق الأربع
                تُلمس من اللوحة — لا مسار إليها في الباذرة (المورد يبدأ
                موثّقاً) — والقرار (موثّق/لم يُقبل) يصل إشعاره كما في
                التطبيق الحقيقي. */}
            <Radio
              label="حالة التوثيق (S-04)"
              items={[
                { value: 'none', label: 'غير موثّق' },
                { value: 'inReview', label: 'قيد المراجعة' },
                { value: 'verified', label: 'موثّق' },
                { value: 'rejected', label: 'لم يُقبل' },
              ]}
              value={market.vendor.verification}
              onChange={(v) =>
                dispatch({
                  type: 'market/vendorVerifyState',
                  state: v as 'none' | 'inReview' | 'verified' | 'rejected',
                  reason: v === 'rejected' ? 'الصورة غير واضحة — أعد رفعها.' : undefined,
                })
              }
            />
            <Toggle
              label="خط 200%"
              selected={identity.fontScale === 200}
              onChange={(v) => dispatch({ type: 'identity/set', patch: { fontScale: v ? 200 : 100 } })}
            />
            {/* م4 — شريط المطوّر مخفي افتراضيًا في التجربة؛ هذا المفتاح
                وحده يظهره، ولا يُحفظ فيبدأ مخفيًا عند كل فتح. */}
            <Toggle
              label="إظهار شريط المطوّر"
              selected={toggles.devBar}
              onChange={(v) => dispatch({ type: 'toggles/set', patch: { devBar: v } })}
            />
            {/* الجزء 3 (راجع فلوسك): مفتاح يشغّل حالة الانقطاع (20 يوماً
                بلا تسجيل) ليجربها المالك — تظهر بطاقة العودة في «مشروعي
                الآن» وتفتح شاشة المراجعة. */}
            <Toggle
              label="حالة الانقطاع (20 يوماً)"
              selected={reviews.simAbsenceDays > 0}
              onChange={(v) => dispatch({ type: 'review/setSimAbsence', days: v ? 20 : 0 })}
            />
            {/* المطابقة (P-50–P-53، 0.18.0): رصيد الكاش الافتتاحي غير
                معروف (§7.3) — «غير معروف حتى المطابقة» في المطابقة، وأول
                مطابقة تُتم تحسب الافتتاحي وينطفئ المفتاح بعدها. (آخر
                المقطع: لا يزيح مفتاحًا قائمًا عن موضعه في الجولات.) */}
            <Toggle
              label="افتتاحي غير معروف (النقد)"
              selected={toggles.unknownOpening}
              onChange={(v) => dispatch({ type: 'toggles/set', patch: { unknownOpening: v } })}
            />
            {/* القرار 86 (MICRO-ASK-VOICE-1.0 — VOICE-DECISIONS 2): حالة
                «الهاتف» للصوت تُختار من هنا لا من شاشات المستخدم — السماح
                (مع طلب الإذن الأول مرة على أول ضغطة طويلة)، الرفض (سطر
                voice.permission ولا تسجيل)، عدم الدعم (لا زر mic وسطر
                «التسجيل غير متاح»)، الصمت (تسجيل بلا كلام — حارس العشر
                ثوانٍ يوقفه)، عدم البدء (سمح لكن المتصفح لا يبدأ وحده:
                الضغطة الطويلة تفتح بلا تسجيل وسطر «اضغط الميكروفون»). */}
            <Radio
              label="الصوت (حالة الهاتف)"
              value={toggles.voice}
              onChange={(v) => dispatch({ type: 'toggles/set', patch: { voice: v as typeof toggles.voice } })}
              items={[
                { value: 'allow', label: 'السماح' },
                { value: 'deny', label: 'الرفض' },
                { value: 'unsupported', label: 'عدم الدعم' },
                { value: 'silence', label: 'الصمت' },
                { value: 'nostart', label: 'عدم البدء' },
              ]}
            />
            {/* النص الجاهز الذي «يسمعه» الميكروفون المحاكى (القسم 4:
                «بصوت محاكى ونص جاهز») — جملة نية س6/س7 للرحلة، أو «نعم»
                لحالة 7 (لا تؤكد بطاقة)، أو سؤال يرده المحرك. */}
            <Radio
              label="نص التسجيل"
              value={toggles.voiceScript}
              onChange={(v) => dispatch({ type: 'toggles/set', patch: { voiceScript: v as typeof toggles.voiceScript } })}
              items={[
                { value: 'expense', label: 'سجّل مصروف مواصلات' },
                { value: 'yes', label: 'نعم' },
                { value: 'question', label: 'سؤال للمحرك' },
              ]}
            />
          </Surface>
        </Section>

        {/* ملحق الحركة 1.1 — وضع التقييم (أمر المالك، البند 9): حركات
            الهوية في كل فتح. الإعداد يُحفظ على الجهاز والافتراضي مفعّل. */}
        <Section label="وضع التقييم">
          <Surface>
            <Toggle
              label="أظهر حركات الهوية في كل فتح"
              selected={toggles.evaluation}
              onChange={(v) => dispatch({ type: 'toggles/set', patch: { evaluation: v } })}
            />
            <p className="sim-panel__note">
              مفعّلًا: شاشة البدء بالشعار الكامل في كل فتح، ودعوة Ask في كل دخول «مشروعي الآن» بعد 3 ثوانٍ هدوء، وتسمية «اسأل» دائمًا. مطفأً: القواعد الحقيقية (أول فتح فقط، والدعوة بأهليتها).
            </p>
          </Surface>
        </Section>

        <Section label="الحركة">
          <Surface>
            <Radio
              label="وضع الحركة (زر المقارنة)"
              value={motion.mode}
              onChange={(v) => setMotionPrefs({ mode: v as 'addendum' | 'off' | 'light' })}
              items={[
                { value: 'addendum', label: 'الملحق' },
                { value: 'off', label: 'بدون' },
                { value: 'light', label: 'خفيف' },
              ]}
            />
            <Toggle
              label="تقليل الحركة"
              selected={motion.reducedSim}
              onChange={(v) => {
                setSimulatedReduced(v);
                setMotionPrefs({ reducedSim: v });
              }}
            />
            <Toggle
              label="إبطاء ×10"
              selected={motion.labScale === 0.1}
              onChange={(v) => setMotionPrefs({ labScale: v ? 0.1 : 1 })}
            />
            <button type="button" className="sim-panel__row" onClick={onOpenLab} data-sim-open-motion-lab>
              <span>مختبر الحركة</span>
              <span className="sim-panel__row-end">ح01–ح41</span>
            </button>
            {/* أدواتي (اختبار حتى مدخل «أدواتي» الظاهر): لوحة المطوّر —
                لا جزء من التجربة — تفتح الأدوات لجولات الأداة 13 واللمس
                قبل بناء شاشة «أدواتي» (لا مدخل ظاهر قبل أن تعمل الشاشة). */}
            <button
              type="button"
              className="sim-panel__row"
              data-sim-open-pricing-tool=""
              onClick={() => {
                dispatch({ type: 'ui/navigate', screen: 'pricingTool', kind: 'forward' });
                onDismiss();
              }}
            >
              <span>أداة «التكلفة والسعر»</span>
              <span className="sim-panel__row-end">أدواتي 1</span>
            </button>
            <button
              type="button"
              className="sim-panel__row"
              data-sim-open-hour-tool=""
              onClick={() => {
                dispatch({ type: 'ui/navigate', screen: 'hourTool', kind: 'forward' });
                onDismiss();
              }}
            >
              <span>أداة «قيمة ساعة عملك»</span>
              <span className="sim-panel__row-end">أدواتي 2</span>
            </button>
            <button
              type="button"
              className="sim-panel__row"
              data-sim-open-quantity-tool=""
              onClick={() => {
                dispatch({ type: 'ui/navigate', screen: 'quantityTool', kind: 'forward' });
                onDismiss();
              }}
            >
              <span>أداة «كم أحتاج أن أبيع؟»</span>
              <span className="sim-panel__row-end">أدواتي 3</span>
            </button>
            <button
              type="button"
              className="sim-panel__row"
              data-sim-open-share-tool=""
              onClick={() => {
                dispatch({ type: 'ui/navigate', screen: 'shareTool', kind: 'forward' });
                onDismiss();
              }}
            >
              <span>أداة «نصيب المشروع من فاتورة»</span>
              <span className="sim-panel__row-end">أدواتي 4</span>
            </button>
            <button
              type="button"
              className="sim-panel__row"
              data-sim-open-idea-tool=""
              onClick={() => {
                dispatch({ type: 'ui/navigate', screen: 'ideaTool', kind: 'forward' });
                onDismiss();
              }}
            >
              <span>أداة «راجع فكرتك»</span>
              <span className="sim-panel__row-end">أدواتي 5</span>
            </button>
            {/* عيب جولة التصليح 9: جملة أداة قياس الميكروفون انتقلت من
                ورقة «اسأل» (خطاب مستخدم) إلى هنا — لوحة المطوّر مكانها
                الطبيعي (ت16/ح36). */}
            <p className="sim-panel__note">محاكاة مستوى الميكروفون — الرمز يستمع بتنعيم ح36 (كل 50ms)</p>
          </Surface>
        </Section>

        <Disclosure label="الهوية" selected={identityOpen} onChange={setIdentityOpen}>
          <div className="sim-panel__identity">
            <IdentitySection />
          </div>
        </Disclosure>

        <Section label="التبويبات">
          <Radio
            label="ترتيب التبويبات"
            value={tabOrder}
            onChange={(v) => dispatch({ type: 'tabOrder/set', order: v as 'a' | 'b' })}
            items={[
              { value: 'a', label: 'أ: اليوم أولاً' },
              { value: 'b', label: 'ب: مشروع اليوم في الوسط' },
            ]}
          />
        </Section>

        <Section label="الدور">
          <Surface>
            <button type="button" className="sim-panel__row" onClick={() => dispatch({ type: 'role/exit' })}>
              <span>غيّر الدور</span>
              <StatusBadge tone="neutral" label="بلا إعادة بيانات" />
            </button>
          </Surface>
        </Section>

        <Section label="البيانات">
          <Button variant="secondary" mode="canvas" onPress={() => setConfirmOpen(true)}>
            أعد البيانات
          </Button>
        </Section>

          <div className="sim-panel__footer">
            <VersionBadge />
          </div>
        </div>
      </Sheet>
      {/* A sibling, never inside the dragged panel: position:fixed must keep
          the viewport as its containing block (the sheet drags via transform). */}
      {confirmOpen ? (
        <ConfirmSheet
          label="تعيد البيانات للأصل؟"
          caption="تُحذف كل الإدخالات الجديدة."
          value="أعد البيانات"
          onPress={() => {
            setConfirmOpen(false);
            onDismiss();
            dispatch({ type: 'data/reset' });
          }}
          onDismiss={() => setConfirmOpen(false)}
        />
      ) : null}
    </>
  );
}
