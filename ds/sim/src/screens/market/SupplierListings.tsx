/**
 * S-01 — إعلاناتي (مواصفة السوق §7/S-01): صفحة المورد بحالات إعلاناته.
 * للبادئ بلا بيانات مورد: بطاقة البدء (العنوان وثلاثة أسطر وActionBar
 * «أضف إعلاناً»)، وللمكتمل: صفّا بيانات المورد (S-03) والتوثيق (S-04)،
 * و«آخر 30 يوماً» بثلاثة أرقام، والتبويبات الخمسة بأعدادها (FilterChips
 * باختيار واحد — الافتراضي «تحتاج إجراء» إن لم يكن صفراً)، وصفوف
 * OrderRow بعلامة الغلاف والشارة التسع وملاحظاتها وأزرارها السريعة
 * الواحدة لكل حالة والبقية في «⋯» (قرار 11: «منشور» زره «تحديث سريع»)،
 * وActionBar «أضف إعلاناً» (S-08 عند الحد). بحث الشريط للوحة (21.1)
 * يفلتر القائمة ويبدّل أعداد التبويبات (البند 111 — ui.search).
 */
import { ActionBar, FilterChips, KeyValueList, ListingStatusBadge, MetricSmall, ObjectRow, OrderRow, Section, Surface } from '@micro/ds';
import { useMemo } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { ContextBarShell } from '../parts';
import { MK, LISTING_STATUS_META, cardPriceLine } from './marketParts';
import {
  EntityMark,
  ForwardIcon,
  ListingDraftIcon,
  ListingHiddenIcon,
  ListingInReviewIcon,
  ListingNeedsAvailabilityIcon,
  ListingNeedsEditsIcon,
  ListingPausedAdminIcon,
  ListingPausedIcon,
  ListingPublishedIcon,
  ListingRejectedIcon,
  ListingsIcon,
  PhoneIcon,
  ViewsIcon,
} from '@micro/ds';
import type { MarketListing } from '../../data/marketTypes';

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

/** أعداد التبويبات الخمسة (3.1). */
function tabCounts(mine: readonly MarketListing[]) {
  const c = (fn: (l: MarketListing) => boolean) => mine.filter(fn).length;
  return {
    published: c((l) => l.status === 'published'),
    needsAction: c((l) => l.status === 'needsEdits' || l.status === 'rejected' || l.status === 'needsAvailability' || l.status === 'hidden'),
    inReview: c((l) => l.status === 'inReview'),
    drafts: c((l) => l.status === 'draft'),
    paused: c((l) => l.status === 'paused' || l.status === 'pausedByAdmin'),
  };
}

/** سطر السعر بصيغة البطاقة (3.4). */
function priceCaption(l: MarketListing): string {
  const p = cardPriceLine(l);
  if (p.byRequest) return MK.price.byRequest;
  const amount = p.amount != null ? `${(p.amount / 1000).toFixed(3)} د` : '';
  if (p.prefix) return p.unit ? `${p.prefix} ${amount} / ${p.unit}` : `${p.prefix} ${amount}`;
  return p.unit ? `${amount} / ${p.unit}` : amount;
}

