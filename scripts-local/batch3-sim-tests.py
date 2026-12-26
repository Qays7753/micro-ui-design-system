#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""batch3-sim-tests.py — دفعة الكلمات 3: توقعات اختبارات المحاكاة.
تتغير الكلمة المتوقعة وحدها (أمر المالك). لا يُمس منطق ولا يُضعف شيء.
كل تعديل مُعدود، والمطبق سلفاً يُتخطى."""
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
SKIP = []

def sub(path, old, new, count=1):
    p = REPO / path
    s = p.read_text(encoding='utf-8')
    n = s.count(old)
    if n == 0 and s.count(new) >= count:
        SKIP.append(path); return
    assert n == count, f"{path}: {old[:60]!r} found {n}, expected {count}"
    p.write_text(s.replace(old, new), encoding='utf-8')

T = 'ds/sim/src/'

# ── ask ──
sub(T+'ask/ask.test.ts', "toContain('طلب 1175 مجدول، وتسليمه اليوم 4:00\u00A0م')",
    "toContain('طلب 1175 قادم، وتسليمه اليوم 4:00\u00A0م')")
sub(T+'ask/ask.test.ts', "toContain('مُسلّم – بانتظار الدفع')", "toContain('بانتظار الدفع')")
sub(T+'ask/ask.test.ts', 'مين أكثر عميل دفع هالشهر؟', 'مين أكثر زبون دفع هالشهر؟', 4)

# ── bookings ──
sub(T+'data/bookings.test.ts', "تعذّر على عمر الزعبي التسليم: العميل غير موجود في العنوان ورقمه لا يرد.",
    "تعذّر على عمر الزعبي التسليم: الزبون غير موجود في العنوان ورقمه لا يرد.")
sub(T+'data/bookings.test.ts', "سجّلت أن التسليم تعذّر: العميل غير موجود في العنوان ورقمه لا يرد.",
    "سجّلت أن التسليم تعذّر: الزبون غير موجود في العنوان ورقمه لا يرد.")

# ── account panel ──
sub(T+'screens/account-panel.test.tsx', "getByText('اختر من الهاتف')", "getByText('اختر من الصور')", 2)

# ── common ──
sub(T+'screens/common/common.test.tsx', "toContain('لا يوجد اتصال بالإنترنت')", "toContain('لا يوجد إنترنت')")

# ── delivery day ──
sub(T+'screens/delivery-day.test.tsx', "getByText('الوثائق')", "getByText('الأوراق')")
sub(T+'screens/delivery-day.test.tsx', "من الطلب 1192. معلومات العميل معبّأة.", "من الطلب 1192. معلومات الزبون معبّأة.")

# ── DashboardScreen ──
sub(T+'screens/indicators/DashboardScreen.test.tsx',
    "{ name: 'لوحة المؤشرات' }", "{ name: 'أرقام مشروعك' }", 3)
sub(T+'screens/indicators/DashboardScreen.test.tsx', "back('لوحة المؤشرات'", "back('أرقام مشروعك'", 2)
sub(T+'screens/indicators/DashboardScreen.test.tsx', "queryByText('لوحة المؤشرات')", "queryByText('أرقام مشروعك')")
sub(T+'screens/indicators/DashboardScreen.test.tsx', "name: 'قائمة الدخل'", "name: 'كيف حُسب ربحك'")
sub(T+'screens/indicators/DashboardScreen.test.tsx', "name: 'صافي قيمة المشروع'", "name: 'قيمة مشروعك'", 2)
sub(T+'screens/indicators/DashboardScreen.test.tsx', "includes('صافي قيمة المشروع')", "includes('قيمة مشروعك')")
sub(T+'screens/indicators/DashboardScreen.test.tsx', "name: 'مصادر صافي القيمة'", "name: 'من أين جاءت قيمة مشروعك'")
sub(T+'screens/indicators/DashboardScreen.test.tsx', "back('المركز المالي'", "back('ما لك وما عليك'")

# ── market detail ──
sub(T+'screens/market/detail.test.tsx', "toContain('نقداً')", "toContain('كاش')")
sub(T+'screens/market/detail.test.tsx', "toContain('نقداً\\u00A0·\\u00A0CliQ أو تحويل')",
    "toContain('كاش\\u00A0·\\u00A0CliQ أو تحويل')")
sub(T+'screens/market/detail.test.tsx', "not.toContain('نقداً · CliQ أو تحويل')",
    "not.toContain('كاش · CliQ أو تحويل')")

# ── orders-day ──
sub(T+'screens/orders-day.test.tsx', "type(/اسم العميل/", "type(/اسم الزبون/")

# ── MoneyReviewScreen ──
sub(T+'screens/owner/MoneyReviewScreen.test.tsx', "getByText('اكتملت المطابقة')",
    "getByText('فلوسك مطابقة')", 2)
sub(T+'tasks/tasks.test.ts', 'دخلت حساب من سلمى الحوراني', 'دخلت الحساب من سلمى الحوراني', 1)

# ── Part2Flag ──
sub(T+'screens/owner/Part2Flag.test.tsx', "getByText('اكتملت المطابقة')", "getByText('فلوسك مطابقة')")

# ── OrderPage ──
sub(T+'screens/owner/forms/OrderPage.test.tsx', "getAllByText('مجدول')", "getAllByText('قادم')")
sub(T+'screens/owner/forms/OrderPageBreaks.test.tsx', "expect(payText).not.toContain('مستحق للعميل');",
    "expect(payText).not.toContain('مستحق للزبون');")
sub(T+'screens/owner/forms/OrderPageBreaks.test.tsx', "/مستحق للعميل\\s*\\+/", "/مستحق للزبون\\s*\\+/", 2)
sub(T+'screens/owner/forms/OrderPageBreaks.test.tsx', "panel2.includes('مستحق للعميل')", "panel2.includes('مستحق للزبون')")

# ── SaleOrderForm / Modes ──
sub(T+'screens/owner/forms/SaleOrderForm.test.tsx', "getByLabelText(/اسم العميل/)", "getByLabelText(/اسم الزبون/)")
sub(T+'screens/owner/forms/SaleOrderModes.test.tsx', "getByLabelText(/اسم العميل/)", "getByLabelText(/اسم الزبون/)")

# ── forms ──
sub(T+'screens/owner/forms/forms.test.tsx', "getByText('مستحق سابق')", "getByText('دين قديم لك')")
sub(T+'screens/owner/forms/forms.test.tsx', "getByText('ابدأ المطابقة')", "getByText('ابدأ المراجعة')")
sub(T+'screens/owner/forms/forms.test.tsx', ").toBe('المطابقة')", ").toBe('راجع فلوسك')")

# ── ProductsScreen ──
sub(T+'screens/owner/products/ProductsScreen.test.tsx', "setField('اسم العميل'", "setField('اسم الزبون'")

# ── quickDrawer ──
sub(T+'screens/quickDrawer.test.tsx', "getByText('مستحق سابق')", "getByText('دين قديم لك')")
sub(T+'screens/quickDrawer.test.tsx', "/مستحق سابق/", "/دين قديم لك/")
sub(T+'screens/quickDrawer.test.tsx', "getByText('التزام سابق')", "getByText('دين قديم عليك')")
sub(T+'screens/quickDrawer.test.tsx', "/التزام سابق/", "/دين قديم عليك/")
sub(T+'screens/quickDrawer.test.tsx', "type(/اسم العميل/", "type(/اسم الزبون/")

# ── reviewer ──
sub(T+'screens/reviewer/reviewer-day.test.tsx', "getByText('كل الوثائق مقبولة.')", "getByText('كل الأوراق مقبولة.')")
sub(T+'screens/reviewer/reviewer.test.tsx', "getByText('افحص كل وثائقه وقبلها قبل قبول السائق.')",
    "getByText('افحص كل أوراقه وقبلها قبل قبول السائق.')")

# ── screens ──
sub(T+'screens/screens.test.tsx', "getByText('أصبح رصيدك بالسالب، قد تكون هناك عملية غير مسجّلة')",
    "getByText('رصيدك تحت الصفر. ربما نسيت تسجيل شيء.')")
sub(T+'screens/screens.test.tsx', "getByText('المستحقات المتأخرة')", "getByText('فلوس لك تأخرت')")
sub(T+'screens/screens.test.tsx', "/مستحق سابق · منذ يومين/", "/دين قديم لك · منذ يومين/")
sub(T+'screens/screens.test.tsx', "getByText('ابدأ المطابقة')", "getByText('ابدأ المراجعة')")

# ── settings-day ──
sub(T+'screens/settings-day.test.tsx', "getByText('حول مايكرو')", "getByText('عن مايكرو')")
sub(T+'screens/settings-day.test.tsx', "getByText('ثبّت مايكرو على هاتفك')", "getByText('نزّل مايكرو على هاتفك')")

# ── ToolsScreen ──
sub(T+'screens/tools/ToolsScreen.test.tsx', "name: 'لوحة المؤشرات'", "name: 'أرقام مشروعك'")

# ── tasks ──
sub(T+'tasks/tasks.test.ts', 'دخلت حساب من سلمى الحوراني', 'دخلت الحساب من سلمى الحوراني', 1)


print('sim test expectations: DONE; skipped(already):', len(SKIP))
