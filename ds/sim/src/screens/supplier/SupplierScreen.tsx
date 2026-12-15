/**
 * SupplierScreen — قرار 50 (الملحق أ): المورد بلا مشروع بثلاثة تبويبات
 * («السوق» أولًا، و«إعلاناتي»، و«المحفوظة») — المبدّل «إعلاناتي /
 * السوق» حُذف (الملحق ب: ما بقي منه). إعلاناته REAL ObjectRows مع
 * ListingStatusBadge الحقيقية في نهاية كل صف، وListingEditor الحقيقية
 * من ActionBar «أضف إعلاناً» (P6.2). «السوق» جسم السوق المشترك.
 * «المحفوظة» (2.3.3) ليست مبنية بعد — علامة يُركَّب لاحقًا (SA7):
 * تبويبها موجود والعدد شارة على «إعلاناتي».
 */
import { ListingStatusBadge, ObjectRow, PlusIcon, QuickActions, Section, Surface, useAmountVisibility } from '@micro/ds';
import { useSim, useSimDispatch } from '../../state/store';
import { ContextBarShell, LaterMark, moneyText } from '../parts';
import { MarketHomeBody } from '../market/MarketScreen';
import { listingSearchText } from '../barSearch';
import type { ListingStatus } from '../../data/types';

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
  const screen = state.ui.screen;
  const part = screen === 'market' ? 'market' : screen === 'savedListings' ? 'savedListings' : 'myListings';
  // ف-ح6: إخفاء المبالغ يسري على أرقام سطور العروض النصية أيضًا (23.22).
  const { hidden } = useAmountVisibility();
  const hideText = (t: string): string => (hidden ? '••••' : t);

  // §5.2.7: his own listings — ع1 ع2 ع3 ع4 ع5.
  // S3 (K1.3، 21.1 عمود المورد): «إعلاناتي» (العنوان، أو رقم الإعلان)
  // من مربع الشريط — النص المشترك نفسه (listingSearchText).
  const searchQuery = state.ui.search.trim();
  const mine = state.listings
    .filter((l) => l.supplier === 'مخبز الأصيل للجملة')
    .filter((l) => !searchQuery || listingSearchText(l).includes(searchQuery));

  if (part === 'market') {
    // §5.1 + قرار 50: «السوق» تبويب المورد الأول — بلا مبدّل.
    return (
      <div className="sim-screen" data-sim-screen-body="market">
        <ContextBarShell variant="main" />
        <div className="sim-screen__body">
          <MarketHomeBody />
        </div>
      </div>
    );
  }

  if (part === 'savedListings') {
    // قرار 50: تبويب «المحفوظة» (2.3.3) — شاشة السوق تُبنى في S-سوق؛
    // علامة يُركَّب لاحقًا في مكانها (SA7 — لا بديل مبتدع).
    return (
      <div className="sim-screen" data-sim-screen-body="savedListings">
        <ContextBarShell backTo="السوق" />
        <div className="sim-screen__body">
          <LaterMark name="saved-listings" note="قائمة «المحفوظة» من شاشات السوق (2.3.3) — تُبنى في S-سوق" />
        </div>
      </div>
    );
  }

  return (
    <div className="sim-screen" data-sim-screen-body="myListings">
      <ContextBarShell />
      {/* القرار 39 (L7): اسم الشاشة في مربع الشريط (h1 الوحيد) — بلا
          PageHeader يكرره. فعل الإنشاء في ActionBar أسفل الشاشة (P6.2،
          والقراران 31 و32: «أضف إعلاناً»). */}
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
                      caption={`${price} / ${l.minOrder}${l.since ? `\u00A0·\u00A0منذ ${l.since}` : ''}`}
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
        {/* P6.2 (القراران 31 و32) + قرار 50: إعلاناتي صارت تبويبًا، وشاشة
            التبويب لا تحمل ActionBar (P6.2) — فعل الإنشاء بلاطة مميزة في
            شبكة QuickActions (MAIN-SCREENS 3.3) حتى تبني S-سوق شبكة M-01
            الثلاثية على جسم السوق. */}
        <QuickActions
          layout="grid"
          label="أفعال إعلاناتي"
          items={[
            { value: 'new', label: 'أضف إعلاناً', icon: <PlusIcon />, featured: true },
          ]}
          onPress={() => dispatch({ type: 'ui/openSheet', id: 'newListing' })}
        />
      </div>
    </div>
  );
}
