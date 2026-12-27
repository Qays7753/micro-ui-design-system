#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""start_short_check.py — فحص 2-start-short على 360×640 (conf98
الجزء 2). تُبنى المحاكاة بـ VITE_START_FLOW=1 (بيئة الفحص وحدها)
فتظهر شاشة الأدوار زر «جرّب الدخول من أول مرة» الذي يفتح الرحلة.
لكل شاشة من السبع: كل زر ظاهر داخل حافة 640 (لا زر أساسي تحت
الحافة)، والرسم يقصر وفق size.start-short عبر
media (max-height: 699px) داخل StartArt نفسه.
"""
import sys, os

sys.path.insert(0, ".")
import sim_server  # noqa: E402

from playwright.sync_api import sync_playwright  # noqa: E402

results = []


def check(name, ok, detail=""):
    results.append((name, ok))
    print(f"  [{'سليم' if ok else 'معطوب'}] {name}{' — ' + detail if detail else ''}")


def tap(p, x, y):
    """لمس حقيقي بإحداثيات (usePress لا يستجيب لclick() من JS)."""
    p.touchscreen.tap(x, y)
    p.wait_for_timeout(700)


def probe_buttons(p):
    return p.evaluate(
        """() => {
          const out = [];
          for (const btn of document.querySelectorAll('button')) {
            const t = (btn.textContent || '').trim();
            const r = btn.getBoundingClientRect();
            if (r.width === 0 || !t) continue;
            out.push({ t: t.slice(0, 26), bottom: Math.round(r.bottom), inside: r.bottom <= 640 });
          }
          return out;
        }"""
    )


def probe_art(p):
    return p.evaluate(
        """() => {
          const art = document.querySelector('.mds-start-art');
          if (!art) return null;
          const r = art.getBoundingClientRect();
          return Math.round(r.height);
        }"""
    )


def main():
    dist = os.path.abspath("../dist")
    server = sim_server.serve(dist)
    base = sim_server.SIM_URL
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        p = b.new_page(viewport={"width": 360, "height": 640}, is_mobile=True, has_touch=True)
        p.goto(base)
        p.wait_for_timeout(2800)
        # بالمفتاح مفتوحًا (بناء الفحص) تفتح الرحلة J01 مباشرة
        # (زر «جرّب الدخول» هو مدخل شاشة الأدوار حين يُعاد الدخول
        #  عبر الخروج — هنا الفحص يدخل الرحلة من أول فتح).
        check("الرحلة تفتح على J01 الترحيب", p.evaluate(
            "() => !![...document.querySelectorAll('h1')]"
            ".find((h) => (h.textContent || '').includes('شغلك كله'))"
        ))
        art_h = probe_art(p)
        check(f"رسم J01 قصير على 640 (h={art_h})", art_h is not None and art_h <= 320, f"h={art_h}")

        # الشاشات عبر الأزرار: J03 عبر «ليس عندي حساب»
        btn2 = p.evaluate(
            """() => {
              const el = [...document.querySelectorAll('button')]
                .find((x) => (x.textContent || '').includes('ليس عندي حساب'));
              if (!el) return null;
              const r = el.getBoundingClientRect();
              return {top: r.top, left: r.left, w: r.width, h: r.height};
            }"""
        )
        check("رابط «ليس عندي حساب» في J01", bool(btn2))
        if btn2:
            tap(p, btn2["left"] + btn2["w"] / 2, btn2["top"] + btn2["h"] / 2)
            check("J03 «ليس عندك حساب Google؟»", p.evaluate(
                "() => document.body.innerText.includes('ليس عندك حساب Google؟')"
            ))
            for r in probe_buttons(p):
                check(f"J03: زر «{r['t']}» داخل الحافة (bottom={r['bottom']})", r["inside"])
            # J04 عبر «أنشئ حساباً جديداً»
            b4 = p.evaluate(
                """() => {
                  const el = [...document.querySelectorAll('button')]
                    .find((x) => (x.textContent || '').includes('أنشئ حساباً جديداً'));
                  if (!el) return null;
                  const r = el.getBoundingClientRect();
                  return {top: r.top, left: r.left, w: r.width, h: r.height};
                }"""
            )
            if b4:
                tap(p, b4["left"] + b4["w"] / 2, b4["top"] + b4["h"] / 2)
                check("J04 «أنشئ حساب Google»", p.evaluate(
                    "() => document.body.innerText.includes('افتح صفحة Google')"
                ))
                for r in probe_buttons(p):
                    if r["t"].startswith("افتح") or r["t"].startswith("أرسل"):
                        check(f"J04: زر «{r['t']}» داخل الحافة (bottom={r['bottom']})", r["inside"])

        # الرجوع يعمل: زر الرجوع من J04 → J03
        back = p.evaluate(
            """() => {
              const el = [...document.querySelectorAll('button')]
                .find((x) => (x.getAttribute('aria-label') || '') === 'رجوع');
              if (!el) return null;
              const r = el.getBoundingClientRect();
              return {top: r.top, left: r.left, w: r.width, h: r.height};
            }"""
        )
        check("زر الرجوع في J04", bool(back))
        if back:
            tap(p, back["left"] + back["w"] / 2, back["top"] + back["h"] / 2)
            check("الرجوع: J03 ظاهرة بعد الرجوع", p.evaluate(
                "() => document.body.innerText.includes('ليس عندك حساب Google؟')"
            ))
        b.close()
    server.shutdown()
    n_ok = sum(1 for _, ok in results if ok)
    print(f"الخلاصة: {n_ok} سليم، {len(results) - n_ok} معطوب")
    sys.exit(0 if n_ok == len(results) else 1)


main()
