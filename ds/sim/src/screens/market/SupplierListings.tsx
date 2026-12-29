/**
 * S-01 — إعلاناتي (مواصفة السوق §7/S-01) بعد §5 (MICRO-POLISH-R2-1.0):
 * قائمة مجمّعة بالحالة بلا فلاتر — المجموعات الثابتة بترتيب المرجع
 * (تحتاج إجراء: مرفوض ثم يحتاج تعديلاً ثم يحتاج تأكيد التوفر ثم مخفي،
 * ثم قيد المراجعة، ثم منشورة، ثم موقوفة، ثم مسودات)، والمجموعة الفارغة
 * لا تظهر، و«أضف» أيقونة في الشريط العلوي (لا زر بعرض الشاشة)،
 * وبيانات المورد في أسفل الصفحة تحت «حسابك كمورد».
 *
 * الصف (R2 §5): الصورة المصغرة 56 بجانب النص لا فوقه، والعنوان
 * body-strong سطرين، ثم سطر واحد «StatusBadge · السعر type.label»،
 * ثم السبب أو التنبيه caption حتى سطرين (بلا «السبب:»)، ثم الفعل
 * secondary-sm في السطر نفسه مع «⋯» في نهايته — وصفوف المنشورة بلا
 * زر: الضغط على الصف يفتح الإعلان والسطر الثالث «N مشاهدة · N تواصل».
 *
 * البحث في الشريط (K1/21.1) عند أكثر من 30 إعلاناً فقط (§5).
 * البادئ بلا بيانات مورد: بطاقة البدء (R4-39: زر «ابدأ البيع» يفتح
 * بيانات المورد).
 *
 * L3 (بند 4): إعلاناتي تبويب (القرار 50) وشاشات التبويب لا تحمل
 * ActionBar أسفلها أبداً — الفعل «أضف» في الشريط (§5).
 */
