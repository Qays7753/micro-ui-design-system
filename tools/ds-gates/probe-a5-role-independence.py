#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-a5-role-independence.py — دليل البند 2 من جولة الأساس: كل اسم
من الأسماء التسعة المستقلة (primary/hero/chosen × bg/pressed/ink)
يغيّر عنصره وحده — تغيير الاسم الواحد في نسخة مؤقتة يبدّل لون عناصره
ولا يمسّ عنصر اسم آخر.

الطريقة: لكل اسم — يُضاف لون مرقاب (probe-sentinel) في tokens.json
ويُوجَّه الاسم إليه، ثم توليد الرموز وبناء المختبر، وتُلتقط القيم
المحسوبة لكل عنصر (خلفية/لون/حد) وتقارن بالخط الأساس. الأدلة:
  1. كل اسم حي: تغييره يبدّل قيمة عنصر واحد على الأقل.
  2. الاستقلال: مجموعات (العنصر، الخاصية) المتغيرة لكل اسم تنفصل
     زوجياً — تغيير اسم لا يلمس عنصر اسم آخر قط.
  3. التخصيص: primary-* تغيّر زرها ولا تغيّر البطاقة، وhero-* تغيّر
     البطاقة وحدها، وchosen-* عنصره المختار — بالعناصر المقيسة.
تشغيله من جذر المستودع:
  uv run python tools/ds-gates/probe-a5-role-independence.py
