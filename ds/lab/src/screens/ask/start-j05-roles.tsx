/**
 * J05 — ماذا تريد من مايكرو؟ (المهمة 50): أربع بطاقات أدوار برسوم
 * الخيارات (نسخة المكتبة — OPTION_ART)، واختيار متعدد، و«أتصفّح وأسأل»
 * وحده يلغي ما قبله، و«تابع» لا يعمل حتى يُختار شيء.
 */
import { useState } from 'react';
import { StartCard, Button, OPTION_ART, IconButton, ArrowBackIcon, ar } from '@micro/ds';

export const SCREEN_NAME = 'البداية: الأدوار';

type RoleId = 'owner' | 'supplier' | 'driver' | 'visitor';

const ROLES: ReadonlyArray<{ id: RoleId; label: string; line: string }> = [
  { id: 'owner', label: 'أدير مشروعي', line: 'الطلبات والمالية والتوصيل.' },
  { id: 'supplier', label: 'أبيع للمشاريع', line: 'أعرض موادي وخدماتي في السوق.' },
  { id: 'driver', label: 'أوصّل الطلبات', line: 'أستقبل حجوزات بأسعاري.' },
  { id: 'visitor', label: 'أتصفّح وأسأل', line: 'أرى السوق، وأسأل مايكرو.' },
];

const svgSrc = (svg: string): string => `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;

export default function StartRolesScreen() {
  const [picked, setPicked] = useState<readonly string[]>(['owner']);
  return (
    <div style={{ minHeight: '100dvh', display: 'flex', flexDirection: 'column', background: 'var(--mds-color-canvas)' }}>
      <div style={{ padding: 'var(--mds-space-16) var(--mds-space-24) 0', display: 'flex', alignItems: 'center', gap: 'var(--mds-space-12)' }}>
        <IconButton label={ar['button.back'].text} onPress={() => setPicked(['owner'])}>
          <ArrowBackIcon />
        </IconButton>
        <h1 className="mds-type-title-screen" style={{ margin: 0, color: 'var(--mds-color-text-primary)' }}>ماذا تريد من مايكرو؟</h1>
      </div>
      <div style={{
        padding: '0 var(--mds-space-24) var(--mds-space-24)',
        display: 'flex', flexDirection: 'column', gap: 'var(--mds-space-10)', flex: 1,
      }}>
        <p className="mds-type-body" style={{ margin: 0, color: 'var(--mds-color-text-secondary)' }}>اختر كل ما يناسبك. تغيّره متى شئت.</p>
        <div role="group" aria-label="ماذا تريد من مايكرو؟" style={{ display: 'grid', gap: 'var(--mds-space-10)' }}>
          {ROLES.map((r) => (
            <StartCard
              key={r.id}
              variant="choice"
              selected={picked.includes(r.id)}
              label={r.label}
              line={r.line}
              art={<img src={svgSrc(OPTION_ART[r.id === 'owner' ? 'project' : r.id === 'visitor' ? 'ask' : r.id])} alt="" />}
              onPress={() => {
                const on = picked.includes(r.id);
                if (r.id === 'visitor') setPicked(on ? [] : [r.id]);
                else setPicked(on ? picked.filter((p) => p !== r.id) : [...picked, r.id]);
              }}
            />
          ))}
        </div>
      </div>
      <div style={{
        marginTop: 'auto',
        padding: 'var(--mds-space-16) var(--mds-space-24) calc(var(--mds-space-16) + var(--mds-space-8))',
        background: 'var(--mds-color-canvas)',
      }}>
        <Button disabled={picked.length === 0} onPress={() => setPicked([])}>تابع</Button>
      </div>
    </div>
  );
}
