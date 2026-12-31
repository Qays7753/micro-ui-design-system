/**
 * StartShell.tsx — قشرة شاشات رحلة الدخول (StartFlow.tsx): المحتوى
 * والرسم من الحافة إلى الحافة والشريط السفلي المثبت وشريط «تجاوز».
 *
 * جولة MICRO-R8 (عقد الوكيل الأول): القشرة نفسها التي كانت داخل
 * StartFlow.tsx نقلت كما هي إلى ملف مستقل كي تشترك فيها StartFlow
 * وStartHome.tsx (شاشة J07 المستخرجة) بلا استيراد دائري بين
 * الملفين. لا يتغير شيء ظاهر — الأصناف وخصائص data كما كانت.
 *
 * جولة MICRO-R8 (البند 2 — المشروع الجديد): معها أجزاء القشرة
 * المشتركة التي كانت داخل StartFlow.tsx — زر الرجوع والروابط
 * النصية والشريط السفلي المثبت — ليتشاركها StartFlow و
 * StartProjectName.tsx (شاشة J06 المستخرجة) بلا استيراد دائري.
 * لا يتغير شيء ظاهر — الأصناف والبنية كما كانت.
 */
import { ArrowBackIcon, Button, IconButton, ar } from '@micro/ds';

/** زر الرجوع: دائرة 48 فوق الرسم (أعلى 52، جانب 16)، لا يحجز
 *  صفًا — absolute فوق الرسم كما في النموذج. */
export function BackButton({ onBack }: { onBack: () => void }) {
  return (
    <div className="sim-start-back">
      <IconButton label={ar['button.back'].text} onPress={onBack}>
        {/* النموذج (2-start J04/J05): سهم كامل «→» من Phosphor
            (arrow-right خام — في RTL يشير يمينًا)، لا caret. */}
        <ArrowBackIcon />
      </IconButton>
    </div>
  );
}

/** الروابط النصية أسفل الزر الأساسي: 48 لمسًا لكل رابط. */
export function TextLinks({
  items,
}: {
  items: ReadonlyArray<{ label: string; onPress: () => void; disabled?: boolean }>;
}) {
  return (
    <div className="sim-start-links">
      {/* النموذج: رابط <a> مباشر flex:1 h48 — النص في العنصر
       * نفسه (لا span داخلي) كي يطابق القياس. */}
      {items.map((it) => (
        <a
          key={it.label}
          href="#"
          className="sim-start-linkrow"
          aria-disabled={it.disabled || undefined}
          onClick={(e) => {
            e.preventDefault();
            if (!it.disabled) it.onPress();
          }}
        >
          {it.label}
        </a>
      ))}
    </div>
  );
}

/** الشريط السفلي المثبت: الزر الأساسي 52 ثم الروابط. الأيقونة
 *  عبر leading في Button (فجوة 8 من رمز المكتبة بين الأيقونة
 *  والنص — نموذج J04/J09/J16)، لا span مخصوص. */
export function FixedBottom({
  primary,
  links,
}: {
  primary?: {
    label: string;
    onPress: () => void;
    disabled?: boolean;
    busy?: boolean;
    /* أيقونة الزر الأساسي من المكتبة (J04/J09/J16 في النموذج). */
    leading?: React.ReactNode;
  };
  links?: ReadonlyArray<{ label: string; onPress: () => void; disabled?: boolean }>;
}) {
  return (
    <div className="sim-start-fixed">
      {primary ? (
        <Button
          variant="primary"
          disabled={primary.disabled}
          aria-busy={primary.busy || undefined}
          onPress={primary.onPress}
          leading={primary.leading}
        >
          {primary.label}
        </Button>
      ) : null}
      {links && links.length > 0 ? <TextLinks items={links} /> : null}
    </div>
  );
}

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
  screenBody,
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
  /** البند 271: حين تُعرض القشرة شاشةً من شاشات الموجّه (quickProject)
   *  يحمل جذرها data-sim-screen-body مثل كل شاشة — فتجدها أدوات
   *  المحاكاة والاختبارات باسمها. شاشات الرحلة (J0x) لا تمرره. */
  screenBody?: string;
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
      data-sim-screen-body={screenBody}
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
