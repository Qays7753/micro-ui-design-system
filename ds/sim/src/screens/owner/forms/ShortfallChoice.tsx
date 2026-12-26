/**
 * ShortfallChoice.tsx — مكوّن سؤال التحصيل الناقص (P-71):
 * بعد تحصيل أقل من المتبقي على خط «لك» واحد، يسأل المستخدم:
 * «يبقى مستحقاً» (f.short_remain) — الباقي يبقى خط «لك» كما هو،
 * أو «لن يُحصَّل» (f.short_writeoff) — شطب الباقي (Q17 عبر
 * debt/writeoff في الـreducer). المرجع: micro-final/manage/ux-final.md
 * P-71، وspec-final OP-COLLECT، وconcept §5.2 (مبلغ أقل من المتبقي:
 * سؤال على الخط الواحد).
 *
 * مكوّن مستقل بلا ربط: يستدعيه الثالث من P-63، والورقة الحالية
 * (debt/pay) تستدعيه هنا. الشكل: زران ثانويان في صف حسب
 * MANAGE-COMPONENTS-SPECS 4.3 (المحتوى ثم الأفعال)، والنص الحرفي
 * «بقي {amount}» d.short_remaining.
 */
import { Button } from '@micro/ds';
import { dinarText, moneyText } from '../../parts';

export function ShortfallChoice({
  remaining,
  onChoose,
}: {
  /** المتبقي بعد هذا التحصيل، بالفلس. صفر أو سالب = لا سؤال. */
  remaining: number;
  /** remain = يبقى مستحقاً (لا فعل إضافي)، writeoff = لن يُحصَّل (Q17). */
  onChoose: (choice: 'remain' | 'writeoff') => void;
}) {
  if (remaining <= 0) return null;
  return (
    <div className="sim-shortfall" data-testid="shortfall-choice">
      <p className="sim-form-help">{`بقي ${dinarText(moneyText(remaining))}`}</p>
      <div className="sim-shortfall__actions">
        <Button
          variant="secondary"
          onPress={() => {
            onChoose('remain');
          }}
        >
          يبقى مستحقاً
        </Button>
        <Button
          variant="secondary"
          onPress={() => {
            onChoose('writeoff');
          }}
        >
          لن يُحصَّل
        </Button>
      </div>
    </div>
  );
}
