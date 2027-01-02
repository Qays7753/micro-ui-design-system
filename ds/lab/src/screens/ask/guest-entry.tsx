/**
 * دخول الزائر (المهمة 50 — micro-r7/4/04): صفحة الزائر — شريط فيه الشعار
 * والبحث و«ادخل»، ثم بطاقة غامقة تدعوه إلى الدخول، ثم مربعان متساويان:
 * السوق ودليل السائقين، ثم أحدث الإعلانات. أقسام السوق برسومها عند
 * الوكيل الثاني (البند 40) — تُضاف حين تصدَّر رسومها من المكتبة.
 */
import { useState } from 'react';
import {
  GuestShell, Tile, ListingCard, GoogleSignInSlot,
  NavDeliveryIcon, CategoryStoreIcon,
} from '@micro/ds';

export const SCREEN_NAME = 'دخول الزائر';

export default function GuestEntryScreen() {
  const [entered, setEntered] = useState(false);
  const [saved, setSaved] = useState<string | null>(null);
  return (
    <GuestShell
      search={{ label: 'ابحث في السوق', onPress: () => setEntered(false) }}
      signIn={{ label: 'ادخل', onPress: () => setEntered(true) }}
    >
      <h1 className="mds-type-title-section" style={{ margin: 0, color: 'var(--mds-color-text-primary)' }}>صفحة الزائر</h1>
      <div style={{
        display: 'flex', flexDirection: 'column', gap: 'var(--mds-space-8)',
        padding: 'var(--mds-space-16)', borderRadius: 'var(--mds-radius-lg)',
        background: 'var(--mds-color-brand-anchor)', color: 'var(--mds-color-text-on-anchor)',
      }}>
        <span className="mds-type-label-strong">عندك مشروع؟</span>
        <span className="mds-type-title-card">رتّب فلوسه وطلباته</span>
        <span className="mds-type-caption" style={{ opacity: 0.85 }}>سجّل البيع والمصروف، واعرف كم معك، ومين عليه لك.</span>
        <GoogleSignInSlot state={entered ? 'busy' : 'loading'} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 'var(--mds-space-12)' }}>
        <Tile
          layout="action"
          leading={<CategoryStoreIcon size={28} />}
          label="مواد وخدمات"
          trailing="من كل المحافظات"
          onPress={() => setEntered(false)}
        />
        <Tile
          layout="action"
          leading={<NavDeliveryIcon size={28} />}
          label="دليل السائقين"
          trailing="أسعارهم وأيامهم"
          onPress={() => setEntered(false)}
        />
      </div>
      <h2 className="mds-type-title-section" style={{ margin: 0, color: 'var(--mds-color-text-primary)' }}>أحدث الإعلانات</h2>
      <div style={{ display: 'grid', gap: 'var(--mds-space-12)' }}>
        <ListingCard
          label="كراتين شحن مضلعة 40×30 سم، خمس طبقات"
          caption="التغليف"
          price={{ amount: 0.45, unit: 'كرتونة' }}
          saved={saved === 'كراتين'}
          onSave={() => setSaved(saved === 'كراتين' ? null : 'كراتين')}
          onPress={() => setSaved(null)}
        />
        <ListingCard
          label="طحين فاخر للمخابز، كيس 50 كغ"
          caption="مواد غذائية"
          price={{ amount: 27.5 }}
          onPress={() => setSaved(null)}
        />
      </div>
    </GuestShell>
  );
}
