#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""orders_row_check.py — فحص متصفح دائم (ق82) لأمر المنسق 27/12:

**الجزء 2-1 — قياس الصف في التقويم والقائمة مقابل نموذج 6-orders
(O01/O02/O03) على 320 و360 و390، بأطول اسم وأكبر كمية (600) في البيانات.**
النموذج نفسه يُقاس حياً من ملفات design-kit (جدول المرجع)، والبناء
يُقاس على العرضين (تقويم + قائمة)، وكل عنصر يقارن بمفتاح الرسالة
لا بقيم ثابتة (النموذج يتغير فيتبعه الفحص).

**الجزء 2-2 — لا رقم مقصوص في أي مكان:** كل عنصر في «الطلبات»
(العرضين) و«التوصيل» يحمل أرقاماً (كمية، وقت، تاريخ، مبلغ، رقم طلب
أو حجز) لا يجوز أن يكون مقصوصاً بـ«…» أو فيضاً: نهاية العنوان
(labelEnd) ظاهرة بعرضها الكامل، وكل سطر فيه رقم لا يفيض أفقياً.
كذلك نتائج البحث (خلف SEARCH_NEXT_READY — الفحص يقبل بناءً بلا
المفتاح ويتخطى الشاشة حين لا سبيل إليها، فالفحص الدائم يعمل على
main حيث المفاتيح false).

