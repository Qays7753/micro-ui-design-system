#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""host-check — مقارنة كاملة: الحزمة وحدها مقابل الحزمة+CSS المحاكاة (أمر الوكيل الرابع، الجزء 1).

الأداة تبني تطبيق ds/host-check من الحزمة المنتجة بnpm pack (المدخلان
العلنيان @micro/ds و@micro/ds/styles.css فقط — لا استيراد من ds/sim ولا
alias إلى ds/src)، وتبني المحاكاة، ثم تقارن على chromium بعرض 360 وخط
100% بالطريقة الموصى بها من المنسق: **الحالة نفسها بالخصائص نفسها
مرتين** — مرة بCSS الحزمة وحده، ومرة ومعه كل CSS المحاكاة محقوناً فوقه
(مع صفات قنوات الحركة ومتغيراتها التي يزرعها MotionProvider في المحاكاة):
كل فرق محسوب (مقاس/لون/خط/مسافة/حد/ظل/حركة) هو تجاوز في المحاكاة،
ويُكتب بقاعدته وملفه وسطره.

ال passes لكل صفحة:
  1. الشكل: قياس كل حالة (الجذر + حتى 8 أعماق) قبل الحقن وبعده، ثم
     إسناد كل فرق لقاعدته بعزل القاعدة مؤقتاً (CSSOM) ورؤية عودة القيمة.
  2. الضغط: عنصر قابل للضغط فعلاً في كل حالة — فأرة محتجزة (:active)
     قبل اللمس وأثناءه في الطرفين، والمقارنة على «فرق الضغط» لا القيم
     المطلقة (كي لا تتأثر بانجراف الحالة بين الدورتين).
  3. الحركة: مراقب إطارات لكل الحالات (يلتقط الحركات المستمرة
     والمنطلقة بالحقن) + حالات التشغيل (hc-trigger-*): تسليح rAF قبل
     اللمسة فيلتقط الحركة من إطارها الأول، في الطرفين، والخروج لأشباه
     الورقة.
  4. قواعد الحاوية (.sim-x .mds-y) لا تظهر بالحقن: مسح CSS كامل بقواعد
     وسطور، ولكل قاعدة حكم: تركيب شاشة (مسافة/عرض) أو تغيير لشكل
     المكوّن أو قناة/أداة محاكاة.

المحاكاة نفسها تُفتح مرة للتثبت (الورقة والتوست ما زالا يتحركان) ولسحب
بيئة الحركة (صفات data-ds-motion-* ومتغيرات --ds-motion-*) كما هي عند
راحة المحاكاة.

الناتج: logs/host-check/report.json (غير متتبع) + قسم مولّد في
docs/design-system/HOST-CHECK.md بين GENERATED-BEGIN/END: سطر العدّ
«مطابق X من Y، مختلف Z، غير مستعمل في المحاكاة W» وجدول صف لكل مكوّن
مصدَّر (الشكل/الحركة/الضغط/الحكم/السبب) من آخر تشغيل نفسه.

الاستعمال من جذر المستودع (نحو دقيقتين):
    uv run python tools/host-check.py
    uv run python tools/host-check.py --pages controls,money
    uv run python tools/host-check.py --parallel 4
    uv run python tools/host-check.py --proof   # قاعدة إثبات مؤقتة (زر أحمر)
