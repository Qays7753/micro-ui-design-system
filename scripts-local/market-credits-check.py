#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""الوكيل الرابع — MARKET-POLISH-R4 الجزء 4: CREDITS.md ومدقق قيود الصور.

1) يتحقق أن لكل إعلان صوره بعدد photos (والإعلان photos:0 بلا ملفات).
2) يفحص كل ملف: webp، أطول ضلع ≤800، ≤80KB، والمجموع ≤4MB.
3) يعيد توليد ds/sim/public/market/CREDITS.md (سطر لكل صورة: الملف،
   الإعلان، الوصف، والمصدر «مولّدة»).
Usage: .venv/bin/python scripts-local/market-credits-check.py [--strict]
"""
import sys
from pathlib import Path

from PIL import Image

REPO = Path(__file__).resolve().parent.parent
OUT = REPO / "ds" / "sim" / "public" / "market"
CREDITS = OUT / "CREDITS.md"

# (الإعلان، وصف قصير، photos من marketData.ts)
PLAN = [
    ("20931", "كراتين شحن مضلعة 40×30 — كرتون خمس طبقات", 4),
    ("20932", "طحين فاخر مخصص للمخابز — كيس 50 كغ", 3),
    ("20933", "بسكويت شاي مغطى — كرتونة 12 علبة", 2),
    ("20934", "قوالب كيك مقاس 8 — طقم 100 قالب", 1),
    ("20935", "سكر ناعم للتزيين — كيس 10 كغ", 2),
    ("20936", "أكواب ورقية 7 أونصة — رول 1000 كوب", 1),
    ("20937", "صواني تغليف مفرغة الهواء — علبة 50 صينية", 2),
    ("20939", "خميرة فورية — كرتونة 20 كيس", 2),
    ("20940", "مربى تمر بالسمسم — علبة 12 مرطبان", 2),
    ("20941", "دقيق معبأ — كيس 5 كغ", 1),
    ("20942", "ورق كب كيك — رول 500 قطعة", 1),
    ("20943", "شرنك تغليف شفاف 50 سم — رول 500 م", 3),
    ("20944", "ملصقات مطبوعة باركود — رول 1000 ملصق", 2),
    ("20945", "تمر مجهول ممتاز من غور الأردن — كرتونة 10 كغ", 4),
    ("20946", "زيت زيتون بكر من جبال عجلون — تنكة 16 لتر", 3),
    ("20947", "فرن كهربائي مزدوج 6 صواني — مستعمل سنتين", 5),
    ("20948", "مكنسة قهوة تجارية مع مبخر حليب", 4),
    ("20949", "مريول مطاعم قطن مقاوم للبقع — دزينة", 2),
    ("20950", "أقمشة ساتان مستوردة 150 سم — لفة 25 م", 3),
    ("20951", "قوالب إسمنتية مفرغة للجدران الحاملة", 2),
    ("20952", "دهان مطاطي أبيض قابل للغسل — تنكة 18 لتر", 3),
    ("20953", "صيانة أفران ومخابز — أدوات الزيارة", 2),
    ("20954", "تعقيم ومكافحة حشرات للمطاعم — معدات", 1),
    ("20955", "مناديل ورقية بطبقتين — كرتونة 40 علبة", 2),
    ("20956", "قفازات نيتريل سوداء مقاس L — كرتونة 100 زوج", 1),
    ("20957", "أكياس كرتون شفافة بأرضية ذهبية للمعمول", 2),
]


def main():
    strict = "--strict" in sys.argv
    errors = []
    lines = []
    total = 0
    count = 0
    for lid, desc, n_photos in PLAN:
        for n in range(1, n_photos + 1):
            f = OUT / f"{lid}-{n}.webp"
            if not f.exists():
                errors.append(f"مفقود: {f.name}")
                continue
            size = f.stat().st_size
            total += size
            count += 1
            if size > 80 * 1024:
                errors.append(f"فوق 80KB: {f.name} ({size // 1024}KB)")
            with Image.open(f) as img:
                w, h = img.size
                fmt = img.format
            if fmt != "WEBP":
                errors.append(f"ليس webp: {f.name} ({fmt})")
            if max(w, h) > 800:
                errors.append(f"أطول ضلع > 800: {f.name} ({w}x{h})")
            lines.append((f.name, lid, desc, f"{size // 1024}KB", f"{w}x{h}"))
    # ملفات زائدة غير في الخطة
    planned = {f"{l}-{n}.webp" for l, _, p in PLAN for n in range(1, p + 1)}
    extra = [p.name for p in OUT.glob("*.webp") if p.name not in planned]
    if extra:
        errors.append(f"ملفات خارج الخطة: {extra}")
    if total > 4 * 1024 * 1024:
        errors.append(f"المجموع فوق 4MB: {total / 1024 / 1024:.2f}MB")

    body = [
        "# مصدر صور السوق — MARKET-POLISH-R4 (الجزء 4)",
        "",
        "كل صور الإعلانات في هذا المجلد **مولّدة** (توليد مشهدي آلي بمطالبات",
        "تصوير منتجات احترافي، بلا وجوه أشخاص ولا شعارات ولا نص داخل الصورة،",
        "مع سياق أردني حيث يمكن: تمر الغور، وزيت عجلون، ومخازن الجملة).",
        "لا صور من مصادر خارجية، ولا أي روابط خارجية وقت التشغيل —",
        "المكتبة لا تتغير، والملفات تُقدَّم من التطبيق نفسه. المطالبات الكاملة",
        "وسجل التوليد: `scripts-local/gen-market-images.py`",
        "و`logs/gen-market-images-progress.json`.",
        "",
        "| الملف | الإعلان | الوصف | الحجم | الأبعاد | المصدر |",
        "|---|---|---|---|---|---|",
    ]
    for name, lid, desc, size, dims in lines:
        body.append(f"| {name} | {lid} | {desc} | {size} | {dims} | مولّدة |")
    body.append("")
    body.append(f"— المجموع: {count} صورة، {total / 1024:.0f}KB (الحد 4096KB).")
    body.append(f"— الإعلان 20938 (كعك سمسم، photos: 0) بلا صورة عمداً.")
    CREDITS.write_text("\n".join(body) + "\n", encoding="utf-8")
    print(f"CREDITS.md: {count} صورة، المجموع {total / 1024:.0f}KB")
    if errors:
        print("أخطاء:")
        for e in errors:
            print(" -", e)
        if strict:
            sys.exit(1)
    else:
        print("القيود كلها سليمة")


if __name__ == "__main__":
    main()
