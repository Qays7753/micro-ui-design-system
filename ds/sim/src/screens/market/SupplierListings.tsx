/**
 * S-01 — إعلاناتي (مواصفة السوق §7/S-01) بعد هـ.4
 * (MICRO-VISUAL-POLISH-1.0): للبادئ بلا بيانات مورد: بطاقة البدء
 * (العنوان وثلاثة أسطر وفعل P6.1 «أضف إعلاناً»)؛ وللمكتمل: صفّا
 * بيانات المورد (S-03) والتوثيق (S-04)، و«آخر 30 يوماً» بثلاثة أرقام،
 * وفعل «أضف إعلاناً» (P6.1 مع S-08 عند الحد)، ثم التبويبات بأعدادها
 * — «الكل» أولاً وافتراضياً و«تحتاج إجراء» في مقدمته — وصفوف
 * OrderRow بتشريح هـ.4: غلاف 64، وعنوان بسطرين، وسطر واحد تحته
 * (إشارة وقت الحالة « · » المشاهدات)، وشارة الحالة في نهاية الصف،
 * والزر السريع الواحد لكل حالة (قرار 11: «منشور» زره «تحديث سريع»)
 * والبقية في «⋯». بحث الشريط للوحة (21.1) يفلتر القائمة ويبدّل أعداد
 * التبويبات (البند 111 — ui.search).
 *
 * L3 (بند 4): إعلاناتي تبويب (القرار 50) وشاشات التبويب لا تحمل
 * ActionBar أسفلها أبداً («لا يجتمعان») — الفعل الرئيسي يلي الملخص
 * مباشرة في صف أفعال P6.1 يتمرر مع المحتوى، والقرار 31 الذي أبقى
 * ActionBar قيد نطاقه المكتوب «(شاشة فرعية)» لمن له مشروع.
 */
import { Button, FilterChips, formatCount, KeyValueList, ListingStatusBadge, MetricSmall, ObjectRow, OrderRow, PlusIcon, Section, Surface } from '@micro/ds';
import { useMemo } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { ContextBarShell } from '../parts';
import { MK, LISTING_STATUS_META, marketCoverUrl, normalizeMarketText, postedRank } from './marketParts';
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

/** غلاف صف إعلاناتي: أول صورة الإعلان (الجزء 4)، أو البديل الرقمي
 * المرقّم لمن photos: 0. القرار 33: صورة غلاف الإعلان EntityMark 64
 * (يستثنيها الفحص 10: العلامة الحاملة صورة mds-entity-mark-image). */