"""
import argparse
import concurrent.futures
import http.server
import json
import re
import subprocess
import sys
import threading
import time
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))
sys.path.insert(0, str(ROOT / "tools" / "ds-gates"))

from playwright.sync_api import sync_playwright  # noqa: E402
from browser_support import chromium_launch_options  # noqa: E402
from css_rules import find_mds_rules, parse_rules, strip_comments  # noqa: E402

DS = ROOT / "ds"
HOST = DS / "host-check"
SIM = DS / "sim"
HOST_PORT = 5193
SIM_PORT = 5194
VIEWPORT = {"width": 360, "height": 740}

# الخصائص المحسوبة — نمسّ نقطتين منفصلتين: الشكل مجمّداً (animation:none)
# لكي لا يسرق طور الحركة القياس، وإعداد الحركة حيّاً (اسم/مدة الحركة)
FORM_PROPS = (
    "font-family", "font-size", "font-weight", "line-height", "color",
    "background-color", "border-top-color", "border-bottom-color",
    "border-top-width", "border-bottom-width", "border-radius",
    "padding-top", "padding-bottom", "gap", "letter-spacing", "text-transform",
    "opacity", "box-shadow", "transform",
)
ANIM_PROPS = (
    "animation-name", "animation-duration", "animation-timing-function",
    "animation-iteration-count", "transition-duration", "transition-property",
)

# أشباه الورقة: تُفتح بزر تشغيل وتُغلق بزر إغلاق/Escape، والحركة تُقاس
# في ال portal (ليس داخل الحالة)
PORTAL_CASES = {
    "Sheet": ".mds-sheet-panel",
    "ConfirmSheet": ".mds-sheet-panel",
    "ObjectSheet": ".mds-sheet-panel",
    "NotificationCenter": ".mds-sheet-panel",
    "ReportSheet": ".mds-sheet-panel",
    "SidePanel": ".mds-side-panel",
    "Toast": ".mds-toast",
    "AskPanel": ".mds-ask-panel",
}
SHEET_LIKE_EXIT = ("Sheet", "ConfirmSheet", "ObjectSheet", "NotificationCenter",
                   "ReportSheet", "SidePanel", "AskPanel")

# حالة الحقن المزروعة = حالة المحاكاة عند الراحة (MotionProvider الافتراضي)
PLANTED_ATTRS = {
    "data-ds-motion-tier": "full",
    "data-ds-motion-reduced": "false",
    "data-ds-motion-paused": "false",
    "data-ds-motion-profile": "standard",
    "data-ds-motion-scale": "1",
}

# أحكام منسقة للقواعد التي لا يظهرها الحقن (مفتاح = بادئة المحدد)
# الحكم: "screen"=تركيب شاشة، "form"=تغيير لشكل المكوّن، "channel"=قناة
# مضيف/محاكاة لا فرق في الحالة الافتراضية، "sim"=أداة محاكاة.
CONTAINER_JUDGMENTS = [
    # ── قنوات MotionProvider (ملك المضيف — لا فرق افتراضياً) ──
    (r"\[data-sim-motion='off'\]", "sim", "قناة «بدون حركة» (أداة معاينة المحاكاة)."),
    (r"\[data-ds-motion-profile='driver'\]", "channel", "قناة وضع السائق ×0.75 (ملك المضيف، تبقى مع MotionProvider)."),
    (r"\[data-ds-motion-reduced='true'\]", "channel", "قناة تقليل الحركة (المكتبة تملك prefers-reduced-motion)."),
    # ── درجات «وصل هنا» (ح26): قنوات الوضع، والحسم في بند ObjectRow ──
    (r"\[data-sim-landed='rare'\]", "channel", "درجة rare للوصول — طبقة مراقب الوصول (الحسم في بند ObjectRow ح26)."),
    # ── طبقة انتقال الشاشات ──
    (r"\.sim-screen-layer\[data-ds-screen", "channel", "حركة شريط الأفعال مع انتقال الشاشات — طبقة المضيف (M5)."),
    # ── طبقة «اسأل» في المحاكاة (inviteGate/askWatcher) ──
    (r"\[data-sim-ask-tile", "form", "دخول بلاطة اسأل — لصاحب «اسأل» (الخامس)."),
    (r"\[data-sim-ask-label-in", "form", "دخول عنوان اسأل — لصاحب «اسأل» (الخامس)."),
    (r"\[data-sim-ask-loading\]", "form", "دوّار تفكير اسأل — لصاحب «اسأل» (الخامس)."),
    # ── أدوات المحاكاة ──
    (r"\.sim-app--shell\[data-sim-dev-bar\]", "sim", "إزاحة شريط التطوير (أداة المحاكاة)."),
    # ── ترتيب الشاشات (تركيب) ──
    (r"\.sim-review-step", "screen", "إيقاع خطوات المراجعة."),
    (r"\.sim-needs-row", "screen", "صفّان يتقاسمان السطر."),
    (r"\[data-sim-screen-body='delivery'\]", "screen", "إيقاع شاشة التوصيل (بي1)."),
    (r"\.sim-delivery-selection", "screen", "التفاف صف التحذير."),
    (r"\.sim-recon-questions", "screen", "إيقاع مجموعات المطابقة."),
    (r"\.sim-product-component", "screen", "تركيب صف المنتج (قيم 120/22 خام موثقة)."),
    (r"\.sim-screen\[data-ordcal-view='calendar'\]", "screen", "تثبيت شريط السياق في تقويم الطلبات."),
    (r"\.sim-ordcal-cal", "screen", "حاوية التقويم (المسافة والسحب)."),
    (r"\.sim-market-detail", "screen", "صف المورد يملأ سطحه."),
    (r"\.sim-market-mine \.sim-actions-row", "screen", "قاعدة الفرد الوحيد P6.1 على صف يركّبه التطبيق."),
    (r"\.sim-filter-row", "form", "تركيب «مربع+عداد» — عدّاد Checkbox خيار مكتبة (للأول)."),
    # ── تغييرات شكل (فروق فعلية) ──
    (r"\[data-sim-font='200'\] \.sim-market-mine \.mds-order-row", "form", "سلوك 200% لصف الطلب — ينتقل إلى OrderRow (الجزء 2ج3)."),
    (r"\.sim-account-signout \.mds-object-row-title", "form", "نغمة danger لصف الكائن — خيار مكتبة (للأول)."),
    (r"\.sim-account-driver-apply \.mds-object-row-label", "form", "لون الحبر للتسمية — خيار مكتبة (للأول)."),
    (r"\.sim-pricing__danger-row \.mds-object-row-title", "form", "نغمة danger لصف الكائن — خيار مكتبة (للأول)."),
]

# خريطة صنف → مكوّن للاستثناءات التي لا يحلّها بادئة الاسم
CLASS_COMPONENT_OVERRIDES = {
    ".mds-notifications-dot": "NotificationsButton",
    ".mds-toast-action": "Toast",
    ".mds-quick-actions-grid": "QuickActions",
    ".mds-money-visual": "Money",
    ".mds-ask-label": "AskButton",
    ".mds-clamp-2": None,
}

LAYOUT_PROPS = re.compile(
    r"^(display|position|margin|padding|width|inline-size|min-width|max-width|"
    r"min-inline-size|max-inline-size|flex|gap|order|align|justify|grid|top|"
    r"right|bottom|left|inset|z-index|float|clear|column|row)")


def log(msg):
    print(f"[host-check] {msg}", flush=True)


def sh(cmd, cwd):
    result = subprocess.run(cmd, cwd=str(cwd), capture_output=True, text=True)
    if result.returncode != 0:
        raise RuntimeError(f"{cmd} فشل في {cwd}:\n{result.stdout[-600:]}\n{result.stderr[-600:]}")
    return result.stdout


def newer_than_any(folder: Path, marker: Path, patterns) -> bool:
    if not marker.is_file():
        return True
    mtime = marker.stat().st_mtime
    for pattern in patterns:
        for f in folder.rglob(pattern):
            if f.is_file() and f.stat().st_mtime > mtime:
                return True
    return False


def ensure_host_build():
    """ابنِ المكتبة ثم احزمها ثم ركّبها — بناء-حزم-تركيب-بناء في كل تشغيل."""
    log("بناء ds ثم npm pack…")
    sh(["npm", "run", "build"], DS)
    sh(["npm", "pack", "--pack-destination", "."], DS)
    log("npm install في host-check (بعد إزالة الحزمة والقفل)…")
    sh(["rm", "-rf", "node_modules/@micro", "package-lock.json"], HOST)
    sh(["npm", "install"], HOST)
    log("بناء host-check…")
    sh(["npm", "run", "build"], HOST)


def ensure_sim_build():
    dist = SIM / "dist" / "index.html"
    stale = newer_than_any(DS / "src", dist, ("*.ts", "*.tsx", "*.css")) or \
        newer_than_any(SIM / "src", dist, ("*.ts", "*.tsx", "*.css"))
    if stale:
        log("بناء المحاكاة (المصدر أحدث من dist)…")
        sh(["npm", "run", "build"], SIM)


class StaticServer:
    """خادم ملفات بدليل جذر — مع بادئة مسار تُحذف قبل الترجمة."""

    def __init__(self, root: Path, port: int, prefix: str = ""):
        self.root = root.resolve()
        server = self

        class Real(http.server.SimpleHTTPRequestHandler):
            def __init__(self, *a, **kw):
                super().__init__(*a, directory=str(server.root), **kw)

            def log_message(self, fmt, *a):
                pass

            def translate_path(self, path):
                if server.prefix and path.startswith(server.prefix):
                    path = path[len(server.prefix):] or "/"
                return super().translate_path(path)

        self.prefix = prefix
        self.httpd = http.server.ThreadingHTTPServer(("127.0.0.1", port), Real)
        self.port = port
        threading.Thread(target=self.httpd.serve_forever, daemon=True).start()

    def stop(self):
        self.httpd.shutdown()


def wait_url(url, tries=80):
    for _ in range(tries):
        try:
            urllib.request.urlopen(url, timeout=2)
            return True
        except Exception:
            time.sleep(0.5)
    return False


# ── JS: القياس والحقن والإسناد ────────────────────────────────────────────

INJECT_JS = """(arg) => {
  for (const f of arg.files) {
    const s = document.createElement('style');
    s.setAttribute('data-hc-sim-css', f.file);
    s.textContent = f.css;
    document.head.appendChild(s);
  }
  for (const [k, v] of Object.entries(arg.attrs)) document.documentElement.setAttribute(k, v);
  const st = document.documentElement.style;
  for (const [k, v] of Object.entries(arg.vars)) st.setProperty(k, v);
  return { styles: document.querySelectorAll('style[data-hc-sim-css]').length,
           attrs: Object.keys(arg.attrs).length };
}"""

UNINJECT_JS = """() => {
  document.querySelectorAll('style[data-hc-sim-css]').forEach((s) => s.remove());
  const de = document.documentElement;
  for (const a of ['data-ds-motion-tier', 'data-ds-motion-reduced', 'data-ds-motion-paused',
                   'data-ds-motion-profile', 'data-ds-motion-scale']) de.removeAttribute(a);
  const st = de.style;
  for (let i = 0; i < st.length; i++) {
    const n = st.item(i);
    if (n.startsWith('--ds-motion-')) { st.removeProperty(n); i--; }
  }
  return true;
}"""

FREEZE_CSS = "* { animation: none !important; }"

STATICS_JS = (
    """(props) => Array.from(document.querySelectorAll('[data-hc-case]')).map((c) => {
    const root = c.querySelector('[data-hc-root]');
    const comp = root ? root.firstElementChild : null;
    const snap = (el) => {
      if (!el) return null;
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      const o = { w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10,
                  cls: (el.className && el.className.toString()) || '' };
      for (const p of props) o[p] = cs.getPropertyValue(p);
      return o;
    };
    const kids = comp ? Array.from(comp.querySelectorAll('*')).slice(0, 8).map(snap) : [];
    return {
      id: c.getAttribute('data-hc-case'),
      title: c.getAttribute('data-hc-title'),
      hasTrigger: !!c.querySelector('button[id^="hc-trigger-"]'),
      pressable: !!c.querySelector('[data-hc-root] button, [data-hc-root] [role="button"], [data-hc-root] input, [data-hc-root] [tabindex]:not([tabindex="-1"])'),
      root: snap(comp),
      kids,
    };
  })"""
)

PORTAL_STATICS_JS = (
    """(arg) => {
    const el = document.querySelector(arg.sel);
    if (!el) return null;
    const snap = (n) => {
      const cs = getComputedStyle(n);
      const r = n.getBoundingClientRect();
      const o = { w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10,
                  cls: (n.className && n.className.toString()) || '' };
      for (const p of arg.props) o[p] = cs.getPropertyValue(p);
      return o;
    };
    return { root: snap(el), kids: Array.from(el.querySelectorAll('*')).slice(0, 8).map(snap) };
  }"""
)

# مراقب الحركات المستمرة/المنطلقة: أي حالتها تتحرك خلال النافذة؟
WATCH_JS = """(arg) => new Promise((resolve) => {
  const cases = Array.from(document.querySelectorAll('[data-hc-case]'));
  const targets = [];
  for (const c of cases) {
    const root = c.querySelector('[data-hc-root]');
    const comp = root ? root.firstElementChild : null;
    if (!comp) continue;
    targets.push({ id: c.getAttribute('data-hc-case'),
                   els: [comp, ...Array.from(comp.querySelectorAll('*')).slice(0, 3)] });
  }
  const snap = () => targets.map((t) => t.els.map((el) => {
    const cs = getComputedStyle(el);
    return cs.transform + '|' + cs.opacity + '|' + cs.backgroundColor + '|' + cs.animationName;
  }).join(';'));
  let prev = snap();
  const moved = {};
  const t0 = performance.now();
  const tick = () => {
    const cur = snap();
    for (let i = 0; i < targets.length; i++) {
      if (cur[i] !== prev[i]) moved[targets[i].id] = true;
    }
    prev = cur;
    if (performance.now() - t0 < arg.ms) requestAnimationFrame(tick);
    else resolve({ moved, watched: targets.length });
  };
  requestAnimationFrame(tick);
})"""

# تسليح الحركة قبل اللمسة: القياس من الإطار الأول
ARM_JS = """
(arg) => {
  const { selector, ms } = arg;
  window.__hcCap = new Promise((resolve) => {
    const probe = (node) => {
      const out = { selector, found: true, frames: [] };
      const t0 = performance.now();
      const read = () => {
        if (!node.isConnected) { resolve(out); return; }
        const cs = getComputedStyle(node);
        out.frames.push([
          Math.round(performance.now() - t0),
          cs.transform, cs.opacity, cs.borderBottomColor, cs.borderBottomWidth,
          cs.backgroundColor,
          Math.round(node.getBoundingClientRect().top * 10) / 10,
        ]);
        if (performance.now() - t0 < ms) requestAnimationFrame(read);
        else resolve(out);
      };
      requestAnimationFrame(read);
    };
    const seek = () => {
      const node = document.querySelector(selector);
      if (node) probe(node);
      else if (performance.now() - seekT0 < ms + 800) requestAnimationFrame(seek);
      else resolve({ selector, found: false, frames: [] });
    };
    const seekT0 = performance.now();
    requestAnimationFrame(seek);
  });
}
"""

READ_CAP_JS = "() => window.__hcCap"

# إبقاء الإطارات حية أثناء الانتظار: صفحة خاملة في chromium بلا رأس لا
# تنتج إطارات فتجوع rAF — والتركيب المتأخر (useTimedShow) والمونت الثاني
# يعلّقان إلى أول إطار. هذه الحلقة تُبقي الرسم حياً فتكتمل الحركات.
FRAMES_JS = """(ms) => new Promise((resolve) => {
  const t0 = performance.now();
  const tick = () => (performance.now() - t0 < ms ? requestAnimationFrame(tick) : resolve(true));
  requestAnimationFrame(tick);
})"""

FLUSH_JS = """() => new Promise((resolve) => {
  let i = 0;
  const tick = () => (i++ < 2 ? requestAnimationFrame(tick) : resolve(true));
  requestAnimationFrame(tick);
})"""

# إسناد فرق إلى قاعدته: عزل كل قاعدة مرشحة (إزالة الخاصية مؤقتاً) ورؤية
# عودة قيمة الحزمة — يعاد تركيب الخاصية بعدها.
ATTR_JS = """(arg) => {
  const { pairs, base } = arg;
  const SH = {
    'font-size': ['font'], 'font-weight': ['font'], 'font-family': ['font'],
    'line-height': ['font'], 'letter-spacing': ['font'],
    'border-top-color': ['border-top', 'border'],
    'border-bottom-color': ['border-bottom', 'border'],
    'border-top-width': ['border-top', 'border'],
    'border-bottom-width': ['border-bottom', 'border'],
    'padding-top': ['padding'], 'padding-bottom': ['padding'],
    'background-color': ['background'],
    'animation-name': ['animation'], 'animation-duration': ['animation'],
    'animation-timing-function': ['animation'], 'animation-iteration-count': ['animation'],
    'transition-duration': ['transition'], 'transition-property': ['transition'],
  };
  const INHERITED = new Set(['color', 'font-family', 'font-size', 'font-weight',
    'line-height', 'letter-spacing', 'text-transform', 'opacity']);
  const sheets = Array.from(document.querySelectorAll('style[data-hc-sim-css]'));
  const ruleList = [];
  const collect = (ruleList0, rules, file, media) => {
    for (const r of Array.from(rules)) {
      if (r.selectorText !== undefined) {
        if (media && !window.matchMedia(media).matches) continue;
        ruleList0.push({ file, rule: r });
      } else if (r.cssRules && r.name === undefined) {
        const cond = media ? media + ' and ' + r.conditionText : r.conditionText;
        collect(ruleList0, r.cssRules, file, cond);
      }
    }
  };
  for (const s of sheets) {
    for (const sheet of Array.from(document.styleSheets)) {
      if (sheet.ownerNode === s) { try { collect(ruleList, sheet.cssRules, s.getAttribute('data-hc-sim-css'), ''); } catch (e) {} }
    }
  }
  const elOf = (pair) => {
    let comp = null;
    if (pair.portal) {
      comp = document.querySelector(pair.portal);
    } else {
      const c = document.querySelector(`[data-hc-case="${pair.id}"] [data-hc-root]`);
      comp = c ? c.firstElementChild : null;
    }
    if (!comp) return null;
    if (pair.idx === 0) return comp;
    return comp.querySelectorAll('*')[pair.idx - 1] || null;
  };
  const lineOf = (file, sel) => {
    if (!window.__hcCssLines) return null;
    return window.__hcCssLines[file + '␟' + sel]
      || window.__hcCssLines[file + '␟' + sel.replace(/\\s+/g, '')]
      || null;
  };
  const out = [];
  for (const pair of pairs) {
    const el = elOf(pair);
    if (!el) continue;
    const prop = pair.prop;
    const sources = [prop, ...((SH[prop] || []))];
    const cands = [];
    for (const r of ruleList) {
      const parts = r.rule.selectorText.split(',').map((s) => s.trim());
      let hit = false;
      for (const p of parts) {
        const bare = p.replace(/::[a-z-]+/g, '');
        if (bare.includes('::')) continue;
        try {
          if (el.matches(bare)) { hit = true; break; }
          if (INHERITED.has(prop) && el.closest(bare)) { hit = true; break; }
        } catch (e) {}
      }
      if (!hit) continue;
      for (const s of sources) {
        const v = r.rule.style.getPropertyValue(s);
        if (v) { cands.push({ r, src: s, val: v, pri: r.rule.style.getPropertyPriority(s) }); break; }
      }
    }
    const causes = [];
    for (const cand of cands) {
      cand.r.rule.style.removeProperty(cand.src);
      const now = getComputedStyle(el).getPropertyValue(prop);
      cand.r.rule.style.setProperty(cand.src, cand.val, cand.pri);
      if (now === pair.base) {
        causes.push({ file: cand.r.file, selector: cand.r.rule.selectorText, prop: cand.src,
                      value: cand.val, line: lineOf(cand.r.file, cand.r.rule.selectorText) });
        break;
      }
    }
    if (!causes.length && cands.length) {
      for (const cand of cands) {
        causes.push({ file: cand.r.file, selector: cand.r.rule.selectorText, prop: cand.src,
                      value: cand.val, line: lineOf(cand.r.file, cand.r.rule.selectorText),
                      multi: true });
      }
    }
    out.push({ id: pair.id, idx: pair.idx, portal: pair.portal || null, prop,
               base: pair.base, sim: pair.sim, causes: causes.slice(0, 3) });
  }
  return out;
}"""

# الضغط: فأرة محتجزة على أول عنصر تفاعلي داخل الحالة (أو داخل ال portal)
PRESS_TARGET_JS = """(arg) => {
  let scope = document.querySelector(`[data-hc-case="${arg.id}"] [data-hc-root]`);
  if (arg.portal) {
    const el = document.querySelector(arg.portal);
    if (!el) return null;
    const inner = el.querySelector('button, [role="button"], input, [tabindex]:not([tabindex="-1"])');
    if (!inner) return null;
    inner.scrollIntoView({ block: 'center' });
    const r = inner.getBoundingClientRect();
    return { x: Math.round(r.x + r.width / 2), y: Math.round(r.y + r.height / 2), isRoot: false };
  }
  if (!scope) return null;
  const el = scope.querySelector('button, [role="button"], input, [tabindex]:not([tabindex="-1"])');
  if (!el) return null;
  el.scrollIntoView({ block: 'center' });
  const r = el.getBoundingClientRect();
  return { x: Math.round(r.x + r.width / 2), y: Math.round(r.y + r.height / 2), isRoot: false };
}"""

PRESS_STYLE_JS = """(arg) => {
  const el = document.elementFromPoint(arg.x, arg.y);
  if (!el) return null;
  if (arg.mode === 'before') window.__hcPressEl = el;
  const prev = window.__hcPressEl;
  const stable = prev === el || (el && prev && el.contains(prev));
  const comp = document.querySelector(`[data-hc-case="${arg.id}"] [data-hc-root]`)?.firstElementChild;
  const read = (n) => {
    if (!n) return null;
    const cs = getComputedStyle(n);
    return { transform: cs.transform, bg: cs.backgroundColor, color: cs.color, opacity: cs.opacity };
  };
  return { stable, el: read(el), comp: read(comp) };
}"""


def series_summary(capture):
    """ملخّص السلسلة: الاستقرار = آخر إطار يختلف عن سابقه."""
    frames = capture.get("frames", []) if capture else []
    if not frames:
        return {"found": bool(capture and capture.get("found")), "moving": False, "frames": 0}
    end = len(frames)
    for i, f in enumerate(frames):
        if f[1] == "" and f[2] == "":
            end = i
            break
    live = frames[:end]
    if len(live) < 3:
        return {"found": True, "frames": len(frames), "moving": False}
    settle = 0
    for i in range(1, len(live)):
        if live[i][1:] != live[i - 1][1:]:
            settle = i
    moving = settle >= 2
    return {
        "found": True,
        "frames": len(frames),
        "moving": moving,
        "settle_ms": live[settle][0] if moving else 0,
        "first": live[0][1:],
        "last": live[-1][1:],
    }


def compare_series(clean_sum, sim_sum):
    if not sim_sum or not sim_sum.get("found"):
        return "لم يُقس بعد الحقن"
    if sim_sum.get("moving") and not clean_sum.get("moving"):
        return f"مختلف: الحزمة بلا حركة ({sim_sum.get('settle_ms', 0)}ms بالمحقون)"
    if not sim_sum.get("moving") and clean_sum.get("moving"):
        return "مختلف: حركة في الحزمة لا المحاكاة"
    if sim_sum.get("moving") and clean_sum.get("moving"):
        dc = clean_sum.get("settle_ms", 0)
        dsi = sim_sum.get("settle_ms", 0)
        if abs(dc - dsi) > 60:
            return f"مدد مختلفة: الحزمة {dc}ms والمحاكاة {dsi}ms"
        return "مطابق"
    return "مطابق (ساكنان)"


# ── خرائط المكوّنات ──────────────────────────────────────────────────────

def exported_components() -> list[str]:
    exp = set()
    for src in [DS / "src" / "index.ts", DS / "src" / "domains.ts"]:
        text = src.read_text(encoding="utf-8")
        for m in re.finditer(r"export \* from './components/([A-Za-z0-9-]+)'", text):
            d = m.group(1)
            exp.add("".join(p[:1].upper() + p[1:] for p in d.split("-")))
    return sorted(exp)


def case_component(case_id, exported):
    if case_id in exported:
        return case_id
    best = ""
    for name in exported:
        if case_id.startswith(name) and len(name) > len(best):
            best = name
    return best or case_id


def class_to_component(cls: str, exported) -> str:
    for k, v in CLASS_COMPONENT_OVERRIDES.items():
        if k == cls:
            return v or ""
    kebab = cls[len(".mds-"):]
    best = ""
    for name in exported:
        nk = re.sub(r"([a-z0-9])([A-Z])", r"\1-\2", name).lower()
        if kebab.startswith(nk) and len(nk) > len(best):
            best = nk
    if best:
        for name in exported:
            nk = re.sub(r"([a-z0-9])([A-Z])", r"\1-\2", name).lower()
            if nk == best:
                return name
    return ""


def sim_used_components() -> set:
    names = set()
    for f in (SIM / "src").rglob("*.ts*"):
        text = f.read_text(encoding="utf-8")
        for m in re.finditer(r"import\s*\{([^}]+)\}\s*from\s*['\"]@micro/ds['\"]", text, re.S):
            for n in m.group(1).split(","):
                n = n.strip().split(" as ")[-1].strip()
                if n and not n.startswith("type "):
                    names.add(n)
    return names


# ── الحقن: ملفات CSS المحاكاة + بيئة الحركة ─────────────────────────────

def sim_css_payload():
    """ملفات CSS المحاكاة كاملة — يُحذف منها @import وحده (جسر Tailwind
    يستورده من حزمة التطبيق؛ في الحقن يصير طلب 404 والباقي يعمل كما هو)."""
    files = []
    lines = {}
    for f in sorted((SIM / "src").rglob("*.css")):
        text = f.read_text(encoding="utf-8")
        rel = str(f.relative_to(SIM / "src"))
        injected = re.sub(r"@import[^;]+;", "", text)
        files.append({"file": rel, "css": injected})
        t = strip_comments(text)
        for r in parse_rules(t, rel):
            key = rel + "␟" + r["selector"]
            lines.setdefault(key, r["line"])
            # نسخة بلا مسافات — CSSOM قد يغيّر التباعد
            lines.setdefault(rel + "␟" + re.sub(r"\s+", "", r["selector"]), r["line"])
    return files, lines


def classify_container_rules(rules, exported):
    """لكل قاعدة .mds- لا يلتقطها الحقن: صنفها وحكمها."""
    out = []
    for r in rules:
        parts = [p.strip() for p in r["selector"].split(",")]
        injectable = False
        container = False
        for p in parts:
            bare = re.sub(r"::[a-z-]+", "", p)
            has_sim = ".sim-" in bare or "[data-sim-" in bare or "[data-ordcal-" in bare or "[data-landed" in bare
            driver = "data-ds-motion-profile='driver'" in bare or 'data-ds-motion-profile="driver"' in bare
            reduced = "[data-ds-motion-reduced='true']" in bare or 'data-ds-motion-reduced="true"' in bare
            off = "data-sim-motion='off'" in bare or 'data-sim-motion="off"' in bare
            if has_sim or driver or reduced or off:
                container = True
            elif ".mds-" in bare:
                injectable = True
        if injectable or not container:
            continue  # الحقن يقيسها مباشرة
        # الحكم المنسق أولاً
        cat, why = None, None
        for pat, c, w in CONTAINER_JUDGMENTS:
            if re.search(pat, r["selector"]):
                cat, why = c, w
                break
        if cat is None:
            props = [d.split(":")[0].strip() for d in r["decls"].split(";") if ":" in d]
            if props and all(LAYOUT_PROPS.match(p) for p in props):
                cat, why = "screen", "قيم تركيب فقط (مسافة/عرض) — تركيب شاشة."
            else:
                cat, why = "form", "يغيّر شكل المكوّن خارج الحزمة."
        classes = re.findall(r"\.mds-[a-z0-9-]+", r["selector"])
        comp = class_to_component(classes[-1], exported) if classes else ""
        out.append({**r, "category": cat, "why": why, "classes": classes,
                    "component": comp})
    return out


# ── عامل واحد: صفحات على متصفح خاص ──────────────────────────────────────

def open_page(page, base, page_id, errors):
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("response", lambda r: errors.append(f"404: {r.url}") if r.status >= 400 else None)
    page.goto(f"{base}/?page={page_id}", wait_until="networkidle")
    page.wait_for_timeout(350)
    page.evaluate("document.fonts.ready.then(() => true)")
    page.evaluate("window.scrollTo(0, 0)")


def press_cycle(page, case_id, portal=None):
    """فأرة محتجزة على عنصر قابل للضغط: قبل/أثناء — يعيد فرق الضغط."""
    target = page.evaluate(PRESS_TARGET_JS, {"id": case_id, "portal": portal})
    if not target or not (0 <= target["y"] <= 740) or not (0 <= target["x"] <= 360):
        return None
    before = page.evaluate(PRESS_STYLE_JS, {"id": case_id, "mode": "before", **target})
    page.mouse.move(target["x"], target["y"])
    page.mouse.down()
    page.wait_for_timeout(90)
    during = page.evaluate(PRESS_STYLE_JS, {"id": case_id, "mode": "during", **target})
    page.mouse.up()
    page.wait_for_timeout(60)
    # تنظيف: أي طبقة فتحها الضغط تُغلق بEscape
    if page.query_selector(".mds-sheet-panel, .mds-side-panel, .mds-ask-panel"):
        page.keyboard.press("Escape")
        page.wait_for_timeout(250)
    if not (before and during and before.get("stable") and during.get("stable")):
        # العنصر تبدّل أثناء الضغط (تنقّل/إزالة) — لا معنى لقياس ضغطه
        return {"target": target, "delta": {}, "unstable": True}
    delta = {}
    for scope in ("el", "comp"):
        if before and before.get(scope) and during and during.get(scope):
            for k in ("transform", "bg", "color", "opacity"):
                if before[scope][k] != during[scope][k]:
                    delta[f"{scope}.{k}"] = [before[scope][k], during[scope][k]]
    return {"target": target, "delta": delta}


def statics_of(page, portal=None, freeze=False):
    """قياس واحد: مجمّد (الشكل) أو حيّ (إعداد الحركة) — البوابة تُمرر كمحدد."""
    tag = None
    try:
        if freeze:
            tag = page.add_style_tag(content=FREEZE_CSS)
            page.wait_for_timeout(60)
        if portal:
            return page.evaluate(PORTAL_STATICS_JS, {"sel": portal, "props": list(FORM_PROPS if freeze else ANIM_PROPS)})
        return page.evaluate(STATICS_JS, list(FORM_PROPS if freeze else ANIM_PROPS))
    finally:
        if tag:
            page.evaluate("(t) => t.remove()", tag)


def merge_statics(frozen, live):
    """دمج لقطة مجمّدة (شكل) مع لقطة حيّة (إعداد حركة) لحالة/بوابة واحدة."""
    if frozen is None:
        return None
    if not live:
        return frozen

    def merge(a, b):
        if a is None:
            return None
        out = dict(a)
        if b:
            out.update({k: v for k, v in b.items() if k in ANIM_PROPS})
        return out

    out = {**frozen, "root": merge(frozen.get("root"), (live or {}).get("root")),
           "kids": [merge(a, b) for a, b in zip(frozen.get("kids") or [], (live or {}).get("kids") or [])]}
    return out


def _el_of(case, idx):
    if idx == 0:
        return case.get("root")
    kids = case.get("kids") or []
    return kids[idx - 1] if idx - 1 < len(kids) else None


def diff_statics(clean, sim, case_id, portal=None):
    """فروق حالة واحدة: (idx، خاصية، قيمة الحزمة، قيمة المحاكاة)."""
    out = []
    if not clean or not sim:
        return out
    n = 1 + max(len(clean.get("kids") or []), len(sim.get("kids") or []))
    for idx in range(n):
        a, b = _el_of(clean, idx), _el_of(sim, idx)
        if a is None or b is None:
            continue
        for p in ("w", "h", *FORM_PROPS, *ANIM_PROPS):
            if a.get(p) != b.get(p):
                out.append({"id": case_id, "idx": idx, "portal": portal,
                            "prop": p, "base": a.get(p), "sim": b.get(p)})
    return out


def attribute_diffs(page, pairs):
    """إسناد الفروق لقواعدها: خصائص الشكل بتجميد، وخصائص الحركة حيّة."""
    if not pairs:
        return []
    form_pairs = [p for p in pairs if p["prop"] not in ANIM_PROPS]
    anim_pairs = [p for p in pairs if p["prop"] in ANIM_PROPS]
    out = []
    if form_pairs:
        tag = page.add_style_tag(content=FREEZE_CSS)
        try:
            page.wait_for_timeout(60)
            out += page.evaluate(ATTR_JS, {"pairs": form_pairs, "base": ""})
        finally:
            page.evaluate("(t) => t.remove()", tag)
    if anim_pairs:
        out += page.evaluate(ATTR_JS, {"pairs": anim_pairs, "base": ""})
    return out


def form_press_pass(browser, page_id, base, payload, css_lines):
    """شكل + ضغط لصفحة واحدة.

    الترتيب يمنع انجراف الحالة: القياسان (نظيف/محقون) متتاليان قبل أي
    ضغط، وكل جولة ضغط تبدأ من تحميل جديد كي تكون الحالة الابتدائية نفسها.
    """
    attrs, vars_ = payload["attrs"], payload["vars"]
    errors, result = [], {"page": page_id}
    ctx = browser.new_context(viewport=VIEWPORT, locale="ar", has_touch=True)
    page = ctx.new_page()

    def fresh():
        page.goto(f"{base}/?page={page_id}", wait_until="networkidle")
        page.wait_for_timeout(350)
        page.evaluate("document.fonts.ready.then(() => true)")
        page.evaluate("window.scrollTo(0, 0)")

    def inject():
        page.evaluate(INJECT_JS, {"files": payload["files"], "attrs": attrs, "vars": vars_})
        page.wait_for_timeout(120)

    try:
        page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("response", lambda r: errors.append(f"404: {r.url}") if r.status >= 400 else None)
        fresh()
        page.evaluate(FRAMES_JS, 500)
        page.evaluate("(l) => { window.__hcCssLines = l; }", css_lines)

        # 1) الشكل: نظيف → حقن → محقون، بلا أي تفاعل بين القياسين
        clean_frozen = {c["id"]: c for c in statics_of(page, freeze=True)}
        clean_live = {c["id"]: c for c in statics_of(page)}
        result["cases"] = {cid: merge_statics(clean_frozen[cid], clean_live.get(cid))
                           for cid in clean_frozen}
        inject()
        result["watch_sim"] = page.evaluate(WATCH_JS, {"ms": 700})
        sim_frozen = {c["id"]: c for c in statics_of(page, freeze=True)}
        sim_live = {c["id"]: c for c in statics_of(page)}
        result["cases_sim"] = {cid: merge_statics(sim_frozen[cid], sim_live.get(cid))
                               for cid in sim_frozen}
        pairs = []
        for cid in result["cases"]:
            pairs += diff_statics(result["cases"][cid], result["cases_sim"].get(cid), cid)
        result["form_diffs"] = attribute_diffs(page, pairs)
        page.evaluate(UNINJECT_JS)

        # 2) الضغط نظيفاً — من تحميل جديد وهدوء الحركات الداخلة
        fresh()
        page.evaluate(FRAMES_JS, 800)
        press_clean = {}
        for cid, c in result["cases"].items():
            if c.get("pressable"):
                press_clean[cid] = press_cycle(page, cid)

        # 3) الضغط محقوناً — من تحميل جديد كي تكون الحالة الابتدائية نفسها
        fresh()
        page.evaluate(FRAMES_JS, 800)
        inject()
        press_sim = {}
        for cid, c in result["cases"].items():
            if c.get("pressable"):
                press_sim[cid] = press_cycle(page, cid)
        page.evaluate(UNINJECT_JS)

        # 4) حالات ال portal نظيفة: فتح → قياس → ضغط → إغلاق
        fresh()
        portal_statics_clean = {}
        for cid, sel in PORTAL_CASES.items():
            if cid not in result["cases"]:
                continue
            trig = page.query_selector(f"#hc-trigger-{cid}")
            if not trig:
                continue
            trig.click()
            page.evaluate(FLUSH_JS)
            page.evaluate(FRAMES_JS, 700)
            portal_statics_clean[cid] = merge_statics(
                statics_of(page, sel, freeze=True), statics_of(page, sel))
            # إزالة التجميد تُعيد تشغيل حركة الدخول — تهدأ قبل الضغط
            page.evaluate(FRAMES_JS, 450)
            press_clean[cid] = press_cycle(page, cid, sel)
            page.keyboard.press("Escape")
            page.evaluate(FRAMES_JS, 450)

        # 5) حالات ال portal محقونة: قياس وإسناد وهي مفتوحة
        fresh()
        inject()
        for cid, sel in PORTAL_CASES.items():
            if cid not in result["cases"]:
                continue
            trig = page.query_selector(f"#hc-trigger-{cid}")
            if not trig:
                continue
            trig.click()
            page.evaluate(FLUSH_JS)
            page.evaluate(FRAMES_JS, 700)
            sim_p = merge_statics(statics_of(page, sel, freeze=True), statics_of(page, sel))
            pairs_p = diff_statics(portal_statics_clean.get(cid), sim_p, cid, portal=sel)
            result.setdefault("form_diffs", []).extend(attribute_diffs(page, pairs_p))
            # إزالة التجميد تُعيد تشغيل حركة الدخول — تهدأ قبل الضغط
            page.evaluate(FRAMES_JS, 450)
            press_sim[cid] = press_cycle(page, cid, sel)
            page.keyboard.press("Escape")
            page.evaluate(FRAMES_JS, 450)
        result["press_clean"] = press_clean
        result["press_sim"] = press_sim
    except Exception as exc:  # noqa: BLE001
        result["error"] = f"{type(exc).__name__}: {exc}"
    finally:
        ctx.close()
    result["console_errors"] = errors
    return result


def motion_pass(browser, page_id, base, payload):
    """الحركات: مراقب مستمر + حالات تشغيل (نظيف ثم محقون)."""
    attrs, vars_ = payload["attrs"], payload["vars"]
    result = {"page": page_id, "motion": {}}
    ctx = browser.new_context(viewport=VIEWPORT, locale="ar", has_touch=True)

    def trigger_cases(page):
        ids = page.evaluate(
            """() => Array.from(document.querySelectorAll('[data-hc-case]'))
                .filter((c) => c.querySelector('button[id^="hc-trigger-"]:not([id$="-close"])'))
                .map((c) => c.getAttribute('data-hc-case'))"""
        )
        return ids

    def run_triggers(page):
        out = {}
        for cid in trigger_cases(page):
            selector = PORTAL_CASES.get(cid) or f'[data-hc-case="{cid}"] [data-hc-root] > *'
            ms = 650 if cid in PORTAL_CASES else 550
            page.evaluate(ARM_JS, {"selector": selector, "ms": ms})
            page.evaluate(f"() => document.getElementById('hc-trigger-{cid}').click()")
            page.wait_for_timeout(ms + 250)
            entry = series_summary(page.evaluate(READ_CAP_JS))
            exit_sum = None
            if cid in SHEET_LIKE_EXIT:
                page.evaluate(ARM_JS, {"selector": selector, "ms": 450})
                page.evaluate(f"() => {{ const b = document.getElementById('hc-trigger-{cid}-close'); if (b) b.click(); else document.dispatchEvent(new KeyboardEvent('keydown', {{key: 'Escape'}})); }}")
                page.wait_for_timeout(700)
                exit_sum = series_summary(page.evaluate(READ_CAP_JS))
            elif page.query_selector(".mds-sheet-panel, .mds-side-panel, .mds-ask-panel, .mds-toast"):
                page.keyboard.press("Escape")
                page.wait_for_timeout(300)
            out[cid] = {"entry": entry, "exit": exit_sum}
        # ما فتح ولم يغلق
        page.keyboard.press("Escape")
        page.wait_for_timeout(300)
        return out

    try:
        page = ctx.new_page()
        open_page(page, base, page_id, [])
        result["watch_clean"] = page.evaluate(WATCH_JS, {"ms": 700})
        result["triggers_clean"] = run_triggers(page)
        page.goto(f"{base}/?page={page_id}", wait_until="networkidle")
        page.wait_for_timeout(350)
        page.evaluate(INJECT_JS, {"files": payload["files"], "attrs": attrs, "vars": vars_})
        page.wait_for_timeout(100)
        result["watch_sim"] = page.evaluate(WATCH_JS, {"ms": 700})
        result["triggers_sim"] = run_triggers(page)
    except Exception as exc:  # noqa: BLE001
        result["error"] = f"{type(exc).__name__}: {exc}"
    finally:
        ctx.close()
    return result


def worker(page_ids, base, payload, css_lines):
    out = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(**chromium_launch_options())
        for pid in page_ids:
            t0 = time.time()
            r = form_press_pass(browser, pid, base, payload, css_lines)
            m = motion_pass(browser, pid, base, payload)
            r["motion"] = m
            if r.get("error"):
                log(f"صفحة {pid} خطأ الشكل/الضغط: {r['error']}")
            if m.get("error"):
                log(f"صفحة {pid} خطأ الحركة: {m['error']}")
            log(f"صفحة {pid}: {len(r.get('cases', {}))} حالة، "
                f"{len(r.get('form_diffs', []))} فرق شكل، {len(r.get('console_errors', []))} خطأ — "
                f"{time.time() - t0:.0f}s")
            out.append(r)
        browser.close()
    return out


# ── المحاكاة الحقيقية: بيئة الحركة + تثبت الورقة والتوست ─────────────────

SIM_RECIPES = {
    "sheet": {
        "desc": "الدرج السريع في «اليوم» ← «بيع»: ورقة نموذج البيع",
        "selector": ".mds-sheet-panel",
        "steps": [("text", "بيع")],
        "capture_ms": 700,
        "close": "escape",
        "exit_capture_ms": 500,
    },
    "toast": {
        "desc": "القائمة ← إعدادات التطبيق ← سطر «الإشعارات»: توست",
        "selector": ".mds-toast",
        "steps": [
            ("label", "القائمة"),
            ("text", "إعدادات التطبيق"),
            ("row", "الحالة من إعدادات الهاتف"),
        ],
        "capture_ms": 450,
        "close": "none",
        "exit_capture_ms": 0,
    },
}


def sim_enter_owner(page, base):
    page.goto(base + "/micro-ui-design-system/", wait_until="domcontentloaded")
    page.wait_for_timeout(1000)
    for _ in range(16):
        if page.query_selector("[data-sim-role-screen]"):
            break
        page.wait_for_timeout(250)
    page.get_by_text("ورشة الياسمين للخياطة").first.tap()
    page.wait_for_timeout(900)
    page.evaluate("document.fonts.ready.then(() => true)")


def sim_recipe(page, recipe):
    steps = recipe["steps"]
    for idx, (kind, value) in enumerate(steps):
        if kind == "text":
            el = page.get_by_text(value, exact=True).first
        elif kind == "label":
            el = page.locator(f'[aria-label="{value}"]').first
        elif kind == "row":
            el = page.locator(f'.mds-object-row:has-text("{value}")').first
        else:
            return {"error": f"خطوة غير معروفة {kind}"}
        last = idx == len(steps) - 1
        if last:
            page.evaluate(ARM_JS, {"selector": recipe["selector"], "ms": recipe["capture_ms"]})
        try:
            el.tap()
        except Exception as exc:  # noqa: BLE001
            return {"error": f"تعذر لمس {value}: {exc}"}
        if not last:
            page.wait_for_timeout(150)
    page.wait_for_timeout(recipe["capture_ms"] + 200)
    entry = page.evaluate(READ_CAP_JS)
    exit_cap = None
    if recipe.get("close") == "escape":
        page.evaluate(ARM_JS, {"selector": recipe["selector"], "ms": recipe["exit_capture_ms"]})
        page.keyboard.press("Escape")
        page.wait_for_timeout(recipe["exit_capture_ms"] + 500)
        exit_cap = page.evaluate(READ_CAP_JS)
    return {"entry": entry, "exit": exit_cap}


def sim_env_pass(base):
    """بيئة الحركة من المحاكاة الحية + تثبت الورقة والتوست + أخطاء الكونسول."""
    out = {}
    with sync_playwright() as pw:
        browser = pw.chromium.launch(**chromium_launch_options())
        ctx = browser.new_context(viewport=VIEWPORT, locale="ar", has_touch=True)
        page = ctx.new_page()
        page.route("**/registerSW.js", lambda route: route.fulfill(status=200, content_type="application/javascript", body=""))
        errors = []
        page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda e: errors.append(str(e)))
        sim_enter_owner(page, base)
        env = page.evaluate(
            """() => {
              const de = document.documentElement;
              const cs = getComputedStyle(de);
              const vars = {};
              for (let i = 0; i < cs.length; i++) {
                const n = cs.item(i);
                if (n.startsWith('--ds-motion-')) vars[n] = cs.getPropertyValue(n).trim();
              }
              const attrs = {};
              for (const a of Array.from(de.attributes)) {
                if (a.name.startsWith('data-ds-motion') || a.name.startsWith('data-sim')) attrs[a.name] = a.value;
              }
              return { vars, attrs };
            }"""
        )
        out["env"] = env
        # التثبت: الورقة والتوست ما زالا يتحركان في المحاكاة الحقيقية
        out["recipes"] = {}
        for name, recipe in SIM_RECIPES.items():
            sim_enter_owner(page, base)
            res = sim_recipe(page, recipe)
            if res.get("entry") is not None:
                out["recipes"][name] = {
                    "desc": recipe["desc"],
                    "entry": series_summary(res["entry"]),
                    "exit": series_summary(res["exit"]) if res.get("exit") else None,
                }
            else:
                out["recipes"][name] = {"desc": recipe["desc"], "error": res.get("error")}
            log(f"محاكاة {name}: {json.dumps(out['recipes'][name].get('entry', {}), ensure_ascii=False)[:120]}")
        out["console_errors"] = errors[:20]
        ctx.close()
        browser.close()
    return out


# ── التجميع والناتج ──────────────────────────────────────────────────────

def assemble(page_results, container_rules, exported, sim_used, sim_out, proof=False):
    """حكم لكل مكوّن مصدَّر: شكل/حركة/ضغط/الحكم/السبب."""
    comp = {name: {"form": [], "motion": [], "press": [], "notes": []} for name in exported}
    case_comp = {}
    form_diffs, press_data, motion_data, watch = [], {}, {}, {}
    console_errors = 0
    for pr in page_results:
        console_errors += len(pr.get("console_errors", []))
        for cid, c in (pr.get("cases") or {}).items():
            case_comp[cid] = case_component(cid, exported)
        form_diffs += pr.get("form_diffs", [])
        press_data.update(pr.get("press_clean", {}))
        for cid, pc in (pr.get("press_sim", {}) or {}).items():
            d = press_data.get(cid)
            if d is not None:
                d["sim_delta"] = (pc or {}).get("delta")
                d["sim_unstable"] = bool((pc or {}).get("unstable"))
        m = pr.get("motion") or {}
        for cid, sums in (m.get("triggers_clean") or {}).items():
            motion_data.setdefault(cid, {})["clean"] = sums
        for cid, sums in (m.get("triggers_sim") or {}).items():
            motion_data.setdefault(cid, {})["sim"] = sums
        for cid in (m.get("watch_clean") or {}).get("moved", {}):
            watch.setdefault(cid, {"clean": False, "sim": False})["clean"] = True
        for cid in (m.get("watch_sim") or {}).get("moved", {}):
            watch.setdefault(cid, {"clean": False, "sim": False})["sim"] = True

    # الشكل: فروق الحقن + قواعد الحاوية التي تغيّر الشكل
    for d in form_diffs:
        cname = case_comp.get(d["id"], d["id"])
        comp.setdefault(cname, {"form": [], "motion": [], "press": [], "notes": []})
        cause = (d.get("causes") or [{}])[0]
        comp[cname]["form"].append(
            f"{d['prop']}: {str(d['base'])[:28]} ≠ {str(d['sim'])[:28]}"
            + (f" — {cause.get('file')}:{cause.get('line')} {str(cause.get('selector'))[:60]}" if cause.get("file") else " (بلا إسناد)"))
    for r in container_rules:
        if r["category"] == "form" and r["component"]:
            comp.setdefault(r["component"], {"form": [], "motion": [], "press": [], "notes": []})
            comp[r["component"]]["form"].append(f"قاعدة حاوية — {Path(r['file']).name}:{r['line']} {r['selector'][:60]} ({r['why']})")

    # الحركة
    for cid, sums in motion_data.items():
        cname = case_comp.get(cid, cid)
        verdict = compare_series((sums.get("clean") or {}).get("entry"),
                                 (sums.get("sim") or {}).get("entry"))
        if "مختلف" in verdict:
            comp.setdefault(cname, {"form": [], "motion": [], "press": [], "notes": []})
            comp[cname]["motion"].append(f"{cid}: {verdict}")
        elif verdict.startswith("مطابق") and (sums.get("clean") or {}).get("entry", {}).get("moving"):
            comp.setdefault(cname, {"form": [], "motion": [], "press": [], "notes": []})
            comp[cname]["notes"].append(f"{cid}: حركة مقيسة {verdict}")
        exit_v = None
        c_exit = (sums.get("clean") or {}).get("exit")
        s_exit = (sums.get("sim") or {}).get("exit")
        if c_exit and s_exit and c_exit.get("moving"):
            exit_v = compare_series(c_exit, s_exit)
            if "مختلف" in exit_v:
                comp[cname]["motion"].append(f"{cid} (خروج): {exit_v}")
    for cid, w in watch.items():
        if w["sim"] and not w["clean"]:
            cname = case_comp.get(cid, cid)
            comp.setdefault(cname, {"form": [], "motion": [], "press": [], "notes": []})
            comp[cname]["motion"].append(f"{cid}: يتحرك بالمحقون فقط")
        elif w["clean"] and w["sim"]:
            cname = case_comp.get(cid, cid)
            comp.setdefault(cname, {"form": [], "motion": [], "press": [], "notes": []})
            comp[cname]["notes"].append(f"{cid}: حركة مستمرة في الطرفين")

    # الضغط — مقارنة بتطبيع القيم: الأرقام العشرية تُقرّب (طور حركة قد
    # يسرق القياس بفارق ميكروثوانٍ بين الجولتين) والباقي يُقارن نصاً
    def _norm_val(v):
        if not isinstance(v, list) or len(v) != 2:
            return v
        out = []
        for s in v:
            if isinstance(s, str):
                s = re.sub(r"-?\d+\.\d{3,}", lambda m: str(round(float(m.group(0)), 2)), s)
            out.append(s)
        return out

    def _norm_delta(delta):
        return {k: _norm_val(v) for k, v in (delta or {}).items()}

    for cid, d in press_data.items():
        if d is None:
            continue
        cname = case_comp.get(cid, cid)
        clean_delta = _norm_delta(d.get("delta"))
        sim_delta = _norm_delta(d.get("sim_delta"))
        if d.get("sim_delta") is None:
            continue
        if d.get("unstable") or d.get("sim_unstable"):
            # تبدّل العنصر أثناء الضغط في أحد الطرفين (تنقّل/إعادة تركيب) —
            # قياس غير صالح، لا يُحكم به
            continue
        entry = comp.setdefault(cname, {"form": [], "motion": [], "press": [], "notes": []})
        if clean_delta == sim_delta:
            if clean_delta:
                entry["notes"].append(f"{cid}: ضغط مطابق")
            # بلا تغيّر ضغط في الطرفين — لا فرق
        else:
            entry["press"].append(
                f"{cid}: فرق الضغط (الحزمة {list(clean_delta)[:3]} ≠ المحاكاة {list(sim_delta or {})[:3]})")

    # الأحكام النهائية
    verdicts = {}
    for name in exported:
        c = comp.get(name, {"form": [], "motion": [], "press": [], "notes": []})
        if name not in sim_used:
            verdicts[name] = {"form": "—", "motion": "—", "press": "—",
                              "verdict": "غير مستعمل في المحاكاة",
                              "reason": "لا تستهلكه المحاكاة — ظهوره وتفاعله مفحوصان في التطبيق الفارغ."}
            continue
        form = "مختلف" if c["form"] else "مطابق"
        motion = "مختلف" if c["motion"] else ("مطابق" if (c["notes"] and any("حركة" in n for n in c["notes"])) else "ساكن")
        press = "مختلف" if c["press"] else "مطابق"
        diff = c["form"] + c["motion"] + c["press"]
        verdict = "مختلف" if diff else "مطابق"
        reason = "؛ ".join(diff[:3]) if diff else "بلا فرق محسوب بين الحزمة وحدها ومعها CSS المحاكاة."
        if not diff and c["notes"]:
            reason += " " + "؛ ".join(c["notes"][:2])
        if proof and name == "Button":
            reason += " (قاعدة الإثبات المؤقتة مفعّلة)"
        verdicts[name] = {"form": form, "motion": motion, "press": press,
                          "verdict": verdict, "reason": reason,
                          "detail": c["form"] + c["motion"] + c["press"]}
    counts = {
        "Y": len(exported),
        "X": sum(1 for v in verdicts.values() if v["verdict"] == "مطابق"),
        "Z": sum(1 for v in verdicts.values() if v["verdict"] == "مختلف"),
        "W": sum(1 for v in verdicts.values() if v["verdict"] == "غير مستعمل في المحاكاة"),
    }
    return {"verdicts": verdicts, "counts": counts, "form_diffs": form_diffs,
            "case_comp": case_comp, "console_errors": console_errors}


def write_doc(report, out_is_default):
    doc = ROOT / "docs" / "design-system" / "HOST-CHECK.md"
    if not doc.is_file() or not out_is_default:
        return
    text = doc.read_text(encoding="utf-8")
    begin = "<!-- GENERATED-BEGIN -->"
    end = "<!-- GENERATED-END -->"
    if begin not in text or end not in text:
        return
    head, tail = text.split(begin)[0], text.split(end)[1]

    v = report["verdicts"]
    c = report["counts"]
    lines = ["\n", f"آخر تشغيل: {report.get('generated', '')} — chromium {VIEWPORT['width']}×{VIEWPORT['height']} "
             f"بلمس وخط 100%؛ الطريقة: الحالة نفسها مرتين (CSS الحزمة وحدها، ثم معها كل CSS المحاكاة "
             f"محقوناً مع صفات قنوات الحركة).", ""]
    lines.append(f"**مطابق {c['X']} من {c['Y']}، مختلف {c['Z']}، غير مستعمل في المحاكاة {c['W']}.**")
    lines.append("")
    lines.append("### جدول المكوّنات (صف لكل مكوّن مصدَّر)")
    lines.append("| المكوّن | الشكل | الحركة | الضغط | الحكم | السبب |")
    lines.append("|---|---|---|---|---|---|")
    for name in sorted(v):
        r = v[name]
        lines.append(f"| {name} | {r['form']} | {r['motion']} | {r['press']} | {r['verdict']} | {r['reason']} |")
    lines.append("")
    # تفصيل الفروق المسندة
    fd = report.get("form_diffs") or []
    if fd:
        lines.append("### تفصيل فروق الشكل المسندة (قاعدة وملف وسطر)")
        lines.append("| الحالة | العنصر | الخاصية | الحزمة | بالمحقون | القاعدة |")
        lines.append("|---|---|---|---|---|---|")
        for d in fd[:40]:
            cause = (d.get("causes") or [{}])[0]
            rule = f"{cause.get('file')}:{cause.get('line')} {str(cause.get('selector'))[:70]}" if cause.get("file") else "—"
            lines.append(f"| {d['id']} | {('الجذر' if d.get('idx') == 0 else 'عمق ' + str(d.get('idx')))} "
                         f"| {d['prop']} | {str(d.get('base'))[:30]} | {str(d.get('sim'))[:30]} | {rule} |")
        lines.append("")
    # قواعد الحاوية
    cr = report.get("container_rules") or []
    if cr:
        lines.append("### قواعد الحاوية في CSS المحاكاة (لا يظهرها الحقن) وأحكامها")
        lines.append("| القاعدة | الحكم | المكوّن | السبب |")
        lines.append("|---|---|---|---|")
        for r in cr:
            cat = {"screen": "تركيب شاشة", "form": "تغيير لشكل المكوّن",
                   "channel": "قناة/ملك المضيف", "sim": "أداة محاكاة"}[r["category"]]
            lines.append(f"| {Path(r['file']).name}:{r['line']} {r['selector'][:70]} | {cat} "
                         f"| {r['component'] or '—'} | {r['why']} |")
        lines.append("")
    # المحاكاة الحقيقية
    sim = report.get("sim_check") or {}
    rec = sim.get("recipes") or {}
    if rec:
        lines.append("### تثبت المحاكاة الحية")
        lines.append("| الوصفة | الدخول | الخروج |")
        lines.append("|---|---|---|")
        for name, r in rec.items():
            e = r.get("entry") or {}
            x = r.get("exit") or {}
            lines.append(f"| {r.get('desc', name)} | {'متحرك ' + str(e.get('settle_ms', '')) + 'ms' if e.get('moving') else r.get('error', 'ساكن')} "
                         f"| {'متحرك ' + str(x.get('settle_ms', '')) + 'ms' if x.get('moving') else '—'} |")
        lines.append("")
    lines.append(f"أخطاء الكونسول في التطبيق الفارغ والمحاكاة: {report.get('console_errors', 0)} "
                 f"(و{len((sim.get('console_errors') or []))} في المحاكاة). "
                 f"بيئة الحركة المسحوبة من المحاكاة الحية: {len((sim.get('env') or {}).get('vars', {}))} متغير --ds-motion- وصفاتها {(sim.get('env') or {}).get('attrs', {})}.")
    lines.append("")
    body = "\n".join(lines)
    doc.write_text(head + begin + body + end + tail, encoding="utf-8")
    log(f"توثيق HOST-CHECK.md محدّث ({c['Y']} مكوّناً)")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--skip-build", action="store_true")
    ap.add_argument("--pages", default="all")
    ap.add_argument("--shard", default=None)
    ap.add_argument("--parallel", type=int, default=3)
    ap.add_argument("--proof", action="store_true",
                    help="قاعدة إثبات مؤقتة: زر أحمر يثبت أن فحص الشكل يكشف التغيير")
    ap.add_argument("--out", default=str(ROOT / "logs" / "host-check"))
    args = ap.parse_args()

    out_dir = Path(args.out)
    out_dir.mkdir(parents=True, exist_ok=True)

    if not args.skip_build:
        ensure_host_build()
        ensure_sim_build()
    else:
        log("تخطي البناء (--skip-build)")

    host_srv = StaticServer(HOST / "dist", HOST_PORT)
    sim_srv = StaticServer(SIM / "dist", SIM_PORT, prefix="/micro-ui-design-system")
    wait_url(f"http://127.0.0.1:{HOST_PORT}/")
    wait_url(f"http://127.0.0.1:{SIM_PORT}/micro-ui-design-system/")
    host_base = f"http://127.0.0.1:{HOST_PORT}"
    sim_base = f"http://127.0.0.1:{SIM_PORT}"

    # الحمولة: ملفات CSS + سطور القواعد + بيئة الحركة من المحاكاة
    files, css_lines = sim_css_payload()
    if args.proof:
        files.append({"file": "PROOF-rule", "css": ".mds-button { background-color: #e11d48; }"})
        css_lines.setdefault("PROOF-rule␟.mds-button", 1)
    log(f"حمولة الحقن: {len(files)} ملف CSS من المحاكاة")
    sim_out = sim_env_pass(sim_base)
    payload = {
        "files": files,
        "attrs": {**PLANTED_ATTRS, **{k: v for k, v in (sim_out.get("env", {}).get("attrs") or {}).items()
                                       if k in PLANTED_ATTRS}},
        "vars": sim_out.get("env", {}).get("vars", {}),
    }
    log(f"بيئة الحركة: attrs={payload['attrs']} vars={len(payload['vars'])}")

    page_ids = sorted(p.stem.replace("Page", "").lower() for p in (HOST / "src" / "pages").glob("Page*.tsx"))
    if args.pages != "all":
        page_ids = [p for p in page_ids if p in args.pages.split(",")]
    if args.shard:
        i, n = (int(x) for x in args.shard.split("/"))
        page_ids = [p for k, p in enumerate(page_ids) if k % n == i]

    results = []
    t0 = time.time()
    groups = [page_ids[k::args.parallel] for k in range(min(args.parallel, len(page_ids)))]
    with concurrent.futures.ThreadPoolExecutor(max_workers=len(groups)) as ex:
        futs = [ex.submit(worker, g, host_base, payload, css_lines) for g in groups if g]
        for f in concurrent.futures.as_completed(futs):
            results += f.result()
    log(f"الصفحات: {time.time() - t0:.0f}s")

    exported = exported_components()
    sim_used = {c for c in sim_used_components()
                if c in exported and not c.endswith("Icon")}
    rules = find_mds_rules(SIM / "src")
    container_rules = classify_container_rules(rules, exported)
    assem = assemble(results, container_rules, exported, sim_used, sim_out, proof=args.proof)

    report = {
        "generated": time.strftime("%Y-%m-%d %H:%M"),
        "viewport": VIEWPORT,
        "method": "package-css vs package-css+sim-css (injected) @360 font100%",
        "pages": results,
        "sim_env": sim_out.get("env"),
        "sim_check": sim_out,
        "container_rules": container_rules,
        "verdicts": assem["verdicts"],
        "counts": assem["counts"],
        "form_diffs": assem["form_diffs"],
        "console_errors": assem["console_errors"],
    }
    (out_dir / "report.json").write_text(json.dumps(report, ensure_ascii=False, indent=1), encoding="utf-8")
    log(f"التقرير: {out_dir / 'report.json'}")
    write_doc(report, out_dir == (ROOT / "logs" / "host-check") and not args.proof
              and args.pages == "all" and not args.shard)
    c = assem["counts"]
    log(f"مطابق {c['X']} من {c['Y']}، مختلف {c['Z']}، غير مستعمل {c['W']}")
    for name, r in sorted(assem["verdicts"].items()):
        if r["verdict"] == "مختلف":
            log(f"  مختلف: {name} — {r['reason'][:160]}")
    host_srv.stop()
    sim_srv.stop()


if __name__ == "__main__":
    main()
