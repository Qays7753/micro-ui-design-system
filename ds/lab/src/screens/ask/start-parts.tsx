/**
 * start-parts.tsx — أجزاء شاشات البداية المشتركة (المهمة 50، المرحلة ج).
 *
 * ليست شاشة: لا مكوّنًا افتراضيًا فيها، فسجل الشاشات (import.meta.glob)
 * يتخطاها. القيم كلها رموز أسماء من tokens — المسافات var(--mds-space-*)
 * والألوان var(--mds-color-*) — والباقي مكوّنات المكتبة كما هي.
 */
import type { ReactNode } from 'react';
import { Button, IconButton, ArrowBackIcon, MicroLogo, ar } from '@micro/ds';

/** قشرة شاشة بداية: الرسم من الحافة إلى الحافة في الأعلى، والمحتوى
 * هامشه 24، والأفعال المثبتة أسفلها (margin-top auto). */
export function StartScreen({ art, back, fixed, children }: {
  art?: ReactNode;
  back?: ReactNode;
  fixed?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div style={{
      minHeight: '100dvh', display: 'flex', flexDirection: 'column',
      background: 'var(--mds-color-canvas)', position: 'relative',
    }}>
      {/* الرسم ابنٌ مباشرًا للعمود (وضع fill يأخذ ما بقي) والرجوع فوقه */}
      {art}
      {back}
      <div style={{
        padding: '0 var(--mds-space-24) var(--mds-space-24)',
        display: 'flex', flexDirection: 'column', gap: 'var(--mds-space-12)', flex: 'none',
      }}>
        {children}
      </div>
      {fixed ? (
        <div style={{
          marginTop: 'auto',
          padding: 'var(--mds-space-16) var(--mds-space-24) calc(var(--mds-space-16) + var(--mds-space-8))',
          display: 'flex', flexDirection: 'column', gap: 'var(--mds-space-4)',
          background: 'var(--mds-color-canvas)',
        }}>
          {fixed}
        </div>
      ) : null}
    </div>
  );
}

/** زر الرجوع: دائرة فوق الرسم (أعلى البداية، جانب 16) كما في النماذج. */
export function BackOver({ onBack }: { onBack: () => void }) {
  return (
    <div style={{ position: 'absolute', top: 'var(--mds-space-16)', insetInlineStart: 'var(--mds-space-16)' }}>
      <IconButton label={ar['button.back'].text} onPress={onBack}>
        <ArrowBackIcon />
      </IconButton>
    </div>
  );
}

/** عنوان شاشة بداية (28/36 وزن 600 = type.title-screen). */
export function ScreenTitle({ children }: { children: ReactNode }) {
  return <h1 className="mds-type-title-screen" style={{ margin: 0, color: 'var(--mds-color-text-primary)' }}>{children}</h1>;
}

/** عنوان الترحيب (27/38 = type.welcome-title). */
export function WelcomeTitle({ children }: { children: ReactNode }) {
  return <h1 className="mds-type-welcome-title" style={{ margin: 0, color: 'var(--mds-color-text-primary)' }}>{children}</h1>;
}

/** سطر الشرح تحت العنوان. */
export function ScreenLine({ children }: { children: ReactNode }) {
  return <p className="mds-type-body" style={{ margin: 0, color: 'var(--mds-color-text-secondary)' }}>{children}</p>;
}

/** الروابط النصية تحت الزر الأساسي. */
export function TextLinks({ items }: {
  items: ReadonlyArray<{ label: string; onPress: () => void; disabled?: boolean }>;
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--mds-space-4)' }}>
      {items.map((it) => (
        <Button key={it.label} variant="text" disabled={it.disabled} onPress={it.onPress}>{it.label}</Button>
      ))}
    </div>
  );
}

/** سطر الشروط أسفل الشاشة الأولى. */
export function TermsLine() {
  return (
    <p className="mds-type-caption" style={{ margin: 'var(--mds-space-8) 0 0', color: 'var(--mds-color-text-secondary)', textAlign: 'center' }}>
      بالمتابعة توافق على الشروط وسياسة الخصوصية
    </p>
  );
}

/** شعار مايكرو مع الاسم (لوحة ساكنة كما في رحلة الدخول). */
export function LogoLockup() {
  return <MicroLogo shape="lockup" size={28} label="مايكرو" />;
}
