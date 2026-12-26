#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""الوكيل الرابع — MARKET-POLISH-R4 الجزء 4: الفحص البصري لكل صور السوق.

يمر على كل webp في public/market ويسأل نموذج الرؤية: هل في الصورة نص
مقروء أو شعار أو علامة تجارية أو وجه إنسان؟ من ظُنّ فيه شيء يُدرج في
قائمة إعادة التوليد. النتيجة في logs/market-images-vlm.json.
Usage: .venv/bin/python scripts-local/vlm-market-images.py [--all]
"""
import json
import subprocess
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
OUT = REPO / "ds" / "sim" / "public" / "market"
LOG = REPO / "logs" / "market-images-vlm.json"
PROMPT = ("افحص هذه الصورة بدقة: هل فيها أي نص مقروء (حروف أو أرقام كلمة "
          "مفهومة) أو شعار أو علامة تجارية أو وجه إنسان؟ أجب بصيغة: "
          "OK أو VIOLATION: <ماوجد>.")

KEYWORDS = ("نص", "شعار", "علامة", "وجه", "violation", "نصوص", "كلمة", "حروف")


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
        out[f.name] = {"ok": ok, "answer": answer[:300]}
        LOG.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
        print(("OK  " if ok else "?!  ") + f.name + " — " + answer[:120], flush=True)
    bad = [k for k, v in out.items() if not v["ok"]]
    print(f"— {len(out)} مفحوصة، {len(bad)} تحتاج إعادة توليد: {bad}")


if __name__ == "__main__":
    main()
