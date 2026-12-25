#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""الوكيل الرابع — القرار 76 ب4: الفحص البصري لصور المركبات.

شروط الصورة: نوع المركبة مطابق لبيانات السائق، مركبة عمل نظيفة في مكان
أردني طبيعي، إضاءة نهارية، لا لوحة أرقام مقروءة، لا شعار ولا اسم شركة،
لا نص، لا أشخاص بوجوه ظاهرة، ونسبة 4:3.
النتيجة في logs/delivery-vehicles-vlm.json.
Usage: python3 scripts-local/vlm-delivery-vehicles.py [--all]
"""
import json
import subprocess
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
OUT = REPO / "ds" / "sim" / "public" / "delivery" / "vehicles"
LOG = REPO / "logs" / "delivery-vehicles-vlm.json"
PROMPT = (
    "أنت فاحص امتثال لصور مركبات. انظر جيداً: إن وُجد في الصورة أي عنصر "
    "ممنوع مما يلي فأجب VIOLATION مع ذكره، وإن لم يوجد أي منها فأجب OK "
    "فقط. العناصر الممنوعة هي: (١) لوحة أرقام يمكن قراءة أحرفها أو "
    "أرقامها. (٢) شعار أو علامة تجارية أو شارة مصنّع (على الشبك أو "
    "المؤخرة أو العجلات). (٣) أي نص أو كتابة مقروءة على المركبة أو "
    "خلفيتها. (٤) وجه إنسان ظاهر. مكان اللوحة الفارغ والجسم الأملس "
    "بلا شارة ليسا مخالفة بل هو المطلوب."
)
KEYWORDS = ("لوحة", "شعار", "علامة", "نص", "كتابة", "وجه", "شخص",
            "violation", "مخالفة")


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
