#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""الوكيل الرابع — DELIVERY-PHOTOS-R4 الجزء 2: الفحص البصري لصور السائقين.

يمر على كل webp في public/delivery ويسأل نموذج الرؤية عن شروط هذه
الجولة (صورة شخصية مولّدة لسائق): لا نص مقروء، ولا شعار أو علامة
تجارية، ولا لوحة أرقام مقروءة، ولا تشبيه بشخص معروف/مشهور، وأن
الشخص بالغ بمظهر طبيعي بلباس عمل عادي وخلفية هادئة، وأن التأطير
نصفية من الصدر لأعلى تصلح لقص 4:5 و1:1 ومصغّر من المركز.
النتيجة في logs/delivery-images-vlm.json.
Usage: python3 scripts-local/vlm-delivery-images.py [--all]
"""
import json
import subprocess
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
OUT = REPO / "ds" / "sim" / "public" / "delivery"
LOG = REPO / "logs" / "delivery-images-vlm.json"
PROMPT = (
    "هذه صورة شخصية مولّدة لسائق توصيل في محاكاة تطبيق. افحصها بدقة وأجب "
    "بصيغة: OK إن تحققت كل الشروط، أو VIOLATION: <المخالفة>. الشروط: "
    "١) لا نص مقروء ولا كتابة داخل الصورة. ٢) لا شعار ولا علامة تجارية. "
    "٣) لا لوحة أرقام مركبة مقروءة. ٤) الشخص بالغ بمظهر طبيعي بلباس عمل "
    "عادي وخلفية هادئة. ٥) التأطير نصفية من الصدر لأعلى والرأس والكتفان "
    "في مركز الإطار بحيث تصلح لقص 4:5 و1:1 ومصغّر مربع من المركز. "
    "٦) لا تبدو صورة شخص معروف أو مشهور."
)

KEYWORDS = ("نص", "شعار", "علامة", "لوحة", "مشهور", "معروف", "violation",
            "مخالفة", "بالغ", "مركز")


def check(f: Path) -> str:
    r = subprocess.run(["z-ai", "vision", "-p", PROMPT, "-i", str(f)],
                       capture_output=True, text=True, timeout=120)
    try:
        data = json.loads(r.stdout[r.stdout.index("{"):])
        return data["choices"][0]["message"]["content"].strip()
    except Exception:  # noqa: BLE001
        return f"ERR: {r.stdout[-200:]} {r.stderr[-200:]}"


def main():
    files = sorted(OUT.glob("*.webp"))
    prev = {}
    if LOG.exists() and "--all" not in sys.argv:
        try:
            prev = json.loads(LOG.read_text(encoding="utf-8"))
        except Exception:  # noqa: BLE001
            prev = {}
    out = dict(prev)
    for f in files:
        if f.name in out:
            continue
        answer = check(f)
        ok = answer.startswith("OK") and "VIOLATION" not in answer.upper()
        out[f.name] = {"ok": ok, "answer": answer[:400]}
        LOG.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
        print(("OK  " if ok else "?!  ") + f.name + " — " + answer[:160], flush=True)
    bad = [k for k, v in out.items() if not v["ok"]]
    print(f"— {len(out)} مفحوصة، {len(bad)} تحتاج إعادة توليد: {bad}")


if __name__ == "__main__":
    main()
