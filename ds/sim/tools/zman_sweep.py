#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""zman_sweep.py — جولة الشاشات كلها بالبيانات الكثيفة (القرار 92) على
360 و320 بخط 100% (chromium): قياس من البناء لا صور — فيض أفقي، وقصّ
نص بلا «…»، وتداخل عناصر ظاهرة، وبطء انتقال. كل عيب يُطبع بقياسه.

الاستعمال: uv run python ds/sim/tools/zman_sweep.py
"""
import os
import pathlib
import sys
import time

TOOLS = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(TOOLS))
import sim_server  # noqa: E402

os.environ.setdefault('PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS', '1')
sim_server.serve(str(TOOLS.parent / 'dist'), 5077)

from playwright.sync_api import sync_playwright  # noqa: E402

URL = 'http://127.0.0.1:5077/micro-ui-design-system/'

MEASURE_JS = """() => {
  const vw = window.innerWidth;
  const out = { overflowX: 0, clips: [], overlaps: [] };
  const de = document.documentElement;
  out.overflowX = Math.max(0, de.scrollWidth - vw);
  // قصّ النص: scrollWidth أكبر من clientWidth بلا «…» مقصودة
  const els = [...document.querySelectorAll('body *')];
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return false;
    const s = getComputedStyle(el);
    if (s.visibility === 'hidden' || s.display === 'none' || +s.opacity === 0) return false;
    return r.bottom > 0 && r.top < window.innerHeight;
  };
  // القص المقصود الموثق لا يُعاب: بطاقة السوق المصغرة (سطر واحد ب«…» —
  // R2-D3) ورقاقات اقتراحات اسأل (سقف النصف لتفيض الثالثة — ف38/162)
  const designedClip = (el) => {
    if (el.classList.contains('mds-listing-card-title') && el.closest('.mds-listing-card--mini')) return true;
    if (el.classList.contains('mds-ask-suggestion-label')) return true;
    return false;
  };
  for (const el of els) {
    if (!visible(el)) continue;
    const s = getComputedStyle(el);
    if (!el.textContent?.trim()) continue;
    if (designedClip(el)) continue;
    const ownText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (!ownText) continue;
    const clipX = el.scrollWidth - el.clientWidth;
    const clipY = el.scrollHeight - el.clientHeight;
    const hasEllipsis = s.textOverflow === 'ellipsis';
    if (clipX > 2 && !hasEllipsis && s.overflowX !== 'visible') {
      out.clips.push({ text: el.textContent.trim().slice(0, 40), clipX, clipY,
        where: el.className?.toString().slice(0, 60) || el.tagName });
    }
    if (clipX > 2 && hasEllipsis) {
      // «…» مقصودة: نسجلها معلومة لا عيباً إن كانت أطول من سطرين
      const lh = parseFloat(s.lineHeight) || 20;
      if (el.clientHeight < lh * 1.5 && clipX > 24) {
        out.clips.push({ text: el.textContent.trim().slice(0, 40), clipX, ellipsis: true,
          where: el.className?.toString().slice(0, 60) || el.tagName });
      }
    }
  }
  // تداخل عناصر ورقية ظاهرة (نص مع نص) — نفس الأب أو أبوان مختلفان
  const underFixed = (el) => {
    let n = el.parentElement;
    while (n && n !== document.body) {
      const ps = getComputedStyle(n);
      if (ps.position === 'fixed' || ps.position === 'sticky') return true;
      n = n.parentElement;
    }
    return false;
  };
  const leaves = els.filter((el) => {
    if (!visible(el)) return false;
    const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (!own) return false;
    if (underFixed(el)) return false;
    const s = getComputedStyle(el);
    return s.position !== 'fixed';
  }).slice(0, 400);
  for (let i = 0; i < leaves.length; i++) {
    for (let j = i + 1; j < leaves.length; j++) {
      const a = leaves[i].getBoundingClientRect();
      const b = leaves[j].getBoundingClientRect();
      const ox = Math.min(a.right, b.right) - Math.max(a.left, b.left);
      const oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      if (ox > 6 && oy > 6) {
        // أحد العنصرين داخل الآخر ليس تداخلاً
        if (leaves[i].contains(leaves[j]) || leaves[j].contains(leaves[i])) continue;
        out.overlaps.push({
          a: leaves[i].textContent.trim().slice(0, 24),
          b: leaves[j].textContent.trim().slice(0, 24),
          ox: Math.round(ox), oy: Math.round(oy),
        });
        if (out.overlaps.length > 8) return out;
      }
    }
  }
  return out;
}"""


def settle(page, ms=900):
    page.wait_for_timeout(ms)


def tap(page, sel, label, timeout=6000):
    t0 = time.time()
    page.locator(sel).first.tap(timeout=timeout)
    settle(page)
    return time.time() - t0


SHEET_HIDE_JS = """() => {
  const panels = [...document.querySelectorAll('.mds-sheet, .mds-object-sheet')];
  if (panels.length) {
    const top = panels[panels.length - 1];
    document.querySelectorAll('body > *').forEach((n) => {
      if (!n.contains(top) && !top.contains(n)) n.setAttribute('data-zman-sweep-hide', 'y');
    });
  }
}"""
SHEET_UNHIDE_JS = "() => document.querySelectorAll('[data-zman-sweep-hide]').forEach((n) => n.removeAttribute('data-zman-sweep-hide'))"


def sweep_screen(page, name, results):
    # عند ورقة مفتوحة: الخلفية خلفها معتمة — نقس الطبقة العليا وحدها
    page.evaluate(SHEET_HIDE_JS)
    m = page.evaluate(MEASURE_JS)
    page.evaluate(SHEET_UNHIDE_JS)
    issues = []
    if m['overflowX'] > 1:
        issues.append(f"فيض أفقي {m['overflowX']}px")
    for c in m['clips'][:6]:
        tag = 'قص «…»' if c.get('ellipsis') else 'قص نص'
        issues.append(f"{tag} {c['clipX']}px: «{c['text']}» @ {c['where']}")
    for o in m['overlaps'][:4]:
        issues.append(f"تداخل {o['ox']}×{o['oy']}px: «{o['a']}» × «{o['b']}»")
    results[name] = issues
    status = 'OK' if not issues else f"{len(issues)} عيوب"
    print(f"  {name}: {status}", flush=True)
    for i in issues:
        print(f"    - {i}", flush=True)


def run_width(pw, width, height):
    print(f"\n=== عرض {width} × {height} (chromium، خط 100%) ===", flush=True)
    browser = pw.chromium.launch(args=['--force-device-scale-factor=2'])
    ctx = browser.new_context(viewport={'width': width, 'height': height},
                              has_touch=True, is_mobile=True, locale='ar')
    page = ctx.new_page()
    page.goto(URL, wait_until='networkidle')
    page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
    page.reload(wait_until='networkidle')
    page.wait_for_selector('[data-sim-role-screen]', timeout=15000)
    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until='networkidle')
    page.wait_for_selector('[data-sim-role-screen]', timeout=15000)

    results = {}
    # دخول المالك
    t0 = time.time()
    page.locator('[data-sim-role-screen] .mds-object-row:has-text("Zman Greens")').first.tap()
    page.wait_for_selector('.mds-context-bar', timeout=10000)
    settle(page, 4200)  # توست المهام
    page.keyboard.press('Escape')
    settle(page, 400)
    results['_دخول المالك'] = [f"{time.time()-t0:.0f}ث"] if time.time() - t0 > 8 else []

    sweep_screen(page, 'مشروعي الآن (today)', results)

    # التبويبات الخمسة
    tabs = ['المالية', 'الطلبات', 'التوصيل', 'السوق']
    for t in tabs:
        dt = tap(page, f'.mds-tab-bar button:has-text("{t}")', t)
        if dt > 2.5:
            results.setdefault(f'_بطء {t}', []).append(f'{dt:.1f}ث')
        sweep_screen(page, f'تبويب {t}', results)

    # اسأل (ورقة من الزاوية) وجواب س1 (الرقم الكثيف)
    try:
        page.locator('button:has-text("اسأل"), [aria-label*="اسأل"]').first.tap(timeout=4000)
        settle(page, 1000)
        sweep_screen(page, 'اسأل — البداية', results)
        page.keyboard.press('Escape'); settle(page, 500)
    except Exception as e:
        print(f"  اسأل: تعذر الفتح ({str(e)[:50]})", flush=True)

    # الطلبات: القائمة والتقويم ويوم 1/12 (الكثيف)
    page.locator('.mds-tab-bar button:has-text("الطلبات")').first.tap(); settle(page)
    page.locator('[aria-label="اعرض كقائمة"]').first.tap(timeout=5000); settle(page, 1200)
    sweep_screen(page, 'الطلبات — قائمة', results)
    page.locator('[aria-label="اعرض كتقويم"]').first.tap(timeout=5000); settle(page, 1200)
    sweep_screen(page, 'الطلبات — تقويم', results)
    # سهم الشهر التالي إلى 1/12 (اليوم الكثيف)
    page.locator('[aria-label*="الشهر التالي"], [aria-label*="التالي"]').first.tap(timeout=4000)
    settle(page)
    sweep_screen(page, 'الطلبات — تقويم 12/2026', results)
    page.locator('[aria-label="اعرض كقائمة"]').first.tap(timeout=5000); settle(page, 1200)
    sweep_screen(page, 'الطلبات — قائمة 12/2026', results)
    # فتح طلب كثيف (1221 — 600 قطعة)
    page.locator('text=توزيعة شموع — طلب كبير').first.tap(timeout=4000); settle(page, 1200)
    sweep_screen(page, 'صفحة طلب 1221 (600 قطعة)', results)
    page.keyboard.press('Escape'); settle(page)

    # المالية — الحركات كلها والديون وورقة صندوق
    page.locator('.mds-tab-bar button:has-text("المالية")').first.tap(); settle(page)
    sweep_screen(page, 'المالية — رئيسية', results)
    page.locator('button:has-text("الكل")').first.tap(timeout=4000); settle(page, 1200)
    sweep_screen(page, 'الحركات — الكل (تاريخ كثيف)', results)
    # التمرير إلى أسفل سجل الحركات (أشهر كثيفة)
    page.mouse.wheel(0, 3000); settle(page, 600)
    sweep_screen(page, 'الحركات — أسفل السجل', results)

    # لوحة المؤشرات (12 عموداً) — رجوع من الحركات ثم تبويب اليوم
    try:
        page.locator('[aria-label*="رجوع"]').first.tap(timeout=4000)
    except Exception:
        page.keyboard.press('Escape')
    settle(page, 1200)
    page.locator('.mds-tab-bar button:has-text("مشروعي الآن")').first.tap(timeout=5000)
    settle(page, 1200)
    page.locator('[aria-label*="لوحة المؤشرات"]').first.tap(timeout=5000)
    settle(page, 1200)
    sweep_screen(page, 'لوحة المؤشرات (12 شهراً)', results)
    page.keyboard.press('Escape'); settle(page)

    # مواعيد الدفع — رجوع من اللوحة ثم المالية
    try:
        page.locator('[aria-label*="رجوع"]').first.tap(timeout=4000)
    except Exception:
        page.keyboard.press('Escape')
    settle(page, 1200)
    try:
        page.locator('.mds-tab-bar button:has-text("المالية")').first.tap(timeout=5000); settle(page, 1000)
        page.locator('text=مواعيد الدفع').first.tap(timeout=5000)
        settle(page, 1200)
        sweep_screen(page, 'مواعيد الدفع', results)
        page.locator('[aria-label*="رجوع"]').first.tap(timeout=4000)
        settle(page, 800)
    except Exception as e:
        print(f"  مواعيد الدفع: تعذر ({str(e)[:50]})", flush=True)

    # المنتجات: من تبويب الطلبات ثم زر «المنتجات» في رأسها (P-20)
    try:
        page.locator('.mds-tab-bar button:has-text("الطلبات")').first.tap(timeout=5000); settle(page, 1200)
        page.locator('button:has-text("المنتجات")').first.tap(timeout=5000)
        settle(page, 1200)
        sweep_screen(page, 'المنتجات', results)
        page.locator('[aria-label*="رجوع"]').first.tap(timeout=4000)
        settle(page, 800)
    except Exception as e:
        print(f"  المنتجات: تعذر ({str(e)[:50]})", flush=True)

    # أدواتي — الأدوات الخمسة
    page.locator('.mds-tab-bar button:has-text("مشروعي الآن")').first.tap(timeout=5000); settle(page, 1000)
    page.locator('text=أدواتي').first.tap(timeout=5000)
    settle(page, 1000)
    sweep_screen(page, 'أدواتي', results)
    for tool in ['التكلفة والسعر', 'كم أحتاج أن أبيع؟', 'قيمة ساعة عملك', 'نصيب المشروع من فاتورة', 'راجع فكرتك']:
        try:
            page.locator(f'text={tool}').first.tap(timeout=3500)
            settle(page, 900)
            sweep_screen(page, f'أداة: {tool}', results)
            page.locator('[aria-label*="رجوع إلى أدواتي"]').first.tap(timeout=4000)
            settle(page, 700)
        except Exception as e:
            print(f"  أداة {tool}: تعذر الفتح ({str(e)[:60]})", flush=True)

    browser.close()
    return results


with sync_playwright() as pw:
    all_results = {}
    for w, h in [(360, 740), (320, 568)]:
        all_results[w] = run_width(pw, w, h)

    print("\n=== الخلاصة ===", flush=True)
    total = 0
    for w, res in all_results.items():
        n = sum(len(v) for k, v in res.items() if not k.startswith('_'))
        total += n
        print(f"عرض {w}: {n} عيباً من {len(res)} شاشة", flush=True)
    print(f"الإجمالي: {total}", flush=True)
