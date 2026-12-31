/**
 * ReviewerScreens — the reviewer's three tabs (م1 §6.5 / §5.1 المراجع):
 * المراجعة (the queue ع3، ع8، ع4-تعديل at their ReviewQueueItem places with
 * the DecisionCard place for each), البلاغات (ع6's three reports), and
 * السائقون (يزن القضاة). Every batch-2 component's place carries the
 * internal marker with its live queue data; the TabBar carries the three
 * tabs.
 */
// C5/القرار 33 (الفحص 10): صفوف طابور المراجعة والبلاغات تشغيلية —
// لا علامة كيان حرفية فيها (الأدلة والحساب وحدها).
import { EmptyState, EntityMark, FilterChips, ObjectRow, ProfileIcon, ReportIcon, ReportItem, ReviewIcon, ReviewQueueItem, Section, StatusBadge, Surface, useAmountVisibility, usePresence, t } from '@micro/ds';
import { useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { ADMIN_SIGNALS } from '../../data/admin';
import { driverPhoto } from '../../delivery/parts';
import { ContextBarShell, moneyText, dinarText } from '../parts';
import { driverDirectorySearchText, reportsItems, reviewQueueItems } from '../barSearch';

/** A queue item's line (§6.1: the title + the type · sender + the age). */
function queueLine(title: string, type: string, sender: string, since: string): string {
  return `${title} · ${type} · ${sender} · ${since}`;
}

export function ReviewScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  // ف-ح6: إخفاء المبالغ يسري على أرقام السطور النصية أيضًا (23.22) —
  // السعر في سطر الطابور يُبدَّل بالنقاط حين تُخفى المبالغ.
  const { hidden } = useAmountVisibility();
  // S3 (K1.3، 21.1 عمود المراجع): البحث المعتمد من مربع الشريط يفلتر
  //  الطابور — عناصر اللوحة والشاشة واحدة (نص كل عنصر بترتيبه).
  const searchQuery = state.ui.search.trim();
  const barItems = reviewQueueItems(state);
  const items = state.reviewQueue.map((r) => {
    if (r.kind === 'driver') {
      const driver = state.drivers.find((d) => d.id === r.ref);
      return { ref: r.ref, since: r.since, line: queueLine(driver?.name ?? r.ref, 'سائق جديد', '', r.since) };
    }
    const listing = state.listings.find((l) => l.id === r.ref);
    const kind = r.kind === 'listingEdit' ? 'تعديل إعلان' : 'إعلان جديد';
    // سعر طابور المراجعة من بذرة market.ts بالفلس — عبر moneyText وحده
    // (نظام المال: R4-49 «لا قسمة يدوية» — القسمة /1000 نص خام يهرب من
    // فاصل الآلاف والعزل LTR وكل قواعد المال، ويكذب إن تغيّرت الوحدة).
    const priceText = listing?.tiers
      ? `${listing.tiers.length} شرائح`
      : listing?.editedPrice
        ? `المعدّل ${dinarText(moneyText(listing.editedPrice))}`
        : `${dinarText(moneyText(listing?.price ?? 0))}`;
    const price = hidden ? '••••' : priceText;
    return {
      ref: r.ref,
      since: r.since,
      line: queueLine(listing?.title ?? r.ref, `${kind} · ${price}`, listing?.supplier ?? '', r.since),
    };
  })
    .filter((_, i) => !searchQuery || (barItems[i]?.text ?? '').includes(searchQuery));
  // R4-32: القرار على عنصر الطابور يقرأ استمرارًا لا اختفاءً — الصف
  // الخارج يلفح presence.leave (120 كما في المالية) ثم يسقط، كنمط
  // متتبّع «الطلبات» نفسه (usePresence المكتبية — العنصر يحمل id
  // مركبًا ref+since لأن الواحد قد يعود للطابور بسنّ جديد).
  const withId = items.map((i) => ({ ...i, id: `${i.ref}:${i.since}` }));
  const { held: heldItems, presenceOf, onPresenceEnd } = usePresence(withId);

  return (
    <div className="sim-screen" data-sim-screen-body="review">
      {/* MAIN-SCREENS 1.2: الشريط الرئيسي ولا PageHeader — اسم الشاشة
          في مربع الشريط (القرار 39) وهو h1 الوحيد. */}
      <ContextBarShell variant="main" />
      <div className="sim-screen__body">
        {items.length ? (
          <Section label="طابور المراجعة" caption={items.length} data-section-kind="needs-you" data-primary="">
            {/* أ14/ق1: سطح التركيز الواحد للشاشة المحورية على قسم
                needs-you العلوي — الصفوف داخله (ر-09). */}
            <Surface focus>
              <div className="sim-rows">
                {/* R4-32: held من usePresence — الخارج يلفح 120 في
                    موضعه السابق ثم يسقط (animationend والمؤقت
                    الاحتياطي كلاهما عند onPresenceEnd). */}
                {heldItems.map((item) => (
                  <div
                    key={item.id}
                    data-sim-presence={presenceOf(item.id)}
                    onAnimationEnd={(e) => {
                      if (presenceOf(item.id) === 'leaving' && e.target === e.currentTarget) onPresenceEnd(item.id);
                    }}
                  >
                    <ReviewQueueItem
                      label={item.line.split(' · ')[0]!}
                      caption={item.line.split(' · ').slice(1, -1).join(' ')}
                      age={item.line.split(' · ').at(-1)}
                      unread
                      onPress={() => dispatch({ type: 'ui/openSheet', id: `decision:${item.ref}` })}
                    />
                  </div>
                ))}
              </div>
            </Surface>
          </Section>
        ) : (
          <EmptyState
            icon={<ReviewIcon size={24} />}
            label={t('review.emptyQueue')}
            trailing={<p className="sim-delivery-empty__line">تصل هنا طلبات الانضمام والعروض الجديدة وتعديلاتها.</p>}
          />
        )}
      </div>
    </div>
  );
}

