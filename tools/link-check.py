#!/usr/bin/env python3
"""Check every relative link in git-tracked *.md and *.html resolves; fail on broken.

قرار المالك (الأمر الثاني، 2026-12-12): البادئة «/micro-ui-design-system/» في
ملفي المحاكاة ds/sim/index.html وds/sim/dist/index.html تعني جذر نشر
المحاكاة (قاعدة gh-pages الفرعية، PLAN-SIM القرار 1)، فتُحَل إلى:
  1. ds/sim/dist/<المسار> (الملفات المبنية)، ثم
  2. ds/sim/public/<المسار> (ما لا يُبنى: favicon والأيقونات وشاشات البداية).
الفحص نفسه لا يتغير ولا يضعف: كل ملف مشار إليه بهذه البادئة يجب أن يوجد
فعلاً في أحد الموضعين، وإلا فُشل الرابط وأخفق الفحص — و--prove يثبت أن
رابطاً مكسوراً بالبادئة نفسها ما زال يفشل.
"""
import re
import subprocess
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parent.parent

# جذر نشر المحاكاة: الملفان اللذان يقرأهما النشر عبر قاعدة المسار الفرعي.
SIM_DEPLOY_FILES = {"ds/sim/index.html", "ds/sim/dist/index.html"}
DEPLOY_PREFIX = "/micro-ui-design-system/"
SIM_DIST = ROOT / "ds/sim/dist"
SIM_PUBLIC = ROOT / "ds/sim/public"


class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.urls = []

    def handle_starttag(self, tag, attrs):
        for name, value in attrs:
            if value and ((tag in ("script", "img") and name == "src") or
                          (tag in ("link", "a") and name == "href")):
                self.urls.append(value)


def deploy_target(rel: str) -> Path | None:
    """مسار النشر: dist أولاً (المبني)، ثم public (ما لا يُبنى). بلا واحد
    منهما فالرابط مكسور فعلاً."""
    for base in (SIM_DIST, SIM_PUBLIC):
        candidate = base / rel
        if candidate.exists():
            return candidate
    return None


def broken_links(path):
    text = path.read_text(encoding="utf-8")
    if path.suffix == ".html":
        parser = Links()
        parser.feed(text)
        urls = parser.urls
    else:
        prose = re.sub(r"```[\s\S]*?```", "", text)
        prose = re.sub(r"`[^`]*`", "", prose)
        urls = re.findall(r"!?\[[^\]]*\]\(([^)\s]+)\)", prose)
    name = path.relative_to(ROOT).as_posix()
    broken = []
    for url in urls:
        parsed = urlsplit(url)
        if parsed.scheme or parsed.netloc or not parsed.path or url.startswith("#"):
            continue
        rel = unquote(parsed.path)
        if any(char in rel for char in ("<", ">", "{", "}")):
            continue
        if name in SIM_DEPLOY_FILES and rel.startswith(DEPLOY_PREFIX):
            # قرار المالك: البادئة تعني جذر نشر المحاكاة — والملف المشار
            # إليه يجب أن يوجد فعلاً (الفحص لا يُضعف).
            if deploy_target(rel[len(DEPLOY_PREFIX):]) is None:
                broken.append(url)
            continue
        target = (ROOT / rel.lstrip("/")) if rel.startswith("/") else path.parent / rel
        if not target.exists():
            broken.append(url)
    return broken


def sim_dist_integrity() -> list[str]:
    """سلامة جذر نشر المحاكاة (البند ما-قبل-0.20.0-1، منع تكرار كسر
    ab845c95d/1dfe42ef3): كل ملف يذكره ds/sim/dist/index.html موجود فعلاً
    في جذر النشر، ولا نسخة قديمة بجانبه — أي ملف حزمة مدوّر
    (index-<هاش>.css/js) داخل assets لا يذكره index.html هو نسخة قديمة
    من بناء سابق يجب ألا تبقى في dist."""
    failures: list[str] = []
    index = SIM_DIST / "index.html"
    if not index.is_file():
        return [f"sim-dist-integrity: {index.as_posix()} غير موجود — ابنِ المحاكاة أولاً"]
    parser = Links()
    parser.feed(index.read_text(encoding="utf-8"))
    referenced: set[str] = set()
    for url in parser.urls:
        parsed = urlsplit(url)
        if parsed.scheme or parsed.netloc or not parsed.path:
            continue
        rel = unquote(parsed.path)
        if rel.startswith(DEPLOY_PREFIX):
            rel = rel[len(DEPLOY_PREFIX):]
        referenced.add(rel)
    # 1) كل ملف يذكره index.html موجود في dist (أو public لما لا يُبنى —
    #    نفس قاعدة deploy_target القائمة، بلا إضعاف).
    for rel in sorted(referenced):
        if deploy_target(rel) is None:
            failures.append(
                f"sim-dist-integrity: index.html يطلب {rel} وهو غير موجود في dist ولا public")
    # 2) لا نسخة قديمة بجانبه: حزم الدخول المدوّرة في assets كلها مذكورة
    #    في index.html؛ ما لم يُذكر نسخة قديمة من بناء سابق.
    assets_dir = SIM_DIST / "assets"
    if assets_dir.is_dir():
        for path in sorted(assets_dir.iterdir()):
            if not re.fullmatch(r"index-[A-Za-z0-9_-]+\.(css|js)", path.name):
                continue
            if f"assets/{path.name}" not in referenced:
                failures.append(
                    f"sim-dist-integrity: نسخة قديمة بجانب الجديدة: assets/{path.name} "
                    "غير مذكور في index.html — أعد بناء ds/sim/dist كاملاً")
    return failures


