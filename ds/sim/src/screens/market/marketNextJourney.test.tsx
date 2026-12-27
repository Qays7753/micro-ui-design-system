/**
 * marketNextJourney.test.tsx — الرحلة خلف المفتاح (السوق 2.0،
 * MICRO-MARKET-2.0): المفتاح يُفتح داخل هذا الملف وحده (vi.mock) —
 * لا أثر له على main؛ من الرئيسية إلى قسم، ثم فلتر «المدينة» يغيّر
 * النتائج، ثم «امسح الكل» يعيدها، ثم الرجوع يعيد الرئيسية إلى موضعها
 * نفسه (ت9 — شرط الرحلة).
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { App } from '../../App';
import type * as featureFlagsModule from '../../state/featureFlags';
import { SimProvider } from '../../state/store';

// البقية من الأصل (importOriginal): كل مفتاح جديد (MONEY_NEXT_READY،
// PANEL_NEXT_READY، …) يأتي بقيمته الحقيقية false فلا ينكسر الاختبار
// مع كل مفتاح يضيفه وكيل آخر — المقلوب هنا وحده MARKET_NEXT_READY.
vi.mock('../../state/featureFlags', async (importOriginal) => ({
  ...(await importOriginal<typeof featureFlagsModule>()),
  MARKET_NEXT_READY: true,
}));

afterEach(cleanup);

async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1, pointerType: 'touch' });
  fireEvent.pointerUp(target, { pointerId: 1, pointerType: 'touch' });
  // بلاطات QuickActions تحمل التفعيل في click الأصلي (usePress للطلاء
  // وحده) كما tabbar21 — وبقية usePress بلا onClick فلا ازدواج.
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

async function openMarketTab() {
  await press(screen.getByText('Zman Greens'));
  await press(screen.getAllByRole('tab').find((b) => b.textContent === 'السوق')!);
}

describe('الرحلة خلف المفتاح: رئيسية → قسم → فلتر → إلغاء → الموضع نفسه', () => {
  test('من الرئيسية إلى قسم، وفلتر المدينة يغيّر النتائج، وإلغاؤه يعيدها، والرجوع يعيد الموضع', async () => {
    renderApp();
    await openMarketTab();

    /* الرئيسية القادمة: صف السوق والأقسام الثمانية المرسومة والشريط. */
    expect(document.querySelector('[data-sim-screen-body="marketNext-home"]')).not.toBeNull();
    expect(document.querySelector('.sim-next-toolrow')).not.toBeNull();
    const homeGrid = document.querySelector('.mds-quick-actions-grid--art-home');
    expect(homeGrid).not.toBeNull();
    expect(homeGrid!.querySelectorAll('.mds-quick-actions-tile--art')).toHaveLength(8);

    /* المستخدم ينزل على الرئيسية ثم يدخل قسماً (§1.4: المربع كله زر). */
    document.documentElement.scrollTop = 0;
    act(() => {
      document.documentElement.scrollTop = 240;
    });
    await press(screen.getByRole('button', { name: 'التغليف' }));

    /* القسم: اسمه المختصر عنوانه «التغليف» (أمر المطابقة 26/12 — 1-words)
     * وصف الخلايا الأربع (§2.1). */
    expect(document.querySelector('[data-sim-screen-body="marketNext-section"]')).not.toBeNull();
    expect(screen.queryByText('التغليف والتعبئة')).toBeNull();
    expect(document.querySelector('.sim-next-topbar__title')?.textContent).toBe('التغليف');
    const cells = document.querySelector('[data-market-next-filters]');
    expect(cells).not.toBeNull();
    expect(screen.getByRole('button', { name: /الفرع/ })).toBeTruthy();
    expect(screen.getByRole('button', { name: /المدينة/ })).toBeTruthy();
    expect(screen.getByRole('button', { name: /يوصّل إلى/ })).toBeTruthy();
    expect(screen.getByRole('button', { name: /الفلاتر/ })).toBeTruthy();

    /* سطر النتيجة قبل الفلتر (§2.4): العدد بصيغته الملفوظة. */
    const countLine = () => document.querySelector('.sim-result-line__count')?.textContent ?? '';
    const before = countLine();
    expect(before).toMatch(/إعلان/);

    /* الفلتر يغيّر النتائج: قائمة «المدينة» (اختيار واحد — §2.3) ثم
     * «عمان»؛ الإعلانات المتبقية داخل عمان وحدها فالعدد يتغير. */
    await press(screen.getByRole('button', { name: /المدينة/ }));
    /* خيارات القائمة عناصر role=option بusePress (عقد المكوّن نفسه). */
    const option = screen.getByRole('option', { name: 'عمان' });
    await press(option);
    const after = countLine();
    expect(after).toMatch(/إعلان/);
    expect(after).not.toBe(before);

    /* «امسح الكل» (§2.4): يظهر مع الفلتر ويُعيدها. */
    const clearAll = screen.getByRole('button', { name: 'امسح الكل' });
    expect(clearAll).toBeTruthy();
    await press(clearAll);
    expect(countLine()).toBe(before);

    /* الرجوع: الرئيسية إلى موضعها نفسه (ت9 — شرط الرحلة). */
    await press(screen.getByRole('button', { name: 'رجوع' }));
    expect(document.querySelector('[data-sim-screen-body="marketNext-home"]')).not.toBeNull();
    expect(document.documentElement.scrollTop).toBe(240);
  });

  test('«كل الأقسام»: خمسة عشر ثم خمسة، ثلاثة في الصف (§1.4)', async () => {
    renderApp();
    await openMarketTab();
    await press(screen.getByRole('button', { name: 'كل الأقسام' }));
    expect(document.querySelector('[data-sim-screen-body="marketNext-allSections"]')).not.toBeNull();
    expect(screen.getByText('مواد ومعدات')).toBeTruthy();
    expect(screen.getByText('خدمات وغيرها')).toBeTruthy();
    const catalog = document.querySelectorAll('.mds-quick-actions-grid--art-catalog');
    expect(catalog).toHaveLength(2);
    const tiles = document.querySelectorAll('.mds-quick-actions-grid--art-catalog .mds-quick-actions-tile--art');
    expect(tiles).toHaveLength(20);
    /* 3 في الصف دائماً (§1.4) — قالب الأعمدة الثابت في الشبكتين. */
    const tracks = document.querySelectorAll('.mds-quick-actions-grid--art-catalog .mds-quick-actions-grid-track');
    tracks.forEach((t) => expect((t as HTMLElement).style.gridTemplateColumns).toContain('repeat(3'));
  });

  test('«الفلاتر» تفتح شاشة كل الفلاتر (§2.3) والمفاتيح الأربعة أسطر تفتيش', async () => {
    renderApp();
    await openMarketTab();
    await press(screen.getByRole('button', { name: 'التغليف' }));
    await press(screen.getByRole('button', { name: /الفلاتر/ }));
    expect(document.querySelector('[data-sim-screen-body="marketNext-filters"]')).not.toBeNull();
    expect(screen.getByText('يوصّل لمنطقتي')).toBeTruthy();
    expect(screen.getByText('موثّق فقط')).toBeTruthy();
    expect(screen.getByText('دفع آجل')).toBeTruthy();
    expect(screen.getByText('صنع في الأردن')).toBeTruthy();
    /* زر «اعرض N إعلانات» (S06) — العد بصيغة حية. */
    expect(screen.getByRole('button', { name: /اعرض \d+ إعلان/ })).toBeTruthy();
  });
});

