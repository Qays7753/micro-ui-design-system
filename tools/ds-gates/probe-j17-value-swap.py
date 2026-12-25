#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-j17-value-swap.py — ح17 «غباش الأرقام»: القديم يبقى مخفياً بعد
حركته والجديد مخفي حتى تبدأ حركته (فحص المتصفح على المحركين).

الخلل المُقاس على 0.18.0 (قياس المنسق، 595.500→588.500): شفافية القديم
0.04 عند 179ms ثم تعود 1.00 من 196 إلى 1097ms — لأن حركتَي
.mds-value-swap-old/new بلا animation-fill-mode فالقديم يعود لشفافيته
الطبيعية (1) بعد حركة الخروج، والجديد (بلا backwards) يظهر كاملاً خلال
تأخير value.overlap 60 قبل أن تبدأ حركته. طبقة التبديل تبقى حتى نهاية
الإضاءة (800+240) فيُقرأ الرقمان معاً نحو 0.9 ثانية.

القياس هنا (المدة من رموز الحركة نفسها — value.out 120 وvalue.in 200
وoverlap 60 وxs 120، لا أرقام يدوية):
  mds   — المكتبة على previews/ds-lab/standalone.html: القواعد
          [data-ds-value-swap] في ds/src/motion/motion.css.
  sim   — المحاكاة على previews/micro-sim/micro-sim.html: القواعد
          [data-sim-value-swap] في ds/sim/src/motion/motion.css
          (المتغيرات --ds-motion-* يزرعها MotionProvider على جذره —
          الحقن داخل .ds-motion-root).
لكل محرك (chromium وwebkit) ثلاث قنوات:
  normal     — الحركة الكاملة: زيادة ونقص (up/down).
  attr       — [data-ds-motion-reduced='true'] على غلاف الحقن: التلاشي
               المتقاطع xs (القديم reverse 1→0) — «reverse بلا fill يعيد
               الخلل» فتُفحص قاعدة القديم بعد 120.
  media      — prefers-reduced-motion: reduce من إعداد الصفحة (على
               المحاكاة: يمر عبر MotionProvider فيضبط الصفة بنفسه —
               تُختبر قناة التطبيق كاملة).
الحكم (يفشل قبل الإصلاح وينجح بعده):
  1. كل عينة بعد 120ms (ساعة الأنيميشن — startTime على خط المستند) —
     شفافية القديم ≤ 0.05 (وإلا: عاد القديم فوق الجديد = الغباش) — في
     القنوات كلها (القناتان المخففتان: reverse بلا fill يعيدان الخلل).
  2. في المسار الكامل فقط: كل عينة قبل 60ms — شفافية الجديد 0
     (بلا backwards يظهر كاملاً خلال التأخير). القناتان المخففتان بلا
     تأخير أصلاً (تلاشٍ متقاطع فوري) فالشرط لا معنى له فيهما.
  3. sanity: القديم يبدأ ≥ 0.9، والجديد يبلغ ≥ 0.95 بعدها.
