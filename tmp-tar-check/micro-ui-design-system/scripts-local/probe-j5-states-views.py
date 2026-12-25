#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-j5-states-views.py — البند 6 من الجزء 1 (أمر الوكيل الخامس):
عقد ds-states نفسه (23.2: الضغط والتعطيل يغيّران النمط) على شريحة جناح
اسأل [927:1048) — المكوّنات الثلاثة الجديدة وحدائقها — على المحركين،
وبعرضين 320 و360، وبخطين 100% و200%.

الآلية: نفس منطق البوابة حرفياً (استيرادها بـ importlib وتشغيل run) مع
تغيير عرض الإطار عبر DEFAULT_CONTEXT، والخط عبر غلاف wait_lab_ready يضبط
documentElement.style.fontSize بعد التحميل قبل جمع العناصر — فلا يُعاد
اختراع أي قياس ولا يُضعّف شيء: البوابة نفسها تحكم.
التركيبة 360/100% هي تشغيل البوابة المعياري نفسه (لا تكرار هنا).
"""
import importlib.util
import sys
import types
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools" / "ds-gates"))

import common  # noqa: E402

spec = importlib.util.spec_from_file_location("ds_states", ROOT / "tools" / "ds-gates" / "ds-states.py")
ds_states = importlib.util.module_from_spec(spec)
spec.loader.exec_module(ds_states)

SLICE = "927:1048"
COMBOS = [
    (320, 100),
    (320, 200),
    (360, 200),
]

# optional CLI filter: "320:100" style (width:font)
if len(sys.argv) > 1:
    w, f = sys.argv[1].split(":")
    COMBOS = [(int(w), int(f))]


def run_combo(width, font):
    original_wait = common.wait_lab_ready

    def wait_scaled(page, marker="[data-ds-check]", timeout_ms=5000):
        original_wait(page, marker, timeout_ms)
        page.evaluate(
            "() => { document.documentElement.style.fontSize = '%d%%'; }" % font
        )
        page.wait_for_timeout(400)

    common.wait_lab_ready = wait_scaled
    ds_states.wait_lab_ready = wait_scaled
    common.DEFAULT_CONTEXT["viewport"]["width"] = width
    try:
        gate = common.Gate("ds-states")
        args = types.SimpleNamespace(slice=SLICE, engine="both", target=None, prove=False, out=None)
        ds_states.run(gate, str(ROOT), args)
        bad = gate.failed
        print(f"== {width}px / {font}%: " + ("GREEN" if not bad else f"{len(bad)} FAILURES"))
        for _, _, detail in bad:
            print("   FAIL:", detail)
        return not bad
    finally:
        common.wait_lab_ready = original_wait
        ds_states.wait_lab_ready = original_wait
        common.DEFAULT_CONTEXT["viewport"]["width"] = 360


def main():
    all_green = True
    for width, font in COMBOS:
        all_green = run_combo(width, font) and all_green
    print("VIEWS VERDICT:", "ALL GREEN" if all_green else "FAILURES ABOVE")
    return 0 if all_green else 1


if __name__ == "__main__":
    raise SystemExit(main())