describe('عيبان للمالك في SIM-PENDING: التبويب يعيد الرئيسية، والزائر يرى السوق الجديدة', () => {
  test('المالك: ضغط تبويب «السوق» داخل القسم يعيد رئيسية السوق الجديدة', async () => {
    renderApp();
    await openMarketTab();
    await press(screen.getByRole('button', { name: 'التغليف' }));
    expect(document.querySelector('[data-sim-screen-body="marketNext-section"]')).not.toBeNull();
    /* التبويب مختار داخل القسم (سلسلة الجولة محلية فالشاشة 'market') —
     * ضغطه كان يمرر فقط (عيب المالك) والآن يعيد الرئيسية. */
    await press(screen.getAllByRole('tab').find((b) => b.textContent === 'السوق')!);
    expect(document.querySelector('[data-sim-screen-body="marketNext-home"]')).not.toBeNull();
    expect(document.querySelector('[data-sim-screen-body="marketNext-section"]')).toBeNull();
    /* ورأس الشاشة الفرعية غادر (شريط الرئيسية عاد مع الرئيسية). */
    expect(document.querySelector('.sim-next-topbar')).toBeNull();
  });

  test('المالك: الضغط على التبويب في الرئيسية نفسها يعيدها إلى الأعلى (ر-17)', async () => {
    renderApp();
    await openMarketTab();
    act(() => {
      document.documentElement.scrollTop = 300;
    });
    await press(screen.getAllByRole('tab').find((b) => b.textContent === 'السوق')!);
    expect(document.querySelector('[data-sim-screen-body="marketNext-home"]')).not.toBeNull();
    expect(document.documentElement.scrollTop).toBe(0);
  });

  test('المورد: ضغط تبويب «السوق» داخل القسم يعيد الرئيسية (شريط المورد — قرار 50)', async () => {
    renderApp();
    await press(screen.getByText('مخبز الأصيل للجملة'));
    /* المورد يفتح على السوق (قرار 50) — والجولة الجديدة خلف المفتاح. */
    expect(document.querySelector('[data-sim-screen-body="marketNext-home"]')).not.toBeNull();
    await press(screen.getByRole('button', { name: 'التغليف' }));
    expect(document.querySelector('[data-sim-screen-body="marketNext-section"]')).not.toBeNull();
    await press(screen.getAllByRole('tab').find((b) => b.textContent === 'السوق')!);
    expect(document.querySelector('[data-sim-screen-body="marketNext-home"]')).not.toBeNull();
    expect(document.querySelector('[data-sim-screen-body="marketNext-section"]')).toBeNull();
  });

  test('الزائر: يرى رئيسية السوق الجديدة (هيكله وبحث القرار 40) ويدخل قسماً برأس بلا «اسأل» ثم يرجع', async () => {
    renderApp();
    await press(screen.getByText('بلا حساب'));
    /* هيكل الزائر بلا شريط تبويبات (القرار 40) — والجولة الجديدة داخله. */
    expect(document.querySelector('.mds-guest-shell')).toBeTruthy();
    expect(screen.queryByRole('tablist')).toBeNull();
    expect(document.querySelector('[data-sim-screen-body="marketNext-home"]')).not.toBeNull();
    expect(document.querySelector('.sim-next-toolrow')).not.toBeNull();
    /* بحث المحتوى أول الجسم (القرار 40 كما الرئيسية القائمة). */
    expect(screen.getByPlaceholderText('ابحث في السوق')).toBeTruthy();
    /* يدخل قسماً: شاشة فرعية برأسها — وبلا «اسأل» (البند 127: شريط
     * الزائر الفرعي بلا اسأل ولا إشعارات). */
    await press(screen.getByRole('button', { name: 'التغليف' }));
    expect(document.querySelector('[data-sim-screen-body="marketNext-section"]')).not.toBeNull();
    expect(screen.queryByRole('button', { name: 'اسأل مايكرو' })).toBeNull();
    /* الرجوع يعيد رئيسية الزائر. */
    await press(screen.getByRole('button', { name: 'رجوع' }));
    expect(document.querySelector('[data-sim-screen-body="marketNext-home"]')).not.toBeNull();
    expect(document.querySelector('[data-sim-screen-body="marketNext-section"]')).toBeNull();
  });

  test('الزائر بلا حساب: صف السوق بلا «إعلاناتي» وبلا عدده، و«+» و«المحفوظة» يقودانه إلى ورقة الدخول (بلاغ المالك 26/12)', async () => {
    renderApp();
    await press(screen.getByText('بلا حساب'));
    expect(document.querySelector('[data-sim-screen-body="marketNext-home"]')).not.toBeNull();
    expect(document.querySelector('.sim-next-toolrow')).not.toBeNull();
    /* زر «إعلاناتي» وشارة عدده محذوفان للزائر — ليست له إعلانات،
     * والشارة كانت تعرض «4» إعلانات الأصيل عليه بلا حساب. */
    expect(screen.queryByRole('button', { name: /إعلاناتي/ })).toBeNull();
    expect(document.querySelector('.sim-next-toolrow__count')).toBeNull();
    /* «+» يقوده إلى ورقة الدخول بعنوان فعله (M-12) — العنوان في
     * جسم الورقة (عنوان الورقة نفسه يكرره فنقيد الاستعلام به). */
    const loginTitle = () => document.querySelector('.sim-login-sheet__title')?.textContent ?? '';
    await press(screen.getByRole('button', { name: 'أضف إعلاناً' }));
    expect(loginTitle()).toBe('سجّل دخولك لتضيف إعلاناً');
    await press(screen.getByRole('button', { name: 'أغلق' }));
    /* «المحفوظة» كذلك — ورقة الدخول بعنوان المحفوظة. */
    await press(screen.getByRole('button', { name: 'المحفوظة' }));
    expect(loginTitle()).toBe('سجّل دخولك لترى المحفوظة');
  });
});
