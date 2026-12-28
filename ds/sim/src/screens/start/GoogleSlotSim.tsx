/**
 * GoogleSlotSim.tsx — زر Google الشكلي لرحلة الدخول في المحاكاة
 * وحدها (conf98 جولة التطابق). النموذج (2-start J01): حاوية
 * 52 داخلها زر 40 كامل الاستدارة بحد #747775 وأيقونة 18px
 * و«المتابعة باستخدام Google». لا يُغيَّر مكوّن المكتبة
 * GoogleSignInSlot — هذا بديل المحاكاة.
 *
 * الحالات: waiting (J02) مؤشر انتظار مكانه، disabled (J15)
 * يظهر معطلًا.
 */
import googleMark from './art/google-mark.png';

export function GoogleSlotSim({
  label = 'المتابعة باستخدام Google',
  state = 'idle',
  /** MICRO-R7 4/03 S02: إطار «وصل هنا» حول الخانة — العلامة على
   *  الزر والصنف المضيء على الحاوية (:has في CSS)، ويختفي بأول
   *  لمسة (يُمسح في StartFlow). */
  here = false,
  onPress,
}: {
  label?: string;
  state?: 'idle' | 'waiting' | 'disabled';
  here?: boolean;
  onPress?: () => void;
}) {
  return (
    <div className="sim-start-gslot">
      <button
        type="button"
        className={'sim-start-gbutton' + (here ? ' sim-start-gbutton--here' : '')}
        disabled={state === 'disabled'}
        aria-busy={state === 'waiting' || undefined}
        onClick={state === 'idle' ? onPress : undefined}
      >
        {state === 'waiting' ? (
          <span className="sim-start-gspinner" aria-hidden="true" />
        ) : (
          <img src={googleMark} alt="" width={18} height={18} />
        )}
        <span>{label}</span>
      </button>
    </div>
  );
}
