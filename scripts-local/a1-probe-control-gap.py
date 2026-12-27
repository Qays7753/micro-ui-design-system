#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""a1-probe-control-gap.py — قياس المسافة بين الدائرة/المربع والنص في
Radio وCheckbox داخل نماذج العمليات («إيداع أو سحب شخصي» و«مصروف أو
شراء» و«تحصيل أو سداد») على المحركين وبخط 100% و200% — قبل إصلاح
--mds-space-3 المعلّق وبعده (نفس السكربت: الوسم في المخرجات)."""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "ds" / "tools"))
sys.path.insert(0, str(ROOT / "tools" / "ds-gates"))
import importlib.util  # noqa: E402
import os  # noqa: E402
spec = importlib.util.spec_from_file_location("dsc", ROOT / "ds" / "tools" / "design-standard-check.py")
dsc = importlib.util.module_from_spec(spec)
spec.loader.exec_module(dsc)
from common import browser_session, LocalServer  # noqa: E402

TAG = sys.argv[1] if len(sys.argv) > 1 else "run"

MEASURE_JS = """() => {
  const out = { radios: [], checkboxes: [] };
  const gapOf = (control, text) => {
    const cr = control.getBoundingClientRect(), tr = text.getBoundingClientRect();
    // RTL: العنصر الأول (الدائرة/المربع) على اليمين، والنص يساره —
    // المسافة = حافة الدائرة اليسرى − حافة النص اليمنى.
    return Math.round((cr.left - tr.right) * 10) / 10;
  };
  document.querySelectorAll('.mds-radio-row').forEach((row) => {
    const c = row.querySelector('.mds-radio-circle');
    const t = row.querySelector('.mds-radio-text');
    if (c && t) out.radios.push({ label: (t.textContent || '').trim().slice(0, 28), gap: gapOf(c, t) });
  });
  document.querySelectorAll('.mds-checkbox').forEach((row) => {
    const b = row.querySelector('.mds-checkbox-box');
    const t = row.querySelector('.mds-checkbox-text');
    if (b && t) out.checkboxes.push({ label: (t.textContent || '').trim().slice(0, 28), gap: gapOf(b, t) });
  });
  const cs = getComputedStyle(document.querySelector('.mds-control-text') || document.body);
  out.controlTextMargin = cs.marginInlineStart || cs.marginLeft;
  return out;
}"""

CLOSE_SHEET = """() => { const s = document.querySelector('.mds-sheet');
  const b = s && (s.querySelector('.mds-sheet-close button') || s.querySelector('button[aria-label]'));
  if (b) b.click(); }"""

FORMS = [
    ("owner", "إيداع أو سحب شخصي"),
    ("expense", "مصروف أو شراء"),
    ("collect_pay", "تحصيل أو سداد"),
]


def main():
    import tempfile
    serve_root = Path(tempfile.mkdtemp(prefix="a1-gap-sim-"))
    sub = serve_root / "micro-ui-design-system"
    sub.mkdir()
    # مقت الأصول في الرابط الأساسي نفسه للنشر (بلا نسخة كاملة)
    for item in (ROOT / "ds" / "sim" / "dist").iterdir():
        (sub / item.name).symlink_to(item.resolve())
    server = LocalServer(serve_root)
    url = server.start() + "/micro-ui-design-system/"
    results = {"tag": TAG, "url": url, "engines": {}}
    for engine in ("chromium", "webkit"):
        with browser_session(engine) as session:
            per = {}
            # صفحة جديدة لكل (خط، نموذج) — لا اعتماد على إغلاق الورقة،
            # وتوكيد أن الورقة المفتوحة هي النموذج المطلوب نفسه.
            for font in (100, 200):
                for tile, name in FORMS:
                    page = session.page(viewport={"width": 390, "height": 844}, device_scale_factor=3,
                                       has_touch=True, is_mobile=True)
                    key = f"f{font}:{tile}"
                    try:
                        page.goto(url, wait_until="load", timeout=30000)
                        dsc.enter_role(page, "owner", font)
                        dsc.tap(page, f'[aria-label="{name}"]', name)
                        page.wait_for_selector(".mds-sheet", timeout=8000)
                        page.wait_for_timeout(700)
                        label = page.evaluate(
                            "() => (document.querySelector('.mds-sheet')?.getAttribute('aria-label') || '')")
                        if name not in label:
                            per[key] = f"WRONG SHEET: aria-label={label!r}"
                        else:
                            per[key] = page.evaluate(MEASURE_JS)
                    except Exception as exc:  # noqa: BLE001
                        per[key] = f"{type(exc).__name__}: {exc}"[:300]
                    finally:
                        page.close()
            results["engines"][engine] = per
    server.stop()
    out_path = ROOT / "logs" / f"radio-checkbox-gap-{TAG}.json"
    out_path.write_text(json.dumps(results, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"saved {out_path}")
    for engine, per in results["engines"].items():
        for key, val in sorted(per.items()):
            if isinstance(val, dict):
                radios = "; ".join(f"{r['label']}={r['gap']}" for r in val.get("radios", []))
                checks = "; ".join(f"{c['label']}={c['gap']}" for c in val.get("checkboxes", []))
                print(f"[{engine}/{key}] margin={val.get('controlTextMargin')} radio: {radios} checkbox: {checks}")
            else:
                print(f"[{engine}/{key}] PROBLEM {val}")


if __name__ == "__main__":
    main()
