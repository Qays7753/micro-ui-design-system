/**
 * Test setup: React Testing Library cleanup between tests (vitest runs with
 * globals off, so RTL's auto-cleanup hook is not registered automatically),
 * and the jsdom matchMedia polyfill (the splash reads prefers-reduced-motion).
 *
 * تمرير jsdom (البند 132): jsdom لا ينفذ التمرير أصلاً (قصور موثق فيه —
 * window.scrollTo وElement.prototype.scrollTo/scrollIntoView غير معرّفة)،
 * بينما شاشات المحاكاة تستدعيها كما يفعل أي متصفح حقيقي. الخيار الأصدق
 * هنا polyfill في بيئة الاختبار وحدها لا اللمس الدفاعي في كود الشاشات:
 * كود الشاشات صحيح لمتصفح حقيقي (والتمرير موجود فيه دائماً)، و«?.scrollTo?.()»
 * في الإنتاج يخفي أخطاء التسمية الحقيقية ويشوّش قصد الكود في عشرة مواضع
 * وأكثر، بينما العدم هنا نقص البيئة لا نقص الشاشة — فنوفر العقد الذي
 * يوفره المتصفح (دالة موجودة تفعل التمرير) في الاختبارات وحدها.
 */
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';
// نصوص المكتبة المستبدَلة من المضيف (3ج.1) — الاختبارات ترى ما يراه
// التطبيق عند إقلاعه: main.tsx يستورد hostTexts نفسه قبل أول رسم.
import './hostTexts';

afterEach(() => {
  cleanup();
});

if (typeof window !== 'undefined' && typeof window.matchMedia !== 'function') {
  window.matchMedia = (query: string) =>
    ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }) as MediaQueryList;
}

// عقد التمرير الذي يوفره المتصفح وينقص jsdom — بلا سلوك (الاختبارات لا
// تقيس التمرير؛ من يقيسه أداة 13 وtouch_audit على المتصفحين الحقيقيين).
if (typeof window !== 'undefined' && typeof Element !== 'undefined') {
  if (typeof (Element.prototype as { scrollTo?: unknown }).scrollTo !== 'function') {
    Element.prototype.scrollTo = () => {};
  }
  if (typeof (Element.prototype as { scrollIntoView?: unknown }).scrollIntoView !== 'function') {
    Element.prototype.scrollIntoView = () => {};
  }
  if (typeof window.scrollTo !== 'function') {
    window.scrollTo = () => {};
  }
}
