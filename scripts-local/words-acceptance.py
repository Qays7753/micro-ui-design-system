#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""words-acceptance.py — فحص القبول الآلي لدفعة الكلمات (WORDS-MAP §6):
يبحث عن الكلمات القديمة في كل نص يمكن أن يظهر في الشاشات المعروضة أو
قارئ الشاشة (السلاسل الحرفية في مصادر المكتبة والمحاكاة والمختبر) —
صفر ظهور هو القبول.

المستبعد بقرار صريح (لا يُعرض في الشاشات):
- whatsNew.ts كله (نصوص النسخ القديمة لا تُمس).
- ds/sim/src/screens/start/* كله (ملك الوكيل الثاني).
- أسماء بيانات Zman Greens (أسماء أعلام/محتويات لا كلمات نظام —
  أُعطيت قائمة أسماء الأعلام الأساسية للاستبعاد عند الضرورة).
- التعليقات (// و* و{/* وبقايا كتلها) — ليست نصوصاً معروضة.
- ملفات الاختبارات (*.test.*) — ليست شاشات.
- «قيد المراجعة» لحالتي الإعلان والسائق: قرار المالك — تبقى (ليست
  في قائمة القديم أصلاً).

كل موضع متبقٍ يطبع بملفه وسطره؛ الخروج 0 إذا لم يبق شيء."""
import re
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]

# الكلمات القديمة بصيغها الحرفية من مرجع micro-r3-1/1-words
# (كل الصيغ التي كان عليها النص قبل الدفعة).
OLD_WORDS = [
    "مجدول", "مجدولة",  # st.scheduled → قادم/قادمة
    "مُسلَّم – بانتظار الدفع", "مسلم - بانتظار الدفع",
    "قائمة الدخل", "المركز المالي", "صافي قيمة المشروع", "مصادر صافي القيمة",
    "المرتجعات والخصومات", "الأعلى مبيعاً", "الأعلى ربحاً",
    "المستحقات والالتزامات", "الالتزامات عليك", "مستحق سابق", "التزام سابق",
    "المستحقات المتأخرة", "نقص غير مفسَّر", "زيادة غير مفسَّرة",
    "بيانات غير مكتملة", "لا توجد بيانات لهذه الفترة",
    "أصبح رصيدك بالسالب", "لوحة المؤشرات", "وستظهر مؤشراتك",
    "صافي ربحك", "بانتظار التحصيل", "مشاريعي وأدواري", "أدوار أخرى",
    "اختر من الهاتف", "ثبّت مايكرو", "حول مايكرو", "مفعّلة",
    "لا يوجد اتصال", "أقمشة وخياطة", "معدات مطاعم", "تجهيز متاجر",
    "نقد فقط", "رصيد النقد", "صندوق النقد", "دفعة نقدية", "سحب نقدي",
    "عميلاً", "المطابقة", "ابدأ المطابقة", "اكتملت المطابقة",
    "العميل", "عميل واحد", "عميلين", "العملاء", "عملاء", "عميل",
    "وثائق", "الوثائق", "وثائقك", "وثيقة", "وثيقتان",
    "مؤشراتك",
]

# أسماء لا تُعد من الكلمات القديمة وإن تشابهت (أسماء أعلام وشركات)
# مواضع مُوثقة تُستثنى بعد تحقق يدوي (تعليقات داخل كتل {/* */} و/** */،
# وحقول توثيق map.ts غير المعروضة في الشاشات):
COMMENT_ALLOWLIST = [
    ("ds/sim/src/shell/SimPanel.tsx", 133, "المطابقة"),
    ("ds/sim/src/screens/map.ts", 151, "العميل"),
    ("ds/sim/src/screens/map.ts", 268, "الأعلى ربحاً"),
    ("ds/sim/src/screens/map.ts", 270, "لوحة المؤشرات"),
    ("ds/sim/src/screens/map.ts", 272, "صافي ربحك"),
    ("ds/sim/src/screens/map.ts", 277, "صافي قيمة المشروع"),
    ("ds/sim/src/screens/map.ts", 293, "مصادر صافي القيمة"),
    ("ds/sim/src/screens/map.ts", 300, "المركز المالي"),
    ("ds/sim/src/screens/Sheets.tsx", 412, "قائمة الدخل"),
    ("ds/sim/src/screens/Sheets.tsx", 359, "قائمة الدخل"),
    ("ds/sim/src/screens/owner/OrdersScreen.tsx", 581, "العميل"),
    ("ds/sim/src/screens/owner/OrdersScreen.tsx", 585, "العميل"),
    ("ds/sim/src/screens/owner/FinanceScreen.tsx", 307, "المستحقات والالتزامات"),
    ("ds/sim/src/screens/owner/FinanceScreen.tsx", 332, "المستحقات والالتزامات"),
    ("ds/sim/src/screens/owner/DriverFileScreen.tsx", 252, "وثائق"),
    ("ds/sim/src/screens/owner/forms/SaleOrderForm.tsx", 389, "المطابقة"),
    ("ds/sim/src/screens/owner/forms/SaleOrderForm.tsx", 548, "المطابقة"),
    ("ds/lab/src/App.tsx", 2948, "لوحة المؤشرات"),
    ("ds/lab/src/App.tsx", 3380, "المطابقة"),
    ("ds/lab/src/domains/orders.tsx", 58, "بيانات غير مكتملة"),
]

