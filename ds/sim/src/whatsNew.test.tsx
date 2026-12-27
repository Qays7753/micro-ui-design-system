/**
 * whatsNew.test.tsx — اختبارات سجلّ «ما الجديد» (جولة 0.3.19).
 *
 * 1. القاعدة الدائمة (قرار المالك): كل نسخة منشورة لها سجلّ هنا قبل
 *    النشر — الاختبار يفشل إن رُفع رقم النسخة في version.ts بلا سجلّ،
 *    فلا يُنسى أبدًا.
 * 2. سلامة السجلّ: الأحدث أولًا، ولكل سجلّ فقراته، و«جرّبه هنا» ببياناتها.
 * 3. حرس اللغة: عربية بسيطة لغير المبرمج — بلا كلمات لاتينية (إلا «Ask»
 *    الاسم الذي يعرفه المالك) وبلا معرّفات تقنية (ح32، ت6، §، P-12…).
 * 4. السلوك على شاشة الأدوار: الزر وعلامة «جديد» المحفوظة على الجهاز،
 *    وفتح الصفحة يطفئ العلامة.
 */
import { cleanup, fireEvent, render, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { App } from './App';
import { SIM_VERSION } from './version';
import { WHATS_NEW, latestWhatsNewVersion, readSeenWhatsNewVersion } from './whatsNew';

const SEEN_KEY = 'micro-sim:whatsnew-seen';

/** «0.3.19» → [0, 3, 19] للمقارنة. */
function versionParts(version: string): number[] {
  return version.split('.').map((p) => Number.parseInt(p, 10));
}

function entryTexts(entry: (typeof WHATS_NEW)[number]): string[] {
  return [
    ...entry.added,
    ...entry.fixed,
    ...(entry.incomplete ?? []),
    ...entry.tryHere.map((w) => `${w.role} ${w.screen} ${w.button}`),
  ];
}

describe('سجلّ «ما الجديد» — البيانات', () => {
  afterEach(() => {
    window.localStorage.clear();
    cleanup();
  });

  it('القاعدة الدائمة: رقم النسخة الحالي له سجلّ في whatsNew.ts — يفشل إن رُفعت النسخة بلا سجلّ قبل النشر', () => {
    const current = SIM_VERSION.split('·')[0].trim();
    const entry = WHATS_NEW.find((e) => e.version === current);
    expect(entry, `النسخة ${current} (من «${SIM_VERSION}») بلا سجلّ في whatsNew.ts — أضِف سجلّها قبل أي نشر`).toBeTruthy();
    expect(entry!.added.length).toBeGreaterThan(0);
    expect(entry!.tryHere.length).toBeGreaterThan(0);
  });

  it('السجلّ الأحدث أولًا، وكل سجلّ بفقراته و«جرّبه هنا» بدوره وشاشته وزره', () => {
    expect(WHATS_NEW.length).toBeGreaterThan(0);
    for (let i = 1; i < WHATS_NEW.length; i++) {
      const prev = versionParts(WHATS_NEW[i - 1].version);
      const cur = versionParts(WHATS_NEW[i].version);
      const greater = prev.some((p, j) => p > (cur[j] ?? 0)) ||
        (prev.every((p, j) => p === (cur[j] ?? 0)) && prev.length >= cur.length);
      expect(greater, `ترتيب السجلّ: «${WHATS_NEW[i - 1].version}» يجب أن يسبق «${WHATS_NEW[i].version}» — الأحدث أولًا`).toBe(true);
    }
    for (const entry of WHATS_NEW) {
      expect(entry.version).toMatch(/^\d+\.\d+\.\d+$/);
      expect(entry.date).toMatch(/^\d{2}\/\d{2}\/\d{4}$/);
      expect(entry.added.length, `«ما الجديد» فارغ في ${entry.version}`).toBeGreaterThan(0);
      expect(entry.tryHere.length, `«جرّبه هنا» فارغ في ${entry.version}`).toBeGreaterThan(0);
      for (const where of entry.tryHere) {
        expect(where.role.trim().length).toBeGreaterThan(0);
        expect(where.screen.trim().length).toBeGreaterThan(0);
        expect(where.button.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('أول سجلّ هو 0.3.18 بما جمعه (تركيب المكوّنات وما سبقها مباشرة) — لا سجلّات أقدم', () => {
    expect(latestWhatsNewVersion()).toBe(WHATS_NEW[0].version);
    expect(WHATS_NEW[WHATS_NEW.length - 1].version).toBe('0.3.18');
    const eighteen = WHATS_NEW.find((e) => e.version === '0.3.18')!;
    const all = entryTexts(eighteen).join(' ');
    // ما سبق 0.3.18 مباشرة مضمّن في سجلّها بشهادة نصّه البسيط.
    expect(all).toContain('الشعار العربي');
    expect(all).toContain('حركة الدعوة');
    expect(all).toContain('وضع التقييم');
    // ملاحظات المالك الأربع.
    expect(all).toContain('القائمة والتقويم');
    expect(all).toContain('د د');
    expect(all).toContain('الحرف الملتصق');
    expect(all).toContain('الأزرار السريعة');
  });

  it('حرس اللغة: عربية بسيطة لغير المبرمج — لا كلمات لاتينية (إلا «Ask») ولا معرّفات تقنية في أي سجلّ', () => {
    // الاسم الوحيد الذي يعرفه المالك ويستعمله هو Ask.
    const allowedLatin = new Set(['Ask']);
    const latinWord = /[A-Za-z][A-Za-z'’-]*/g;
    const techRefs = /[أأبتثجحخدذرزسشصضطظعغفقكلمننهوي]\d|§|P-\d|SA7|MA\d|MB\d|ح\d/;
    for (const entry of WHATS_NEW) {
      for (const text of entryTexts(entry)) {
        const latin = text.match(latinWord) ?? [];
        for (const word of latin) {
          expect(allowedLatin.has(word), `كلمة تقنية «${word}» في سجلّ ${entry.version}: «${text}» — السجلّ لغير المبرمج`).toBe(true);
        }
        expect(techRefs.test(text), `معرّف تقني في سجلّ ${entry.version}: «${text}»`).toBe(false);
      }
    }
  });
});

describe('زر «ما الجديد» على شاشة الأدوار', () => {
  afterEach(() => {
    window.localStorage.clear();
    cleanup();
  });

  async function atRoleScreen() {
    render(<App />);
    await waitFor(
      () => expect(document.querySelector('[data-sim-role-screen]')).toBeTruthy(),
      { timeout: 2500 },
    );
  }

  it('الزر تحت قائمة الأدوار، وعليه علامة «جديد» حين وصل تحديث لم يُفتح بعد', async () => {
    await atRoleScreen();
    const zone = document.querySelector('[data-sim-whatsnew-open]')!;
    const button = zone.querySelector('button')!;
    expect(button.textContent).toContain('ما الجديد');
    // لا سجلّ مقروء على هذا الجهاز بعد — العلامة ظاهرة.
    expect(zone.querySelector('.sim-whatsnew__badge')?.textContent).toBe('جديد');
    expect(readSeenWhatsNewVersion()).toBeNull();
  });

  it('الضغط يفتح صفحة السجلّ: الأحدث أولًا بفقراتها، والفتح يحفظ على الجهاز فيطفئ العلامة عند العودة', async () => {
    await atRoleScreen();
    const zone = document.querySelector('[data-sim-whatsnew-open]')!;
    // usePress يستمع لأحداث المؤشر — ضغطة حقيقية بلا غلاف act (نمط اختبار
    //  المكتبة نفسه: pointerDown ثم pointerUp).
    fireEvent.pointerDown(zone.querySelector('button')!, { pointerId: 1 });
    fireEvent.pointerUp(zone.querySelector('button')!, { pointerId: 1 });
    // الورقة فُتحت ومحتواها من whatsNew.ts: النسختان بترتيبهما وفقرات السجلّ.
    const sheet = await waitFor(() => {
      const el = document.querySelector('[data-sim-whatsnew]');
      expect(el).toBeTruthy();
      return el!;
    });
    const versions = [...sheet!.querySelectorAll('[data-sim-whatsnew-entry]')].map(
      (el) => el.getAttribute('data-sim-whatsnew-entry'),
    );
    expect(versions[0]).toBe(WHATS_NEW[0].version);
    expect(versions[1]).toBe(WHATS_NEW[1].version);
    expect(sheet!.textContent).toContain('ما الجديد');
    expect(sheet!.textContent).toContain('ما أُصلح');
    expect(sheet!.textContent).toContain('ما لم يكتمل بعد');
    expect(sheet!.textContent).toContain('جرّبه هنا');
    // الفتح سجّل آخر نسخة على الجهاز.
    expect(window.localStorage.getItem(SEEN_KEY)).toBe(latestWhatsNewVersion());
    // العودة: لا علامة «جديد» من جديد.
    fireEvent.keyDown(window, { key: 'Escape' });
    const panel = document.querySelector('.mds-sheet-panel')!;
    panel.dispatchEvent(new TransitionEvent('transitionend', { propertyName: 'transform', bubbles: true }));
    await waitFor(() => expect(document.querySelector('[data-sim-whatsnew]')).toBeNull());
    // ونسخة أخرى من الشاشة تعرف أن المالك فتح آخر تحديث.
    cleanup();
    window.localStorage.setItem(SEEN_KEY, latestWhatsNewVersion());
    await atRoleScreen();
    expect(document.querySelector('[data-sim-whatsnew-open] .sim-whatsnew__badge')).toBeNull();
    // وسجلّ أقدم لا يطفئها: علامة جديدة عند تحديث لم يُفتح.
    window.localStorage.setItem(SEEN_KEY, '0.3.0');
    cleanup();
    await atRoleScreen();
    expect(document.querySelector('[data-sim-whatsnew-open] .sim-whatsnew__badge')?.textContent).toBe('جديد');
  });
});
