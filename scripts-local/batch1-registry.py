#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""batch1-registry.py — دفعة الكلمات 1: السجل (ar.ts وar-domains.ts) وحده.
كل استبدال موضعي دقيق بمفتاحه، مع عدّادات تتحقق من كل سطر يُبدَّل.
لا استبدال أعمى: كل تعديل (مفتاح، قديم → جديد) مسمى ومعدود.
القرارات الخمسة (أمر المالك 26/12): d.undo_delivery «قادماً»، قيد المراجعة
(إعلان/سائق) تبقى، وثائق→أوراق (شاشات الإدارة/السائق)، تبويب المؤشرات→الأرقام،
مفعّلة→تعمل/متوقفة (في شاشات المحاكاة، دفعة لاحقة)."""

from pathlib import Path

REPO = Path(__file__).resolve().parents[1]

# (ملف، قديم، جديد، عدد متوقع للأسطر — بالمفتاح الحرفي إن أمكن)
AR = 'ds/src/i18n/ar.ts'
DOM = 'ds/src/i18n/ar-domains.ts'

edits_ar = [
    # عناوين السوق الخمسة تبقى (خارج هذه الدفعة) — هذه مفاتيح الحالة والمال
    ("'st.scheduled': { kind: 'badge', text: 'مجدول' }",
     "'st.scheduled': { kind: 'badge', text: 'قادم' }"),
    ("'st.delivered_unpaid': { kind: 'help', text: 'مُسلَّم – بانتظار الدفع' }",
     "'st.delivered_unpaid': { kind: 'help', text: 'بانتظار الدفع' }"),
    ("'f.cash': { kind: 'badge', text: 'نقد' }",
     "'f.cash': { kind: 'badge', text: 'الكاش' }"),
    ("'f.account': { kind: 'badge', text: 'حساب' }",
     "'f.account': { kind: 'badge', text: 'الحساب' }"),
    ("'t.cash_account': { kind: 'title', text: 'نقد + حساب' }",
     "'t.cash_account': { kind: 'title', text: 'الكاش + الحساب' }"),
    ("'t.cash_only': { kind: 'badge', text: 'نقد فقط' }",
     "'t.cash_only': { kind: 'badge', text: 'الكاش فقط' }"),
    ("'d.merge': { kind: 'help', text: 'سيصبح رصيد النقد {amount}.' }",
     "'d.merge': { kind: 'help', text: 'سيصبح رصيد الكاش {amount}.' }"),
    ("ويعود الطلب «مجدولاً»", "ويعود الطلب «قادماً»"),
    ("'f.prior_payable': { kind: 'badge', text: 'التزام سابق' }",
     "'f.prior_payable': { kind: 'badge', text: 'دين قديم عليك' }"),
    ("'f.prior_receivable': { kind: 'badge', text: 'مستحق سابق' }",
     "'f.prior_receivable': { kind: 'badge', text: 'دين قديم لك' }"),
    ("'rep.income': { kind: 'badge', text: 'قائمة الدخل' }",
     "'rep.income': { kind: 'badge', text: 'كيف حُسب ربحك' }"),
    ("'rep.income_open': { kind: 'badge', text: 'قائمة الدخل' }",
     "'rep.income_open': { kind: 'badge', text: 'كيف حُسب ربحك' }"),
    ("'rep.position': { kind: 'badge', text: 'المركز المالي' }",
     "'rep.position': { kind: 'badge', text: 'ما لك وما عليك' }"),
    ("'rep.networth': { kind: 'title', text: 'صافي قيمة المشروع' }",
     "'rep.networth': { kind: 'title', text: 'قيمة مشروعك' }"),
    ("'rep.sources': { kind: 'title', text: 'مصادر صافي القيمة' }",
     "'rep.sources': { kind: 'title', text: 'من أين جاءت قيمة مشروعك' }"),
    ("'rep.returns': { kind: 'badge', text: 'المرتجعات والخصومات' }",
     "'rep.returns': { kind: 'badge', text: 'المرجّع والخصم' }"),
    ("'c.title_top_profit': { kind: 'badge', text: 'الأعلى ربحاً' }",
     "'c.title_top_profit': { kind: 'badge', text: 'الأكثر ربحاً' }"),
    ("'c.title_top_sales': { kind: 'badge', text: 'الأعلى مبيعاً' }",
     "'c.title_top_sales': { kind: 'badge', text: 'الأكثر مبيعاً' }"),
    ("'s.balances': { kind: 'badge', text: 'المستحقات والالتزامات' }",
     "'s.balances': { kind: 'badge', text: 'لك وعليك' }"),
    ("'s.payables': { kind: 'error', text: 'الالتزامات عليك {amount} (منها {pre} دفعات مقدمة لطلبات قادمة)' }",
     "'s.payables': { kind: 'error', text: 'عليك {amount} (منها {pre} دفعات مقدمة لطلبات قادمة)' }"),
    ("'s.payables_no_pre': { kind: 'title', text: 'الالتزامات عليك {amount}' }",
     "'s.payables_no_pre': { kind: 'title', text: 'عليك {amount}' }"),
    ("'s.overdue_receivables': { kind: 'badge', text: 'المستحقات المتأخرة' }",
     "'s.overdue_receivables': { kind: 'badge', text: 'فلوس لك تأخرت' }"),
    # عائلة المطابقة (المفاتيح السبعة من WORDS-MAP §2)
    ("'op.reconcile': { kind: 'badge', text: 'المطابقة' }",
     "'op.reconcile': { kind: 'badge', text: 'راجع فلوسك' }"),
    ("'a.start_recon': { kind: 'badge', text: 'ابدأ المطابقة' }",
     "'a.start_recon': { kind: 'badge', text: 'ابدأ المراجعة' }"),
    ("'d.recon_done': { kind: 'badge', text: 'اكتملت المطابقة' }",
     "'d.recon_done': { kind: 'badge', text: 'فلوسك مطابقة' }"),
    ("'l.unknown_balance': { kind: 'help', text: 'غير معروف حتى المطابقة' }",
     "'l.unknown_balance': { kind: 'help', text: 'غير معروف. راجع فلوسك' }"),
    ("'s.balance_unknown': { kind: 'help', text: 'رصيدك غير معروف حتى المطابقة' }",
     "'s.balance_unknown': { kind: 'help', text: 'رصيدك غير معروف. راجع فلوسك' }"),
    ("'c.networth_unknown': { kind: 'help', text: 'صافي قيمة المشروع: غير معروف حتى المطابقة' }",
     "'c.networth_unknown': { kind: 'help', text: 'قيمة مشروعك: غير معروف. راجع فلوسك' }"),
    ("'t.unknown_hint': { kind: 'help', text: 'يمكنك تحديده لاحقاً من المطابقة' }",
     "'t.unknown_hint': { kind: 'help', text: 'يمكنك تحديده لاحقاً من «راجع فلوسك»' }"),
    ("'l.incomplete': { kind: 'title', text: 'بيانات غير مكتملة' }",
     "'l.incomplete': { kind: 'title', text: 'تسجيلك ناقص' }"),
    ("'e.empty_period': { kind: 'error', text: 'لا توجد بيانات لهذه الفترة' }",
     "'e.empty_period': { kind: 'error', text: 'لا شيء مسجّل في هذه الفترة' }"),
    ("'w.negative_box': { kind: 'error', text: 'أصبح رصيدك بالسالب، قد تكون هناك عملية غير مسجّلة' }",
     "'w.negative_box': { kind: 'error', text: 'رصيدك تحت الصفر. ربما نسيت تسجيل شيء.' }"),
    # لوحة المؤشرات
    ("'s.dashboard': { kind: 'badge', text: 'لوحة المؤشرات' }",
     "'s.dashboard': { kind: 'badge', text: 'أرقام مشروعك' }"),
    ("'c.empty': { kind: 'help', text: 'سجّل أول عملية بيع، وستظهر مؤشراتك هنا' }",
     "'c.empty': { kind: 'help', text: 'سجّل أول عملية بيع، وستظهر أرقامك هنا' }"),
    ("'c.profit': { kind: 'title', text: 'صافي ربحك {amount}' }",
     "'c.profit': { kind: 'title', text: 'ربحك {amount}' }"),
    # القائمة والدخول
    ("'account.myProjects': { kind: 'title', text: 'مشاريعي وأدواري' }",
     "'account.myProjects': { kind: 'title', text: 'مشاريعي وأعمالي' }"),
    ("'photo.pickFromPhone': { kind: 'button', text: 'اختر من الهاتف' }",
     "'photo.pickFromPhone': { kind: 'button', text: 'اختر من الصور' }"),
    # زبون/زبائن (كل النصوص — §3)
    ("'kv.customer': { kind: 'badge', text: 'العميل' }",
     "'kv.customer': { kind: 'badge', text: 'الزبون' }"),
    ("'field.party': { kind: 'badge', text: 'اختر العميل' }",
     "'field.party': { kind: 'badge', text: 'اختر الزبون' }"),
    ("'party.roleClient': { kind: 'badge', text: 'عميلاً' }",
     "'party.roleClient': { kind: 'badge', text: 'زبوناً' }"),
    ("'party.empty': { kind: 'empty', text: 'العملاء يظهرون هنا. اكتب اسماً لإضافته.' }",
     "'party.empty': { kind: 'empty', text: 'الزبائن يظهرون هنا. اكتب اسماً لإضافته.' }"),
    ("'f.customer': { kind: 'badge', text: 'اسم العميل' }",
     "'f.customer': { kind: 'badge', text: 'اسم الزبون' }"),
    ("'l.kind_customer_refund': { kind: 'badge', text: 'رد لعميل' }",
     "'l.kind_customer_refund': { kind: 'badge', text: 'رد لزبون' }"),
    ("'lab.tileAtCustomers': { kind: 'caption', text: 'عند 3 عملاء' }",
     "'lab.tileAtCustomers': { kind: 'caption', text: 'عند 3 زبائن' }"),
]

edits_dom = [
    ("'askDraft.offlineLine': { kind: 'help', text: 'لا يوجد اتصال. البطاقة تنتظرك، وتؤكّدها حين يرجع.' }",
     "'askDraft.offlineLine': { kind: 'help', text: 'لا يوجد إنترنت. البطاقة تنتظرك، وتؤكّدها حين يرجع.' }"),
    ("'chart.incomplete': { kind: 'help', text: 'بيانات غير مكتملة' }",
     "'chart.incomplete': { kind: 'help', text: 'تسجيلك ناقص' }"),
    ("'chart.incompleteSr': { kind: 'screen-reader', text: 'بيانات غير مكتملة' }",
     "'chart.incompleteSr': { kind: 'screen-reader', text: 'تسجيلك ناقص' }"),
    ("'lab.h.chartRanked': { kind: 'title', text: 'أعلى العملاء بالقيمة' }",
     "'lab.h.chartRanked': { kind: 'title', text: 'أعلى الزبائن بالقيمة' }"),
    # عنوان المختبر المالي يتبع حالة الطلب بعدّها المؤنث (§4.3)
    ("'manage.stScheduled': { kind: 'badge', text: 'مجدول' }",
     "'manage.stScheduled': { kind: 'badge', text: 'قادمة' }"),
    ("'manage.fCustomer': { kind: 'help', text: 'العميل' }",
     "'manage.fCustomer': { kind: 'help', text: 'الزبون' }"),
]


def apply(path, edits):
    p = REPO / path
    s = p.read_text(encoding='utf-8')
    ok = 0
    for old, new in edits:
        n = s.count(old)
        if n != 1:
            raise SystemExit(f'FAIL {path}: expected 1 occurrence, found {n}:\n  {old[:90]}')
        s = s.replace(old, new)
        ok += 1
    p.write_text(s, encoding='utf-8')
    print(f'{path}: {ok} تعديلاً')


apply(AR, edits_ar)
apply(DOM, edits_dom)
print('DONE')
