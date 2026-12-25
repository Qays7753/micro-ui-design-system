/**
 * جولة المستخدم — the reviewer's decision sheets: the REAL DecisionCard
 * (§6.2) for a new listing's review (its own checks incl. «أجريت اتصال
 * التحقق»، its own reject form, and the preview as the shopper sees it —
 * the app's ListingCard + PriceTierTable node), the REAL ObjectSheet for
 * the edit review (ع4's published vs edited price + «اعتمد التعديل») and
 * for the reports decision (بلاغات ع6 + «أبقِ الإعلان» / «أوقف الإعلان» — keep
 * and stop are the reports' own verbs, an app composition of real
 * components, not DecisionCard's fixed approve/reject vocabulary), and the
 * REAL DriverApprovalCard (§6.3) for the driver's approval with its data
 * rows as a KeyValueList and the attachments.
 */
import { ActionBar, Button, DecisionCard, DriverApprovalCard, EntityMark, KeyValueList, ListingCard, Money, ObjectRow, ObjectSheet, PriceTierTable, Well,  } from '@micro/ds';
import type { DecisionDetails } from '@micro/ds';
import { useSim, useSimDispatch } from '../../state/store';
import { REJECT_REASONS, VERIFY_ITEMS } from '../../data/review';
import type { Listing } from '../../data/types';
import { dinarText, moneyText } from '../parts';

/** The listing preview as the shopper sees it — the app's own nodes
 *  (§6.2: ListingCard + PriceTierTable inside the decision's sheet). */
function ListingPreview({ listing }: { listing: Listing }) {
  return (
    <>
      <ListingCard
        label={listing.title}
        value={listing.tiers ? moneyText(listing.tiers[0]?.price ?? 0) : moneyText(listing.price ?? 0)}
        caption={listing.minOrder}
        tone={listing.tiers ? 'tiers' : 'flat'}
        supplier={listing.supplier}
      />
      {listing.tiers ? (
        <PriceTierTable
          items={listing.tiers.map((t) => ({ from: t.min, to: t.max ?? undefined, price: moneyText(t.price) }))}
        />
      ) : (
        <PriceTierTable items={[{ from: 1, price: moneyText(listing.price ?? 0) }]} />
      )}
    </>
  );
}