export function SupplierListingsScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const vendor = state.market.vendor;
  const search = state.ui.search.trim();

  const allMine = useMemo(() => state.market.listings.filter((l) => l.supplierId === 'aseel'), [state.market.listings]);
  // البحث يفلتر القائمة (21.1: العنوان أو رقم الإعلان).
  const matching = useMemo(() => {
    if (!search) return allMine;
    const q = search;
    return allMine.filter((l) => l.title.includes(q) || l.id.includes(q));
  }, [allMine, search]);
  const counts = tabCounts(matching);
  const tab = state.market.supplierTab;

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
              { icon: <ListingsIcon size={20} />, label: 'إعلاناتك', value: MK.mine.start1 },
              { icon: <PhoneIcon size={20} />, label: 'التواصل', value: MK.mine.start2 },
              { icon: <ViewsIcon size={20} />, label: 'المشاهدات', value: MK.mine.start3 },
            ]}
          />
        </div>
        <ActionBar label={MK.actions.add} onPress={() => dispatch({ type: 'ui/openSheet', id: 'market-vendor' })} />
      </div>
    );
  }

  const tabMatch: Record<string, (l: MarketListing) => boolean> = {
    published: (l) => l.status === 'published',
    needsAction: (l) => l.status === 'needsEdits' || l.status === 'rejected' || l.status === 'needsAvailability' || l.status === 'hidden',
    inReview: (l) => l.status === 'inReview',
    drafts: (l) => l.status === 'draft',
    paused: (l) => l.status === 'paused' || l.status === 'pausedByAdmin',
  };
  const rows = matching.filter(tabMatch[tab] ?? tabMatch.published).sort((a, b) => a.postedAt.localeCompare(b.postedAt));

  const quickAction = (l: MarketListing) => {
    const meta = LISTING_STATUS_META[l.status];
    switch (meta?.quick) {
      case 'complete':
        return { label: 'أكمل الإعلان', onPress: () => dispatch({ type: 'market/editorStart', mode: 'continue', listingId: l.id }) };
      case 'resend':
        return { label: 'عدّل وأعد الإرسال', onPress: () => dispatch({ type: 'market/editorStart', mode: 'resend', listingId: l.id }) };
      case 'quickUpdate':
        return { label: 'تحديث سريع', onPress: () => dispatch({ type: 'ui/openSheet', id: `market-quick:${l.id}` }) };
      case 'confirm':
        return { label: 'أكّد التوفر', onPress: () => dispatch({ type: 'market/confirmAvailability', id: l.id }) };
      case 'republish':
        return { label: 'أعد النشر', onPress: () => dispatch({ type: 'market/listingAction', id: l.id, action: 'republish' }) };
      case 'resume':
        return { label: 'أعد الإظهار', onPress: () => dispatch({ type: 'market/listingAction', id: l.id, action: 'resume' }) };
      default:
        return undefined;
    }
  };

  return (
    <div className="sim-screen sim-screen--sub" data-sim-screen-body="myListings">
      <ContextBarShell backTo="السوق" title={MK.mine.title} />
      <div className="sim-screen__body sim-market-mine">
        {/* صفّا المورد والتوثيق (S-03 وS-04). */}
        <Surface>
          <div className="sim-rows">
            <ObjectRow
              label={MK.mine.vendorRow}
              caption={[vendor.name, vendor.kind]}
              trailing={<ForwardIcon size={20} />}
              onPress={() => dispatch({ type: 'ui/openSheet', id: 'market-vendor' })}
            />
            <ObjectRow
              label={MK.vendor.verify}
              caption={[vendor.verification === 'verified' ? '' : (MK.mine.verifyRows[vendor.verification] ?? '')]}
              trailing={
                <span className="sim-market-verify-badge">
                  <ListingStatusBadge
                    state={vendor.verification === 'verified' ? 'published' : vendor.verification === 'inReview' ? 'inReview' : vendor.verification === 'rejected' ? 'rejected' : 'draft'}
                    label={MK.mine.verifyStates[vendor.verification]}
                  />
                  <ForwardIcon size={20} />
                </span>
              }
              onPress={() => dispatch({ type: 'ui/openSheet', id: 'market-verify' })}
            />
          </div>
        </Surface>

        {/* آخر 30 يوماً (15.2). */}
        <Section label={MK.mine.stats30}>
          <Surface>
            <div className="sim-market-stats">
              <MetricSmall label={MK.mine.stats.published} value={String(counts.published)} />
              <MetricSmall label={MK.mine.stats.views} value={String(allMine.reduce((m, l) => m + l.views, 0))} />
              <MetricSmall label={MK.mine.stats.contacts} value={String(allMine.reduce((m, l) => m + l.contacts30d, 0))} />
            </div>
          </Surface>
        </Section>

        {/* التبويبات الخمسة بأعدادها (الافتراضي «تحتاج إجراء» إن لم يكن صفراً). */}
        <div className="sim-market-tabs">
          <FilterChips
            leading={[
              { value: 'published', label: MK.mine.tabs.published(counts.published) },
              { value: 'needsAction', label: MK.mine.tabs.needsAction(counts.needsAction) },
              { value: 'inReview', label: MK.mine.tabs.inReview(counts.inReview) },
              { value: 'drafts', label: MK.mine.tabs.drafts(counts.drafts) },
              { value: 'paused', label: MK.mine.tabs.paused(counts.paused) },
            ]}
            value={[tab]}
            onChange={(next) => dispatch({ type: 'market/supplierTab', tab: (next[next.length - 1] ?? 'published') as typeof tab })}
            label="تبويبات إعلاناتي"
          />
        </div>

        {/* القائمة: صفوف OrderRow (2.1.9). */}
        {rows.length === 0 ? (
          <p className="sim-market-tabempty">{search ? MK.mine.noMatch(search) : (MK.mine.tabsEmpty[tab] ?? '')}</p>
        ) : (
          <Surface>
            <div className="sim-rows">
              {rows.map((l) => {
                const meta = LISTING_STATUS_META[l.status];
                const metaLines: string[] = [];
                if (l.status === 'published' || l.status === 'needsAvailability') metaLines.push(MK.mine.meta.stats(l.views, l.contacts30d));
                if (l.status === 'needsAvailability') metaLines.push(MK.mine.meta.needsAvailability(35));
                if (l.status === 'hidden') metaLines.push(MK.mine.meta.hidden(l.postedAt));
                if (l.status === 'needsEdits' || l.status === 'rejected' || l.status === 'pausedByAdmin') {
                  if (l.adminNote) metaLines.push(MK.mine.meta.reason(l.adminNote));
                }
                if (l.status === 'draft') metaLines.push(MK.mine.meta.lastEdit(l.postedAt));
                return (
                  <OrderRow
                    key={l.id}
                    label={l.title}
                    caption={[priceCaption(l), MK.details.listingNo(l.id)]}
                    leading={<EntityMark value={l.title} size="lg" />}
                    status={{
                      label: meta?.label ?? '',
                      tone: meta?.tone ?? 'neutral',
                      icon: statusIcon(l.status),
                    }}
                    extraStatus={l.editPending ? { label: 'تعديل قيد المراجعة', tone: 'info', icon: <ListingInReviewIcon size={16} /> } : undefined}
                    meta={metaLines}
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
        )}
      </div>
      {/* S-08 عند الحد (50 فعالاً) وإلا المحرر مباشرة. */}
      <ActionBar
        label={MK.actions.add}
        onPress={() => {
          const active = allMine.filter((l) => l.status === 'published' || l.status === 'inReview' || l.status === 'needsAvailability').length;
          if (active >= 50) dispatch({ type: 'ui/openSheet', id: 'market-limit' });
          else dispatch({ type: 'market/editorStart', mode: 'new' });
        }}
      />
    </div>
  );
}
