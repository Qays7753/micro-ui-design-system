#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""ds-sim-raw — الرسم الخام في المحاكي (جولة المكوّنات، البند 2).

القاعدة (coordinator/ROUND-COMPONENTS.md): «المكوّن في المكتبة هو الصحيح
والكامل، والمحاكي يستعمله فقط». هذه البوابة تعدّ ما يخرج عن القاعدة في
‎ds/sim/src/**/*.{ts,tsx,css} (الاختبارات مستثناة، وأدوات المحاكي نفسها
مستثناة بالاسم — config.json «sim_raw_exempt_files»):

  rawButtons        عنصر ‎<button> خام في TSX (زر مكتبة موجود: Button/IconButton/…)
  outsideOverrides  قاعدة CSS في ملفات المحاكي منتقيها يصيب صنف مكتبة معرَّفاً
                    في ds/src (الشاشة تغيّر شكل المكوّن من خارجه → المكوّن
                    ينقصه خيار). الأصناف التي تبدأ بـmds- وتُعرَّف في المحاكي
                    نفسه لا تُعدّ تجاوزاً (ليست مكوّناً)
  colorValues       قيم لون خامّة: ‎#rgb/#rrggbb/#rrggbbaa وrgb()/rgba()/hsl()
  rawPx             أطوال px خامّة

الأرقام المثبّتة: config.json «sim_raw_pins» = ملف → الأرقام الأربعة.
الرقم ينزل ولا يزيد:
  - فوق المثبّت → FAIL (زيادة)
  - تحت المثبّت → FAIL (المثبّت متقادم — أنزله إلى الرقم الحالي، فلا يعود
    الرقم القديم يوماً بلا تعديل صريح هنا)
  - ملف في النطاق بلا سطر مثبّت → FAIL (ملف جديد بلا تثبيت)
  - سطر مثبّت لملف لم يعد موجوداً → FAIL (سطر ميت)
كل ملف في النطاق له سطر، فيصير كل انخفاض مكتوباً ولا يتراجع.

الاستعمال:
  uv run python tools/ds-gates/ds-sim-raw.py            # الحالة الحالية
  uv run python tools/ds-gates/ds-sim-raw.py --print-pins   # اطبع الأسطر الحالية
  uv run python tools/ds-gates/ds-sim-raw.py --prove     # شواهد bad/clean