السجل: logs/j17-value-swap-<engine>.json — exit 1 عند أي فشل.
"""
import json
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import ROOT, LocalServer, browser_session  # noqa: E402

LAB = "ds-lab/standalone.html"
SIM = "micro-sim/micro-sim.html"
SAMPLE_MS = 1400  # > flash 800 + هامش النظافة 240 — الطبقة المحقونة تبقى فتُقاس طويلاً
VIEWPORT = {"width": 360, "height": 780}

# حَقن ترميز التبديل بعقد وساعة الأنيميشن: يعيد {t0doc, anchor, samples}.
# anchor = startTime لأول أنيميشن على القديم (نقطة الصفر لكل المدد) —
# دقة ساعة الأنيميشن نفسها، لا ساعة rAF.
INJECT_JS = """
([kind, dir, reducedAttr]) => {
  const cls = kind === 'sim' ? 'sim-value-swap' : 'mds-value-swap';
  const oldCls = kind === 'sim' ? cls + '__old' : cls + '-old';
  const newCls = kind === 'sim' ? cls + '__new' : cls + '-new';
  const flashCls = kind === 'sim' ? cls + '__flash' : cls + '-flash';
  const attr = kind === 'sim' ? 'data-sim-value-swap' : 'data-ds-value-swap';
  const nAttr = kind === 'sim' ? 'data-sim-value-n' : 'data-ds-value-n';
  const mount = kind === 'sim'
    ? (document.querySelector('.ds-motion-root') || document.body)
    : document.body;
  const host = document.createElement('div');
  host.setAttribute('data-j17-host', kind + '-' + dir);
  host.style.cssText = 'position:fixed;top:0;inset-inline-start:0;z-index:-1;pointer-events:none;';
  if (reducedAttr) host.setAttribute('data-ds-motion-reduced', 'true');
  const wrap = document.createElement('span');
  wrap.className = cls;
  wrap.setAttribute(attr, dir);
  wrap.setAttribute(nAttr, '1');
  const oldEl = document.createElement('span');
  oldEl.className = oldCls;
  oldEl.textContent = '595.500';
  const newEl = document.createElement('span');
  newEl.className = newCls;
  newEl.textContent = '588.500';
  const flash = document.createElement('span');
  flash.className = flashCls;
  wrap.append(oldEl, newEl, flash);
  host.appendChild(wrap);
  mount.appendChild(host);
  const t0doc = performance.now();
  return new Promise((resolve) => {
    const samples = [];
    let anchor = null;
    const tick = () => {
      const t = performance.now();
      if (anchor === null && typeof oldEl.getAnimations === 'function') {
        const anims = oldEl.getAnimations();
        if (anims.length) anchor = anims[0].startTime;
      }
      samples.push({
        t: Math.round((t - t0doc) * 100) / 100,
        old: Math.round(parseFloat(getComputedStyle(oldEl).opacity) * 1000) / 1000,
        new: Math.round(parseFloat(getComputedStyle(newEl).opacity) * 1000) / 1000,
      });
      if (t - t0doc < %SAMPLE_MS%) requestAnimationFrame(tick);
      else resolve({ t0doc, anchor, samples });
    };
    requestAnimationFrame(tick);
  });
}
""".replace("%SAMPLE_MS%", str(SAMPLE_MS))

OUT_MS = 120.0   # value.out — نهاية حركة خروج القديم
OVERLAP = 60.0   # value.overlap — بداية حركة الجديد


def case_name(kind, dir, channel):
    return f"{kind}-{dir}-{channel}"


def judge(page, url, kind, dir, channel, reduced_attr):
    """Inject + judge one case on a fresh page (dt by the animation clock)."""
    page.goto(url)
    page.wait_for_load_state("load")
    time.sleep(0.4)  # الأنماط تثبت والتطبيق يركّب مزوّد الحركة
    got = page.evaluate(INJECT_JS, [kind, dir, reduced_attr])
    name = case_name(kind, dir, channel)
    if got["anchor"] is None:
        return {"case": name, "ok": False,
                "error": "no-animation-on-old (CSS لم يُطبّق على القديم؟)", "samples": []}
    anchor, samples = got["anchor"], got["samples"]
    t0doc = got["t0doc"]
    for s in samples:  # dt بمللي ساعة الأنيميشن: زمن المستند للعينة − startTime
        s["dt"] = round((t0doc + s["t"]) - anchor, 1)
    after = [s for s in samples if s["dt"] >= OUT_MS]
    max_old_after = max((s["old"] for s in after), default=None)
    # «الجديد مخفي حتى تبدأ حركته» — في المسار الكامل حركته تبدأ بعد
    # overlap 60 (فيتوجب صفر قبلها). أما في القناتين المخففتين فلا تأخير
    # أصلاً (animation-delay: 0s — تلاشٍ متقاطع فوري) فتبدأ حركته من
    # الصفر: الشرط لا معنى له هناك، ويكفي sanity اكتماله.
    before_new = [s for s in samples if s["dt"] < OVERLAP] if channel == "normal" else []
    max_new_before = max((s["new"] for s in before_new), default=None)
    old_start = max((s["old"] for s in samples if s["dt"] <= 16), default=None)
    new_end = max((s["new"] for s in samples if s["dt"] >= 260), default=None)
    errs = []
    if not after:
        errs.append("عينات ناقصة")
    else:
        if max_old_after > 0.05:
            errs.append(f"القديم عاد ظاهراً بعد {OUT_MS:g}ms: أقصى شفافية {max_old_after} (الحد 0.05)")
        if before_new and max_new_before > 0.001:
            errs.append(f"الجديد ظاهر قبل بدء حركته ({OVERLAP:g}ms): أقصى {max_new_before} (المطلوب 0)")
        if old_start is not None and old_start < 0.9:
            errs.append(f"القديم لا يبدأ ظاهراً: {old_start}")
        if new_end is not None and new_end < 0.95:
            errs.append(f"الجديد لم يكتمل ظهوره: {new_end}")
    summary = (f"max-old-after-120={max_old_after}, max-new-before-60={max_new_before if before_new else 'n/a (reduced: no delay)'}, "
               f"old-start={old_start}, new-end={new_end}, frames={len(samples)}")
    stride = max(1, len(samples) // 60)  # سجل مُخفَّف: حتى ~60 عينة
    thin = [{k: s[k] for k in ("t", "dt", "old", "new")} for s in samples[::stride]]
    return {"case": name, "ok": not errs, "error": "; ".join(errs) if errs else None,
            "summary": summary, "samples": thin}


def main():
    previews = ROOT / "previews"
    if not (previews / "ds-lab" / "standalone.html").is_file():
        print("J17: previews/ds-lab/standalone.html missing — build first")
        return 1
    server = LocalServer(previews)
    base = server.start()
    urls = {"mds": base + "/" + LAB, "sim": base + "/" + SIM}
    logs, failures = {}, []
    for engine in ("chromium", "webkit"):
        cases = []
        with browser_session(engine) as session:
            # mds: normal (up/down) + attr-reduced + media-reduced
            for d in ("up", "down"):
                page = session.page(viewport=VIEWPORT, device_scale_factor=3)
                cases.append(judge(page, urls["mds"], "mds", d, "normal", False))
                page.close()
            for channel, reduced_attr, reduced_media in (("attr", True, None), ("media", False, "reduce")):
                kw = dict(viewport=VIEWPORT, device_scale_factor=3)
                if reduced_media:
                    kw["reduced_motion"] = reduced_media
                page = session.page(**kw)
                cases.append(judge(page, urls["mds"], "mds", "up", channel, reduced_attr))
                page.close()
            # sim: normal (up/down) + attr-reduced + media-reduced (عبر المزوّد)
            for d in ("up", "down"):
                page = session.page(viewport=VIEWPORT, device_scale_factor=3)
                cases.append(judge(page, urls["sim"], "sim", d, "normal", False))
                page.close()
            for channel, reduced_attr, reduced_media in (("attr", True, None), ("media", False, "reduce")):
                kw = dict(viewport=VIEWPORT, device_scale_factor=3)
                if reduced_media:
                    kw["reduced_motion"] = reduced_media
                page = session.page(**kw)
                cases.append(judge(page, urls["sim"], "sim", "up", channel, reduced_attr))
                page.close()
        logs[engine] = cases
        bad = [c for c in cases if not c["ok"]]
        failures.extend(f"{engine}/{c['case']}: {c['error']}" for c in bad)
        print(f"== {engine}: {len(cases) - len(bad)}/{len(cases)} green")
        for c in cases:
            print(f"  [{'ok ' if c['ok'] else 'FAIL'}] {c['case']} :: "
                  f"{c.get('summary') or c.get('error')}")
    log_dir = ROOT / "logs"
    log_dir.mkdir(exist_ok=True)
    for engine in ("chromium", "webkit"):
        (log_dir / f"j17-value-swap-{engine}.json").write_text(
            json.dumps(logs[engine], ensure_ascii=False, indent=1), encoding="utf-8")
    server.stop()
    if failures:
        print("J17 VALUE-SWAP: FAIL")
        for f in failures:
            print("  -", f)
        return 1
    print("J17 VALUE-SWAP: ALL GREEN (المحركان، القنوات الثلاث، mds وsim)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
