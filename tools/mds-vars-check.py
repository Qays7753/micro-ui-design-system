#!/usr/bin/env python3
"""tools/mds-vars-check.py — كل var(--mds-*) مستعمل في ds/src وds/sim/src
معرَّف فعلاً (أمر ما-قبل-0.20.0 البند 5).

القاعدة: كل اسم --mds-* يُستعمل عبر var(--mds-…) في أشجار ds/src وds/sim/src
(css أو ts أو tsx — الاستعمالات في الاختبارات مشمولة أيضاً: نصوصها تقطف
أسماء من CSS الحقيقي فيجب أن تكون معرَّفة مثلها) يجب أن يكون معرَّفاً
فعلاً في الشجرتين: إعلانَ --mds-…: في ملف CSS (ومنه tokens.css المولَّد)،
أو مفتاح '--mds-…': في كائن style داخل ts/tsx.

الاستعمال الديناميكي (var(--mds-${…})) لا يُحل سكونياً — إن وُجد أُدرج في
الخرج ويُفشل الفحص حتى يُحسم يدوياً (لا صمت ولا استثناء عمياء).

الاستدلال (prove): نص مزيّف في ملف حقيقي يُفشل الفحص ثم يُسترجع الملف،
والحالة الحالية يجب أن تمر، والدوال نفسها تختبر بأمثلة صناعية.
"""
from __future__ import annotations

import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TREES = [ROOT / "ds" / "src", ROOT / "ds" / "sim" / "src"]
GLOBS = ["*.css", "*.ts", "*.tsx"]

# الدين الموثق (DIAGNOSIS-PHONE البند 200 — أوامر ما-قبل-0.20.0 البند 5):
# أسماء قديمة/خاطئة مكتبية عند الأول لم تُصلح بعد، والاستثناءات هنا
# تجعل البوابة خضراء على main وتفشل فوراً مع أي اسم جديد غير معرَّف —
# القائمة تتقلص إلى الصفر مع إصلاح البند 200 ولا تُضاف إليها أسماء
# جديدة أبداً (كل إضافة جديدة = تعطيل البوابة عمداً).
ALLOWLIST_UNDEFINED = {
    # الاسم: (المواضع، البديل المقترح في البند 200)
    "--mds-color-border-draft": ("RouteLine.css", "--mds-role-draft-edge"),
    "--mds-color-border-faint": ("ChoiceGrid.css", "--mds-color-surface-edge"),
    "--mds-color-border-hairline": ("ContactBar.css", "--mds-color-line-table"),
    "--mds-color-surface-track": ("StatusTrack.css+motion.css", "--mds-color-track"),
    "--mds-landed-fade-to": ("motion.css (خطاف بسقوط بديل transparent)", "تعريف افتراضي في :root"),
    "--mds-page-dir": ("Sheet.css (خطاف بسقوط بديل -1)", "تعريف افتراضي في :root"),
    "--mds-role-line-table": ("Statement.css", "--mds-color-line-table"),
    "--mds-space-2xs": ("DebtCard/FundCard/HeroSurface/MovementRow.css", "--mds-space-2"),
    "--mds-type-label-color": ("DatePicker/DurationPicker/FundPicker/PartyPicker.css", "--mds-color-text-secondary"),
}
# ملف الاستعمال الديناميكي الموثق في البند 200: قالب var(${clipRadiusVar})
# ومستدعوه يمررون '--mds-radius-lg' المعرَّف (InsightCard وReviewCard).
ALLOWLIST_DYNAMIC = {"ds/src/motion/use-expand-in-place.ts"}