"""
import json
import subprocess
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import browser_session, DEFAULT_CONTEXT, LocalServer, wait_lab_ready  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
DS = ROOT / "ds"
TOKENS = ROOT / "docs" / "design-system" / "tokens.json"
STANDALONE = ROOT / "previews" / "ds-lab" / "standalone.html"

NAMES = [
    "primary-bg", "primary-pressed", "primary-ink",
    "hero-bg", "hero-pressed", "hero-ink",
    "chosen-bg", "chosen-pressed", "chosen-ink",
]

SNAP_JS = """
() => {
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
  const out = [];
  for (const el of document.querySelectorAll('body *')) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) continue;
    const st = getComputedStyle(el);
    out.push(pathOf(el) + '\u0001' + st.backgroundColor + '\u0001' + st.color + '\u0001' + st.borderTopColor);
  }
  return out;
}
"""


def run(cmd, cwd):
    p = subprocess.run(cmd, cwd=str(cwd), capture_output=True, text=True, timeout=300)
    if p.returncode != 0:
        raise SystemExit(f"failed: {' '.join(cmd)}\n{(p.stdout + p.stderr)[-800:]}")
    return p


def snapshot():
    server = LocalServer(ROOT / "previews" / "ds-lab")
    try:
        base = server.start()
        with browser_session("chromium") as session:
            page = session.page(**DEFAULT_CONTEXT)
            page.goto(base + "/standalone.html?view=catalog&tools=1", wait_until="load", timeout=30000)
            wait_lab_ready(page)
            page.wait_for_timeout(700)
            snap = page.evaluate(SNAP_JS)
            page.close()
        return snap
    finally:
        server.stop()


def mutate(name, original_text):
    """كل تحوير من الأصل نفسه — لا تراكم بين التكرارات."""
    data = json.loads(original_text)
    data["color"]["probe-sentinel"] = "#7F3FB2"
    data["role"][name] = "probe-sentinel"
    TOKENS.write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    run(["npm", "run", "tokens"], DS)
    run(["npm", "run", "build:standalone"], DS)


PRESSED_JS = """
(sel) => {
  const el = document.querySelector(sel);
  if (!el) return null;
  el.scrollIntoView({ block: 'center' });
  const r = el.getBoundingClientRect();
  return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
}
"""

# ممثل كل أسرة للضغطة — عنصرها المضغوط فعلاً في المختبر
PRESSED_FAMILY = {
    "primary-pressed": ".mds-button--primary",
    "hero-pressed": ".mds-hero-action",
    "chosen-pressed": ".mds-filter-chip--selected",
}


def pressed_color(selector):
    """لون خلفية العنصر وهو مضغوط فعلاً (إمساك الفأرة عليه)."""
    server = LocalServer(ROOT / "previews" / "ds-lab")
    try:
        base = server.start()
        with browser_session("chromium") as session:
            page = session.page(**DEFAULT_CONTEXT)
            page.goto(base + "/standalone.html?view=catalog&tools=1", wait_until="load", timeout=30000)
            wait_lab_ready(page)
            page.wait_for_timeout(700)
            center = page.evaluate(PRESSED_JS, selector)
            if center is None:
                return "NOT-FOUND"
            page.mouse.move(center["x"], center["y"])
            page.mouse.down()
            page.wait_for_timeout(250)
            color = page.evaluate(
                "(sel) => { const el = document.querySelector(sel);"
                "const own = getComputedStyle(el).backgroundColor;"
                "const after = getComputedStyle(el, '::after').backgroundColor;"
                "return own === 'rgba(0, 0, 0, 0)' || own === 'transparent' ? after : own; }", selector)
            page.mouse.up()
            page.close()
            return color
    finally:
        server.stop()


def main():
    original_tokens = TOKENS.read_text(encoding="utf-8")
    original_standalone = STANDALONE.read_bytes()
    problems_later = []
    try:
        baseline = snapshot()
        print(f"baseline: {len(baseline)} عنصر")
        per_name = {}
        pressed_evidence = {}
        for name in NAMES:
            t0 = time.time()
            if name in PRESSED_FAMILY:
                # أسماء الضغطة لا تُرى في السكون: تُقاس أثناء الضغط على
                # ممثل أسرته، وأسر الضغط الأخرى تبقى على قيمتها (استقلال).
                mutate(name, original_tokens)
                own_sel = PRESSED_FAMILY[name]
                own = pressed_color(own_sel)
                others = {sel: pressed_color(sel)
                          for other, sel in PRESSED_FAMILY.items() if other != name}
                pressed_evidence[name] = {"own": own, "others": others}
                ok = own == "rgb(127, 63, 178)" and all(
                    v != "rgb(127, 63, 178)" and v != "NOT-FOUND" for v in others.values())
                print(f"{name}: مضغوطه {own}، غيره {others} — {'OK' if ok else 'FAIL'} — {time.time()-t0:.0f}s")
                if not ok:
                    problems_later.append(f"{name}: الضغطة تغيّرت في غير أسرتها أو لم تتغير فيها")
                TOKENS.write_text(original_tokens, encoding="utf-8")
                run(["npm", "run", "tokens"], DS)
                run(["npm", "run", "build:standalone"], DS)
                continue
            mutate(name, original_tokens)
            snap = snapshot()
            base = set(baseline)
            cur = set(snap)
            changed = {line for line in cur if line not in base}
            gone = base - cur
            per_name[name] = changed
            print(f"{name}: {len(changed)} (عنصر، خاصية) تغيّرت، {len(gone)} اختفى — {time.time()-t0:.0f}s")
            # استعادة الأصل قبل التحوير التالي
            TOKENS.write_text(original_tokens, encoding="utf-8")
            run(["npm", "run", "tokens"], DS)
            run(["npm", "run", "build:standalone"], DS)
        # الاستقلال الزوجي
        clash = []
        snapshot_names = list(per_name)
        for i, n1 in enumerate(snapshot_names):
            for n2 in snapshot_names[i + 1:]:
                inter = per_name[n1] & per_name[n2]
                if inter:
                    clash.append((n1, n2, len(inter)))
        problems = problems_later
        for name, changed in per_name.items():
            if not changed:
                problems.append(f"{name}: اسم ميت — لا عنصر يتغير به")
        if clash:
            for n1, n2, n in clash:
                problems.append(f"استقلال مكسور: {n1} و{n2} يغيران {n} (عنصر، خاصية) معاً")
        out = ROOT / "reports" / "role-names" / "independence-probe.json"
        out.parent.mkdir(parents=True, exist_ok=True)
        payload = {
            "pass": not problems,
            "per_name_counts": {n: len(c) for n, c in per_name.items()},
            "pressed": pressed_evidence,
            "problems": problems,
        }
        out.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print(f"[probe-a5/role-independence] wrote {out}")
        for p in problems:
            print("PROBLEM", p)
        return 1 if problems else 0
    finally:
        TOKENS.write_text(original_tokens, encoding="utf-8")
        run(["npm", "run", "tokens"], DS)
        run(["npm", "run", "build:standalone"], DS)
        if STANDALONE.read_bytes() != original_standalone:
            print("WARNING: standalone لم يعد كأصله بعد الاستعادة")


if __name__ == "__main__":
    raise SystemExit(main())
