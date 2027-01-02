/**
 * J07 — من أين تحب أن تبدأ؟ (المهمة 50): أول شاشة صاحب مشروع — الشريط
 * (قائمة، «مشروعي الآن»، اسأل، إشعارات) والاسم وتحته البلاطات الأربع
 * برسومها (J07_TILE_ART من المكتبة) وبطاقة «كم معك الآن؟» والتبويبات.
 */
import { useState } from 'react';
import {
  StartCard, Button, TabBar, TabBarTab, MenuIcon, NotificationsIcon, AskSymbolIcon,
  NavFinanceIcon, NavOrdersIcon, NavTodayIcon, NavDeliveryIcon, NavMarketIcon, J07_TILE_ART,
} from '@micro/ds';

export const SCREEN_NAME = 'أول يوم: من أين تبدأ؟';

const TILES: ReadonlyArray<{ label: string; line: string }> = [
  { label: 'سجّل أول طلب', line: 'يظهر في التقويم بموعده.' },
  { label: 'ابحث عن مورّد', line: 'مواد وخدمات لمشروعك.' },
  { label: 'احجز توصيلاً', line: 'تختار السائق وتحجز معه.' },
  { label: 'اسأل مايكرو', line: 'اكتب أو تكلّم.' },
];

export default function StartFirstOpenScreen() {
  const [pressed, setPressed] = useState<string | null>(null);
  return (
    <div style={{ minHeight: '100dvh', display: 'flex', flexDirection: 'column', background: 'var(--mds-color-canvas)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--mds-space-8)', padding: 'var(--mds-space-12) var(--mds-space-12)', background: 'var(--mds-color-surface)' }}>
        <span aria-hidden="true" style={{ display: 'flex', color: 'var(--mds-color-text-primary)' }}><MenuIcon /></span>
        <span className="mds-type-title-section" style={{ flex: 1, color: 'var(--mds-color-text-primary)' }}>مشروعي الآن</span>
        <span role="img" aria-label="اسأل مايكرو" style={{ display: 'flex', color: 'var(--mds-color-text-primary)' }}><AskSymbolIcon /></span>
        <span aria-hidden="true" style={{ display: 'flex', color: 'var(--mds-color-text-primary)' }}><NotificationsIcon /></span>
      </div>
      <div style={{ padding: '0 var(--mds-space-24) var(--mds-space-24)', display: 'flex', flexDirection: 'column', gap: 'var(--mds-space-12)', flex: 1 }}>
        <h1 className="mds-type-title-screen" style={{ margin: 0, color: 'var(--mds-color-text-primary)' }}>ورشة الياسمين</h1>
        <p className="mds-type-body" style={{ margin: 0, color: 'var(--mds-color-text-secondary)' }}>من أين تحب أن تبدأ؟</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 'var(--mds-space-12)' }}>
          {TILES.map((t) => (
            <StartCard
              key={t.label}
              variant="tile"
              label={t.label}
              line={t.line}
              selected={pressed === t.label}
              art={<span dangerouslySetInnerHTML={{ __html: J07_TILE_ART[t.label === 'سجّل أول طلب' ? 'order' : t.label === 'ابحث عن مورّد' ? 'market' : t.label === 'احجز توصيلاً' ? 'delivery' : 'ask'] }} />}
              onPress={() => setPressed(t.label)}
            />
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--mds-space-12)', padding: 'var(--mds-space-16)', background: 'var(--mds-color-surface)', borderRadius: 'var(--mds-radius-lg)' }}>
          <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--mds-space-2)' }}>
            <span className="mds-type-body-strong" style={{ color: 'var(--mds-color-text-primary)' }}>كم معك الآن؟</span>
            <span className="mds-type-caption" style={{ color: 'var(--mds-color-text-secondary)' }}>أدخل المبلغ متى شئت.</span>
          </span>
          <Button variant="text" onPress={() => setPressed('اكتبه')}>اكتبه</Button>
        </div>
      </div>
      <TabBar value={2} onChange={() => undefined}>
        <TabBarTab label="المالية" icon={NavFinanceIcon} onPress={() => setPressed('المالية')} />
        <TabBarTab label="الطلبات" icon={NavOrdersIcon} onPress={() => setPressed('الطلبات')} />
        <TabBarTab label="مشروعي الآن" icon={NavTodayIcon} selected onPress={() => undefined} />
        <TabBarTab label="التوصيل" icon={NavDeliveryIcon} onPress={() => setPressed('التوصيل')} />
        <TabBarTab label="السوق" icon={NavMarketIcon} onPress={() => setPressed('السوق')} />
      </TabBar>
    </div>
  );
}
