"""قياس ارتفاعات النصف العلوي على 360 (MAIN-SCREENS-1.1 §2.4)."""
import asyncio
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import sim_server  # noqa: E402
from playwright.async_api import async_playwright  # noqa: E402

OWNER_TABS = {
    "المالية": "P-30",
    "الطلبات": "P-20",
    "مشروعي الآن": "P-10",
    "التوصيل": "O-09",
    "السوق": "market",
}

MEASURE = """
(() => {
  const bar = document.querySelector('.mds-context-bar');
  const hero = document.querySelector('.mds-hero-surface');
  const actions = document.querySelector('.mds-quick-actions-grid, .mds-quick-actions-pair');
  const seg = document.querySelector('.mds-segmented');
  const r = (el) => el ? Math.round(el.getBoundingClientRect().top + window.scrollY) : null;
  const h = (el) => el ? Math.round(el.getBoundingClientRect().height) : null;
  return {
    barTop: r(bar), barH: h(bar), heroTop: r(hero), heroH: h(hero),
    actionsTop: r(actions), actionsH: h(actions), segTop: r(seg), segH: h(seg),
  };
})()
"""


async def main():
    sim_server.serve(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "dist"), 5077)
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page(viewport={"width": 360, "height": 780}, has_touch=True)
        await page.goto(sim_server.SIM_URL, wait_until="networkidle")
        await page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
        await page.locator("text=ورشة الياسمين للخياطة").first.tap()
        await page.wait_for_selector("[data-sim-screen]", timeout=15000)
        for tab, key in OWNER_TABS.items():
            await page.locator(f"[role=tab] >> text={tab}").first.tap()
            await page.wait_for_timeout(600)
            m = await page.evaluate(MEASURE)
            content_top = m["actionsTop"] is not None and m["actionsTop"] + m["actionsH"]
            print(f"{key} ({tab}): bar={m['barTop']}+{m['barH']} seg={m['segTop'] and m['segTop']}+{m['segH']} hero top={m['heroTop']} h={m['heroH']} actions top={m['actionsTop']} h={m['actionsH']}")
        # driver
        await page.reload(wait_until="networkidle")
        await page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
        await page.locator("text=عمر الزعبي").first.tap()
        await page.wait_for_selector("[data-sim-screen]", timeout=15000)
        await page.wait_for_timeout(600)
        m = await page.evaluate(MEASURE)
        print(f"D-05: bar={m['barTop']}+{m['barH']} seg={m['segTop']}+{m['segH']} hero top={m['heroTop']} h={m['heroH']}")
        await browser.close()


asyncio.run(main())
