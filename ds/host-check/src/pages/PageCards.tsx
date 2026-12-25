/* PageCards — البطاقات والأسطح. */
import {
  Button,
  ContactBar,
  DebtCard,
  DebtSummary,
  DecisionCard,
  DriverApprovalCard,
  DriverApprovalStatus,
  DriverCard,
  FundCard,
  HeroSurface,
  InsightCard,
  ListingCard,
  ListingStatusBadge,
  NextActionCard,
  ObjectCard,
  OrderCard,
  PaymentProgress,
  ReportItem,
  ReviewCard,
  ReviewQueueItem,
  RatingStars,
  RouteLine,
  Section,
  SupplierHeader,
  Surface,
  Tile,
  Well,
  OrderIcon,
} from '@micro/ds';
import { Case } from '../harness';

export function PageCards() {
  return (
    <>
      <Case id="Surface" title="سطح">
        <Surface label="فترة اليوم">
          <p>صافي اليوم</p>
        </Surface>
      </Case>
      <Case id="Well" title="بئر">
        <Well>
          <p>ملاحظة داخلية</p>
        </Well>
      </Case>
      <Case id="Section" title="قسم">
        <Section label="الحركات الأخيرة">
          <p>بيع نقدي — 1,250.000</p>
        </Section>
      </Case>
      <Case id="Tile" title="بلاطة">
        <Tile leading={<OrderIcon />} label="الطلبات" value={12} caption="اليوم" state />
      </Case>
      <Case id="HeroSurface" title="سطح البطل">
        <HeroSurface label="صافي اليوم" value="870.000" trailing="دينار" />
      </Case>
      <Case id="ObjectCard" title="بطاقة كائن">
        <ObjectCard leading={<OrderIcon />} label="طلب 1192" caption="فستان سهرة" value={1250.5} />
      </Case>
      <Case id="FundCard" title="بطاقة صندوق">
        <FundCard label="الصندوق" variant="cash" value="3,200.000" caption="نقدي" />
      </Case>
      <Case id="DebtCard" title="بطاقة دين">
        <DebtCard label="سامي الخطيب" value={-90} debt="you-owe" paid={40} total={130} />
      </Case>
      <Case id="DebtSummary" title="ملخص الديون">
        <DebtSummary forYou={{ value: 320, counted: "من عميل واحد" }} againstYou={{ value: 140, counted: "من مورد واحد" }} />
      </Case>
      <Case id="OrderCard" title="بطاقة طلب">
        <OrderCard label="فستان سهرة" caption="سامي الخطيب" value={1250.5} time="10:00 ص" />
      </Case>
      <Case id="PaymentProgress" title="تقدم الدفع">
        <PaymentProgress value={40} total={130} />
      </Case>
      <Case id="ListingCard" title="بطاقة إعلان">
        <ListingCard label="قماش كتان" value={12} caption="للمتر" supplier="مخيط الأصيل" />
      </Case>
      <Case id="ListingStatusBadge" title="شارة حالة الإعلان">
        <ListingStatusBadge state="published" label="منشور" />
      </Case>
      <Case id="ReviewCard" title="بطاقة مراجعة">
        <ReviewCard
          label="طلب تعديل سعر"
          caption="عمر الزعبي"
          amount={{ value: 90 }}
          choices={[
            { value: 'accept', label: 'موافقة' },
            { value: 'reject', label: 'رفض' },
          ]}
        />
      </Case>
      <Case id="ReviewQueueItem" title="بند طابور المراجعة">
        <ReviewQueueItem label="طلب تعديل سعر" caption="عمر الزعبي" age="قبل ساعتين" unread />
      </Case>
      <Case id="DriverCard" title="بطاقة سائق">
        <DriverCard name="عمر الزعبي" rating={{ value: "4.8", count: 24 }} meta="توصيل · عمّان" routeHint={{ day: "الثلاثاء", time: "10:00 ص" }} />
      </Case>
      <Case id="DriverApprovalCard" title="بطاقة موافقة سائق">
        <DriverApprovalCard
          label="عمر الزعبي"
          caption="طلب انضمام"
          items={{ reasons: ['وثائق ناقصة', 'منطقة بعيدة'] }} onDismiss={() => undefined}
        />
      </Case>
      <Case id="DriverApprovalStatus" title="حالة موافقة السائق">
        <DriverApprovalStatus tone="waiting" caption="قيد المراجعة">
          بيانات السائق
        </DriverApprovalStatus>
      </Case>
      <Case id="DecisionCard" title="بطاقة قرار">
        <DecisionCard items={{ checks: ['الصور واضحة'], reasons: ['سعر خاطئ'] }} onDismiss={() => undefined} />
      </Case>
      <Case id="InsightCard" title="بطاقة بصيرة">
        <InsightCard title="مبيعات الأسبوع" note="أعلى من الأسبوع الماضي" sentence={["ارتفعت المبيعات ", { money: 1240, label: "دينار" }, " عن الأسبوع الماضي"]} />
      </Case>
      <Case id="ReportItem" title="بند تقرير">
        <ReportItem label="المبيعات" caption="آخر 30 يوماً" value={12400} />
      </Case>
      <Case id="SupplierHeader" title="رأس المورد">
        <SupplierHeader label="مخبز الأصيل" caption="مورد · إربد" items={3} approved />
      </Case>
      <Case id="ContactBar" title="شريط تواصل">
        <ContactBar value="0790000000" label="هاتف المتجر" />
      </Case>
      <Case id="NextActionCard" title="بطاقة الفعل التالي">
        <NextActionCard status={{ label: "طلب جديد", tone: "waiting" }} label="طلب جديد" sentence="بانتظار عرض سعر" primary={{ label: "اعرض سعراً", onPress: () => undefined }} />
      </Case>
      <Case id="RatingStars" title="نجوم التقييم">
        <RatingStars value={4.8} />
      </Case>
      <Case id="RouteLine" title="سطر المسار">
        <RouteLine from="عمّان" to="إربد" progress="before" />
      </Case>
    </>
  );
}