def prove() -> int:
    """إثبات مستقل (على نمط أدوات ds-gates): البادئة تُحَل، والرابط المكسور
    بالبادئة نفسها ما زال يفشل."""
    failures = []
    # 1) رابط حقيقي بالبادئة يُحَل عبر public (ما لا يُبنى)
    good_public = deploy_target("favicon.svg")
    if good_public is None:
        failures.append("prove-1: favicon.svg غير موجود في dist ولا public — تعطّل حلّ البادئة")
    # 2) رابط مبنيّ حقيقي بالبادئة يُحَل عبر dist
    built = [p.name for p in (SIM_DIST / "assets").glob("index-*.js")] if (SIM_DIST / "assets").is_dir() else []
    if built:
        good_built = deploy_target(f"assets/{built[0]}")
        if good_built is None:
            failures.append(f"prove-2: assets/{built[0]} غير موجود في dist — تعطّل حلّ البادئة")
    else:
        failures.append("prove-2: لا ملفات مبنيّة في ds/sim/dist/assets — ابنِ المحاكاة أولاً")
    # 3) رابط مكسور بالبادئة نفسها ما زال يفشل (الجوهر: لا إضعاف للفحص)
    missing = deploy_target("prove-broken-لا-موجود.png")
    if missing is not None:
        failures.append(f"prove-3: رابط مكسور بالبادئة نفسها اعتُبر سليماً ({missing}) — الفحص أُضعف!")
    # 4) الملفان الحقيقيان: لا رابط مكسور فيهما (البادئة كلها تُحَل فعلاً)
    for name in sorted(SIM_DEPLOY_FILES):
        path = ROOT / name
        if not path.is_file():
            continue
        bad = broken_links(path)
        if bad:
            failures.append(f"prove-4: روابط البادئة في {name} ما زالت مكسورة: {bad[:3]}")
    # 5) من طرف إلى طرف: رابط مكسور حقيقي بالبادئة نفسها يُحقن في
    #    ds/sim/index.html فعلاً — الفحص يجب أن يفشل عليه ثم يُسترجع الملف.
    sim_index = ROOT / "ds/sim/index.html"
    original = sim_index.read_text(encoding="utf-8")
    injected_url = f"{DEPLOY_PREFIX}prove-broken-حقاً.css"
    try:
        sim_index.write_text(original + f'\n<link rel="prove" href="{injected_url}">\n',
                             encoding="utf-8")
        bad = broken_links(sim_index)
        if injected_url not in bad:
            failures.append("prove-5: رابط مكسور حقيقي بالبادئة نفسها لم يُفشِل الفحص — الفحص أُضعف!")
    finally:
        sim_index.write_text(original, encoding="utf-8")
    # 6) سلامة جذر نشر المحاكاة: الحالة الحالية نظيفة، وكلٌّ من «ملف
    #    يذكره index.html غير موجود» و«نسخة قديمة بجانب الجديدة» يُفشِل
    #    الفحص فعلاً (لا إضعاف).
    if sim_dist_integrity():
        failures.append(f"prove-6: ds/sim/dist الحالي فيه كسر: {sim_dist_integrity()}")
    stale_probe = SIM_DIST / "assets" / "index-PROVESTALE.css"
    try:
        stale_probe.write_text("/* probe */", encoding="utf-8")
        bad = sim_dist_integrity()
        if not any("index-PROVESTALE.css" in f for f in bad):
            failures.append("prove-6: نسخة قديمة مزروعة في assets لم يُفشِل الفحص — الفحص أُضعف!")
    finally:
        stale_probe.unlink(missing_ok=True)
    index_probe = SIM_DIST / "index.html"
    index_original = index_probe.read_text(encoding="utf-8")
    try:
        index_probe.write_text(
            index_original + f'\n<link rel="prove" href="{DEPLOY_PREFIX}assets/index-PROVEMISS.css">\n',
            encoding="utf-8")
        bad = sim_dist_integrity()
        if not any("index-PROVEMISS.css" in f for f in bad):
            failures.append("prove-6: ملف يذكره index.html غير موجود لم يُفشِل الفحص — الفحص أُضعف!")
    finally:
        index_probe.write_text(index_original, encoding="utf-8")
    for f in failures:
        print(f"FAIL {f}")
    print(f"link-check --prove: {len(failures)} فشل" if failures else
          "link-check --prove: كل الإثباتات سليمة (البادئة تُحَل، والمكسور بالبادئة نفسها يفشل، وسلامة dist قائمة)")
    return 1 if failures else 0


def main():
    if "--prove" in sys.argv:
        return prove()
    files = subprocess.check_output(
        ["git", "ls-files", "*.md", "*.html"], cwd=ROOT, text=True).splitlines()
    failed = 0
    for name in files:
        path = ROOT / name
        if not path.is_file():
            continue
        bad = broken_links(path)
        if bad:
            failed += 1
            print(f"FAIL {name}: {sorted(set(bad))}")
    for f in sim_dist_integrity():
        failed += 1
        print(f"FAIL {f}")
    print(f"link-check: {len(files)} files, {failed} with broken links")
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
