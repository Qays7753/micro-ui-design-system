/**
 * J12 — هاتف مشترك (المهمة 50): لوحة جانبية (SidePanel) يمين الشاشة فوق
 * خلفية معتمة — بطاقة الحساب أولًا ثم مجموعتان: المشروع والإعدادات،
 * والتبديل والخروج بلون الخطر أسفلها.
 */
import { useState } from 'react';
import {
  SidePanel, NavTodayIcon, AmountsHiddenIcon, SettingsAppIcon, HelpIcon,
  UserSwitchIcon, SignOutIcon, ObjectRow,
} from '@micro/ds';

export const SCREEN_NAME = 'هاتف مشترك';

export default function StartSharedPhoneScreen() {
  const [row, setRow] = useState<string | null>(null);
  return (
    <div style={{ minHeight: '100dvh', position: 'relative', background: 'var(--mds-color-canvas)' }}>
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'rgba(16, 23, 25, 0.4)' }} />
      <SidePanel open presentation labelledBy="j12-account">
        <div id="j12-account" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--mds-space-16)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--mds-space-12)' }}>
            <span aria-hidden="true" className="mds-type-title-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', inlineSize: 'var(--mds-space-40)', blockSize: 'var(--mds-space-40)', borderRadius: 'var(--mds-radius-full)', background: 'var(--mds-color-surface-well)', color: 'var(--mds-color-text-primary)' }}>س</span>
            <span style={{ display: 'flex', flexDirection: 'column' }}>
              <span className="mds-type-body-strong" style={{ color: 'var(--mds-color-text-primary)' }}>سلمى الحوراني</span>
              <span className="mds-type-caption" dir="ltr" style={{ color: 'var(--mds-color-text-secondary)' }}>sa•••@gmail.com</span>
            </span>
          </div>
          <ObjectRow leading={<NavTodayIcon size={20} />} label="ورشة الياسمين" selected={row === 'project'} onPress={() => setRow('project')} />
          <ObjectRow leading={<AmountsHiddenIcon size={20} />} label="أخفِ المبالغ" selected={row === 'hide'} onPress={() => setRow('hide')} />
          <ObjectRow leading={<SettingsAppIcon size={20} />} label="إعدادات الحساب" selected={row === 'settings'} onPress={() => setRow('settings')} />
          <ObjectRow leading={<HelpIcon size={20} />} label="المساعدة" selected={row === 'help'} onPress={() => setRow('help')} />
          <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column' }}>
            <ObjectRow leading={<UserSwitchIcon size={20} />} label="بدّل الحساب" selected={row === 'switch'} onPress={() => setRow('switch')} />
            <ObjectRow leading={<SignOutIcon size={20} />} label="سجّل الخروج" selected={row === 'out'} onPress={() => setRow('out')} />
          </div>
          <p className="mds-type-caption" style={{ margin: 0, color: 'var(--mds-color-text-secondary)' }}>هاتف مشترك؟ سجّل الخروج حين تنتهي.</p>
        </div>
      </SidePanel>
    </div>
  );
}