NAME_ALLOWLIST = [
    "عمر الزعبي", "خالد الشوابكة", "يزن القضاة", "يوسف الخطيب",
    "رنا العبادي", "سلمى الحوراني", "ليلى نصر", "سامي التميمي",
]

ROOTS = ["ds/src", "ds/sim/src", "ds/lab/src"]


def line_is_code(line: str) -> bool:
    """سطر شيفرة فعلي (ليس تعليقاً) — تقريب آمن: التعليقات المعروفة."""
    st = line.strip()
    if st.startswith("//") or st.startswith("/*") or st.startswith("*") or st.startswith("*/"):
        return False
    if st.startswith("{/*") or st.startswith("<!--"):
        return False
    return True


def scan():
    hits = []
    for root in ROOTS:
        for f in (REPO / root).rglob("*"):
            if f.suffix not in (".ts", ".tsx", ".css"):
                continue
            rel = str(f.relative_to(REPO))
            # المستبعد بقرار
            if f.name == "whatsNew.ts":
                continue
            if "/screens/start/" in rel:
                continue
            if ".test." in f.name:
                continue
            try:
                lines = f.read_text(encoding="utf-8").splitlines()
            except Exception:
                continue
            in_block = False
            for i, line in enumerate(lines, 1):
                st = line.strip()
                # تتبع كتل التعليقات الفعلية /* ... */
                if st.startswith("/*") and "*/" not in st:
                    in_block = True
                    continue
                if in_block:
                    if "*/" in st:
                        in_block = False
                    continue
                if not line_is_code(line):
                    continue
                # التعليق الذيلي: ما بعد // ليس نصاً معروضاً (تقريب آمن
                # لأسطر ts/tsx — لا توجد سلاسل تحوي // عملياً هنا).
                code_part = line.split('//', 1)[0] if '//' in line else line
                # مواضع مبهمة موثقة تبقى (ليست من دفعة الكلمات):
                # الشريحة المطابقة = مطابقة فنية للكمية (PriceTier)،
                # ومعدات مطاعم وكافيهات أخرى = اسم قسم فرعي في بيانات
                # السوق (المختصر وحده تغيّر بقرار المرجع).
                for allow in ('الشريحة المطابقة', 'معدات مطاعم وكافيهات أخرى'):
                    if allow in line:
                        code_part = code_part.replace(allow, '')
                if any(rel == fr and i == fl for fr, fl, _ in COMMENT_ALLOWLIST):
                    continue
                for w in OLD_WORDS:
                    if w in code_part:
                        # استبعاد أسماء الأعلام إن كان الاسم وحده المطابقة
                        if any(n in line for n in NAME_ALLOWLIST) and not any(
                            x in line for x in
                            ["العميل", "عميل ", "عملاء", "عميلاً", "وثائق", "الوثائق", "وثائقك", "وثيقة"]
                        ):
                            continue
                        hits.append((rel, i, w, code_part.strip()[:120]))
                        break
    return hits


def main():
    hits = scan()
    if not hits:
        print("PASS — صفر كلمات قديمة في نصوص الشاشات المعروضة وقارئ الشاشة.")
        return 0
    print(f"FAIL — {len(hits)} موضعاً قديماً متبقياً:")
    for rel, i, w, ctx in hits:
        print(f"  {rel}:{i}: [{w}] {ctx}")
    return 1


if __name__ == "__main__":
    sys.exit(main())
