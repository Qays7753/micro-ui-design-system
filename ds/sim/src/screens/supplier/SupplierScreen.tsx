/**
 * SupplierScreen — «إعلاناتي» (م1 §5.8 + قاموس السوق، القرار 32: «عروضي»
 * ← «إعلاناتي» و«عرض جديد» ← «أضف إعلاناً»): the SegmentedControl
 * «إعلاناتي» / «السوق» under the header (no TabBar), the supplier's own
 * listings as REAL ObjectRows with the real ListingStatusBadge at each
 * row's end, and the REAL ListingEditor sheet opened from the ActionBar
 * «أضف إعلاناً» (P6.2 — الشاشة فرعية بلا TabBar، فأسفلها لفعلها؛
 * القرار 31). «السوق» reuses the shared market screen without the owner's
 * TabBar.
 */
import { ActionBar, EntityMark, ListingStatusBadge, ObjectRow, PageHeader, Section, SegmentedControl, Surface, useAmountVisibility } from '@micro/ds';
import type { SegmentOption } from '@micro/ds';
import { useSim, useSimDispatch } from '../../state/store';
import { ContextBarShell, moneyText } from '../parts';
import { MarketBody } from '../market/MarketScreen';
import { SimActionBar } from '../../shell/SimActionBar';
import type { ListingStatus } from '../../data/types';

const SEGMENTS: readonly SegmentOption[] = [
  { value: 'myListings', label: 'إعلاناتي' },
  { value: 'market', label: 'السوق' },
];

/** The ListingStatusBadge word+tone per status (م1 §5.7). ملاحظة التعديل
 * تحمل المبلغين نصًا، فتُبنى عند الرسم لتتبع إخفاء المبالغ (ف-ح6). */
const STATUS: Record<ListingStatus, { label: string; note: string }> = {
  approved: { label: 'معتمد', note: 'معتمد' },
  underReview: { label: 'قيد المراجعة', note: 'قيد المراجعة' },
  rejected: { label: 'مرفوض', note: 'مرفوض · السبب: الصور غير واضحة' },
  approvedWithEdit: { label: 'تعديل قيد المراجعة', note: 'تعديل قيد المراجعة' },
};

export function SupplierScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const part = state.ui.screen === 'market' ? 'market' : 'myListings';
  // ف-ح6: إخفاء المبالغ يسري على أرقام سطور العروض النصية أيضًا (23.22).
  const { hidden } = useAmountVisibility();
  const hideText = (t: string): string => (hidden ? '••••' : t);

  // §5.2.7: his own listings — ع1 ع2 ع3 ع4 ع5.
  const mine = state.listings.filter((l) => l.supplier === 'مخبز الأصيل للجملة');

  if (part === 'market') {
    // §5.1: «السوق» كتبويب السوق عند المالك — with the supplier's segments.
    return (
      <div className="sim-screen" data-sim-screen-body="market">
        <ContextBarShell />
        <PageHeader label="السوق" />
        <SegmentedControl
          leading={SEGMENTS}
          value={part}
          onChange={(v) => dispatch({ type: 'ui/navigate', screen: v === 'market' ? 'market' : 'myListings' })}
          label="أجزاء السوق"
        />
        <div className="sim-screen__body">
          <MarketBody />
        </div>
      </div>
    );
  }

  return (
    <div className="sim-screen" data-sim-screen-body="myListings">
      <ContextBarShell />
      {/* ل7: PageHeader يبقى حامل الاسم حتى ينتقل الاسم إلى مربع الشريط
          (S3) — بلا زر فيه: فعل الإنشاء في ActionBar أسفل الشاشة (P6.2،
          والقراران 31 و32: «أضف إعلاناً»). */}
      <PageHeader label="إعلاناتي" />
      <SegmentedControl
        leading={SEGMENTS}
        value={part}
        onChange={(v) => dispatch({ type: 'ui/navigate', screen: v === 'market' ? 'market' : 'myListings' })}
        label="أجزاء السوق"
      />
      <div className="sim-screen__body">
        <Section label="إعلاناتي" caption={mine.length} data-section-kind="now" data-primary="">
          {/* أ14/ق1: سطح التركيز الواحد للشاشة المحورية على قسم now —
              الصفوف داخله (ر-09). ف-ح6: أسعار السطور تتبع الإخفاء. */}
          <Surface focus>
            <div className="sim-rows">
              {mine.map((l) => {
                const badge = STATUS[l.status];
                const price = l.tiers
                  ? hideText(`${l.tiers.length} شرائح من ${moneyText(l.tiers[0]?.price ?? 0)} د`)
                  : hideText(`${moneyText(l.price ?? 0)} د`);
                return (
                  <div key={l.id} className="sim-supplier-row">
                    {/* عيب جولة التصليح 7ب: «منذ» تُسلف هنا لأن البيانات
                        تحمل العمر مجردًا (صف المراجعة يسلفها بنفسه). */}
                    <ObjectRow
                      label={l.title}
                      caption={`${price} / ${l.minOrder}${l.since ? ` · منذ ${l.since}` : ''}`}
                      leading={<EntityMark value={l.title} />}
                      onPress={() => dispatch({ type: 'ui/openListing', id: l.id })}
                    />
                    {/* ListingStatusBadge الحقيقية: حالة الإشراف بنغمتها،
                        وسبب الرفض سطرها الإلزامي، وملاحظة التعديل تظل نصية. */}
                    <span className="sim-supplier-row__why">
                      <ListingStatusBadge
                        tone={l.status === 'approved' ? 'done' : l.status === 'rejected' ? 'rejected' : 'waiting'}
                        caption={l.status === 'rejected' ? l.rejectReason : undefined}
                      />
                      {l.status === 'approvedWithEdit' ? (
                      <span className="sim-later__note">
                        {`${badge.note} (المنشور ${hideText(moneyText(l.price!))} د والمعدّل ${hideText(moneyText(l.editedPrice ?? 0))} د)`}
                      </span>
                    ) : null}
                    </span>
                  </div>
                );
              })}
            </div>
          </Surface>
          {/* المحرر الحقيقي (م1 §5.6) يُركَّب من «عدّل الإعلان» داخل ورقة
              تفاصيل الإعلان نفسها (editListing) — وActionBar «أضف
              إعلاناً» أسفل الشاشة يفتح إنشاءه الكامل. */}
        </Section>
        {/* P6.2 (القراران 31 و32): فعل إنشاء الإعلان في شريط ثابت أسفل
            الشاشة — الشاشة فرعية بلا TabBar. SimActionBar يقيس ارتفاعه
            فيحجز نهاية الجسم مساحته (آخر المحتوى فوقه بها). */}
        <SimActionBar>
          <ActionBar
            label="أضف إعلاناً"
            onPress={() => dispatch({ type: 'ui/openSheet', id: 'newListing' })}
          />
        </SimActionBar>
      </div>
    </div>
  );
}