export function ReportsScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  // S3 (K1.3، 21.1 عمود المراجع): البحث المعتمد يفلتر البلاغات —
  //  عناصر اللوحة والشاشة واحدة (نص كل بلاغ بترتيبه).
  const searchQuery = state.ui.search.trim();
  const barItems = reportsItems(state);
  const items = state.reportsQueue
    .map((r) => {
      const listing = state.listings.find((l) => l.id === r.ref);
      const mostCommon = listing?.reports?.[0] ?? '';
      // R4-28/R2-C1: عدد البلاغات من بيانات العرض نفسه (reports.length)
      // لا «3» ثابتة تكذب عند تغيّر البذرة — كلمة العدد ستربط لاحقًا
      // بدالة العدد العربي المشتركة (R2-B2، arabicCount).
      return {
        ref: r.ref,
        line: `${listing?.title ?? r.ref} · السبب الأكثر تكرارًا: ${mostCommon} · ${r.since}`,
        reports: listing?.reports?.length ?? 0,
      };
    })
    .filter((_, i) => !searchQuery || (barItems[i]?.text ?? '').includes(searchQuery));

  return (
    <div className="sim-screen" data-sim-screen-body="reports">
      {/* MAIN-SCREENS 1.2: الشريط الرئيسي ولا PageHeader — اسم الشاشة
          في مربع الشريط (القرار 39) وهو h1 الوحيد. */}
      <ContextBarShell variant="main" />
      <div className="sim-screen__body">
        {items.length ? (
          <Section label="العروض المبلَّغ عنها" caption={items.length} data-section-kind="needs-you">
            <Surface>
            {/* L4/P1 (الفحص 6): الصفوف داخل سطح. */}
            <div className="sim-rows">
              {items.map((item) => (
                <ReportItem
                  key={item.ref}
                  label={item.line.split(' · ')[0]!}
                  caption={item.line.split(' · ')[1] ?? ''}
                  value={item.reports}
                  onPress={() => dispatch({ type: 'ui/openSheet', id: `reports:${item.ref}` })}
                />
              ))}
            </div>
            </Surface>
          </Section>
        ) : (
          <EmptyState
            icon={<ReportIcon size={24} />}
            label={t('review.emptyReports')}
            trailing={<p className="sim-delivery-empty__line">بلاغات المستخدمين عن العروض تظهر هنا.</p>}
          />
        )}
      </div>
    </div>
  );
}

