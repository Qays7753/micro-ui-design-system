/**
 * قرار 21 (سوق v1 — الجزء 5 وسلوك TabBar): شريط التبويبات في تصفح السوق.
 * 1. ظاهر في M-01 وM-02 وM-03 وM-04 وM-11، مع مساحة فوقه في آخر المحتوى
 *    (data-sim-tabbar-live تحجز الارتفاع الفعلي في نهاية الجسم).
 * 2. مخفي في M-09 وS-01 والمحرر والبحث — ولا شريطان سفليان معاً أبداً
 *    (الأوراق فوق الشريط بطبقتها 40 فوق 20).
 * 3. تبويب السوق من داخل السوق يعيد إلى M-01 (وفي M-01: تمرير إلى
 *    الأعلى)، ومن تبويب آخر يعيد آخر شاشة سوق كما تُركت بفلاترها
 *    وترتيبها — والفلاتر تُمسح عند العودة إلى M-01 فقط.
 *
 * قراءة الحالة: App يحمل SimProvider خاصاً فلا يُقرأ المخزن من خارج —
 * الشاشة من DOM ([data-sim-screen-body]) وشريحة السوق من التخزين على
 * الجهاز (قرار المالك 2: كل تغيير يُحفظ — وui عابرة لا تُحفظ).
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { App } from '../../App';
import { SimProvider } from '../../state/store';
import { DATA_VERSION } from '../../state/storage';
import type { MarketState } from '../../state/types';

afterEach(cleanup);
// حالة السوق تُحفظ على الجهاز (قرار المالك 2) — كل اختبار يبدأ من البذرة.
beforeEach(() => window.localStorage.clear());

async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1, pointerType: 'touch' });
  fireEvent.pointerUp(target, { pointerId: 1, pointerType: 'touch' });
  // بلاطات QuickActions تحمل التفعيل في click الأصلي (usePress للطلاء
  // وحده) — وبقية usePress بلا onClick فلا ازدواج.
  fireEvent.click(target);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
}

function renderApp() {
  return render(
    <SimProvider>
      <App />
    </SimProvider>,
  );
}

/** الشاشة الحالية من DOM. */
const at = () => document.querySelector('[data-sim-screen-body]')?.getAttribute('data-sim-screen-body') ?? null;
/** شريحة السوق من التخزين على الجهاز (تُحفظ مع كل تغيير). */
function market(): MarketState | null {
  const raw = window.localStorage.getItem(`micro-sim:v${DATA_VERSION}`);
  if (!raw) return null;
  return (JSON.parse(raw) as { state?: { market?: MarketState } }).state?.market ?? null;
}

/** الشريط السفلي مركّب؟ */
const barOn = () => document.querySelector('[data-sim-tabbar]') != null;
/** مساحة الشريط محجوزة في نهاية الجسم؟ (م2-ب — الحجز بالارتفاع الفعلي) */
const barLive = () => document.querySelector('.sim-app--shell[data-sim-tabbar-live]') != null;

async function enterSupplier() {
  renderApp();
  await press(screen.getByText('مخبز الأصيل للجملة'));
  expect(at()).toBe('market');
}

async function enterOwner() {
  renderApp();
  await press(screen.getByText('ورشة الياسمين للخياطة'));
  await press(screen.getByRole('tab', { name: 'السوق' }));
  expect(at()).toBe('market');
}

function bodyButton(label: string): Element {
  const b = [...document.querySelectorAll('.sim-screen__body button')].find(
    (x) => (x.textContent ?? '') === label,
  );
  expect(b, `زر «${label}» في جسم الشاشة`).toBeTruthy();
  return b!;
}