import {
  Button,
  EntityMark,
  ForwardIcon,
  formatCount,
  formatMoney,
  getMoneyTexts,
  KeyValueList,
  ListingHiddenIcon,
  ListingInReviewIcon,
  ListingNeedsAvailabilityIcon,
  ListingNeedsEditsIcon,
  ListingPausedAdminIcon,
  ListingPausedIcon,
  ListingPublishedIcon,
  ListingDraftIcon,
  ListingRejectedIcon,
  ListingsIcon,
  MetricSmall,
  ObjectRow,
  OrderRow,
  PhoneIcon,
  PlusIcon,
  Section,
  StatusBadge,
  Surface,
  Toast,
  ViewsIcon,
} from '@micro/ds';
import { useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { ContextBarShell } from '../parts';
import { MK, LISTING_STATUS_META, cardPriceLine, marketCoverUrl, normalizeMarketText, postedRank } from './marketParts';
import { ValueSwap } from '../../motion/valueSwap';
import { MOTION } from '../../motion/tokens';
import { useToastExit } from '../../motion/toastMotion';
import type { MarketListing } from '../../data/marketTypes';
import type { MarketVendorProfile } from '../../state/types';

/** غلاف صف إعلاناتي: أول صورة الإعلان (الجزء 4)، أو البديل الرقمي
 * المرقّم لمن photos: 0. القرار 33: صورة غلاف الإعلان EntityMark
 * (يستثنيها الفحص 10: العلامة الحاملة صورة mds-entity-mark-image). */
function coverUrl(l: MarketListing): string {
  const real = marketCoverUrl(l);
  if (real) return real;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128"><rect width="128" height="128" fill="#eceff1"/><rect x="6" y="6" width="116" height="116" fill="none" stroke="#c8cdd0" stroke-width="2" rx="12"/><text x="64" y="82" font-size="44" text-anchor="middle" fill="#9aa3a7" font-family="sans-serif">${l.id}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/** شارة صف «التوثيق» (S-01 §5: في النهاية StatusBadge ثم forward) بحسب
 *  حالة التوثيق الأربع (S-04). ليست ListingStatusBadge: ق1 تلزم سبب
 *  الرفض تحت شارة الإعلان، وهنا سبب الرفض سطر الصف نفسه. */
const VERIFY_BADGE: Record<
  MarketVendorProfile['verification'],
  { tone: 'neutral' | 'info' | 'done' | 'problem'; icon: ReactNode }
> = {
  none: { tone: 'neutral', icon: <ListingDraftIcon size={16} /> },
  inReview: { tone: 'info', icon: <ListingInReviewIcon size={16} /> },
  verified: { tone: 'done', icon: <ListingPublishedIcon size={16} /> },
  rejected: { tone: 'problem', icon: <ListingRejectedIcon size={16} /> },
};

/** أيقونة الحالة التسع (2.1.10) لصفوف إعلاناتي. */
function statusIcon(status: MarketListing['status']) {
  switch (status) {
    case 'draft': return <ListingDraftIcon size={16} />;
    case 'inReview': return <ListingInReviewIcon size={16} />;
    case 'needsEdits': return <ListingNeedsEditsIcon size={16} />;
    case 'rejected': return <ListingRejectedIcon size={16} />;
    case 'published': return <ListingPublishedIcon size={16} />;
    case 'needsAvailability': return <ListingNeedsAvailabilityIcon size={16} />;
    case 'hidden': return <ListingHiddenIcon size={16} />;
    case 'paused': return <ListingPausedIcon size={16} />;
    default: return <ListingPausedAdminIcon size={16} />;
  }
}

/** المجموعات الخمس الثابتة (§5) — كل مجموعة حسب حالتها. */
const GROUP_ORDER: ReadonlyArray<{
  key: 'needsAction' | 'inReview' | 'published' | 'paused' | 'drafts';
  match: (l: MarketListing) => boolean;
  rank: (l: MarketListing) => number;
}> = [
  {
    key: 'needsAction',
    match: (l) => LISTING_STATUS_META[l.status]?.needsAction === true,
    /* §5 داخل «تحتاج إجراء»: مرفوض ثم يحتاج تعديلاً ثم يحتاج تأكيد
     * التوفر ثم مخفي — أقدمية الوقت عند التعادل. */
    rank: (l) => ['rejected', 'needsEdits', 'needsAvailability', 'hidden'].indexOf(l.status),
  },
  { key: 'inReview', match: (l) => l.status === 'inReview', rank: () => 0 },
  { key: 'published', match: (l) => l.status === 'published', rank: () => 0 },
  { key: 'paused', match: (l) => l.status === 'paused' || l.status === 'pausedByAdmin', rank: () => 0 },
  { key: 'drafts', match: (l) => l.status === 'draft', rank: () => 0 },
];

/** عنوان مجموعة واحدة: العنوان title-card والعدد بين قوسين بلون
 * ثانوي — وتبدّل العدد بحركة count (§5: «تغيّر عدد المجموعة»). */
function GroupTitle({ label, count }: { label: string; count: number }) {
  return (
    <h2 className="sim-market-group__title">
      {label}
      {' '}
      <ValueSwap value={count}>
        {(v) => <span className="sim-market-group__count">({v ?? count})</span>}
      </ValueSwap>
    </h2>
  );
}

export function SupplierListingsScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const vendor = state.market.vendor;
  // البحث المعتمد (K1/21.1) يصل فقط عند أكثر من 30 إعلاناً (§5) —
  // والمجموعات تبقى: يفلتر الصفوف في مجموعاتها (بتطبيع السوق نفسه:
  // أ/إ/آ ا وة/ه وى/ي والأرقام العربية — R4-41).
  const search = state.ui.search.trim();

  const allMine = useMemo(() => state.market.listings.filter((l) => l.supplierId === 'aseel'), [state.market.listings]);
  const matching = useMemo(() => {
    if (!search) return allMine;
    const q = normalizeMarketText(search);
    return allMine.filter((l) => normalizeMarketText(l.title).includes(q) || normalizeMarketText(l.id).includes(q));
  }, [allMine, search]);

  /* §5 الحركة: Toast بعد الفعل الذي ينقل إعلاناً بين المجموعات —
   * «أُكّد التوفر.» ونحوها (motion.toast). */
  const [toast, setToast] = useState<string | null>(null);
  const toastExit = useToastExit(toast !== null ? MOTION.toast.ms : Infinity);

  // البادئ بلا نشر ولا بيانات مورد مكتملة: بطاقة البدء وحدها (S-01).
  if (allMine.length === 0 && !vendor.termsAccepted) {
    return (
      <div className="sim-screen sim-screen--sub" data-sim-screen-body="myListings">
        <ContextBarShell backTo="السوق" title={MK.mine.title} />
        <div className="sim-screen__body sim-market-start">
          <h2 className="sim-market-start__title">{MK.mine.startTitle}</h2>
          <KeyValueList
            variant="icon"
            items={[
              { icon: <ListingsIcon size={20} />, label: MK.mine.startRows.listings, value: MK.mine.start1 },
              { icon: <PhoneIcon size={20} />, label: MK.mine.startRows.contact, value: MK.mine.start2 },
              { icon: <ViewsIcon size={20} />, label: MK.mine.startRows.views, value: MK.mine.start3 },
            ]}
          />
          {/* R4-39: التسمية صادقة — الزر يفتح بيانات المورد (خطوة
              «ابدأ البيع») لا محرر الإعلان. */}
          <div className="sim-actions-row" role="group" aria-label={MK.mine.actionsLabel}>
            <Button variant="primary" size="sm" mode="canvas" leading={<PlusIcon size={20} />} onPress={() => dispatch({ type: 'ui/openSheet', id: 'market-vendor' })}>
              {MK.mine.startCta}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  /* المجموعات: كل مجموعة مرتبة (رتبة §5 داخل «تحتاج إجراء»، والأحدث
   * أولاً في البقية برتبة الوقت نفسها — R4-37) — والفارغة لا تظهر. */
  const groups = GROUP_ORDER.map((g) => ({
    key: g.key,
    label: MK.mine.groups[g.key],
    rows: matching
      .filter(g.match)
      .sort((a, b) => (g.rank(a) - g.rank(b)) || (postedRank(a.postedAt) - postedRank(b.postedAt))),
  })).filter((g) => g.rows.length > 0);

  const stats = {
    published: allMine.filter((l) => l.status === 'published').length,
    views: allMine.reduce((m, l) => m + l.views, 0),
    contacts: allMine.reduce((m, l) => m + l.contacts30d, 0),
  };

  /** سطر السعر (§5: «StatusBadge · السعر type.label») — من
   * cardPriceLine نفسها (أقل خيار للدرجات و«من») عبر المنسّق الواحد. */
  const priceLine = (l: MarketListing): string => {
    const p = cardPriceLine(l);
    if (p.byRequest) return MK.price.byRequest;
    const amount = formatMoney(p.amount, { texts: getMoneyTexts() }).display;
    return p.prefix ? `${p.prefix} ${amount}` : amount;
  };

  /** السبب أو التنبيه (§5: بلا «السبب:») — والمنشورة سطرها الثالث
   * «N مشاهدة · N تواصل» بformatCount وفاصل nbsp. */
  const reasonLine = (l: MarketListing): string[] => {
    if (l.status === 'published') {
      return [MK.mine.meta.publishedLine(formatCount(l.views), formatCount(l.contacts30d))];
    }
    if (l.status === 'needsAvailability') return [MK.mine.meta.rowTime.needsAvailability(35)];
    if (l.status === 'hidden') return [MK.mine.meta.rowTime.hidden(l.postedAt)];
    if (l.status === 'draft') return [MK.mine.meta.rowTime.lastEdit(l.postedAt)];
    if (l.status === 'needsEdits' || l.status === 'rejected' || l.status === 'pausedByAdmin') {
      return l.adminNote ? [l.adminNote] : [];
    }
    return [];
  };

  /** الفعل السريع (§5): «عدّل وأعد الإرسال»، «أكّد التوفر»، «أعد
   * النشر»، «أعد الإظهار» — و«أكمل الإعلان» للمسودة. المنشورة بلا زر. */
  const quickAction = (l: MarketListing) => {
    const meta = LISTING_STATUS_META[l.status];
    const toastFor: Record<string, string> = {
      confirm: MK.mine.meta.confirmed,
      republish: MK.mine.meta.republished,
      resume: MK.mine.meta.resumed,
    };
    switch (meta?.quick) {
      case 'complete':
        return { label: MK.mine.quick.complete, onPress: () => dispatch({ type: 'market/editorStart', mode: 'continue', listingId: l.id }) };
      case 'resend':
        return { label: MK.mine.quick.resend, onPress: () => dispatch({ type: 'market/editorStart', mode: 'resend', listingId: l.id }) };
      case 'confirm':
        return {
          label: MK.mine.quick.confirm,
          onPress: () => {
            dispatch({ type: 'market/confirmAvailability', id: l.id });
            setToast(toastFor.confirm);
          },
        };
      case 'republish':
        return {
          label: MK.mine.quick.republish,
          onPress: () => {
            dispatch({ type: 'market/listingAction', id: l.id, action: 'republish' });
            setToast(toastFor.republish);
          },
        };
      case 'resume':
        return {
          label: MK.mine.quick.resume,
          onPress: () => {
            dispatch({ type: 'market/listingAction', id: l.id, action: 'resume' });
            setToast(toastFor.resume);
          },
        };
      default:
        return undefined;
    }
  };

  const addListing = () => {
    const active = allMine.filter((l) => l.status === 'published' || l.status === 'inReview' || l.status === 'needsAvailability').length;
    if (active >= 50) dispatch({ type: 'ui/openSheet', id: 'market-limit' });
    else dispatch({ type: 'market/editorStart', mode: 'new' });
  };

  /* الحالة الفارغة بعد البيانات (§5): بلا إحصاءات — «لم تنشر إعلاناً
   * بعد.» وزر primary «أضف إعلاناً» و«حسابك كمورد» في الأسفل كما هو. */
  const empty = allMine.length === 0;

  /* قرار 21: تسمية سهم الرجوع صادقة مع الشاشة التي جاء منها — التبويب
   * يفتحها من أي شاشة تصفح سوق (السوق أو المحفوظة). */
  const backName = state.ui.prevScreen === 'savedListings' ? 'المحفوظة' : 'السوق';

  return (
    <div className="sim-screen sim-screen--sub" data-sim-screen-body="myListings">
      {/* §5: «أضف» IconButton في نهاية الشريط العلوي باسمه لقارئ
          الشاشة — لا زر بعرض الشاشة يدفع القائمة للأسفل كل يوم. */}
      <ContextBarShell
        backTo={backName}
        title={MK.mine.title}
        barAction={{ label: MK.actions.add, icon: <PlusIcon size={20} />, onPress: addListing }}
      />
      <div className="sim-screen__body sim-market-mine">
        {empty ? (
          <div className="sim-market-empty">
            <p className="sim-market-mine__empty">{MK.mine.empty}</p>
            <div className="sim-market-empty__actions">
              <Button variant="primary" size="sm" mode="canvas" leading={<PlusIcon size={20} />} onPress={addListing}>
                {MK.actions.add}
              </Button>
            </div>
          </div>
        ) : (
          <>
            {/* الإحصاءات (§5): عنوان «آخر 30 يوماً» ثم Surface بثلاث
                خلايا — القيمة number-lg بفاصل آلاف (formatCount) ولا
                ضغط عليها. */}
            <Section label={MK.mine.stats30}>
              <Surface>
                <div className="sim-market-stats">
                  <MetricSmall label={MK.mine.stats.published} value={formatCount(stats.published)} />
                  <MetricSmall label={MK.mine.stats.views} value={formatCount(stats.views)} />
                  <MetricSmall label={MK.mine.stats.contacts} value={formatCount(stats.contacts)} />
                </div>
              </Surface>
            </Section>

            {/* المجموعات (§5): المجموعة الفارغة لا تظهر. */}
            {groups.map((g) => (
              <div className="sim-market-group" key={g.key}>
                <GroupTitle label={g.label} count={g.rows.length} />
                <Surface>
                  <div className="sim-rows">
                    {g.rows.map((l) => {
                      const meta = LISTING_STATUS_META[l.status];
                      return (
                        <OrderRow
                          key={l.id}
                          label={l.title}
                          labelLines={2}
                          statusInline
                          caption={[priceLine(l)]}
                          meta={reasonLine(l)}
                          leading={<EntityMark src={coverUrl(l)} size="lg" />}
                          status={{
                            label: meta?.label ?? '',
                            tone: meta?.tone ?? 'neutral',
                            icon: statusIcon(l.status),
                          }}
                          extraStatus={l.editPending ? { label: MK.mine.editPendingReview, tone: 'info', icon: <ListingInReviewIcon size={16} /> } : undefined}
                          action={quickAction(l)}
                          more={
                            meta && meta.more.length
                              ? {
                                  label: MK.more.options,
                                  onPress: () => dispatch({ type: 'ui/openSheet', id: `market-more:${l.id}` }),
                                }
                              : undefined
                          }
                          onPress={() => {
                            if (l.status === 'draft') dispatch({ type: 'market/editorStart', mode: 'continue', listingId: l.id });
                            else dispatch({ type: 'market/openListing', id: l.id });
                          }}
                        />
                      );
                    })}
                  </div>
                </Surface>
              </div>
            ))}
          </>
        )}

        {/* §5: «حسابك كمورد» آخر الشاشة P5 بصفين (S-03 وS-04). */}
        <Section label={MK.mine.accountHeading}>
          <Surface>
            <div className="sim-rows">
              {/* R2-D4: فاصل « · » بين مقاطع السطر — nbsp حول «·» فلا
                  ينهي سطراً عند الخط 200% (فحص 13.9). */}
              <ObjectRow
                label={MK.mine.vendorRow}
                caption={[vendor.name, vendor.kind].filter(Boolean).join('\u00A0·\u00A0')}
                trailing={<ForwardIcon size={20} />}
                onPress={() => dispatch({ type: 'ui/openSheet', id: 'market-vendor' })}
              />
              <ObjectRow
                label={MK.vendor.verify}
                caption={
                  vendor.verification === 'verified'
                    ? ''
                    : /* S-04: رفض التوثيق يُظهر سببه في سطر الصف (ق1:
                       السبب تحت الصف، لا شارة بلا سبب). */
                      vendor.verification === 'rejected'
                        ? vendor.verifyReason || MK.mine.verifyRows.rejected
                        : (MK.mine.verifyRows[vendor.verification] ?? '')
                }
                trailing={
                  <span className="sim-market-verify-badge">
                    <StatusBadge
                      tone={VERIFY_BADGE[vendor.verification].tone}
                      label={MK.mine.verifyStates[vendor.verification]}
                      icon={VERIFY_BADGE[vendor.verification].icon}
                    />
                    <ForwardIcon size={20} />
                  </span>
                }
                onPress={() => dispatch({ type: 'ui/openSheet', id: 'market-verify' })}
              />
            </div>
          </Surface>
        </Section>
      </div>
      {/* §5 الحركة: Toast «أُكّد التوفر.» بعد الفعل (motion.toast). */}
      {toast !== null && toastExit.visible ? (
        <Toast label={toast} onDismiss={() => { toastExit.dismiss(); setToast(null); }} />
      ) : null}
    </div>
  );
}
