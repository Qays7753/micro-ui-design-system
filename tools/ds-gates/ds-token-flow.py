#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""ds-token-flow — جولة الأساس (البند 6): تغيير الرمز الواحد في tokens.json
يغيّره في كل مكان — وما لم يتغيّر إلا لونٌ يدوي.

  1. (ساكن) كل اسم --mds-* يُستعمل في var() داخل ds/src يجب أن يكون
     معرّفاً: في tokens.css المولَّد أو بتعريف محلي في CSS المكوّن، أو
     مضبوطاً زمن التشغيل من المكوّن نفسه — القائمة الأخيرة موثقة بالاسم
     والسبب في config.json (token_flow_runtime) وما خرج عنها مخالفة.
  2. (تحوير) نسخة مؤقتة من docs/design-system/tokens.json: الأسماء
     الخمسة التي أمرت بها الجولة — canvas وsurface والأسماء الثلاثة
     (role.primary-bg وrole.hero-bg وrole.chosen-bg) — توجَّه إلى ألوان
     مرقاب (مداخل color بقيم حرفية — إحالة اسم في color تولّد قيمة
     باطلة فتشفّف العنصر، ومداخل role بإحالات كنموطها). ومعها توأماتها
     المتساوية القيمة التي قرر البند 3 استقلالها (surface-well و
     on-anchor وentity-bg-canvas وon-dark وbrand-anchor): كي لا يبقى أحد
     على القيمة القديمة من حقه فلا يبقى عليها إلا لونٌ يدوي مرمّز —
     ثم توليد الرموز وبناء المختبر.
  3. (متصفح) chromium يعدّ كل عنصر (الجسم نفسه معه) بقيت خلفيته أو لونه
     أو حده أو تعبئته على القيمة القديمة (معتمدة تماماً — الشفاف جزئياً
     مثل on-anchor-secondary قيمة أخرى فلا تُطابق). الاستثناءات بالاسم
     والسبب: الحقول الأصلية input/select/textarea بمظهر المتصفح
     الافتراضي (ليست لوناً مكتوباً)، وكل عنصر داخل svg (الشعار وصور
     الرسوم التوضيحية بألوانها الثابتة — منها أيقونات عرض المختبر)، وما
     يحمل قناعاً (mask-image). وكل مرقاب من الخمسة يجب أن يصل عنصراً
     واحداً على الأقل: الرمز حي ويصل.
  4. (الاستعادة) كل ملف سبعة (tokens.json والخمسة المولَّدة وstandalone
     وButton.css إن لزم) يُنسخ احتياطاً بايت-بالبايت ويُستعاد كذلك في
     finally — البوابة لا تترك شجرة متسخة أبداً.
  5. (--self-test) الدليل المطلوب: يلصق مؤقتاً background-color
     بالقيمة القديمة على .mds-button ويبني ويتوقع أن يعثر عليه الفحص —
     البوابة تخفق عند اللون اليدوي — ثم يستعيد كل شيء.

تشغيلها من جذر المستودع:
  uv run python tools/ds-gates/ds-token-flow.py              # البوابة
  uv run python tools/ds-gates/ds-token-flow.py --self-test # إثبات الفشل عند اليدوي