"""
import json
import re
import sys
from pathlib import Path

from common import CONFIG, Gate, gate_main, strip_comments, rel_of

METRICS = ("rawButtons", "outsideOverrides", "colorValues", "rawPx")

TEST_EXCLUDE = ["ds/sim/src/**/*.test.ts", "ds/sim/src/**/*.test.tsx"]

BUTTON_RE = re.compile(r"<\s*button\b")
COLOR_RE = re.compile(
    r"#[0-9a-fA-F]{3}\b|#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{8}\b"
    r"|\brgba?\(\s*[\d.]|\bhsla?\(\s*[\d.]")
PX_RE = re.compile(r"(?<![\w.])-?\d+(?:\.\d+)?px\b")
# أبسط قارئ قواعد: الكتلة الداخلية «منتقي { إعلانات }» — @media تحيط بها ولا تُعدّ هي.
CSS_RULE_RE = re.compile(r"([^{}]+)\{([^{}]*)\}", re.S)
MDS_CLASS_RE = re.compile(r"\.(mds-[a-z0-9-]+)")


def _config_for(target):
    """Pins and exemptions from the repo config, or from a fixture-local copy
    (tools/ds-gates/config.json under --target) so --prove fixtures carry
    their own pins."""
    local = Path(target) / "tools" / "ds-gates" / "config.json"
    if Path(target).resolve() != Path(__file__).resolve().parents[2] and local.is_file():
        try:
            return json.loads(local.read_text(encoding="utf-8"))
        except Exception:
            pass
    return CONFIG


def library_classes(target):
    """Every .mds-* class the LIBRARY defines (ds/src/**/*.css) — the set an
    outside override must hit."""
    names = set()
    base = Path(target) / "ds" / "src"
    for path in base.rglob("*.css"):
        if "tokens" in path.parts and path.name in ("tokens.css", "tailwind-theme.css"):
            continue
        try:
            text = strip_comments(path.read_text(encoding="utf-8"))
        except Exception:
            continue
        names.update(MDS_CLASS_RE.findall(text))
    return names


def count_file(path, rel, lib_classes, exempt_selectors):
    raw = path.read_text(encoding="utf-8")
    code = strip_comments(raw)
    counts = dict.fromkeys(METRICS, 0)
    details = {m: [] for m in METRICS}
    if path.suffix == ".tsx":
        for m in BUTTON_RE.finditer(code):
            counts["rawButtons"] += 1
            details["rawButtons"].append(code.count("\n", 0, m.start()) + 1)
    if path.suffix == ".css":
        for m in CSS_RULE_RE.finditer(code):
            selector = m.group(1).strip()
            if not selector or selector.startswith("@"):
                continue
            if any(selector.startswith(p) or (" " + p) in selector for p in exempt_selectors):
                continue
            hit = [c for c in MDS_CLASS_RE.findall(selector) if c in lib_classes]
            if hit:
                counts["outsideOverrides"] += 1
                details["outsideOverrides"].append((code.count("\n", 0, m.start()) + 1, sorted(set(hit))))
    for kind, rx in (("colorValues", COLOR_RE), ("rawPx", PX_RE)):
        for m in rx.finditer(code):
            counts[kind] += 1
            details[kind].append((code.count("\n", 0, m.start()) + 1, m.group(0)))
    return counts, details


def run(gate: Gate, target, args):
    cfg = _config_for(target)
    pins = cfg.get("sim_raw_pins", {})
    exempt_files = cfg.get("sim_raw_exempt_files", {})
    exempt_selectors = tuple(cfg.get("sim_raw_exempt_selectors", []))
    if not pins:
        gate.na("ds-sim-raw/pins", "no sim_raw_pins in config.json — run --print-pins")
        return
    lib_classes = library_classes(target)
    base = Path(target) / "ds" / "sim" / "src"
    if not base.is_dir():
        gate.na("ds-sim-raw/scan", "no ds/sim/src under target")
        return
    files = []
    for pattern in ("*.ts", "*.tsx", "*.css"):
        for path in sorted(base.rglob(pattern)):
            rel = path.relative_to(Path(target)).as_posix()
            if rel.endswith((".test.ts", ".test.tsx")):
                continue
            if any(rel == k or (k.endswith("/**") and rel.startswith(k[:-2])) for k in exempt_files):
                continue
            files.append((path, rel))
    scanned = 0
    for path, rel in files:
        if rel not in pins:
            gate.fail("ds-sim-raw/pinned", f"{rel}: in scope but has no pin — add its sim_raw_pins line")
            continue
        counts, details = count_file(path, rel, lib_classes, exempt_selectors)
        pin = pins[rel]
        scanned += 1
        for metric in METRICS:
            want = pin.get(metric)
            if want is None:
                gate.fail("ds-sim-raw/pinned", f"{rel}: pin lacks '{metric}'")
                continue
            if counts[metric] > want:
                extra = details[metric][want:want + 3]
                gate.fail(f"ds-sim-raw/{metric}", f"{rel}: {counts[metric]} > pinned {want} (went UP) — e.g. {extra}")
            elif counts[metric] < want:
                gate.fail(f"ds-sim-raw/{metric}", f"{rel}: {counts[metric]} < pinned {want} — lower the pin to {counts[metric]}")
    for rel in pins:
        if not (Path(target) / rel).is_file():
            gate.fail("ds-sim-raw/pinned", f"{rel}: pinned but file no longer exists — remove the line")
    if not gate.failed:
        gate.ok("ds-sim-raw/pinned", f"{scanned} files scanned, every metric at or below its pin, {len(exempt_files)} tooling files exempt by name")
    for rel in sorted(exempt_files):
        gate.ok("ds-sim-raw/exempt", f"{rel} — {exempt_files[rel]}")


def print_pins():
    """Write the current counts as the sim_raw_pins block (first adoption)."""
    target = Path(__file__).resolve().parents[2]
    cfg = CONFIG
    exempt_files = cfg.get("sim_raw_exempt_files", {})
    exempt_selectors = tuple(cfg.get("sim_raw_exempt_selectors", []))
    lib_classes = library_classes(target)
    base = target / "ds" / "sim" / "src"
    out = {}
    for pattern in ("*.ts", "*.tsx", "*.css"):
        for path in sorted(base.rglob(pattern)):
            rel = path.relative_to(target).as_posix()
            if rel.endswith((".test.ts", ".test.tsx")):
                continue
            if any(rel == k or (k.endswith("/**") and rel.startswith(k[:-2])) for k in exempt_files):
                continue
            counts, _ = count_file(path, rel, lib_classes, exempt_selectors)
            out[rel] = counts
    path = target / "tools" / "ds-gates" / "config.json"
    text = path.read_text(encoding="utf-8")
    block = json.dumps(out, ensure_ascii=False, indent=2)
    block = "\n".join(("  " + ln if i else ln) for i, ln in enumerate(block.splitlines()))
    key = '"sim_raw_pins": '
    if key in text:
        start = text.index(key) + len(key)
        depth, i = 0, start
        while i < len(text):
            if text[i] == "{":
                depth += 1
            elif text[i] == "}":
                depth -= 1
                if depth == 0:
                    break
            i += 1
        text = text[:start] + block + text[i + 1:]
    else:
        text = text.rstrip()
        assert text.endswith("}")
        text = text[:-1].rstrip() + ',\n  "sim_raw_pins": ' + block + "\n}\n"
    path.write_text(text, encoding="utf-8")
    json.loads(path.read_text(encoding="utf-8"))  # must stay valid JSON
    print(f"wrote sim_raw_pins for {len(out)} files → {path.relative_to(target)}")
    return 0


if __name__ == "__main__":
    if "--print-pins" in sys.argv:
        raise SystemExit(print_pins())
    raise SystemExit(gate_main("ds-sim-raw", run))
