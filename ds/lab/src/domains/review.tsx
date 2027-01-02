/**
 * review.tsx — the B5 review & administration wing of the domains lab
 * (plan B). Every example owns real state or rides a lab-sheet-stage
 * (the press-stable discipline). Sections: the four review components
 * + the review compose page (§6.5).
 *
 * KeyValueList is an agent-1 phase-4 piece — the DriverApprovalCard's
 * data slot stays empty here and is listed in REPORT-B under
 * «يُكمَّل بعد الدمج».
 */
import { useState } from 'react';
import {
  ContextBar, DecisionCard, DriverApprovalCard, EmptyState, ListingCard, NotificationsButton,
  KeyValueList, PriceTierTable, ProjectSwitcher, ReportItem, ReviewQueueItem, Surface, TabBar, TabBarTab,
  ar, t, ReviewIcon, ReportIcon, DriverIcon } from '@micro/ds';
import { PageHeader } from '@micro/ds';
import type { DomainSection } from './index';
import { usePressLog, PressLog } from '../press-log';

// lib-review R1/18: the lab works from file:// with no network — an inline SVG stands in for the photo.
const FLOUR = 'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 288 216%27%3E%3Crect width=%27288%27 height=%27216%27 fill=%27%23c9b48a%27/%3E%3Ccircle cx=%27144%27 cy=%2779%27 r=%2741%27 fill=%27%23f2e5c9%27/%3E%3Cpath d=%27M0 216h288V142c-48-21-96-21-144-10s-96-15-144-10z%27 fill=%27%238a7a52%27/%3E%3C/svg%3E';
const TIERS = [
  { value: 't1', from: 1, to: 10, price: 2.5 },
  { value: 't2', from: 11, to: 50, price: 2.25 },
  { value: 't3', from: 51, price: 2 },
];
const CHECKS = ['الصور مطابقة للمنتج', 'السعر منطقي', 'لا محتوى مضللًا'];
const REASONS = ['سعر غير صحيح', 'محتوى مضلل', 'منتج مقلد'];

function ReviewQueueItemGarden() {
  // ق1: the queue's order is the app's — the OLDEST first (the garden
  // demonstrates the contract with three live ages).
  const [opened, setOpened] = useState<string | null>(null);
  const queue = [
    { label: 'طحين أبيض 50 كغ', caption: 'إعلان جديد\u00A0·\u00A0مخبز الأصيل للجملة', age: '3 ساعات', unread: true },
    { label: 'قماش ساتان، لفّة 25 م', caption: 'تعديل إعلان · مؤسسة الخطيب للأقمشة', age: 'ساعة', unread: true },
    { label: 'يزن القضاة', caption: 'سائق جديد · الزرقاء', age: '10 دقائق', unread: false },
  ];
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.normal')}</span>
        <Surface>
          {queue.map((item) => (
            <ReviewQueueItem
              key={item.label}
              label={item.label}
              caption={item.caption}
              age={item.age}
              unread={opened !== item.label && item.unread}
              onPress={() => setOpened(item.label)}
            />
          ))}
        </Surface>
      </div>
      {/* MICRO-ADMIN (أ، معتمد 31/12/2026): العمر المتجاوز حده بلون المشكلة
          وأيقونته (ageTone="problem")، والعنصر المفتوح بجانب القائمة قرص
          مدوّر داخل البطاقة (selected). */}
      <div className="lab-row lab-row--full" data-ds-check="review-queue-item-admin">
        <span className="lab-label">{ar['lab.reviewQueueItem.admin'].text}</span>
        <Surface>
          <ReviewQueueItem label="قماش ساتان، لفّة 25 م" caption="تعديل إعلان · مؤسسة الخطيب للأقمشة" age="3 أيام" ageTone="problem" onPress={() => {}} />
          <ReviewQueueItem label="يزن القضاة" caption="سائق جديد · الزرقاء" age="10 دقائق" selected onPress={() => {}} />
        </Surface>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.empty')}</span>
        {/* K6 (Decision 48, row 6): the review queue's own mark. */}
        <EmptyState label={ar['review.emptyQueue'].text} icon={<ReviewIcon size={24} />} />
      </div>
    </div>
  );
}

function DecisionCardGarden() {
  // The honest close loop: the X press plays the exit motion, then the
  // app removes and remounts the sample at once.
  const [sampleKey, setSampleKey] = useState(0);
  const [decided, setDecided] = useState<string | null>(null);
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">قديم — بانتظار قرار المالك بالأرشفة (القسم 5 من ROUND-FIX)؛ لا يُستعمل في موضع جديد</span></div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.normal')}</span>
        <div className="lab-sheet-stage">
          {/* The reject trigger (the bar's text action) remounts the
              specimen fresh in review mode — the reject form demos through
              the shots and the unit tests (the 4.11 lesson: the mode swap
              must not unmount the primary mid-scan). */}
          <DecisionCard
            key={sampleKey}
            items={{ checks: CHECKS, reasons: REASONS }}
            preview={
              <>
                <ListingCard label="طحين أبيض 50 كغ" value={2.5} caption="عبوة" supplier="مخبز الأصيل للجملة" image={FLOUR} />
                <PriceTierTable items={TIERS} />
              </>
            }
            onDismiss={() => setSampleKey((k) => k + 1)}
            onRetry={() => setSampleKey((k) => k + 1)}
            onChange={(decision) => setDecided(decision === 'approve' ? ar['review.approvedToast'].text : ar['review.rejectedToast'].text)}
          />
        </div>
      </div>
      {decided ? <div className="lab-row lab-row--full"><span className="lab-label">{decided}</span></div> : null}
    </div>
  );
}

