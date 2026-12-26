/**
 * AccountPanel.tsx — قشرة اللوحة الجانبية الموحدة (conf98 الجزء 3،
 * نماذج design-kit/3-panel وشاشة J12 في 2-start): مكوّن واحد لا
 * نسختان — J12 وقوائم 3-panel كلها ترسم فوقه، ومحتواه (الرأس
 * والبطاقات والصفوف) من كل شاشة بذاتها.
 *
 * الشكل من النموذجين (390×844): اللوحة 334 على يمين الشاشة (RTL:
 * بداية الاتجاه — inset-inline-start) بكامل ارتفاع الشاشة، أرضية
 * canvas، الزاويتان اليسرتان (نهاية الاتجاه) radius-xl واليمنى بلا
 * استدارة، ومعتم rgba(16,23,25,.4) على ما وراءها، ومحتواها عمود
 * تمرير واحد. شريط «تجاوز» يظل فوق الطبقات مرئيًا وقابلًا للضغط.
 */
import './AccountPanel.css';

export function AccountPanel({
  label = 'لوحة الحساب',
  children,
  bottom = 0,
}: {
  label?: string;
  children: React.ReactNode;
  /* ارتفاع إغلاق أسفل اللوحة فوق شريط «تجاوز» — J12 وحدها (48)
     بقرار الجولة السابقة: لوحتها تنتهي فوق الشريط ومحتواها كله
     ظاهر بلا تمرير؛ قوائم 3-panel كاملة الارتفاع (0) ومحتواها
     يمرر كما في النماذج. */
  bottom?: number;
}) {
  return (
    <>
      <div className="sim-apanel-scrim" aria-hidden="true" />
      <div
        className="sim-apanel"
        role="complementary"
        aria-label={label}
        style={bottom ? { insetBlockEnd: bottom } : undefined}
      >
        {children}
      </div>
    </>
  );
}
