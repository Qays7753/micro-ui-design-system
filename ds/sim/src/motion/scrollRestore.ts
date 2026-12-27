/**
 * motion/scrollRestore.ts — ت9 «استعادة الموضع» (الملحق قسم 9، دليل التطبيق
 * المضيف): scrollTop وحالة الشاشة في الذاكرة لكل شاشة — وحدة جلسة، لا تخزين
 * على الجهاز — ويُعاد في useLayoutEffect **قبل أول رسم** بـ`appear=false`
 * (الاستعادة صامتة: لا دخول يُعاد تشغيله بسببه).
 *
 * حالة الشاشة نفسها (أي شاشة كنت عليها) يملكها مخزن المحاكاة في الذاكرة
 * أصلاً (ui.screen خارج التخزين — state/storage.ts يسقط ui) — فهذا الملف
 * يكمل النصف الآخر: الموضع.
 *
 * حاوي التمرير في المحاكاة واحد للشاشة (ت7): النافذة نفسها
 * (`document.scrollingElement`) — والصندوق الديموقي في المختبر يستعمل
 * مسار العنصر (`element`) لتجربة الأداة نفسها على حاوي محلي.
 */

import { useLayoutEffect, useRef } from 'react';

/** الذاكرة: آخر موضع لكل مفتاح شاشة (وحدة الجلسة — تُمسح مع التحديث). */
const memory = new Map<string, number>();

/** الموضع المحفوظ لمفتاح شاشة (للاختبارات والفحص). */
export function scrollPositionOf(key: string): number | undefined {
  return memory.get(key);
}

/** ر-17: الضغط على التبويب النشط يعيد إلى الأعلى — والموضع المحفوظ
 *  للشاشة نفسها يُصفَّر حتى لا تعود بالموضع القديم عند العودة لاحقًا. */
export function scrollToTopOf(key: string): void {
  memory.set(key, 0);
  const el = (document.scrollingElement as HTMLElement | null) ?? document.documentElement;
  if (el) el.scrollTop = 0;
}

function scroller(el?: HTMLElement | null): HTMLElement | null {
  if (el) return el;
  return (document.scrollingElement as HTMLElement | null) ?? document.documentElement;
}

/**
 * ت9 — يحفظ موضع الشاشة عند مغادرتها ويعيده قبل أول رسم عند عودتها.
 * `element` يوجّه الأداة إلى حاوي محلي (المختبر)؛ بلا عنصر يُستعمل التمرير
 * على النافذة كما في الشاشات الحقيقية.
 * `resetOnEnter` (عيب جولة التصليح 4): الوجهة الجديدة تبدأ من الأعلى —
 * الدخول الأمامي (ح08) لا يستعيد موضعًا محفوظًا مهما كان.
 * `enabled=false` (عيب رصد المنسق 26/12، تفاصيل الإعلان): نسخة الشاشة
 * التي تُرسم داخل الطبقة الخارجة المثبّتة (useScreenPinned) لا تلمس
 * الذاكرة إطلاقاً — لا استعادة عند تركيبها ولا حفظ عند تفكيكها؛
 * إعادة تركيبها في نافذة الخروج كانت تستعيد/تُصفّر/تحفظ فوق ذاكرة
 * الشاشة الحية فتحرق موضع المستخدم (كان يُحفظ 0 بعد رجوعٍ يفترض
 * أن يعيد 200).
 *
 * أمر المالك 28/12 (الجزء 2 — §6 «ثم إلى الصفحة وموضعها»): حين يكون
 * العنصر صريحاً (شاشة داخل صفحة البحث — حاوي التمرير .mds-page-search-page
 * لا النافذة): مستمع التمرير يعلق عليه هو لا النافذة (حدث التمرير
 * لا يفورق إلى النافذة)، والتنظيف يقرأ العنصر الملتقط عند التركيب —
 * يُفصل مع الشاشة فتقرأ خصائصه صفراً فيرجع الحفظ إلى آخر موضع تتبعه
 * المستمع (last) كما في منطق القصّ نفسه.
 */
