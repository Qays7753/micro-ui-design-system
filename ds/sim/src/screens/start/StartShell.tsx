/**
 * StartShell.tsx — قشرة شاشات رحلة الدخول (StartFlow.tsx): المحتوى
 * والرسم من الحافة إلى الحافة والشريط السفلي المثبت وشريط «تجاوز».
 *
 * جولة MICRO-R8 (عقد الوكيل الأول): القشرة نفسها التي كانت داخل
 * StartFlow.tsx نقلت كما هي إلى ملف مستقل كي تشترك فيها StartFlow
 * وStartHome.tsx (شاشة J07 المستخرجة) بلا استيراد دائري بين
 * الملفين. لا يتغير شيء ظاهر — الأصناف وخصائص data كما كانت.
 */

export function StartShell({
  onExit,
  scroll = false,
  back,
  fixed,
  art,
  inFlowBack = false,
  terms = false,
  bare = false,
  screen,
  children,
}: {
  onExit: () => void;
  scroll?: boolean;
  /** J13/J14/J15: سطر الشروط تحت الروابط — يقصر الرسم 12px. */
  terms?: boolean;
  /** J07 وحدها: بلا حشوة على الجسم — الرسم الرمادي والشريط
   *  السفلي بعرض الشاشة كله ومن أعلاها (النموذج). */
  bare?: boolean;
  /** معرّف الشاشة (J0x) — يستهدفه CSS لقيم النموذج الخاصة
   *  (فجوات StepList في J04/J16/J09). */
  screen?: string;
  back?: React.ReactNode;
  fixed?: React.ReactNode;
  /** الرسم من الحافة إلى الحافة من أعلى الشاشة — خارج هامش
   *  المحتوى 24 (البنية المشتركة لكل نماذج 2-start). */
  art?: React.ReactNode;
  /** J05 وحدها: زر الرجوع في التدفق فوق المحتوى (النموذج). */
  inFlowBack?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={[
        'sim-start',
        inFlowBack ? 'sim-start--inflow-back' : '',
        terms ? 'sim-start--with-terms' : '',
        fixed ? 'sim-start--has-fixed' : '',
        bare ? 'sim-start--bare' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      data-sim-role-screen="start"
      data-start-screen={screen}
    >
      {back}
      {art}
      {scroll ? (
        <div className="sim-start-scroll">
          <div className="sim-start-body">{children}</div>
        </div>
      ) : (
        <div className="sim-start-body">{children}</div>
      )}
      {fixed}
      {/* MICRO-R7 APPROVAL البند 2 (27/12): «تجاوز» في المحاكاة وحدها
          للتجربة، صغيراً في زاوية الشاشة الأولى وحدها — ولا يُنقل إلى
          التطبيق (يتقدم على 4/02 §2 الذي حذفه). زر عائم أعلى الشاشة
          لا يأخذ أي مساحة: لمس 44 وبعده عن اليمين 16 ويحترم safe-area. */}
      {screen === 'welcome' ? (
        <button type="button" className="sim-start-skip" onClick={onExit}>
          تجاوز
        </button>
      ) : null}
    </div>
  );
}
