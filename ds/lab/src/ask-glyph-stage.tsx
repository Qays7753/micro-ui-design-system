/**
 * ask-glyph-stage.tsx — مشهد معزول لدليل بكسل محرفَي الإرسال والإيقاف
 * في محرر «اسأل» (جولة الوكيل الخامس، عيب الجزء 1: الدائرة البرتقالية
 * بلا رمز).
 *
 * الدائرة المرسومة على ::after تُرسم بعد كل أبناء الزر في ترتيب الشجرة،
 * فكانت تغطي المحرف — والدليل الذي طلبه المالك لون البكسل في وسط
 * الرمز من لقطة البناء، لا قيمة color. حديقة AskPanel في الفهرس تعرض
 * العينتين فعلاً، لكنها على عمق ~111 ألف بكسل من الصفحة والقفزة إليها
 * تُسقط رسم chromium المركّبي — فالمشهد المعزول يعرض العينتين نفسهما
 * (طبيعية busy) أعلى صفحة خاصة لا يفتحها إلا ?askscene=glyph، على
 * نمط r6scene المعتمد قبله: لا يظهر إلا بوجود المعلم فلا يمسّ المختبر
 * ولا فهرسه ولا بواباته.
 *
 * 1) عينة الإرسال: حقل فيه سؤال جاهز (value) — زر الإرسال 48×48
 *    بمحرف on-anchor فوق دائرة brand-signal-text.
 * 2) عينة الإيقاف: busy مع onStop — زر الإيقاف بالنمط نفسه، ومحرفه
 *    حلقي أجوف الوسط، فالعدّ داخل قرص الدائرة كله لا على بكسل المركز.
 */
import {
  AmountVisibilityProvider,
  AskPanel,
  AskUserMessage,
} from '@micro/ds';

/** يُقرأ من العنوان (?askscene=glyph) — false بلا معلم فلا يتغير
 * المختبر إطلاقاً. */
export function askGlyphParams(): boolean {
  if (typeof window === 'undefined' || !window.location) return false;
  return new URLSearchParams(window.location.search).get('askscene') === 'glyph';
}

export function AskGlyphStage() {
  return (
    <AmountVisibilityProvider hidden={false}>
      <div className="ask-glyph-stage" data-ds-check="ask-glyph">
        <div className="lab-sheet-stage">
          <AskPanel
            label="المالية · ورشة الياسمين للخياطة · مالك"
            value="كم صافي الشهر؟"
            onDismiss={() => {}}
            onSend={() => {}}
          >
            <AskUserMessage label="كم بعت هذا الأسبوع؟" />
          </AskPanel>
        </div>
        <div className="lab-sheet-stage">
          <AskPanel
            label="المالية · ورشة الياسمين للخياطة · مالك"
            busy
            onHistory={() => {}}
            onStop={() => {}}
            onDismiss={() => {}}
          >
            <AskUserMessage label="لخّص مبيعات الأسبوع" />
          </AskPanel>
        </div>
      </div>
    </AmountVisibilityProvider>
  );
}
