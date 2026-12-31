import { afterEach, describe, expect, test } from 'vitest';
import { act, cleanup, render } from '@testing-library/react';
import { SimProvider, useSim } from '../../../state/store';
import { ObjectSheetShell } from '../../Sheets';

afterEach(cleanup);
function C({ onState }: { onState: (s: ReturnType<typeof useSim>) => void }) { onState(useSim()); return null; }

describe('P-21 الفحص البصري البرمجي (النقاط الثماني — جولة الجزء 3)', () => {
  test('ترتيب الأقسام والشارة وغياب التكرار على 1210', async () => {
    await act(async () => {
      render(<SimProvider><C onState={() => {}} /><ObjectSheetShell title="طلب 1210" refId="1210" onDismiss={() => {}} /></SimProvider>);
    });
    const panel = document.querySelector('.mds-sheet-panel');
    const text = panel?.textContent ?? '';
    // (1) الشارة منفصلة
    expect(panel?.querySelectorAll('.mds-status-badge').length).toBe(1);
    // (4) PaymentProgress واحد ولا سطر «المدفوع …» نصيًا
    expect(panel?.querySelectorAll('[data-ds-check="payment-progress"]').length).toBe(1);
    // The component's own «المدفوع …» line is the one place the words may
    // appear (MICRO-UI-TEXTS-2026-12-31: payment.paid reads «المدفوع»); no
    // hand-drawn copy of it outside the component.
    const progress = panel?.querySelector('[data-ds-check="payment-progress"]');
    const outsideProgress = progress ? text.replace(progress.textContent ?? '', '') : text;
    expect(outsideProgress).not.toMatch(/المدفوع \d/);
    // (3) زر متتبّع واحد
    const tracker = [...(panel?.querySelectorAll('button') ?? [])].filter((b) => (b.textContent ?? '').includes('متتبّع'));
    expect(tracker.length).toBe(1);
    // (5) الأقسام بترتيب المرجع: العميل ثم الدفع ثم التواريخ ثم البنود ثم السعر ثم الملاحظة ثم السجل
    // «السجل المالي» يظهر عند وجود حركات مرتبطة — 1210 بلا
    // حركات فغيابه صحيح (القسم شرطي). نفحص الترتيب على ما هو حاضر.
    const order = ['الدفع', 'التواريخ', 'البنود'].map((k) => text.indexOf(k));
    expect(order.every((v) => v >= 0)).toBe(true);
    expect(order).toEqual([...order].sort((a, b) => a - b));
    // (7) السجل المالي: تاريخ العرض (27/11/2026) وكلمات المرجع — لا داخل/خارج ولا ISO
    expect(text).not.toContain('داخل');
    expect(text).not.toContain('2026-11-27');
    // (6) لا نص ثابت «اليوم» للتسليم الفعلي (طلب مجدول: لا فعلي أصلًا)
    expect(text).not.toContain('تاريخ التسليم الفعلي: اليوم');
    // (2) زر القائمة موجود وأزرار الأفعال الثانوية غير ظاهرة مباشرة
    const actionsBtn = [...(panel?.querySelectorAll('button') ?? [])].find((b) => b.getAttribute('aria-label') === 'إجراءات');
    expect(Boolean(actionsBtn)).toBe(true);
    const visibleSecondary = [...(panel?.querySelectorAll('button') ?? [])].map((b) => b.textContent ?? '').filter((t) => ['إلغاء', 'تعديل', 'دفعة مقدمة', 'مرتجع', 'تصحيح السعر', 'إلغاء التسليم', 'لن يُحصَّل'].includes(t));
    expect(visibleSecondary).toHaveLength(0);
    // «احجز توصيلاً» وحده ظاهر ثانويًا (1210 له عنوان)
    const book = [...(panel?.querySelectorAll('button') ?? [])].map((b) => b.textContent ?? '').filter((t) => t.includes('احجز توصيلاً'));
    expect(book).toHaveLength(1);
  });
});