function coverUrl(l: MarketListing): string {
  const real = marketCoverUrl(l);
  if (real) return real;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128"><rect width="128" height="128" fill="#eceff1"/><rect x="6" y="6" width="116" height="116" fill="none" stroke="#c8cdd0" stroke-width="2" rx="12"/><text x="64" y="82" font-size="44" text-anchor="middle" fill="#9aa3a7" font-family="sans-serif">${l.id}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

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

export function SupplierListingsScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const vendor = state.market.vendor;
  const search = state.ui.search.trim();

  const allMine = useMemo(() => state.market.listings.filter((l) => l.supplierId === 'aseel'), [state.market.listings]);
  // البحث يفلتر القائمة (21.1: العنوان أو رقم الإعلان) — R4-41: بتطبيع
  // السوق نفسه (أ/إ/آ ا وة/ه وى/ي والأرقام العربية) فتكافئ طرق البحث
  // في شاشتي المورد، لا سلم خاصاً بها هنا.
  const matching = useMemo(() => {
    if (!search) return allMine;
    const q = normalizeMarketText(search);
    return allMine.filter((l) => normalizeMarketText(l.title).includes(q) || normalizeMarketText(l.id).includes(q));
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
              { icon: <ListingsIcon size={20} />, label: MK.mine.startRows.listings, value: MK.mine.start1 },
              { icon: <PhoneIcon size={20} />, label: MK.mine.startRows.contact, value: MK.mine.start2 },
              { icon: <ViewsIcon size={20} />, label: MK.mine.startRows.views, value: MK.mine.start3 },
            ]}
          />
          {/* L3 (بند 4): الفعل الرئيسي يلي الملخص مباشرة (P6.1) — بلا
              ActionBar في شاشة التبويب. R4-39: التسمية صادقة — الزر يفتح
              بيانات المورد (خطوة «ابدأ البيع») لا محرر الإعلان. */}
          <div className="sim-actions-row" role="group" aria-label={MK.mine.actionsLabel}>
            <Button variant="primary" size="sm" mode="canvas" leading={<PlusIcon size={20} />} onPress={() => dispatch({ type: 'ui/openSheet', id: 'market-vendor' })}>
              {MK.mine.startCta}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const tabMatch: Record<string, (l: MarketListing) => boolean> = {
    all: () => true,
    published: (l) => l.status === 'published',
    needsAction: (l) => l.status === 'needsEdits' || l.status === 'rejected' || l.status === 'needsAvailability' || l.status === 'hidden',
    inReview: (l) => l.status === 'inReview',
    drafts: (l) => l.status === 'draft',
    paused: (l) => l.status === 'paused' || l.status === 'pausedByAdmin',
  };
  const needsActionStatus = (l: MarketListing) => tabMatch.needsAction(l);
  // هـ.4: الترتيب — الأحدث أولاً (رتبة الوقت نفسها)، وفي تبويب «الكل»
  // «تحتاج إجراء» في المقدمة (كل طائفة بالأحدث داخلها).
  const rows = matching
    .filter(tabMatch[tab] ?? tabMatch.all)
    .sort((a, b) => {
      if (tab === 'all') {
        const na = needsActionStatus(a) ? 0 : 1;
        const nb = needsActionStatus(b) ? 0 : 1;
        if (na !== nb) return na - nb;
      }
      return postedRank(a.postedAt) - postedRank(b.postedAt);
    });

  /** هـ.4 — سطر الصف الواحد: إشارة وقت الحالة ثم المشاهدات، بفاصل
   * الصف « · » (إشارة الوقت من نصوص الحالة نفسها لا مخترعة). */
  const rowLine = (l: MarketListing): string[] => {
    const views = MK.details.views(l.views);
    if (l.status === 'needsAvailability') return [MK.mine.meta.rowTime.needsAvailability(35), views].filter(Boolean);
    if (l.status === 'hidden') return [MK.mine.meta.rowTime.hidden(l.postedAt), views].filter(Boolean);
    if (l.status === 'draft') return [MK.mine.meta.rowTime.lastEdit(l.postedAt), views].filter(Boolean);
    if (l.status === 'needsEdits' || l.status === 'rejected' || l.status === 'pausedByAdmin') {
      return [l.adminNote ? MK.mine.meta.rowTime.reason(l.adminNote) : l.postedAt, views].filter(Boolean);
    }
    return [l.postedAt, views].filter(Boolean);
  };

  const quickAction = (l: MarketListing) => {
    const meta = LISTING_STATUS_META[l.status];
    switch (meta?.quick) {
      case 'complete':
        return { label: MK.mine.quick.complete, onPress: () => dispatch({ type: 'market/editorStart', mode: 'continue', listingId: l.id }) };
      case 'resend':
        return { label: MK.mine.quick.resend, onPress: () => dispatch({ type: 'market/editorStart', mode: 'resend', listingId: l.id }) };
      case 'quickUpdate':
        return { label: MK.mine.quick.quickUpdate, onPress: () => dispatch({ type: 'ui/openSheet', id: `market-quick:${l.id}` }) };
      case 'confirm':
        return { label: MK.mine.quick.confirm, onPress: () => dispatch({ type: 'market/confirmAvailability', id: l.id }) };
      case 'republish':
        return { label: MK.mine.quick.republish, onPress: () => dispatch({ type: 'market/listingAction', id: l.id, action: 'republish' }) };
      case 'resume':
        return { label: MK.mine.quick.resume, onPress: () => dispatch({ type: 'market/listingAction', id: l.id, action: 'resume' }) };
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
            {/* R2-D4: فاصل « · » بين مقاطع السطر — ObjectRow يرسم
                المصفوفة بلا فاصل فتلتصق «مخبز الأصيل للجملةمنتج محلي».
                فحص 13.9 (جولة الجزء 3): الفاصل بفراغين غير قابلين للكسر
                (nbsp حول «·») فلا ينهي سطراً عند الخط 200% — كسر السطر
                يبقى ممكناً بين كلمات المقطع نفسه فلا يفيض الصف. */}
            <ObjectRow
              label={MK.mine.vendorRow}
              caption={[vendor.name, vendor.kind].filter(Boolean).join('\u00A0·\u00A0')}
              trailing={<ForwardIcon size={20} />}
              onPress={() => dispatch({ type: 'ui/openSheet', id: 'market-vendor' })}
            />
            <ObjectRow
              label={MK.vendor.verify}
              caption={vendor.verification === 'verified' ? '' : (MK.mine.verifyRows[vendor.verification] ?? '')}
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
              <MetricSmall label={MK.mine.stats.views} value={formatCount(allMine.reduce((m, l) => m + l.views, 0))} />
              <MetricSmall label={MK.mine.stats.contacts} value={String(allMine.reduce((m, l) => m + l.contacts30d, 0))} />
            </div>
          </Surface>
        </Section>

        {/* L3 (بند 4): الفعل الرئيسي يلي الملخص مباشرة (P6.1) يُرى في أول
            نظرة دون تمرير — شاشة التبويب بلا ActionBar (S-08 عند الحد: 50
            فعالةً يفتح الورقة، وإلا المحرر مباشرة). */}
        <div className="sim-actions-row" role="group" aria-label={MK.mine.actionsLabel}>
          <Button
            variant="primary"
            size="sm"
            mode="canvas"
            leading={<PlusIcon size={20} />}
            onPress={() => {
              const active = allMine.filter((l) => l.status === 'published' || l.status === 'inReview' || l.status === 'needsAvailability').length;
              if (active >= 50) dispatch({ type: 'ui/openSheet', id: 'market-limit' });
              else dispatch({ type: 'market/editorStart', mode: 'new' });
            }}
          >
            {MK.actions.add}
          </Button>
        </div>

        {/* التبويبات بأعدادها (هـ.4: «الكل» أولاً وافتراضياً — و«تحتاج
            إجراء» في مقدمته). */}
        <div className="sim-market-tabs">
          <FilterChips
            leading={[
              { value: 'all', label: MK.mine.tabs.all(matching.length) },
              { value: 'published', label: MK.mine.tabs.published(counts.published) },
              { value: 'needsAction', label: MK.mine.tabs.needsAction(counts.needsAction) },
              { value: 'inReview', label: MK.mine.tabs.inReview(counts.inReview) },
              { value: 'drafts', label: MK.mine.tabs.drafts(counts.drafts) },
              { value: 'paused', label: MK.mine.tabs.paused(counts.paused) },
            ]}
            value={[tab]}
            onChange={(next) => dispatch({ type: 'market/supplierTab', tab: (next[next.length - 1] ?? 'all') as typeof tab })}
            label={MK.mine.tabsLabel}
          />
        </div>

        {/* القائمة: صفوف OrderRow — تشريح هـ.4: غلاف 64، وعنوان بسطرين،
            وسطر واحد تحته (إشارة وقت الحالة « · » المشاهدات)، وشارة
            الحالة في نهاية الصف. الأفعال السريعة و«خيارات أخرى» من صفحة
            الإعلان نفسها (M-09: شريط المورد و⋮). */}
        {rows.length === 0 ? (
          <p className="sim-market-tabempty">{search ? MK.mine.noMatch(search) : (MK.mine.tabsEmpty[tab] ?? '')}</p>
        ) : (
          <Surface>
            <div className="sim-rows">
              {rows.map((l) => {
                const meta = LISTING_STATUS_META[l.status];
                return (
                  <OrderRow
                    key={l.id}
                    label={l.title}
                    labelLines={2}
                    statusAtEnd
                    caption={rowLine(l)}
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
        )}
      </div>
      {/* لا ActionBar في شاشة التبويب (L3/القرار 50): فعل الإضافة في
          صف الأفعال أعلاه يلي الملخص. */}
    </div>
  );
}