"""
from __future__ import annotations

import json
import re
import subprocess
import sys
from pathlib import Path

GATES_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(GATES_DIR))
from common import (  # noqa: E402
    CONFIG,
    DEFAULT_CONTEXT,
    ROOT,
    Gate,
    LocalServer,
    browser_session,
    gate_main,
    wait_lab_ready,
)

DS = ROOT / "ds"
TOKENS = ROOT / "docs" / "design-system" / "tokens.json"
STANDALONE = ROOT / "previews" / "ds-lab" / "standalone.html"
GENERATED = [
    DS / "src" / "tokens" / "tokens.css",
    DS / "src" / "tokens" / "tokens.ts",
    DS / "src" / "tokens" / "tailwind-theme.css",
    DS / "src" / "motion" / "tokens.ts",
    DS / "sim" / "src" / "motion" / "tokens.ts",
]
BUTTON_CSS = DS / "src" / "components" / "Button" / "Button.css"

# الأسماء الخمسة التي أمرت الجولة بتحويرها + توأماتها المتساوية القيمة
# (قرار البند 3: معانٍ مستقلة): القيم القديمة الثلاث (E8ECEF/FFFFFF/
# 0E3E46) لا يحملها في tokens.json غير هذه الأسماء العشرة، فتحويرها كلها
# يجعل البقاء على القيمة القديمة دليلاً على لون يدوي وحده.
# مداخل color.* تُحوَّر بقيم حرفية (إحالة اسم في color تولّد قيمة باطلة
# فتشفف العنصر — قيس)، ومداخل role.* بإحالات كعادتها في النموذج.
COLOR_MUTATIONS = {
    "canvas": "probe-a5-canvas",
    "surface": "probe-a5-surface",
    "surface-well": "probe-a5-well",
    "on-anchor": "probe-a5-onanchor",
    "entity-bg-canvas": "probe-a5-entitybg",
    "on-dark": "probe-a5-ondark",
    "brand-anchor": "probe-a5-anchor",
}
ROLE_MUTATIONS = {
    "primary-bg": "probe-a5-primary",
    "hero-bg": "probe-a5-hero",
    "chosen-bg": "probe-a5-chosen",
}
MUTATIONS = {**COLOR_MUTATIONS, **ROLE_MUTATIONS}
PROBE_VALUES = {
    "probe-a5-canvas": "#FF0001",
    "probe-a5-surface": "#FF0002",
    "probe-a5-well": "#FF0003",
    "probe-a5-onanchor": "#FF0004",
    "probe-a5-entitybg": "#FF0005",
    "probe-a5-ondark": "#FF0006",
    "probe-a5-anchor": "#FF0007",
    "probe-a5-primary": "#FF0008",
    "probe-a5-hero": "#FF0009",
    "probe-a5-chosen": "#FF000A",
}
REQUIRED_REACH = ["canvas", "surface", "primary-bg", "hero-bg", "chosen-bg"]

SNAP_JS = """
() => {
  const out = [];
  const pathOf = (el) => {
    const parts = [];
    let node = el;
    while (node && node.nodeType === 1 && node !== document.body) {
      if (node.id) { parts.unshift('#' + node.id); break; }
      let sel = node.tagName.toLowerCase();
      const parent = node.parentElement;
      if (parent) {
        const sibs = Array.from(parent.children).filter(c => c.tagName === node.tagName);
        if (sibs.length > 1) sel += ':nth-of-type(' + (sibs.indexOf(node) + 1) + ')';
      }
      parts.unshift(sel);
      node = parent;
    }
    return parts.join(' > ');
  };
  const walk = (el) => {
    const r = el.getBoundingClientRect();
    if (el !== document.body && r.width === 0 && r.height === 0) return;
    const st = getComputedStyle(el);
    const shape = ['path','circle','rect','ellipse','polygon','line','g'].includes(el.tagName);
    out.push({
      p: el === document.body ? 'BODY' : pathOf(el),
      tag: el.tagName,
      native: ['INPUT','SELECT','TEXTAREA'].includes(el.tagName),
      insvg: !!(el.closest && el.closest('svg')),
      masked: (st.webkitMaskImage && st.webkitMaskImage !== 'none') ||
              (st.maskImage && st.maskImage !== 'none'),
      bg: st.backgroundColor, c: st.color, bt: st.borderTopColor,
      fill: shape ? st.fill : null, stroke: shape ? st.stroke : null,
    });
  };
  walk(document.body);
  for (const el of document.querySelectorAll('body *')) walk(el);
  return out;
}
"""

MANUAL_COLOR_RULE = """
/* ds-token-flow self-test: لون يدوي مؤقت بالقيمة القديمة (canvas) */
.mds-button { background-color: #E8ECEF; }
"""


def run_cmd(cmd, cwd):
    proc = subprocess.run(cmd, cwd=str(cwd), capture_output=True, text=True, timeout=300)
    if proc.returncode != 0:
        raise RuntimeError(f"failed: {' '.join(cmd)}\n{(proc.stdout + proc.stderr)[-500:]}")


def build_lab():
    run_cmd(["npm", "run", "tokens"], DS)
    run_cmd(["npm", "run", "build:standalone"], DS)


def hex_opaque(value):
    """rgb(...)/rgba(...,1) → ‏#HEX — الجزئي الشفاف قيمة أخرى فلا يُطابق."""
    if not value:
        return None
    m = re.match(r"rgb\((\d+),\s*(\d+),\s*(\d+)\)$", value)
    if not m:
        m = re.match(r"rgba\((\d+),\s*(\d+),\s*(\d+),\s*(?:1|1\.0+)\)$", value)
    if not m:
        return None
    r, g, b = (int(x) for x in m.groups()[:3])
    return f"#{r:02X}{g:02X}{b:02X}"


def snapshot_elements():
    server = LocalServer(ROOT / "previews" / "ds-lab")
    try:
        base = server.start()
        with browser_session("chromium") as session:
            page = session.page(**DEFAULT_CONTEXT)
            page.goto(base + "/standalone.html?view=catalog&tools=1", wait_until="load", timeout=30000)
            wait_lab_ready(page)
            page.wait_for_timeout(600)
            snap = page.evaluate(SNAP_JS)
            page.close()
        return snap
    finally:
        server.stop()


def scan_undefined_names(gate):
    """الأسماء المستعملة غير المعرفة — بعد التعريف المحلي وضبط زمن التشغيل."""
    tokens_css = (DS / "src" / "tokens" / "tokens.css").read_text(encoding="utf-8")
    defined = set(re.findall(r"(--mds-[a-z0-9-]+)\s*:", tokens_css))
    local = set()
    used = {}
    for p in (DS / "src").rglob("*"):
        if p.suffix not in (".css", ".ts", ".tsx", ".svg"):
            continue
        rel = p.relative_to(ROOT).as_posix()
        if "/tokens/" in rel or "/icons/" in rel or "/fonts/" in rel:
            continue
        src = p.read_text(encoding="utf-8")
        local |= set(re.findall(r"(--mds-[a-z0-9-]+)\s*:", src))
        if ".test." in p.name:
            continue  # عقد الاختبارات تفحص الأسماء ولا تستعملها زمن تشغيل
        for name in re.findall(r"var\((--mds-[a-z0-9-]+)", src):
            used.setdefault(name, set()).add(rel)
    runtime = CONFIG.get("token_flow_runtime") or {}
    undef = []
    for name in sorted(used):
        if name in defined or name in local:
            continue
        if not _runtime_documented(name[len("--mds-"):], runtime):
            undef.append(name)
    if undef:
        gate.fail("ds-token-flow/defined-names",
                  f"{len(undef)} اسم مستعمل بلا تعريف ولا ضبط زمن تشغيل موثق: "
                  + ", ".join(undef[:12]) + (" …" if len(undef) > 12 else ""))
    else:
        runtime_n = sum(1 for n in used if n not in defined and n not in local)
        gate.ok("ds-token-flow/defined-names",
                f"{len(used)} اسم مستعمل كلها معرفة — {runtime_n} منها زمن تشغيل "
                "موثق بالاسم والسبب في config.json (token_flow_runtime)")


def _runtime_documented(name, runtime):
    for key in runtime:
        if key.endswith("*") and name.startswith(key[:-1]):
            return True
        if key == name:
            return True
    return False


def mutation_flow(gate: Gate, patch_button=False):
    original_tokens = TOKENS.read_bytes()
    original_standalone = STANDALONE.read_bytes()
    original_generated = [p.read_bytes() for p in GENERATED]
    original_button = BUTTON_CSS.read_bytes() if patch_button else None
    try:
        data = json.loads(original_tokens.decode("utf-8"))
        colors = data["color"]
        old_values = {v.upper() for v in (
            colors.get("canvas"), colors.get("surface"), colors.get("brand-anchor"),
        ) if isinstance(v, str) and v.startswith("#")}
        if not old_values:
            gate.fail("ds-token-flow/old-color",
                      "tokens.json بلا قيم canvas/surface/brand-anchor قابلة للقراءة")
            return []
        colors.update(PROBE_VALUES)
        for name, probe in COLOR_MUTATIONS.items():
            colors[name] = PROBE_VALUES[probe]  # قيمة حرفية — مداخل color قيم
        for name, probe in ROLE_MUTATIONS.items():
            data["role"][name] = probe  # إحالة — مداخل role تُشير لأسماء
        TOKENS.write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        if patch_button:
            BUTTON_CSS.write_text(
                original_button.decode("utf-8") + MANUAL_COLOR_RULE, encoding="utf-8")
        build_lab()
        snap = snapshot_elements()

        sentinel_probe = {PROBE_VALUES[p]: p for p in PROBE_VALUES}
        reach = {p: 0 for p in PROBE_VALUES}
        survivors = []
        for e in snap:
            for prop in ("bg", "c", "bt", "fill", "stroke"):
                h = hex_opaque(e.get(prop))
                if h is None:
                    continue
                if h in old_values and not (e["native"] or e["insvg"] or e["masked"]):
                    survivors.append((e["p"][:80], e["tag"], prop, h))
                if h in sentinel_probe:
                    reach[sentinel_probe[h]] += 1

        if survivors:
            gate.fail("ds-token-flow/old-color",
                      f"{len(survivors)} عنصر بقي على القيمة القديمة بلا استثناء (لون يدوي؟): "
                      + "; ".join(f"<{t}> {h} {p}" for p, t, pr, h in survivors[:6]))
        else:
            gate.ok("ds-token-flow/old-color",
                    f"صفر عنصر بقي على القيمة القديمة ({len(snap)} عنصراً فُحص) — "
                    "كل لون قديم كان رمزاً فتبع تحويره، والاستثناءات الموثقة "
                    "(حقول أصلية، داخل svg، أقنعة) وحدها بلا مطابقة")

        reach_of = {name: reach[MUTATIONS[name]] for name in REQUIRED_REACH}
        dead = [n for n, c in reach_of.items() if c == 0]
        gate.ok("ds-token-flow/reach", "وصول المرقاب: " + json.dumps(reach_of, ensure_ascii=False))
        if dead:
            gate.fail("ds-token-flow/reach", f"مرقاب ميت — لا عنصر يصل إليه: {', '.join(dead)}")
        return survivors
    finally:
        TOKENS.write_bytes(original_tokens)
        for p, content in zip(GENERATED, original_generated):
            p.write_bytes(content)
        STANDALONE.write_bytes(original_standalone)
        if patch_button and original_button is not None:
            BUTTON_CSS.write_bytes(original_button)
        gate.ok("ds-token-flow/restoration",
                "استعيد tokens.json والخمسة المولَّدة وstandalone (وزر self-test إن لزم) "
                "بايت-بالبايت — البوابة لا تترك شجرة متسخة")


def run(gate: Gate, target, args):
    root = Path(target or ROOT)
    if not (root / "docs" / "design-system" / "tokens.json").is_file() or \
            not (root / "ds" / "package.json").is_file():
        gate.na("ds-token-flow/defined-names",
                "target carries no ds tree with tokens.json — the live repo is the checked state")
        return
    if str(root.resolve()) != str(ROOT.resolve()):
        gate.na("ds-token-flow/defined-names",
                f"target {root} ليس جذر المستودع الحي — التحوير والبناء يعملان على الحي وحده")
        return

    scan_undefined_names(gate)

    if getattr(args, "self_test", False):
        survivors = mutation_flow(gate, patch_button=True)
        if survivors:
            gate.ok("ds-token-flow/self-test",
                    "اللون اليدوي المزروع (#E8ECEF على .mds-button) عُثر عليه — "
                    "البوابة تخفق عند اللون اليدوي كما يجب (ثم استُعيد كل شيء بالبايت)")
        else:
            gate.fail("ds-token-flow/self-test",
                      "اللون اليدوي المزروع لم يُعثر عليه — البوابة لا تكشف الألوان اليدوية")
        return

    mutation_flow(gate)


def extra_args(parser):
    parser.add_argument("--self-test", action="store_true",
                        help="ازرع لوناً يدوياً مؤقتاً وأثبت أن البوابة تخفق به (ثم استعادة كل شيء)")


if __name__ == "__main__":
    raise SystemExit(gate_main("ds-token-flow", run, extra_args=extra_args))