function DriverApprovalCardGarden() {
  const [sampleKey, setSampleKey] = useState(0);
  const [decided, setDecided] = useState<string | null>(null);
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.normal')}</span>
        <div className="lab-sheet-stage">
          {/* 4.22 landed: the driver's data rows ride the app's
              KeyValueList inside the details slot (the driver's own
              words: the region, the phone, the vehicle). */}
          <DriverApprovalCard
            key={sampleKey}
            items={{ reasons: ['معلومات غير مكتملة', 'منطقة بعيدة'] }}
            label="يزن القضاة"
            caption="الزرقاء"
            details={
              <KeyValueList
                items={[
                  { label: 'المنطقة', value: 'الزرقاء — الرمثا' },
                  { label: 'الهاتف', value: '0791234567' },
                  { label: 'المركبة', value: 'هيونداي أكسنت، أبيض' },
                ]}
              />
            }
            onDismiss={() => setSampleKey((k) => k + 1)}
            onRetry={() => setSampleKey((k) => k + 1)}
            onChange={(decision) => setDecided(decision === 'approve' ? ar['driverReview.approvedToast'].text : ar['review.rejectedToast'].text)}
          />
        </div>
      </div>
      {decided ? <div className="lab-row lab-row--full"><span className="lab-label">{decided}</span></div> : null}
    </div>
  );
}

function ReportItemGarden() {
  const reports = [
    { label: 'قماش ساتان، لفّة 25 م', caption: 'سعر مضلل', value: 3 },
    { label: 'حلويات فاخرة 500 غ', caption: 'منتج مقلد', value: 2 },
    { label: 'مكسرات مشكلة، كيلو', caption: 'محتوى مضلل', value: 1 },
  ];
  return (
    <div className="lab-row lab-row--full"><span className="lab-label">{t('state.normal')}</span>
      <Surface>
        {reports.map((report) => (
          <ReportItem
            key={report.label}
            label={report.label}
            caption={report.caption}
            value={report.value}
            onPress={() => {}}
          />
        ))}
      </Surface>
    </div>
  );
}

function ReviewCompose() {
  // البند 256: أزرار الشريط كانت بلا فعل — كل ضغطة تُكتب في سطر النتيجة تحت الشريط.
  const [barLog, barPress] = usePressLog('الشريط');
  // Frozen like every compose page: both wings stacked, no view swaps.
  return (
    <div className="lab-compose-screen" data-ds-check="review-compose">
      <ContextBar
        label={t('sr.switchProject')}
        leading={<ProjectSwitcher label="ورشة الياسمين للخياطة" caption={ar['role.owner'].text} onPress={() => barPress('تغيير المشروع')} />}
        trailing={<><NotificationsButton value={3} onPress={() => barPress('الإشعارات')} /></>}
      />
        <PressLog text={barLog} />
      <PageHeader label="المراجعة" />
      <Surface>
        {/* البند 104/2 (فحص 9، C2.4): الفاصل ملحم بما قبله وبما بعده —
            وحدة «جديد · مخبز» تلتف كوحدة فلا يبدأ الفاصل سطراً ولا
            ينهيه (قياس 119px عمود مقابل 117px الوحدة). */}
        <ReviewQueueItem label="طحين أبيض 50 كغ" caption={'إعلان جديد\u00A0·\u00A0مخبز الأصيل للجملة'} age="3 ساعات" unread onPress={() => {}} />
        <ReviewQueueItem label="قماش ساتان، لفّة 25 م" caption="تعديل إعلان · مؤسسة الخطيب للأقمشة" age="ساعة" unread onPress={() => {}} />
        <ReportItem label="حلويات فاخرة 500 غ" caption="منتج مقلد" value={2} onPress={() => {}} />
      </Surface>
      <TabBar value={0} onChange={() => {}}>
        <TabBarTab label="المراجعة" icon={ReviewIcon} onPress={() => {}} selected />
        <TabBarTab label="البلاغات" icon={ReportIcon} onPress={() => {}} />
        <TabBarTab label="السائقون" icon={DriverIcon} onPress={() => {}} />
      </TabBar>
    </div>
  );
}

export const reviewSections: DomainSection[] = [
  { id: 'review-queue-item', name: t('lab.h.reviewQueueItem'), content: <ReviewQueueItemGarden /> },
  { id: 'decision-card', name: t('lab.h.decisionCard'), content: <DecisionCardGarden /> },
  { id: 'driver-approval-card', name: t('lab.h.driverApprovalCard'), content: <DriverApprovalCardGarden /> },
  { id: 'report-item', name: t('lab.h.reportItem'), content: <ReportItemGarden /> },
  { id: 'review-compose', name: t('lab.h.reviewCompose'), content: <ReviewCompose /> },
];
