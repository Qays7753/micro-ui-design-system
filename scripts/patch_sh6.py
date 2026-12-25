#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""ترقيع مسبار القبول: تصحيح مقاطع ش6 (تعبئة/إطار المربع)."""
p = '/home/z/my-project/micro-ui-design-system/tools/ds-gates/probe-ordcal-acceptance.py'
t = open(p, encoding='utf-8').read()

TQ = '"""'

old = (
    "    # ش6 — في الشهر: المختار غير اليوم (26/11) واليوم (27/11 غير مختار)\n"
    "    sim.select_day('26/11/2026')\n"
    "    g26 = page.evaluate(GEOM, TODAY)\n"
    "    sel26 = g26['selected']\n"
    "    ok6a = sel26 and 'anchor' in (sel26['bg'] or '').lower() or (sel26 and sel26['bg'] not in ('rgba(0, 0, 0, 0)',))\n"
    "    sim.select_day(TODAY)\n"
    "    g27 = page.evaluate(GEOM, TODAY)\n"
    "    sel27, today27 = g27['selected'], g27['todayCell']\n"
    "    # المختار واليوم معاً: تعبئة anchor + إطار اليوم باقٍ\n"
    "    ring = page.evaluate(" + TQ + "() => {\n"
    "      const c = [...document.querySelectorAll('.mds-month-cell-button')].find((x) => x.getAttribute('data-day') === '" + "' + TODAY + '" + "');\n"
    "      if (!c) return null;\n"
    "      const cs = getComputedStyle(c);\n"
    "      const ringEl = c.querySelector('[class*=\"ring\"], [class*=\"today\"]');\n"
    "      return { bg: cs.backgroundColor, borderWidth: cs.borderWidth, ringCls: ringEl ? ringEl.className : null,\n"
    "               box: cs.boxShadow ? cs.boxShadow.slice(0, 80) : '' };\n"
    "    }" + TQ + ")\n"
    "    fill_anchor = sel27 and sel27['bg'] not in (None, 'rgba(0, 0, 0, 0)')\n"
    "    ring_visible = bool(ring and (ring['ringCls'] or (ring['box'] and 'box-shadow' in ring) or\n"
    "                                  (ring['borderWidth'] and ring['borderWidth'] not in ('0px', ''))))\n"
    "    check(results, engine, 'ش6', bool(fill_anchor and ring_visible),\n"
    "          f\"اليوم والمختار معاً في الشهر: تعبئة {sel27['bg'] if sel27 else '—'} وإطار {ring}\")"
)
print('old found:', old in t)

new = (
    "    # ش6 — المختار غير اليوم (26/11): التعبئة وحدها؛ واليوم (27/11 غير\n"
    "    # مختار): الإطار وحده؛ ثم الاثنان معاً (27/11): التعبئة والإطار معاً\n"
    "    sim.select_day('26/11/2026')\n"
    "    g26 = page.evaluate(GEOM, TODAY)\n"
    "    sel26, today26 = g26['selected'], g26['todayCell']\n"
    "    fill_only = bool(sel26 and sel26['bg'] and sel26['bg'] not in ('rgba(0, 0, 0, 0)', 'transparent'))\n"
    "    ring_only = bool(today26 and today26['shadow'] and today26['shadow'] not in ('none', ''))\n"
    "    sim.select_day(TODAY)\n"
    "    g27 = page.evaluate(GEOM, TODAY)\n"
    "    sel27, today27 = g27['selected'], g27['todayCell']\n"
    "    both = bool(sel27 and sel27['bg'] and sel27['bg'] not in ('rgba(0, 0, 0, 0)', 'transparent')\n"
    "                and today27 and today27['shadow'] and today27['shadow'] not in ('none', ''))\n"
    "    check(results, engine, 'ش6', fill_only and ring_only and both,\n"
    "          f\"المختار وحده: تعبئة {sel26['bg'] if sel26 else '—'}؛ اليوم وحده: إطار {today26['shadow'] if today26 else '—'}؛ الاثنان معاً: تعبئة {sel27['bg'] if sel27 else '—'} وإطار {today27['shadow'] if today27 else '—'}\")"
)
if old in t:
    t = t.replace(old, new)

old2_head = "    # وفي الأسبوع: طوِ ثم أفحص الخلية نفسها\n"
i = t.find(old2_head)
print('old2 found at:', i)
if i >= 0:
    j = t.find('    sim.unfold()', i)
    old2 = t[i:j]
    new2 = (
        "    # وفي الأسبوع: طوِ ثم أفحص الخلية نفسها (تعبئة المختار وإطار اليوم)\n"
        "    sim.fold_to_week()\n"
        "    gweek = page.evaluate(GEOM, TODAY)\n"
        "    selw, todayw = gweek['selected'], gweek['todayCell']\n"
        "    check(results, engine, 'ش6/أسبوع',\n"
        "          bool(selw and selw['bg'] and selw['bg'] not in ('rgba(0, 0, 0, 0)', 'transparent')\n"
        "               and todayw and todayw['shadow'] and todayw['shadow'] not in ('none', '')),\n"
        "          f\"في الأسبوع: تعبئة {selw['bg'] if selw else '—'} وإطار {todayw['shadow'] if todayw else '—'}\")\n"
        "    "
    )
    t = t[:i] + new2 + t[j:]

open(p, 'w', encoding='utf-8').write(t)
print('patched sh6')
