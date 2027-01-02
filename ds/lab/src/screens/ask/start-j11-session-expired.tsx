/**
 * J11 — انتهت الجلسة (المهمة 50): شاشة معتمة تحتها صفوف طلب، وورقة
 * فوقها: العنوان وبطاقة الحساب وزر الدخول و«هذا ليس حسابي».
 */
import { useState } from 'react';
import { Sheet, GoogleSignInSlot, Button } from '@micro/ds';

export const SCREEN_NAME = 'انتهت الجلسة';

export default function StartExpiredScreen() {
  const [notMine, setNotMine] = useState(false);
  return (
    <div style={{ minHeight: '100dvh', position: 'relative', background: 'var(--mds-color-canvas)', overflow: 'hidden' }}>
      <div aria-hidden="true" style={{ padding: 'var(--mds-space-24)', display: 'flex', flexDirection: 'column', gap: 'var(--mds-space-8)' }}>
        <div className="mds-type-title-section" style={{ color: 'var(--mds-color-text-primary)' }}>طلب جديد</div>
        {['علبة معمول، 24 حبة', 'رنا العبادي', 'التسليم الخميس، 5:00 م'].map((row) => (
          <div key={row} className="mds-type-body" style={{ color: 'var(--mds-color-text-secondary)' }}>{row}</div>
        ))}
      </div>
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'rgba(16, 23, 25, 0.4)' }} />
      <Sheet label="خرجت من حسابك" onDismiss={() => setNotMine(false)}>
        <p className="mds-type-body" style={{ margin: 0, color: 'var(--mds-color-text-secondary)' }}>ادخل بحسابك نفسه. ما كتبته باقٍ كما هو.</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--mds-space-12)', padding: 'var(--mds-space-16)', background: 'var(--mds-color-surface)', borderRadius: 'var(--mds-radius-lg)' }}>
          <span aria-hidden="true" className="mds-type-title-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', inlineSize: 'var(--mds-space-40)', blockSize: 'var(--mds-space-40)', borderRadius: 'var(--mds-radius-full)', background: 'var(--mds-color-surface-well)', color: 'var(--mds-color-text-primary)' }}>س</span>
          <span style={{ display: 'flex', flexDirection: 'column' }}>
            <span className="mds-type-body-strong" style={{ color: 'var(--mds-color-text-primary)' }}>سلمى الحوراني</span>
            <span className="mds-type-caption" dir="ltr" style={{ color: 'var(--mds-color-text-secondary)' }}>sa•••@gmail.com</span>
          </span>
        </div>
        <GoogleSignInSlot state="loading" />
        <Button variant="text" onPress={() => setNotMine((v) => !v)}>هذا ليس حسابي</Button>
        {notMine ? (
          <p className="mds-type-caption" style={{ margin: 0, color: 'var(--mds-color-text-secondary)' }}>اختر حسابًا آخر من قائمة الحسابات.</p>
        ) : null}
      </Sheet>
    </div>
  );
}