export function useScrollRestore(
  key: string,
  opts?: { element?: () => HTMLElement | null; resetOnEnter?: boolean; enabled?: boolean },
): void {
  // ت9 (إصلاح قصّ المغادرة): آخر موضع عاشه المستخدم على هذا المفتاح —
  // يُتتبع بحدث scroll طوال حياة الأثر نفسه. عند الانتقال إلى شاشة
  // أقصر من موضع المغادرة يقصّ المتصفح موضع النافذة فورًا عند التخطيط
  // (قبل أن يُنفَّذ أي cleanup)، فلو حُفظ out.scrollTop وحده لَحُفظ
  // الموضع المقصوص لا الموضع الذي كان عليه المستخدم (انكشف حين صارت
  // «الطلبات» أقصر من موضع «المالية» المحفوظ — قرار المالك 2026-12-08
  // حذف خط الساعات قصّر الشاشة). حدث القصّ نفسه يصل متأخرًا (بعد
  // الالتزام كله)، فالمرجع يحمل حينها الموضع الصادق قبل القصّ.
  const last = useRef<number | null>(null);

  useLayoutEffect(() => {
    if (opts?.enabled === false) return;
    const el = scroller(opts?.element?.());
    // عنصر صريح = حاوي تمرير محلي (صفحة البحث): التمرير يُسمع عليه هو،
    // لا على النافذة — وبلا عنصر النافذة كما في الشاشات الحقيقية.
    const explicit = opts?.element?.() ?? null;
    const listenOn: HTMLElement | Window = explicit ?? window;
    const saved = memory.get(key);
    // البند 68 (DIAGNOSIS-PHONE): إجراء اللمسة الافتراضي يركّز بعد الإزالة —
    // المتصفح يبدأ البحث التسلسلي من نقطة الضغط، والزر المضغوط غادر DOM
    // مع الانتقال، فيهبط التركيز على صفّ/بطاقة قريبة ويُسحب التمرير إليها
    // (القياس: 1700←810 و2311←2081 محركين). أي إطارين بعد الاستعادة
    // نُبطل السرقة: التركيز المسروق يُفرَّغ (إن كان داخل الشاشة — زر
    // التبويب الحي خارجها فيستقر فيه التركيز كما يجب، شاهد البند نفسه)،
    // والموضع يُعاد تثبيته على قيمة ت9 المستعادة. ت20 سليم: هذا يقع مرة
    // واحدة بعد انتقال الشاشة فقط، لا في القوائم والأوراق.
    const settle = (target: number) => {
      const raf2 = requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const cur = scroller(opts?.element?.());
          const active = document.activeElement;
          const screenEl = document.querySelector('[data-sim-screen]');
          if (active instanceof HTMLElement && active !== document.body
              && screenEl !== null && screenEl.contains(active)) {
            active.blur();
          }
          if (cur) cur.scrollTop = target;
        });
      });
      return raf2;
    };
    let raf = 0;
    if (el) {
      if (opts?.resetOnEnter) {
        // الوجهة الجديدة تبدأ من الأعلى: يُصفَّر المفتاح نفسه فلا يعود
        // إليه موضع قديم عند زيارة لاحقة بالدخول الأمامي.
        memory.set(key, 0);
        el.scrollTop = 0;
        last.current = 0;
        raf = settle(0);
      } else if (saved !== undefined) {
        // قبل أول رسم: الموضع يعاد فورًا — بلا حركة دخول مرتبطة (appear=false).
        el.scrollTop = saved;
        last.current = el.scrollTop;
        raf = settle(saved);
      } else {
        // ف-ح9: التبويب الذي يُفتح أول مرة يبدأ من صفر — لا يرث موضع
        // الشاشة السابقة من حاوي التمرير نفسه.
        el.scrollTop = 0;
        last.current = 0;
        raf = settle(0);
      }
    }
    const onScroll = () => {
      last.current = scroller(opts?.element?.())?.scrollTop ?? window.scrollY;
    };
    listenOn.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      // البند 68: إلغاء تثبيت ما بعد الاستعادة إن غادر المفتاح قبل إطاره
      // (انتقال أسرع من إطارين).
      if (raf) cancelAnimationFrame(raf);
      listenOn.removeEventListener('scroll', onScroll);
      // عند مغادرة المفتاح: آخر موضع يُحفظ في الذاكرة. الترتيب مضبوط:
      // تنظيف الأثر القديم يسبق تركيب الأثر الجديد في الالتزام نفسه،
      // فالقيمة المقروءة هنا ما زالت موضع الشاشة المغادَرة — إلا إن قصّها
      // المتصفح لتقصّر الشاشة الداخلة: عندها الموضع الحالي مساوٍ لحد
      // التمرير الأقصى والمرجع أكبر منه، فيُحفظ المرجع (الموضع الصادق).
      // (العنصر الصريح يُقرأ من الالتقاط التركيب لا بإعادة الاستعلام —
      // صاحبه فُصل مع الشاشة نفسها؛ صفره عند الفصل يرجع الحفظ إلى آخر
      // موضع تتبعه المستمع — نفس منطق القصّ.)
      const out = el;
      if (out) {
        const max = out.scrollHeight - out.clientHeight;
        const lastPos = last.current;
        const clamped = lastPos !== null && lastPos > out.scrollTop && out.scrollTop >= max - 1;
        memory.set(key, clamped && lastPos !== null ? lastPos : out.scrollTop);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, opts?.enabled]);
}
