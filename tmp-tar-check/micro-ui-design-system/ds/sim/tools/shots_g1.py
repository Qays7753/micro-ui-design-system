"""لقطات المجموعة 1 على 360 — كل الشاشات الرئيسية بعد النصف العلوي الموحد."""
import asyncio
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import sim_server  # noqa: E402
from playwright.async_api import async_playwright  # noqa: E402

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "shots-g1")
os.makedirs(OUT, exist_ok=True)

ROLES = {
    "owner": "ورشة الياسمين للخياطة",
    "driver": "عمر الزعبي",
    "reviewer": "مراجعة المنصة",
}
OWNER_TABS = ["المالية", "الطلبات", "مشروعي الآن", "التوصيل", "السوق"]
DRIVER_PARTS = ["الطلبات", "مهامي"]


async def main():
    sim_server.serve(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "dist"), 5077)
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page(viewport={"width": 360, "height": 780}, device_scale_factor=2, has_touch=True)
        page.on("pageerror", lambda e: print("PAGEERROR:", e))
        await page.goto(sim_server.SIM_URL, wait_until="networkidle")
        await page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
        await page.screenshot(path=f"{OUT}/00-role.png")
        for role, row in ROLES.items():
            await page.locator(f"text={row}").first.tap()
            await page.wait_for_selector("[data-sim-screen]", timeout=15000)
            await page.wait_for_timeout(700)
            if role == "owner":
                for tab in OWNER_TABS:
                    t = page.locator(f"[role=tab] >> text={tab}").first
                    await t.tap()
                    await page.wait_for_timeout(700)
                    name = {"المالية": "finance", "الطلبات": "orders", "مشروعي الآن": "today", "التوصيل": "delivery", "السوق": "market"}[tab]
                    await page.screenshot(path=f"{OUT}/owner-{name}.png")
            elif role == "driver":
                for part in DRIVER_PARTS:
                    await page.get_by_text(part, exact=True).first.tap()
                    await page.wait_for_timeout(700)
                    await page.screenshot(path=f"{OUT}/driver-{'orders' if part == 'الطلبات' else 'jobs'}.png")
            else:
                await page.screenshot(path=f"{OUT}/reviewer-review.png")
            # back to the role screen
            await page.reload(wait_until="networkidle")
            await page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
        await browser.close()
        print("shots in", OUT)


asyncio.run(main())
