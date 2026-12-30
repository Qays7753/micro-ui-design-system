/**
 * motion/startFlowBack.ts — رجوع النظام في رحلة الدخول (conf98 الجزء 2،
 * خلف START_FLOW_READY). سلسلة الرحلة حالة محلية في StartFlow.tsx خارج
 * المخزن، فجسر التاريخ (historyBridge) لا يراها — هذا الخطاف صاحب
 * مدخلاتها مكانها (نمط K1.3 نفسه: التطبيق يملك المدخل).
 *
 * أمر المنسق 27/12 (الجزء 1 بند 3): «رجوع الهاتف يساوي زر الرجوع في
 * الشاشة، خطوة بخطوة» — رجوع النظام من شاشة فيها زر رجوع يرى هدفَ
 * زرها نفسه (browser→welcome، createAccount→noAccount...)، ومن شاشة بلا
 * زر يرجع الخطوة التي جاء منها (cancelled→waiting). والتقدم في الرحلة
 * يدفع مدخلاً لكل شاشة، وزر الرجوع في الواجهة (setScreen مباشرة) يرى
 * الخطاف انتقاله فينزل مدخلاته من التاريخ معه — فلا فانتوم يبقى فوق
 * الرحلة بعد دخول التطبيق (الخروج من الرحلة ينظّف ما بقي دفعة واحدة).
 *
 * الربط في StartFlow.tsx سطر واحد: useStartFlowBack(screen, setScreen).
 *
 * `active` (جولة MICRO-R8، الوكيل الأول البند 3): صورة العرض
 * (StartShow.tsx — قرار المالك 1) تركّب الشاشة بصورة present وسلسلة
 * التاريخ فيها لصنف العرض وحده (startShowBack.ts) — فالخطاف هنا
 * مطفأ: لا مدخلات ولا صدى ولا تنظيف.
 */
import { useEffect, useRef } from 'react';

/** أهداف أزرار الرجوع في شاشات الرحلة (من StartFlow.tsx حرفياً):
 *  رجوع النظام يساوي زر رجوع الشاشة نفسها حيث وُجد الزر. J03 صار
 *  لوحاً فوق الشاشة الأولى (MICRO-R7 4/03) فرجوعه يغلق اللوح إلى
 *  welcome، وJ04 رجوعها إلى الشاشة الأولى (4/03 §3). */
const START_BACK: Partial<Record<string, string>> = {
  browser: 'welcome',
  roles: 'welcome',
  projectName: 'roles',
  noAccount: 'welcome',
  createAccount: 'welcome',
  driverStart: 'roles',
};

/** مدخل فوق جذر الرحلة: الشاشة، والشاشة التي جاءت منها (لرجوع النظام
 *  من شاشة بلا زر رجوع — «خطوة بخطوة»). */
interface FlowEntry {
  screen: string;
  from: string;
}

export function useStartFlowBack<T extends string>(
  screen: T,
  setScreen: (next: T) => void,
  active = true,
): void {
  // السلسلة فوق الجذر؛ الجذر أول شاشة رُؤيت (welcome عادة، وقد تكون
  // شاشة قياس ‎?start= — فالرجوع من الجذر يخرج من الصفحة كما كل جذر).
  const stackRef = useRef<FlowEntry[]>([]);
  const rootRef = useRef<string>(screen);
  const ignorePopRef = useRef(0);
  // انتقالات أطلقها الخطاف نفسه (رجوع النظام) لا يعاد معالجتها أثراً.
  const selfBackRef = useRef(0);

  useEffect(() => {
    const onPop = () => {
      if (ignorePopRef.current > 0) {
        ignorePopRef.current -= 1;
        return;
      }
      const stack = stackRef.current;
      const top = stack[stack.length - 1];
      if (!top) return; // الجذر: الرجوع يترك الصفحة للتاريخ نفسه
      stack.pop();
      const target = (START_BACK[top.screen] ?? top.from) as T;
      selfBackRef.current += 1;
      setScreen(target);
    };
    if (!active) return undefined;
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [setScreen, active]);

  useEffect(() => {
    if (!active) return;
    if (selfBackRef.current > 0) {
      selfBackRef.current -= 1;
      return;
    }
    const stack = stackRef.current;
    const prev = stack.length ? stack[stack.length - 1]!.screen : rootRef.current;
    if (screen === prev) return;
    // الوجهة داخل السلسلة (أو جذرها): رجوعٌ — زر الشاشة أو عودة إلى
    // شاشة سبق المرور بها — ينزل المدخلات فوقها دفعة واحدة (go واحد
    // يطلق popstate واحداً يُتجاهل).
    const depth = screen === rootRef.current ? 0 : stack.findIndex((e) => e.screen === screen);
    if (depth !== -1) {
      const pops = stack.length - depth;
      stack.length = depth;
      if (pops > 0) {
        ignorePopRef.current += 1;
        window.history.go(-pops);
      }
      return;
    }
    // تقدم: مدخل جديد فوق السلسلة.
    stack.push({ screen, from: prev });
    window.history.pushState({ simStart: screen }, '');
  }, [screen, active]);

  // الخروج من الرحلة (دخول التطبيق أو مغادرتها): ما بقي فوق الجذر
  // يُنظّف دفعة واحدة فلا مدخلات ميتة فوق التطبيق. popstate الواحد
  // يصل الجسرَ بعد التركيب ولا يطابق شيئاً على جذر تبويب — سليم.
  useEffect(() => {
    if (!active) return undefined;
    const stack = stackRef.current;
    return () => {
      const left = stack.length;
      if (left > 0) window.history.go(-left);
    };
  }, [active]);
}
