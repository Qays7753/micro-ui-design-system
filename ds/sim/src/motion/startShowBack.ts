/**
 * motion/startShowBack.ts — رجوع النظام (زر الهاتف/المتصفح) في عرض
 * المشاهدة (جولة MICRO-R8، قرار المالك 1 — الوكيل الأول البند 3):
 * «رجوع الهاتف = الشاشة السابقة».
 *
 * سلسلة الشرائح حالة محلية في StartShow.tsx خارج المخزن (نمط
 * startFlowBack.ts نفسه: الخطاف صاحب مدخلاتها). الجذر الشريحة الأولى
 * (المقدمة)، وكل تقدم أمامي يدفع مدخلاً، ورجوع النظام ينزل شريحة،
 * والعودة إلى شريحة سبق المرور بها ينزل المدخلات فوقها دفعة واحدة
 * (go واحد)، والخروج من العرض (دخول سيناريو) ينظّف ما بقي دفعة واحدة.
 *
 * العرض قد يبدأ من آخر شريحة — «الخروج من سيناريو يرجع إلى صفحة
 * الاختيار لا إلى أول المقدمة» — فيُزرع فوق الجذر عددٌ من المدخلات
 * مساوٍ للموضع، فرجوع الهاتف يمشي الشاشات السابقة وصولاً إلى المقدمة.
 * الزرع مؤجل مهمة واحدة: خروج رحلة الدخول التفاعلية (StartFlow) قبله
 * ينظّف مدخلاته بgo(-n) مؤجل، فيحطّ تنظيفه قبل زرعنا فلا مدخل فانتوم.
 *
 * كل مدخل يحمل { simShow: i } ورجوع النظام يقرأه: الموضع من التاريخ
 * نفسه، فأي صدى غريب لا يحرك الشرائح إلا إلى مدخلنا أو الجذر.
 */
import { useEffect, useRef } from 'react';

export function useStartShowBack(index: number, setIndex: (next: number) => void): void {
  // مداخلاتنا فوق الجذر الآن — طولها = الموضع الحقيقي في التاريخ.
  const stackRef = useRef<number[]>([]);
  const mountIndexRef = useRef(index);
  // رجوع أطلقه الخطاف نفسه (go) لا يُعاد معالجته أثراً.
  const ignorePopRef = useRef(0);
  const selfBackRef = useRef(0);

  // الزرع عند التركيب (مهمة واحدة) والتنظيف عند الخروج.
  useEffect(() => {
    const stack = stackRef.current;
    const seed = window.setTimeout(() => {
      const start = mountIndexRef.current;
      for (let i = stack.length; i < start; i += 1) {
        stack.push(i);
        window.history.pushState({ simShow: i }, '');
      }
    }, 0);
    return () => {
      window.clearTimeout(seed);
      const left = stack.length;
      if (left > 0) window.history.go(-left);
    };
  }, []);

  useEffect(() => {
    const onPop = () => {
      if (ignorePopRef.current > 0) {
        ignorePopRef.current -= 1;
        return;
      }
      const st = window.history.state as { simShow?: number } | null | undefined;
      selfBackRef.current += 1;
      if (st && typeof st.simShow === 'number') {
        stackRef.current.length = st.simShow + 1;
        setIndex(st.simShow + 1);
      } else {
        // الجذر (أو مدخل ليس لنا): المقدمة.
        stackRef.current.length = 0;
        setIndex(0);
      }
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [setIndex]);

  useEffect(() => {
    if (selfBackRef.current > 0) {
      selfBackRef.current -= 1;
      return;
    }
    const stack = stackRef.current;
    const cur = stack.length;
    if (index === cur) return;
    if (index < cur) {
      // رجوع: ينزل المدخلات فوق الشريحة دفعة واحدة (صدى واحد يُتجاهل).
      const pops = cur - index;
      stack.length = index;
      ignorePopRef.current += pops;
      window.history.go(-pops);
      return;
    }
    // تقدم: مدخل جديد لكل شريحة تجاوزناها (تخطٍّ أو سحب).
    for (let i = cur; i < index; i += 1) {
      stack.push(i);
      window.history.pushState({ simShow: i }, '');
    }
  }, [index]);
}
