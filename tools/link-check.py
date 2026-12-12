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
    for f in failures:
        print(f"FAIL {f}")
    print(f"link-check --prove: {len(failures)} فشل" if failures else
          "link-check --prove: كل الإثباتات سليمة (البادئة تُحَل، والمكسور بالبادئة نفسها يفشل)")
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
    print(f"link-check: {len(files)} files, {failed} with broken links")
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