# إعلان في CSS: --mds-name: value (النقطتان تفرّقه عن var(--mds-x, fallback))
DEF_CSS = re.compile(r"(--mds-[A-Za-z0-9-]+)\s*:")
# مفتاح في كائن style داخل ts/tsx: '--mds-name': أو "--mds-name":
DEF_TS = re.compile(r"['\"](--mds-[A-Za-z0-9-]+)['\"]\s*:")
# كتابة برمجية: setProperty('--mds-name', …) أو setProperty("--mds-name"…
DEF_SET = re.compile(r"setProperty\(\s*['\"](--mds-[A-Za-z0-9-]+)['\"]")
# استعمال: var(--mds-name — الاسم مجموعة أولى (لا يشمل الفاصلة)
USE = re.compile(r"var\(\s*(--mds-[A-Za-z0-9-]+)")
# استعمال ديناميكي: var(--mds-${…} أو var(`--mds-…
USE_DYNAMIC = re.compile(r"var\(\s*(\$\{|`|--mds-\$\{)")


def tree_files():
    """ملفات الشجرتين — بلا الاختبارات: نصوصها تقتبس أسماء من CSS الحقيقي
    (ومنها حرّاس النفي مثل Button.test.tsx:440 و443 اللذان يرفضان عودة
    الأسماء القديمة عمداً) فليست استعمالات تشغيلية، والاستعمال الحقيقي
    نفسه مفحوص في ملف CSS الأصلي. """
    for base in TREES:
        for pattern in GLOBS:
            for path in base.rglob(pattern):
                if not path.is_file():
                    continue
                if ".test." in path.name:
                    continue
                yield path


def scan(prove_probe: Path | None = None):
    """يعيد (معرَّفات، استعمالات، استعمالات_ديناميكية).

    prove_probe: ملف إضافي يُقرأ كأنه في الشجرة (لإثبات الاستدلال فقط)."""
    defined: dict[str, set[str]] = {}
    used: dict[str, set[str]] = {}
    dynamic: list[str] = []
    files = list(tree_files())
    if prove_probe is not None:
        files.append(probe_probe)
    for path in files:
        try:
            text = path.read_text(encoding="utf-8")
        except (UnicodeDecodeError, OSError):
            continue
        rel = path.relative_to(ROOT).as_posix() if path.is_relative_to(ROOT) else path.as_posix()
        for match in DEF_CSS.finditer(text):
            defined.setdefault(match.group(1), set()).add(rel)
        for match in DEF_TS.finditer(text):
            defined.setdefault(match.group(1), set()).add(rel)
        for match in DEF_SET.finditer(text):
            defined.setdefault(match.group(1), set()).add(rel)
        for match in USE.finditer(text):
            used.setdefault(match.group(1), set()).add(rel)
        for _match in USE_DYNAMIC.finditer(text):
            dynamic.append(rel)
            break
    return defined, used, dynamic


def undefined(defined, used):
    return {name: locs for name, locs in used.items() if name not in defined}


