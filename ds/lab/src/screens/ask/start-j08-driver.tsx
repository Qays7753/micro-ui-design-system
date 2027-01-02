/**
 * J08 — وصّل لأصحاب المشاريع (المهمة 50): ما يحتاجه السائق قبل أن يبدأ
 * — قائمة بأيقونات من المكتبة وسطر الوقت تحت البنود وزرا الأسفل.
 */
import { useState } from 'react';
import { StartArt, Button, ProfileIcon, IdCardIcon, DriverIcon, CarIcon } from '@micro/ds';
import { StartScreen, ScreenTitle, ScreenLine, BackOver, TextLinks } from './start-parts';

export const SCREEN_NAME = 'السائق: قبل التقديم';

const GEAR: ReadonlyArray<{ label: string; icon: React.ReactNode }> = [
  { label: 'صورة شخصية واضحة لوجهك', icon: <ProfileIcon /> },
  { label: 'هويتك ورقمك الوطني', icon: <IdCardIcon /> },
  { label: 'رخصة القيادة', icon: <DriverIcon /> },
  { label: 'رخصة السيارة، ورقم اللوحة', icon: <CarIcon /> },
];

export default function StartDriverScreen() {
  const [apply, setApply] = useState(false);
  return (
    <StartScreen
      art={<StartArt scene="driver" mode="shrink" label="سيارة توصيل وبطاقة سائق" />}
      back={<BackOver onBack={() => setApply(false)} />}
      fixed={(
        <>
          <Button onPress={() => setApply(true)}>ابدأ التقديم</Button>
          <TextLinks items={[{ label: 'ليست معي الآن، أكمل لاحقاً', onPress: () => setApply(false) }]} />
          {apply ? (
            <p className="mds-type-caption" style={{ margin: 0, color: 'var(--mds-color-text-secondary)', textAlign: 'center' }}>
              فُتحت خطوات التقديم الثماني.
            </p>
          ) : null}
        </>
      )}
    >
      <ScreenTitle>وصّل لأصحاب المشاريع</ScreenTitle>
      <ScreenLine>تحدد أسعارك وأيامك، والأجرة لك كاملة.</ScreenLine>
      <div className="mds-type-label" style={{ color: 'var(--mds-color-text-secondary)' }}>جهّز هذه قبل أن تبدأ</div>
      <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 'var(--mds-space-12)' }}>
        {GEAR.map((g) => (
          <li key={g.label} style={{ display: 'flex', alignItems: 'center', gap: 'var(--mds-space-12)' }}>
            <span aria-hidden="true" style={{ display: 'flex', color: 'var(--mds-color-text-secondary)' }}>{g.icon}</span>
            <span className="mds-type-body" style={{ color: 'var(--mds-color-text-primary)' }}>{g.label}</span>
          </li>
        ))}
      </ul>
      <p className="mds-type-caption" style={{ margin: 0, color: 'var(--mds-color-text-secondary)' }}>نحو 10 دقائق. ثم تراجع الإدارة طلبك وتتصل بك.</p>
    </StartScreen>
  );
}