Usage: uv run python orders_row_check.py [chromium|webkit]
"""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import sim_server  # noqa: E402

from playwright.sync_api import sync_playwright  # noqa: E402

KIT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..", "docs", "design-system", "design-kit", "6-orders", "screens"))
BASE = sim_server.SIM_URL
RESULTS = []


def check(name, ok, detail=""):
    RESULTS.append((name, ok, detail))
    print(f"  [{'سليم' if ok else 'معطوب'}] {name}{' — ' + detail if detail else ''}")
    return ok


# ── النموذج: قياس حي من design-kit (جدول المرجع) ────────────────────────

MODEL_JS = """() => {
  const on = document.querySelector('.vw.on') || document.querySelector('.vw');
  const R = (el) => Math.round(el.getBoundingClientRect().height);
  // الصف العادي (بلا شارة) هو مرجع هندسة الصف — أول صف اليوم في O02
  // («جلسة قياس»): 64. صف المتأخر (الأول) يحمل الشارة في بلوغه 68 —
  // تُقاس شارته وحدها لا هندسة الصف.
  const rows = [...on.querySelectorAll('.rw')];
  const rw = rows.find((r) => !r.querySelector('.bdg')) || rows[0];
  const rwBadge = rows.find((r) => r.querySelector('.bdg'));
  const cs = getComputedStyle(rw);
  const b = rw.querySelector('.m b');
  const small = rw.querySelector('.m small');
  const cap = rw.querySelector('.e .cap');
  const bdg = rwBadge ? rwBadge.querySelector('.e .bdg') : on.querySelector('.bdg');
  const sf = on.querySelector('.sf');
  const dh = on.querySelector('.dh');
  const dhT = on.querySelector('.dh.t');
  return {
    row: { h: R(rw), minH: cs.minHeight, padBlock: cs.paddingBlock, gap: cs.gap,
           titleFont: getComputedStyle(b).fontWeight + '/' + getComputedStyle(b).fontSize + '/' + getComputedStyle(b).lineHeight,
           capFont: getComputedStyle(small).fontSize + '/' + getComputedStyle(small).lineHeight,
           capColor: getComputedStyle(small).color,
           endCapFont: cap ? getComputedStyle(cap).fontSize + '/' + getComputedStyle(cap).lineHeight : null,
           endGap: getComputedStyle(rwBadge ? rwBadge.querySelector('.e') : rw.querySelector('.e')).gap,
           badgeRowH: rwBadge ? R(rwBadge) : null },
    badge: bdg ? { h: R(bdg), radius: getComputedStyle(bdg).borderRadius, font: getComputedStyle(bdg).fontSize + '/' + getComputedStyle(bdg).fontWeight } : null,
    sheet: { radius: getComputedStyle(sf).borderRadius, borderW: getComputedStyle(sf).borderTopWidth, bg: getComputedStyle(sf).backgroundColor },
    head: { h: R(dh), font: getComputedStyle(dh).fontSize + '/' + getComputedStyle(dh).fontWeight, gap: getComputedStyle(dh).gap,
            dot: dhT ? { w: Math.round(dhT.querySelector('i').getBoundingClientRect().width), color: getComputedStyle(dhT.querySelector('i')).backgroundColor } : null,
            headColor: dhT ? getComputedStyle(dhT).color : null,
            smallFont: getComputedStyle(dh.querySelector('small')).fontSize },
    tr: { h: R(on.querySelector('.tr')) },
  };
}"""


def measure_model(b, width):
    """قياس O01 وO02 وO03 من ملفات النموذج نفسها."""
    out = {}
    for name in ("O01", "O02", "O03"):
        p = b.new_page(viewport={"width": width, "height": 780}, is_mobile=True, has_touch=True)
        p.goto(f"file://{KIT}/{name}.html")
        p.wait_for_timeout(350)
        out[name] = p.evaluate(MODEL_JS)
        p.close()
    return out


# ── البناء: دخول المالك ← الطلبات (العرضان) ← التوصيل ─────────────────

def enter_owner(p):
    p.goto(BASE)
    p.wait_for_timeout(2600)
    p.evaluate(
        "() => {[...document.querySelectorAll('.mds-object-row')]"
        ".filter((x) => (x.textContent||'').includes('مالك'))"
        ".find((x)=>x.getBoundingClientRect().width>0)?.click()}"
    )
    p.wait_for_timeout(2400)


def open_orders(p, view):
    p.evaluate(
        "() => [...document.querySelectorAll('.mds-tab')]"
        ".find((x) => (x.textContent||'').includes('الطلبات'))?.click()"
    )
    p.wait_for_timeout(2000)
    want = 'اعرض كقائمة' if view == 'list' else 'اعرض كتقويم'
    has = p.evaluate(
        "(v) => !![...document.querySelectorAll('button')]"
        ".find((x) => (x.getAttribute('aria-label')||'').includes(v))", want)
    if not has:  # المفتاح المحفوظ قد يفتح العرض المطلوب أصلاً
        cur = p.evaluate(
            "() => document.querySelector('.sim-ordcal')?.getAttribute('data-sim-orders-view')")
        if cur != view:
            return False
    else:
        p.evaluate(
            "(v) => [...document.querySelectorAll('button')]"
            ".find((x) => (x.getAttribute('aria-label')||'').includes(v))?.click()", want)
        p.wait_for_timeout(1400)
    return p.evaluate(
        "() => document.querySelector('.sim-ordcal')?.getAttribute('data-sim-orders-view')") == view


LIST_JS = """() => {
  const all = [...document.querySelectorAll('.mds-agenda-list .mds-object-row')];
  if (!all.length) return null;
  // الصف العادي (بلا شارة) هو مرجع الهندسة كما في النموذج
  const rw = all.find((r) => !r.querySelector('.mds-status-badge')) || all[0];
  const cs = getComputedStyle(rw);
  const title = rw.querySelector('.mds-object-row-title');
  const cap = rw.querySelector('.mds-object-row-caption');
  const time = rw.querySelector('.mds-agenda-list-time');
  const bdg = rw.querySelector('.mds-status-badge');
  const sheet = rw.closest('.mds-surface');
  const head = document.querySelector('.mds-agenda-list-heading--day');
  return {
    row: { h: Math.round(rw.getBoundingClientRect().height), minH: cs.minHeight, padBlock: cs.paddingBlock, gap: cs.gap,
           titleFont: title ? getComputedStyle(title).fontWeight + '/' + getComputedStyle(title).fontSize + '/' + getComputedStyle(title).lineHeight : null,
           capFont: cap ? getComputedStyle(cap).fontSize + '/' + getComputedStyle(cap).lineHeight : null,
           capColor: cap ? getComputedStyle(cap).color : null,
           endCapFont: time ? getComputedStyle(time).fontSize + '/' + getComputedStyle(time).lineHeight : null,
           endGap: getComputedStyle(rw.querySelector('.mds-object-row-end')).gap },
    badge: bdg ? { h: Math.round(bdg.getBoundingClientRect().height), radius: getComputedStyle(bdg).borderRadius, font: getComputedStyle(bdg).fontSize + '/' + getComputedStyle(bdg).fontWeight } : null,
    sheet: sheet ? { radius: getComputedStyle(sheet).borderRadius, borderW: getComputedStyle(sheet).borderTopWidth, bg: getComputedStyle(sheet).backgroundColor } : null,
    head: head ? { h: Math.round(head.getBoundingClientRect().height), font: getComputedStyle(head).fontSize + '/' + getComputedStyle(head).fontWeight,
                   dot: Math.round((head.querySelector('.mds-agenda-list-heading-dot')?.getBoundingClientRect().width) || 0) } : null,
  };
}"""

CAL_JS = """() => {
  const rows = [...document.querySelectorAll('.sim-ordcal-list .mds-order-row')];
  if (!rows.length) return null;
  const rw = rows[0];
  const cs = getComputedStyle(rw);
  const content = rw.querySelector('.mds-order-row-content');
  const title = rw.querySelector('.mds-order-row-name');
  const cap = rw.querySelector('.mds-order-row-caption');
  return {
    row: { h: Math.round(rw.getBoundingClientRect().height), minH: cs.minBlockHeight || cs.minHeight, padBlock: cs.paddingBlock, gap: getComputedStyle(content).gap,
           titleFont: title ? getComputedStyle(title).fontWeight + '/' + getComputedStyle(title).fontSize + '/' + getComputedStyle(title).lineHeight : null,
           capFont: cap ? getComputedStyle(cap).fontSize + '/' + getComputedStyle(cap).lineHeight : null },
  };
}"""

# لا رقم مقصوص: كل عنصر نصي فيه رقم لا يفيض أفقياً (بلا «…» داخل الأرقام)
CLIP_JS = """(scopeSel) => {
  const root = document.querySelector(scopeSel);
  if (!root) return { err: 'no ' + scopeSel };
  const bad = [];
  const all = [...root.querySelectorAll('*')];
  for (const el of all) {
    if (!(el.childElementCount === 0 && /\\d/.test(el.textContent || ''))) continue;
    if (!(el.getBoundingClientRect().width > 0)) continue;
    const cs = getComputedStyle(el);
    if (cs.position === 'absolute' && (el.getAttribute('aria-hidden') === 'true' || el.className.includes('visually-hidden'))) continue;
    // فيض أفقي: النص أعرض من صندوقه
    if (el.scrollWidth > el.clientWidth + 1) {
      bad.push({ text: (el.textContent || '').trim().slice(0, 36), cls: (el.className || el.tagName).toString().slice(0, 40) });
    }
  }
  return { bad, n: all.length };
}"""


def no_clip_check(p, tag, scope):
    res = p.evaluate(CLIP_JS, scope)
    if isinstance(res, dict) and res.get("err"):
        check(f"{tag}: السطح موجود", False, res["err"])
        return
    bad = res["bad"]
    check(f"{tag}: لا رقم مقصوص في أي عنصر ({res['n']} عناصر)", not bad,
          "; ".join(f"«{b['text']}» ({b['cls']})" for b in bad[:4]))


def open_delivery(p):
    p.evaluate(
        "() => [...document.querySelectorAll('.mds-tab')]"
        ".find((x) => (x.textContent||'').includes('التوصيل'))?.click()"
    )
    p.wait_for_timeout(2000)


# ── التمرير إلى آخر القائمة في الحالتين (المفتاح مفتوح ومغلق): أياً كان
# الممرِّر (صفحة البحث أو نافذة الصفحة)، صف الأدوات ظاهر فعلاً عند
# القمة والمنتصف والآخر — كل زر تُصاب لمسته بelementsFromPoint. ────────
SCROLL_TOOLS_JS = """(target) => {
  const sc = document.querySelector('.mds-page-search-page'); // null = النافذة (المفتاح مطفأ)
  const maxScroll = sc
    ? sc.scrollHeight - sc.clientHeight
    : document.documentElement.scrollHeight - window.innerHeight;
  const y = Math.max(0, Math.min(target, maxScroll));
  if (sc) sc.scrollTop = y; else window.scrollTo(0, y);
  const tools = document.querySelector('.sim-ordcal-tools');
  if (!tools) return { err: 'لا شريط أدوات' };
  const btns = [...tools.querySelectorAll('button')].map((b) => {
    const bb = b.getBoundingClientRect();
    if (bb.width <= 0) return { label: '', w: 0, h: 0, hit: false };
    const cx = bb.left + bb.width / 2;
    const cy = Math.min(Math.max(bb.top + bb.height / 2, 2), (window.innerHeight || 780) - 2);
    const stack = document.elementsFromPoint(cx, cy);
    return { label: (b.getAttribute('aria-label') || (b.textContent || '').trim()).slice(0, 30),
             w: Math.round(bb.width), h: Math.round(bb.height),
             hit: stack.slice(0, 5).some((e) => e === b || b.contains(e)) };
  });
  const inSc = !!sc;
  const scrolled = inSc ? sc.scrollTop : (window.scrollY || document.documentElement.scrollTop);
  return { inSc, y, scrolled, toolsH: Math.round(tools.getBoundingClientRect().height), btns };
}"""


def scroll_tools_check(p, tag, where, target):
    """الشريط عند موضع تمرير ما — يعمل في الحالتين (بحث أو نافذة)."""
    res = p.evaluate(SCROLL_TOOLS_JS, target)
    if not res or "err" in res:
        check(f"{tag} تمرير {where}: شريط الأدوات موجود", False, (res or {}).get("err", "لا نتيجة"))
        return
    p.wait_for_timeout(140)
    # التمرير وصل موضعَه (قريباً — القائمة قد تنمو بالتقييد)
    arrived = abs(res["scrolled"] - res["y"]) <= 2 or res["scrolled"] > 0 or res["y"] == 0
    check(f"{tag} تمرير {where} ({'بحث' if res['inSc'] else 'نافذة'} y={res['scrolled']}): الشريط سطر واحد 56",
          res["toolsH"] == 56, f"h={res['toolsH']}")
    for b in res["btns"]:
        check(f"{tag} تمرير {where}: زر «{b['label']}» ظاهر فعلاً (elementsFromPoint)",
              b["hit"] and b["h"] >= 44, f"hit={b['hit']} {b['w']}×{b['h']}")
    if not arrived:
        check(f"{tag} تمرير {where}: وصل الموضع", False, f"y={res['scrolled']} والمطلوب {res['y']}")


# ── الجزء 2 (أمر المالك 27/12 — القائمة مع البحث): داخل صفحة البحث
# (SearchNextHost خلف SEARCH_NEXT_READY) شريط أدوات القائمة ظاهر فعلاً
# لا موجوداً في الصفحة فحسب — كل زر تُصاب مركزَ لمسته بelementsFromPoint،
# والصف ملتصق تحت شريط البحث سطراً واحداً 56، عند القمة والمنتصف وآخر
# القائمة. يعمل والمفتاح مفتوحاً، ويتخطى نفسه على main (المفاتيح false —
# نمط الفحص الدائم: لا سبيل إلى الشاشة فلا يُفحص). ──────────────────────
SEARCH_TOOLS_JS = """(scrollTo) => {
  const sc = document.querySelector('.mds-page-search-page');
  if (!sc) return null;
  if (scrollTo !== null) sc.scrollTop = scrollTo;
  const tools = document.querySelector('.sim-ordcal-tools');
  if (!tools) return { err: 'لا شريط أدوات' };
  const sTop = sc.getBoundingClientRect().top;
  const r = tools.getBoundingClientRect();
  const hitBtn = (b, clamp) => {
    const bb = b.getBoundingClientRect();
    if (bb.width <= 0) return { label: '', w: 0, h: 0, hit: false };
    const cx = bb.left + bb.width / 2;
    const lo = clamp ? sTop + 2 : 2;
    const cy = Math.min(Math.max(bb.top + bb.height / 2, lo), (window.innerHeight || 780) - 2);
    const stack = document.elementsFromPoint(cx, cy);
    return {
      label: (b.getAttribute('aria-label') || (b.textContent || '').trim()).slice(0, 30),
      w: Math.round(bb.width), h: Math.round(bb.height),
      hit: stack.slice(0, 5).some((e) => e === b || b.contains(e)),
    };
  };
  const btns = [...tools.querySelectorAll('button')].map((b) => hitBtn(b, true));
  // أزرار شريط البحث نفسه (القائمة والإشعارات واسأل) — ظاهرة عند الإغلاق.
  // زرا المسح والإلغاء معطّلان مقصودَين عند الإغلاق (opacity:0 — لا
  // يُفحصان؛ القرار 91)
  const bar = document.querySelector('.mds-page-search-bar');
  const barBtns = bar ? [...bar.querySelectorAll('button')]
    .filter((b) => {
      const cs = getComputedStyle(b);
      return b.getBoundingClientRect().width > 0 && b.getAttribute('aria-label')
        && cs.opacity !== '0' && !b.disabled;
    })
    .map((b) => hitBtn(b, false)) : [];
  const tops = [...new Set([...tools.querySelectorAll('button')].map((b) => Math.round(b.getBoundingClientRect().top)))];
  return {
    stuck: Math.round(r.top - sTop), toolsH: Math.round(r.height), btnRows: tops, btns, barBtns,
    scrollTop: sc.scrollTop, scrollH: sc.scrollHeight,
  };
}"""


def search_tools_check(p, tag, where, scroll_to=None):
    """فحص الشريط داخل صفحة البحث — يعيد None حين المفتاح مطفأ (main)."""
    res = p.evaluate(SEARCH_TOOLS_JS, scroll_to)
    if res is None:
        return None  # main: لا صفحة بحث — الفحص الدائم يتخطى
    if "err" in res:
        check(f"{tag} بحث {where}: شريط الأدوات موجود", False, res["err"])
        return res
    p.wait_for_timeout(120)
    check(f"{tag} بحث {where}: الصف ملتصق تحت شريط البحث (فارق {res['stuck']})", res["stuck"] == 0, f"stuck={res['stuck']}")
    check(f"{tag} بحث {where}: الصف سطر واحد ارتفاع 56 (ارتفاعه {res['toolsH']})", res["toolsH"] == 56 and len(res["btnRows"]) == 1,
          f"rows={res['btnRows']}")
    for b in res["btns"]:
        check(f"{tag} بحث {where}: زر «{b['label']}» ظاهر فعلاً (elementsFromPoint) ولمسه {b['w']}×{b['h']}",
              b["hit"] and b["h"] >= 44 and b["w"] >= 44, f"hit={b['hit']} {b['w']}×{b['h']}")
    for b in res["barBtns"]:
        check(f"{tag} بحث {where}: زر شريط البحث «{b['label']}» ظاهر فعلاً", b["hit"], f"hit={b['hit']}")
    return res


def main():
    engine = sys.argv[1] if len(sys.argv) > 1 else "chromium"
    dist = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "dist"))
    server = sim_server.serve(dist)
    sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..", "tools")))
    from browser_support import chromium_launch_options  # noqa: E402
    opts = chromium_launch_options()

    global BASE
    BASE = sim_server.SIM_URL

    if engine == "webkit":
        import importlib.util
        spec = importlib.util.spec_from_file_location(
            "gates_common",
            os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..", "tools", "ds-gates", "common.py")),
        )
        gates_common = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(gates_common)
        if gates_common.apply_webkit_env():
            install = gates_common.webkit_install_dir()
            sysdir = os.path.join(install, "minibrowser-wpe", "sys")
            os.environ["__EGL_VENDOR_LIBRARY_DIRS"] = os.path.join(sysdir, "egl_vendor")
            os.environ["LIBGL_DRIVERS_PATH"] = os.path.join(sysdir, "lib", "drivers")
            os.environ["PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS"] = "1"
            os.environ["EGL_PLATFORM"] = "surfaceless"
            os.environ["LIBGL_ALWAYS_SOFTWARE"] = "1"

    with sync_playwright() as pw:
        b = pw.webkit.launch() if engine == "webkit" else pw.chromium.launch(**opts)
        for width in (320, 360, 390):
            tag = f"{width}"
            # ── النموذج حياً (المرجع يقاس لا يحفظ) ──
            model = measure_model(b, width)
            m = model["O02"]
            # ── البناء: القائمة ──
            p = b.new_page(viewport={"width": width, "height": 780}, is_mobile=True, has_touch=True)
            try:
                enter_owner(p)
                ok_list = open_orders(p, "list")
                check(f"{tag}: فتح عرض القائمة", ok_list, f"ok={ok_list}")
                if ok_list:
                    built = p.evaluate(LIST_JS)
                    if built:
                        # ── مقارنة عنصر بعنصر (رسالة النموذج نفسها) ──
                        for key, label in (
                            ("h", "ارتفاع الصف"), ("padBlock", "حشوة الصف"), ("gap", "فجوة الصف"),
                            ("titleFont", "خط العنوان"), ("capFont", "خط السطر الثاني"),
                            ("capColor", "لون السطر الثاني"), ("endCapFont", "خط نهاية الوقت"),
                            ("endGap", "فجوة عمود النهاية"), ("minH", "أدنى ارتفاع"),
                        ):
                            mv, bv = m["row"][key], built["row"][key]
                            check(f"{tag} قائمة: {label} = {bv}", mv == bv, f"النموذج {mv}")
                        if m["badge"] and built["badge"]:
                            for key, label in (("h", "ارتفاع الشارة"), ("radius", "استدارة الشارة"), ("font", "خط الشارة")):
                                mv, bv = m["badge"][key], built["badge"][key]
                                check(f"{tag} قائمة: {label} = {bv}", mv == bv, f"النموذج {mv}")
                        for key, label in (("radius", "استدارة البطاقة"), ("borderW", "حد البطاقة"), ("bg", "أرضية البطاقة")):
                            mv, bv = m["sheet"][key], built["sheet"][key]
                            check(f"{tag} قائمة: {label} = {bv}", mv == bv, f"النموذج {mv}")
                        check(f"{tag} قائمة: ارتفاع العنوان = {built['head']['h']}", m["head"]["h"] == built["head"]["h"], f"النموذج {m['head']['h']}")
                        check(f"{tag} قائمة: خط العنوان = {built['head']['font']}", m["head"]["font"] == built["head"]["font"], f"النموذج {m['head']['font']}")
                        # أطول اسم وأكبر كمية: صف 600 في القائمة بلا قص
                        q = p.evaluate(
                            """() => { const rows = [...document.querySelectorAll('.mds-agenda-list .mds-object-row')];
                              const r = rows.find((x) => (x.textContent||'').includes('600'));
                              if (!r) return null;
                              const end = r.querySelector('.mds-object-row-title-end');
                              const main = r.querySelector('.mds-object-row-title-main');
                              return { endText: (end?.textContent||'').trim(), endClipped: end ? end.scrollWidth > end.clientWidth + 1 : null,
                                       mainClips: main ? main.scrollWidth > main.clientWidth + 1 : null,
                                       oneLine: Math.abs(r.querySelector('.mds-object-row-title').getBoundingClientRect().height - parseFloat(getComputedStyle(r.querySelector('.mds-object-row-title')).lineHeight)) < 3 }; }"""
                        )
                        check(f"{tag} قائمة: صف الكمية 600 — «× 600» في النهاية ظاهرة كاملة", bool(q) and q["endText"] == "× 600" and not q["endClipped"],
                              f"q={json.dumps(q, ensure_ascii=False) if q else 'null'}")
                        check(f"{tag} قائمة: الاسم وحده يُقص (السطر واحد)", bool(q) and q["oneLine"], "")
                        # لا رقم مقصوص في القائمة كلها
                        no_clip_check(p, f"{tag} القائمة", ".sim-ordcal")
                    else:
                        check(f"{tag}: صفوف القائمة موجودة", False, "لا صفوف")
                    # ── الجزء 2 (أمر المالك 27/12): الشريط داخل صفحة
                    # البحث — القمة فالمنتصف فآخر القائمة (المفتاح مفتوح)،
                    # ويتخطى نفسه على main حيث لا صفحة بحث. هناك (المفتاح
                    # مغلق) التمرير في نافذة الصفحة — الحالة الثانية
                    # بالأمر: آخر القائمة في الحالتين. ──
                    rtop = search_tools_check(p, tag, "القمة")
                    if rtop is not None:
                        mid = (rtop.get("scrollH") or 0) // 2
                        search_tools_check(p, tag, "المنتصف", mid)
                        search_tools_check(p, tag, "آخر القائمة", rtop.get("scrollH") or 10**6)
                        p.evaluate(
                            "() => { const s = document.querySelector('.mds-page-search-page');"
                            " if (s) s.scrollTop = 0; }")
                        p.wait_for_timeout(250)
                    else:
                        scroll_tools_check(p, tag, "القمة", 0)
                        scroll_tools_check(p, tag, "المنتصف", 20000)
                        scroll_tools_check(p, tag, "آخر القائمة", 999999)
                        p.evaluate("() => window.scrollTo(0, 0)")
                        p.wait_for_timeout(250)
                # ── البناء: التقويم (صفوف اليوم المختار) ──
                ok_cal = open_orders(p, "calendar")
                check(f"{tag}: فتح عرض التقويم", ok_cal, f"ok={ok_cal}")
                if ok_cal:
                    built = p.evaluate(CAL_JS)
                    if built:
                        for key, label in (("h", "ارتفاع صف التقويم"), ("padBlock", "حشوة صف التقويم"), ("gap", "فجوة صف التقويم"), ("titleFont", "خط عنوان التقويم"), ("capFont", "خط سطر التقويم الثاني")):
                            mv, bv = m["row"][key], built["row"][key]
                            check(f"{tag} تقويم: {label} = {bv}", mv == bv, f"النموذج {mv}")
                    else:
                        check(f"{tag}: صفوف التقويم موجودة", False, "لا صفوف")
                    no_clip_check(p, f"{tag} التقويم", ".sim-ordcal")
                # ── التوصيل: لا رقم مقصوص ──
                open_delivery(p)
                check(f"{tag}: فتح التوصيل", p.evaluate("() => !!document.querySelector('[data-sim-screen=delivery], .sim-delivery')"), "")
                no_clip_check(p, f"{tag} التوصيل", ".sim-shell-screen")
            except Exception as e:  # noqa: BLE001
                check(f"{tag}: بلا انفجار", False, str(e)[:90])
            p.close()
        b.close()
    server.shutdown()
    failed = [r for r in RESULTS if not r[1]]
    print(f"\nالخلاصة: {len(RESULTS) - len(failed)} سليم، {len(failed)} معطوب")
    if failed:
        for n, _, d in failed:
            print(f"  معطوب: {n} {d}")
    sys.exit(1 if failed else 0)


main()
