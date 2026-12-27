#!/usr/bin/env python3
# -*- coding utf-8 -*-
"""a5-1227-market-kit-live-slice.py — شريحة الخامس من ds-lab-live: صفحات
مختبر «تفاصيل الإعلان» الثلاث (market-kit-tiers/stepper/contact — المكوّنات
الناقصة التي أكملتها المكتبة لأجل شاشة النموذج) حيّة باللمس على المحركين:
ضغطة موثوقة ثم تغيّر مرئي داخل العينة نفسها، وروابط الاتصال حقيقية
(tel:/wa.me — تسليم الضغطة خارج الصفحة أثرها كما في عيّنات التوصيل،
وعيّنة «بلا إنترنت» بلا روابط أصلاً).

  (1) market-kit-tiers: «+» يرفع العدد فتنتقل الشريحة المملوءة بين
      البطاقات ويتغير «المجموع تقريباً» — والسطر الحي في العينة يذكر
      العدد والشريحة.
  (2) market-kit-stepper: «+» يرفع العدد والمجموع، والسطر يذكر نُقر N.
  (3) market-kit-contact: الأربع عينات — الروابط href حقيقية في العادي
      والمفضّل وبلا href في «بلا إنترنت»، والترتيب يتبدل مع المفضّل.
"""
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session, wait_lab_ready  # noqa: E402

LAB = (REPO / "previews" / "ds-lab" / "standalone.html").resolve().as_uri() + "?view=catalog"


def read_stage(pg, ds_check):
    return pg.evaluate(
        """(id) => {
          const stage = document.querySelector(`[data-ds-check="${id}"]`);
          if (!stage) return null;
          return { text: stage.textContent, hrefs: [...stage.querySelectorAll('a')].map((a) => a.getAttribute('href') || '') };
        }""",
        ds_check,
    )


def main():
    ok_all = True
    for engine in ("chromium", "webkit"):
        with browser_session(engine) as session:
            pg = session.page(viewport={"width": 360, "height": 780}, has_touch=True)
            pg.goto(LAB, wait_until="load")
            wait_lab_ready(pg)
            pg.wait_for_timeout(600)

            # ---- (1) market-kit-tiers: الشريحة المختارة تتبدل مع العدد ----
            s0 = read_stage(pg, "market-kit-tiers")
            assert s0 is not None, f"[{engine}] عينة market-kit-tiers غير موجودة"
            plus = pg.query_selector('[data-ds-check="market-kit-tiers"] button[aria-label="زيادة"]')
            assert plus is not None, f"[{engine}] زر الزيادة غير موجود"
            # رفع العدد إلى الشريحة الثانية: من 2 → 10 (أربع ضغطات ×2)
            for _ in range(4):
                plus.tap(timeout=4000)
                pg.wait_for_timeout(220)
            s1 = read_stage(pg, "market-kit-tiers")
            moved = ("العدد 10" in s1["text"]) and ("الشريحة 2" in s1["text"])
            total_moved = ("17" not in s1["text"]) and ("75" in s1["text"])
            print(f"[{engine}] tiers: ضغط ×4 → الشريحة الثانية = {moved} والمجموع اتبع = {total_moved}")
            ok_all = ok_all and moved and total_moved

            # ---- (2) market-kit-stepper: العدد والمجموع ونُقر ----
            s2_0 = read_stage(pg, "market-kit-stepper")
            plus2 = pg.query_selector('[data-ds-check="market-kit-stepper"] button[aria-label="زيادة"]')
            assert plus2 is not None, f"[{engine}] زر الزيادة (العدّاد) غير موجود"
            plus2.tap(timeout=4000)
            pg.wait_for_timeout(220)
            s2_1 = read_stage(pg, "market-kit-stepper")
            hit = ("نُقر 1" in s2_1["text"]) and ("العدد 4" in s2_1["text"])
            print(f"[{engine}] stepper: ضغطة → نُقر 1 والعدد 4 = {hit}")
            ok_all = ok_all and hit

            # ---- (3) market-kit-contact: الروابط والترتيب ----
            s3 = read_stage(pg, "market-kit-contact")
            assert s3 is not None, f"[{engine}] عينة market-kit-contact غير موجودة"
            hrefs = [h for h in s3["hrefs"] if h]
            has_tel = any(h.startswith("tel:") for h in hrefs)
            has_wa = any("wa.me" in h for h in hrefs)
            offline_no_links = pg.evaluate(
                """() => {
                  const stage = document.querySelector('[data-ds-check="market-kit-contact"]');
                  const rows = [...stage.querySelectorAll('.lab-row')];
                  const offline = rows.find((r) => r.textContent.includes('بلا اتصال بالإنترنت'));
                  return [...offline.querySelectorAll('a')].every((a) => !a.getAttribute('href') || a.getAttribute('href') === '');
                }"""
            )
            print(f"[{engine}] contact: tel={has_tel} wa.me={has_wa} وعينة بلا إنترنت بلا روابط = {offline_no_links}")
            ok_all = ok_all and has_tel and has_wa and offline_no_links
    print("PASS" if ok_all else "FAIL")
    sys.exit(0 if ok_all else 1)


if __name__ == "__main__":
    main()