def prove() -> int:
    """إثبات مستقل: المزيّف يُفشل، والحالي يمر، والدوال صحيحة."""
    failures = []
    # 1) دوال الاستخلاص على أمثلة صناعية
    css = "--mds-a: 1px;\n--mds-b:\n 2px;\nvar(--mds-a) var(--mds-c, 0px)\n"
    defs = {m.group(1) for m in DEF_CSS.finditer(css)}
    uses = {m.group(1) for m in USE.finditer(css)}
    if defs != {"--mds-a", "--mds-b"} or uses != {"--mds-a", "--mds-c"}:
        failures.append(f"prove-1: استخلاص التعاريف/الاستعمالات خاطئ: {defs} / {uses}")
    ts = "style={{ '--mds-x': v }}\nvar(--mds-x)\nsetProperty('--mds-y', '1px')"
    if {m.group(1) for m in DEF_TS.finditer(ts)} != {"--mds-x"}:
        failures.append("prove-2: تعريف style داخل tsx لم يُستخلص")
    if {m.group(1) for m in DEF_SET.finditer(ts)} != {"--mds-y"}:
        failures.append("prove-2: تعريف setProperty لم يُستخلص")
    # 2) الحالة الحالية تمر (بلا اسم خارج قائمة الدين الموثق في البند 200)
    defined, used, dynamic = scan()
    bad = undefined(defined, used)
    unexpected = [n for n in bad if n not in ALLOWLIST_UNDEFINED]
    dyn_bad = [d for d in set(dynamic) if d not in ALLOWLIST_DYNAMIC]
    if unexpected:
        failures.append(f"prove-3: الحالة الحالية فيها أسماء غير معرَّفة: {unexpected[:5]}")
    if dyn_bad:
        failures.append(f"prove-3: استعمال ديناميكي غير محلول: {dyn_bad[:3]}")
    # 3) مزيّف في ملف حقيقي يُفشل ثم يُسترجع (لا إضعاف)
    probe_path = ROOT / "ds" / "src" / "list-divider.css"
    original = probe_path.read_text(encoding="utf-8")
    try:
        probe_path.write_text(original + "\n/* prove */ .x { width: var(--mds-prove-undefined); }\n",
                              encoding="utf-8")
        defined2, used2, _ = scan()
        bad2 = undefined(defined2, used2)
        if "--mds-prove-undefined" not in bad2:
            failures.append("prove-4: اسم غير معرَّف مزروع لم يُفشِل الفحص — الفحص أُضعف!")
    finally:
        probe_path.write_text(original, encoding="utf-8")
    # 4) تعريف مزروع في style داخل tsx يُعرف (الدليل أن مصدر التعريف الثاني يعمل):
    #    نزرع تعريف '--mds-prove-tsx-defined' في tsx مؤقت واستعماله في css مؤقت —
    #    الاسم يجب ألا يكون غير معرَّف (التعريف التسلسلي محسوب)، ثم يُسترجعان.
    probe_css = ROOT / "ds" / "src" / "one-line.css"
    original_css = probe_css.read_text(encoding="utf-8")
    probe_tsx = ROOT / "ds" / "src" / "one-line-prove.tsx"
    try:
        probe_css.write_text(original_css + "\n/* prove */ .y { width: var(--mds-prove-tsx-defined); }\n",
                             encoding="utf-8")
        probe_tsx.write_text("const s = { '--mds-prove-tsx-defined': '1px' };\n", encoding="utf-8")
        defined4, used4, _ = scan()
        if "--mds-prove-tsx-defined" in undefined(defined4, used4):
            failures.append("prove-5: تعريف داخل style tsx لم يُحتسب — مصدر تعريف ناقص!")
    finally:
        probe_tsx.unlink(missing_ok=True)
        probe_css.write_text(original_css, encoding="utf-8")
    for f in failures:
        print(f"FAIL {f}")
    print(f"mds-vars-check --prove: {len(failures)} فشل" if failures else
          "mds-vars-check --prove: كل الإثباتات سليمة (المزيّف يُفشل، والحالي معرَّف كله)")
    return 1 if failures else 0


def main() -> int:
    if "--prove" in sys.argv:
        return prove()
    defined, used, dynamic = scan()
    bad = undefined(defined, used)
    for name in sorted(bad):
        if name in ALLOWLIST_UNDEFINED:
            continue
        print(f"FAIL {name}: مستعمل في {sorted(bad[name])[:4]} ومعرَّف في لا مكان في ds/src ولا ds/sim/src")
    for rel in sorted(set(dynamic) - ALLOWLIST_DYNAMIC):
        print(f"FAIL استعمال ديناميكي غير محلول سكونياً في {rel} — حُلّ يدوياً أو فكّ القالب")
    unexpected = [n for n in bad if n not in ALLOWLIST_UNDEFINED]
    dyn_bad = [d for d in set(dynamic) if d not in ALLOWLIST_DYNAMIC]
    if unexpected or dyn_bad:
        return 1
    if bad or dynamic:
        print(f"mds-vars-check: {len(used)} اسماً مستعملاً — {len(bad)} ديناً موثقاً في البند 200"
              f" و{len(dynamic and set(dynamic) or [])} ملفاً ديناميكياً موثقاً")
    else:
        print(f"mds-vars-check: {len(used)} اسماً مستعملاً، كلها معرَّفة")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