/** The reviewer's decision on a listing (§6.2) or its edit or its reports. */
export function DecisionSheet({ listing, mode, onDismiss }: { listing: Listing; mode: 'queue' | 'reports'; onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  const isEdit = listing.editedPrice !== null && listing.editedPrice !== undefined;

  // القرار على عرض جديد: DecisionCard الحقيقي — بنوده السبعة وسطر اتصال
  // التحقق من التطبيق، أسبابه الجاهزة من التطبيق، ومعاينته كما يراها
  // المتسوّق؛ الاعتماد معطّل حتى تأشير كل بند (ق1) والرفض نموذجه
  // داخل الورقة نفسها (رقائق + سبب حر إلزامي بلا رقاقة).
  if (mode === 'queue' && !isEdit) {
    return (
      <DecisionCard
        items={{
          checks: [...VERIFY_ITEMS, 'أجريت اتصال التحقق'],
          reasons: REJECT_REASONS,
        }}
        preview={<ListingPreview listing={listing} />}
        onDismiss={onDismiss}
        onChange={(decision: 'approve' | 'reject', details: DecisionDetails) => {
          if (decision === 'approve') {
            dispatch({ type: 'listing/approve', listingId: listing.id });
          } else {
            const reason = details.text.trim() !== '' ? details.text.trim() : details.reasons.join('، ');
            dispatch({ type: 'listing/reject', listingId: listing.id, reason });
          }
          dispatch({ type: 'ui/openSheet', id: null });
        }}
      />
    );
  }

  // بلاغات العرض: قرار البقاء/الإيقاف بأفعاله الخاصة — ObjectSheet حقيقية
  // وصفوف البلاغات وشريط الإجراء من مكوّنات المكتبة الحقيقية.
  if (mode === 'reports') {
    return (
      <ObjectSheet
        label={`بلاغات ${listing.title}`}
        leading={<EntityMark size="lg" value={listing.title} />}
        onDismiss={onDismiss}
      >
        <div className="sim-sheet__body">
          <p className="sim-sheet__section">{`البلاغات (${listing.reports?.length ?? 0})`}</p>
          <div className="sim-rows">
            {(listing.reports ?? []).map((r, i) => (
              <ObjectRow key={i} label={r} caption={`بلاغ ${i + 1}`} />
            ))}
          </div>
          <ActionBar
            label="أبقِ الإعلان"
            onPress={() => {
              dispatch({ type: 'listing/stop', listingId: listing.id, stop: false });
              dispatch({ type: 'ui/openSheet', id: null });
            }}
          />
          <Button variant="text" onPress={() => { dispatch({ type: 'listing/stop', listingId: listing.id, stop: true }); dispatch({ type: 'ui/openSheet', id: null }); }}>
            أوقف الإعلان
          </Button>
        </div>
      </ObjectSheet>
    );
  }

  // تعديل ع4: المنشور مقابل المعدَّل — ObjectSheet حقيقية وشريط الاعتماد.
  return (
    <ObjectSheet
      label={listing.title}
      leading={<EntityMark size="lg" value={listing.title} />}
      value={<Money size="lg" value={moneyText(listing.editedPrice ?? 0)} />}
      onDismiss={onDismiss}
    >
      <div className="sim-sheet__body">
        <div className="sim-rows">
          <ObjectRow label="المنشور الآن" value={<span className="sim-money">{`${dinarText(moneyText(listing.price ?? 0))}`}</span>} />
          <ObjectRow label="المعدّل بانتظار المراجعة" value={<span className="sim-money">{`${dinarText(moneyText(listing.editedPrice ?? 0))}`}</span>} />
        </div>
        <ActionBar
          label="اعتمد التعديل"
          onPress={() => {
            dispatch({ type: 'edit/approve', listingId: listing.id });
            dispatch({ type: 'ui/openSheet', id: null });
          }}
        />
      </div>
    </ObjectSheet>
  );
}

/** The reviewer's decision on a driver (§6.3): DriverApprovalCard الحقيقية —
 *  رأسها بالاسم والمنطقة، وبياناته ومرفقاته كقائمة KeyValueList داخل
 *  Well (وثيقة المكوّن نفسها)، وقرارها الاعتماد/الرفض داخلها. */
export function DriverDecisionSheet({ driverId, onDismiss }: { driverId: string; onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const driver = state.drivers.find((d) => d.id === driverId);
  if (!driver) return null;
  return (
    <DriverApprovalCard
      items={{ reasons: [] }}
      label={driver.name}
      caption={driver.areas.join(' · ')}
      leading={<EntityMark value={driver.name} />}
      details={
        <Well>
          <KeyValueList
            items={[
              { label: 'الهاتف', value: driver.phone },
              { label: 'المركبة واللوحة', value: `${driver.vehicle} · ${driver.plate}` },
              { label: 'مناطق الخدمة', value: driver.areas.join(' · ') },
              ...driver.attachments.map((a: string): { label: string; value: string } => ({ label: 'مرفق', value: a })),
            ]}
          />
        </Well>
      }
      onDismiss={onDismiss}
      onChange={(decision: 'approve' | 'reject', details: DecisionDetails) => {
        if (decision === 'approve') {
          dispatch({ type: 'driver/approve', driverId: driver.id });
        } else {
          const reason = details.text.trim() !== '' ? details.text.trim() : details.reasons.join('، ');
          dispatch({ type: 'driver/reject', driverId: driver.id, reason });
        }
        dispatch({ type: 'ui/openSheet', id: null });
      }}
    />
  );
}