export function DriversScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  // S3 (K1.3، وL8/القرار 27): البحث من مربع الشريط — حُذف SearchField
  //  من المحتوى، والفلترة بالنص المشترك نفسه (الاسم أو الهاتف أو اللوحة
  //  أو الرقم — 21.1 عمود المراجع).
  const q = state.ui.search.trim();
  // الملحق ب (P4): فلتر الحالة خلية «الحالة ▾» في سطر النتيجة — لا صف
  // رقائق يتمرر أفقياً. R4-31: الفتح على «الكل» — الفلتر للبحث لا لإخفاء
  // الحالات عن أول نظرة، وعنوان القسم «كل السائقين» يصدق من أول فتح.
  const [statusFilter, setStatusFilter] = useState('الكل');

  // A-05 كل السائقين (مواصفة 3.3): الدليل كله بحالاته — بحث A-01 نفسه
  // للسائقين وحدهم، والترتيب برقم السائق الأحدث أولاً.
  const statusWord: Record<string, string> = {
    receiving: 'مقبول',
    pendingReview: 'قيد المراجعة',
    rejected: 'مرفوض',
    suspended: 'موقوف',
    paused: 'أوقف الاستقبال',
  };
  const all = [...state.bookingDrivers].sort((a, b) => Number(b.id.replace('D-', '')) - Number(a.id.replace('D-', '')));
  const filtered = all.filter((d) => {
    const word = statusWord[d.status] ?? d.status;
    if (statusFilter !== 'الكل' && word !== statusFilter) return false;
    if (q && !driverDirectorySearchText(d).includes(q)) return false;
    return true;
  });

  return (
    <div className="sim-screen" data-sim-screen-body="drivers">
      {/* MAIN-SCREENS 1.2: الشريط الرئيسي ولا PageHeader — اسم الشاشة
          في مربع الشريط (القرار 39) وهو h1 الوحيد. */}
      <ContextBarShell variant="main" />
      <div className="sim-screen__body">
        <div className="sim-result-line" role="status" aria-live="polite">
          <p className="sim-result-line__count">
            {filtered.length === 0
              ? 'لا سائقين'
              : filtered.length === 1
                ? 'سائق واحد'
                : filtered.length === 2
                  ? 'سائقان'
                  : `${filtered.length} سائقين`}
          </p>
          <FilterChips
            leading={[]}
            layout="cells"
            cells={[
              {
                value: statusFilter !== 'الكل' ? `status:${statusFilter}` : 'status',
                label: 'الحالة',
                selectedLabel: statusFilter !== 'الكل' ? statusFilter : undefined,
                menu: {
                  clearLabel: 'الكل',
                  options: ['مقبول', 'قيد المراجعة', 'مرفوض', 'موقوف', 'أوقف الاستقبال'].map((v) => ({
                    value: `status:${v}`,
                    label: v,
                  })),
                },
              },
            ]}
            value={statusFilter !== 'الكل' ? [`status:${statusFilter}`] : []}
            onChange={(next) => {
              const hit = next.find((x) => x.startsWith('status:'));
              setStatusFilter(hit ? hit.slice('status:'.length) : 'الكل');
            }}
            label="فلتر حالة السائقين"
            allLabel="الكل"
          />
        </div>
        {filtered.length ? (
          <Section label="كل السائقين" caption={filtered.length} data-section-kind="nav">
            <Surface>
            {/* L4/P1 (الفحص 6): الصفوف داخل سطح. */}
            <div className="sim-rows">
              {filtered.map((d) => {
                const flagged = ADMIN_SIGNALS.find((s) => s.ref === d.id && s.kind === 'driver' && !state.admin.ignoredSignals.includes(s.ref));
                return (
                  <ObjectRow
                    key={d.id}
                    /* القرار 33 (الفحص 10) و13.37: بداية الصف التشغيلي
                       علامة بصورة — والسائق بلا صورة عمداً (D-1061 في
                       DELIVERY-PHOTOS-R4) أيقونة شخص على عرض العلامة 44
                       (sim-driver-lead-icon — البند 21: الفتحة تمتد
                       بمحتواها) فتبقى نصوص الصفوف على خط واحد ولا
                       علامة حرفية في صف تشغيلي. */
                    leading={driverPhoto(d) ? <EntityMark src={driverPhoto(d)} value={d.name} /> : <ProfileIcon size={24} className="sim-driver-lead-icon" />}
                    label={`${d.name}\u00A0·\u00A0السائق ${d.id.replace(/^D-/, '')}`}
                    caption={
                      `${d.vehicle.kind}\u00A0·\u00A0${d.home.governorate}` +
                      (flagged ? `\u00A0·\u00A0${flagged.signals} إشارات` : '') +
                      (d.rating && !('isNew' in d.rating) ? `\u00A0·\u00A0${d.rating.value.toFixed(1)} (${d.rating.count} تقييماً)` : '\u00A0·\u00A0سائق جديد')
                    }
                    trailing={
                      d.status === 'receiving' ? (
                        <StatusBadge tone="done" label="مقبول" />
                      ) : d.status === 'suspended' ? (
                        <StatusBadge tone="problem" label="موقوف" />
                      ) : (
                        <StatusBadge tone="waiting" label={statusWord[d.status] ?? d.status} />
                      )
                    }
                    onPress={() => {
                      dispatch({ type: 'admin/openDriver', id: d.id });
                      dispatch({ type: 'ui/navigate', screen: 'adminDriverRecord', kind: 'forward' });
                    }}
                  />
                );
              })}
            </div>
            </Surface>
          </Section>
        ) : (
          <EmptyState label="لا سائقين بهذا الفلتر." />
        )}
      </div>
    </div>
  );
}