describe('قرار 21 — الشريط السفلي في تصفح السوق', () => {
  test('المورد: ظاهر في M-01 وM-02 وM-03 وM-04 وM-11 مع مساحته المحجوزة', async () => {
    await enterSupplier();
    // M-01: الشريط ظاهر ومساحته محجوزة.
    expect(barOn()).toBe(true);
    expect(barLive()).toBe(true);
    // M-02 «كل الأقسام».
    await press(bodyButton('كل الأقسام'));
    expect(at()).toBe('marketAllCats');
    expect(barOn()).toBe(true);
    expect(barLive()).toBe(true);
    await press(screen.getByRole('button', { name: 'رجوع إلى السوق' }));
    // M-03 بلاطة قسم «التغليف».
    await press(bodyButton('التغليف'));
    expect(at()).toBe('marketCategory');
    expect(barOn()).toBe(true);
    expect(barLive()).toBe(true);
    await press(screen.getByRole('button', { name: 'رجوع إلى السوق' }));
    // M-04 من فلتر «موثّق» السريع.
    await press(bodyButton('موثّق'));
    expect(at()).toBe('marketResults');
    expect(barOn()).toBe(true);
    expect(barLive()).toBe(true);
    await press(screen.getByRole('button', { name: 'رجوع إلى السوق' }));
    // M-11 المحفوظة.
    await press(bodyButton('المحفوظة'));
    expect(at()).toBe('savedListings');
    expect(barOn()).toBe(true);
    expect(barLive()).toBe(true);
  });

  test('المورد: مخفي في S-01 وM-09 والمحرر — والرجوع من S-01 حيّ', async () => {
    await enterSupplier();
    // S-01 «إعلاناتي» من التبويب (الشريط ظاهر في market فالضغط ممكن).
    await press(screen.getByRole('tab', { name: /إعلاناتي/ }));
    expect(at()).toBe('myListings');
    expect(barOn()).toBe(false);
    // لا انحصار: سهم الرجوع حيّ (S-01 فرعية برأسها لا بشريط).
    await press(screen.getByRole('button', { name: 'رجوع إلى السوق' }));
    expect(at()).toBe('market');
    // M-09 تفاصيل الإعلان: شريط التواصل مكانه فلا TabBar.
    await press(document.querySelector('.sim-market-grid2 .mds-listing-card') as Element);
    expect(at()).toBe('marketListing');
    expect(barOn()).toBe(false);
    await press(screen.getByRole('button', { name: 'رجوع إلى السوق' }));
    // S-05 المحرر: عمق بشريطه فلا TabBar.
    await press(screen.getByRole('tab', { name: /إعلاناتي/ }));
    await press(screen.getByRole('button', { name: 'أضف إعلاناً' }));
    expect(at()).toBe('listingEditor');
    expect(barOn()).toBe(false);
  });

  test('المالك: ظاهر في شاشات تصفح السوق وتبويب «السوق» مختار فيها', async () => {
    await enterOwner();
    await press(bodyButton('كل الأقسام'));
    expect(at()).toBe('marketAllCats');
    expect(barOn()).toBe(true);
    const marketTab = screen.getByRole('tab', { name: 'السوق' });
    expect(marketTab.getAttribute('aria-selected')).toBe('true');
  });

  test('البحث الموسّع (K1.3) يخفي الشريط وطيّه يعيده', async () => {
    await enterOwner();
    expect(barOn()).toBe(true);
    // فتح المربع: المربع يتمدد فوق الشاشة فلا شريط تحته.
    await press(document.querySelector('.mds-context-bar-box--search') as Element);
    expect(barOn()).toBe(false);
    // طي الحقل («إلغاء»): الشريط يعود — بعد مسار الإغلاق (K1.4 ينتظر
    // motion.exit للانتقال ثم يطلق onCancel عند انتهائه).
    await press(document.querySelector('.mds-context-bar-cancel') as Element);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 700));
    });
    expect(barOn()).toBe(true);
  });

  test('تبويب السوق من داخل السوق (M-03) يعود إلى M-01 ويمسح الفلاتر', async () => {
    await enterSupplier();
    await press(bodyButton('التغليف'));
    expect(at()).toBe('marketCategory');
    expect(market()!.filters.category).not.toBeNull();
    await press(screen.getByRole('tab', { name: 'السوق' }));
    expect(at()).toBe('market');
    // الفلاتر تُمسح عند العودة إلى M-01 — القسم أيضاً (تصفير تام).
    expect(market()!.filters.category).toBeNull();
    expect(market()!.filters.verifiedOnly).toBe(false);
  });

  test('تبويب السوق في M-01 نفسه يبقى في M-01', async () => {
    await enterSupplier();
    await press(screen.getByRole('tab', { name: 'السوق' }));
    expect(at()).toBe('market');
  });

  test('المالك: الرجوع من تبويب آخر يستأنف آخر شاشة سوق بفلاترها وترتيبها', async () => {
    await enterOwner();
    await press(bodyButton('التغليف'));
    expect(at()).toBe('marketCategory');
    const sortBefore = market()!.filters.sort;
    // تبويب آخر ثم العودة إلى السوق: آخر شاشة سوق كما تُركت.
    await press(screen.getByRole('tab', { name: 'المالية' }));
    expect(at()).toBe('finance');
    await press(screen.getByRole('tab', { name: 'السوق' }));
    expect(at()).toBe('marketCategory');
    // بفلاترها: القسم باقٍ لم يُمسح (المسح عند العودة إلى M-01 وحدها).
    expect(market()!.filters.category).not.toBeNull();
    // وترتيبها: الترتيب كما كان.
    expect(market()!.filters.sort).toBe(sortBefore);
  });

  test('الرجوع إلى M-01 بزره يحدّث آخر شاشة سوق (لا يعود إلى مهجورة)', async () => {
    await enterOwner();
    await press(bodyButton('التغليف'));
    expect(at()).toBe('marketCategory');
    await press(screen.getByRole('button', { name: 'رجوع إلى السوق' }));
    expect(at()).toBe('market');
    await press(screen.getByRole('tab', { name: 'المالية' }));
    await press(screen.getByRole('tab', { name: 'السوق' }));
    // آخر شاشة سوق الآن M-01 نفسها (بالرجوع)، لا M-03 المهجورة.
    expect(at()).toBe('market');
  });
});
