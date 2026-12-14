#!/usr/bin/env bash
# tools/sandbox-setup.sh — تجهيز بيئة الساندبوكس كاملة بأمر واحد (كل الوكلاء).
#
# المشكلة (قبل الوسم 15/12/2026): كل وكيل يخسر نصف ساعة إلى ساعة بعد كل
# تدوير للبيئة — npm ci في ثلاثة مواضع، وuv sync، وChromium بنسخة
# Playwright المثبتة، وWebKit بالطريقة المقيدة (apt-get download وdpkg -x
# ووصلات SONAME وmesa EGL) — وكل وكيل كتب نسخة لنفسه. هذا السكربت هو
# النسخة الرسمية الواحدة.
#
# الاستعمال من جذر المستودع:
#   bash tools/sandbox-setup.sh
#
# الخصائص:
#   - idempotent: يتخطى ما هو جاهز، ويمكن تشغيله مرتين بلا ضرر.
#   - يكشف نسخة Playwright من .venv (pyproject) ويثبّت Chromium وWebKit
#     المطابقين لها — لا نسخة مكتوبة هنا.
#   - تجهيز WebKit المقيد كاملاً كما في tools/README.md (وصلات SONAME
#     وmesa EGL وDRI) — بلا sudo.
#   - التخزين خارج المستودع وخارج /tmp: المتصفحات في
#     ~/.cache/ms-playwright (المعتاد) وعمل الحزم في ~/.cache/micro-ui-sandbox-setup.
#   - فحص دخان في النهاية يفتح المحركين عبر browser_session من
#     tools/ds-gates/common.py ويطبع سطرًا واحدًا:
#       SETUP OK: chromium <نسخة> webkit <نسخة> node <نسخة>
#     أو سبب الفشل بالضبط.
#   - بلا sudo، وبلا أسرار، وبلا شبكة غير سجلات الحزم المسموحة
#     (npm، وPyPI، وCDN ‏Playwright، وdeb.debian.org).
#
# الطريقة اليدوية الكاملة تبقى موثقة في tools/README.md — هذا السكربت
# يؤتمتها لا يستبدلها.
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$REPO_ROOT"

CACHE_HOME="${XDG_CACHE_HOME:-$HOME/.cache}"
PW_BROWSERS="${PLAYWRIGHT_BROWSERS_PATH:-$CACHE_HOME/ms-playwright}"
WORK="$CACHE_HOME/micro-ui-sandbox-setup"
mkdir -p "$WORK"

log() { printf '\n== %s\n' "$*"; }
die() { printf 'SETUP FAILED: %s\n' "$*" >&2; exit 1; }

# ──────────────────────────────────────────────────────────────────────────
# 1) uv sync — بيئة .venv بالحزم المثبتة في pyproject.toml (Playwright منها)
# ──────────────────────────────────────────────────────────────────────────
log "uv sync"
uv sync || die "uv sync فشل (شبكة سجلات PyPI؟)"

PW_VERSION="$(uv run playwright --version 2>/dev/null | awk '{print $2}')"
[ -n "$PW_VERSION" ] || die "تعذّرت قراءة نسخة Playwright من .venv بعد uv sync"
echo "Playwright المكتشف من .venv: $PW_VERSION"

# ──────────────────────────────────────────────────────────────────────────
# 2) المتصفحات المطابقة لنسخة .venv — Playwright نفسه يتخطى الجاهز منها
# ──────────────────────────────────────────────────────────────────────────
# في بيئة مقيدة سبق تجهيز WebKit فيها: تخطّى فحص مكيفات المضيف (ldconfig
# لا يرى مكتبات داخل حزمة المتصفح — tools/README.md)؛ الإطلاق الفعلي في
# فحص الدخان آخر السكربت هو الحكم. على جهاز عادي بلا مجلدات التراجع لا
# يُضبط شيء (نفس منطق apply_webkit_env في common.py).
WK_PREV_SYS="$(ls -d "$PW_BROWSERS"/webkit-*/minibrowser-wpe/sys 2>/dev/null | sort -V | tail -1 || true)"
if [ -n "$WK_PREV_SYS" ] && [ -e "$WK_PREV_SYS/egl_vendor/50_mesa.json" ] \
   && [ -z "${PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS:-}" ]; then
  export PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1
fi
log "playwright install chromium webkit (النسخة $PW_VERSION)"
uv run playwright install chromium webkit \
  || die "playwright install فشل (CDN Playwright؟)"

# ──────────────────────────────────────────────────────────────────────────
# 3) WebKit المقيد (tools/README.md «بيئة مقيدة») — بلا sudo
# ──────────────────────────────────────────────────────────────────────────
# الحزم الحرفية من tools/README.md (ساندبوكس Debian):
WK_PKGS="libgtk-4-1 libgraphene-1.0-0 libgstreamer-gl1.0-0 libgstreamer-plugins-base1.0-0
libgstreamer-plugins-bad1.0-0 libsoup-3.0-0 libmanette-0.2-0 libenchant-2-2
libsecret-1-0 libegl1 libegl-mesa0 libgles2 libgl1 libgl1-mesa-dri libglx-mesa0
libgudev-1.0-0 libhidapi-hidraw0 libevdev2 libnice10 libxkbcommon-x11-0 libxcb-xkb1
libgupnp-1.6-0 libgssdp-1.6-0 libgupnp-igd-1.6-0 libx264-164"

WK_INSTALL="$(ls -d "$PW_BROWSERS"/webkit-* 2>/dev/null | sort -V | tail -1 || true)"
[ -n "$WK_INSTALL" ] || die "لا يوجد تثبيت WebKit داخل $PW_BROWSERS رغم playwright install"
WK_HOME="$WK_INSTALL/minibrowser-wpe"
SYS_LIB="$WK_HOME/sys/lib"

# libbacktrace.so.0 علامة على محتوى الحزمة نفسها: تثبيت WebKit يحمل
# minibrowser-wpe/sys/lib وفيه مكتباته الخاصة (libbacktrace بينها — لا
# تأتي من أي حزمة deb في القائمة، وMiniBrowser يحتاجها). إن فُقدت فقد
# فُقد جزء من الحزمة نفسها لا من إضافاتنا، ونسخ الـdebs لا يعيده —
# الحل إعادة تنزيل الحزمة (الـ--force يعيد مستخرج الويبكِت كاملًا فلا
# يبقى من إضافاتنا شيء، وتُعاد بعده في الخطوة التالية).
if [ ! -e "$SYS_LIB/libbacktrace.so.0" ]; then
  log "حزمة WebKit ناقصة (sys/lib بلا libbacktrace) — إعادة تنزيلها"
  uv run playwright install --force webkit \
    || die "playwright install --force webkit فشل (CDN Playwright؟)"
  [ -e "$SYS_LIB/libbacktrace.so.0" ] \
    || die "حزمة WebKit حتى بعد إعادة التنزيل بلا sys/lib/libbacktrace.so.0"
fi

if [ -e "$WK_HOME/sys/egl_vendor/50_mesa.json" ] \
   && ls "$SYS_LIB"/libgtk-4.so.1* >/dev/null 2>&1 \
   && ls "$SYS_LIB"/dri/*_dri.so >/dev/null 2>&1; then
  echo "WebKit المقيد جاهز مسبقًا ($WK_INSTALL) — تخطٍ"
else
  log "تجهيز WebKit المقيد: apt-get download + dpkg -x → $WK_INSTALL"
  DEBS_DIR="$WORK/webkit-debs"
  mkdir -p "$DEBS_DIR"
  cd "$DEBS_DIR"
  # shellcheck disable=SC2086  (أسماء الحزم كلمة كلمة)
  apt-get download $WK_PKGS \
    || die "apt-get download فشل (deb.debian.org؟ قوائم apt قديمة؟)"
  rm -rf extract
  mkdir extract
  for deb in *.deb; do
    dpkg -x "$deb" extract/ || die "dpkg -x فشل على $deb"
  done
  mkdir -p "$SYS_LIB" "$WK_HOME/sys/egl_vendor" "$SYS_LIB/dri"
  # المكتبات ووصلات SONAME معًا كما تأتي في الحزم (الوصلات نسبية فتنحل
  # داخل sys/lib) — cp -a يحفظ الوصلة وصلةً.
  find extract/usr/lib -name '*.so*' | while IFS= read -r f; do
    base="$(basename "$f")"
    [ -e "$SYS_LIB/$base" ] || cp -a "$f" "$SYS_LIB/$base"
  done
  # mesa: تاجر EGL ومشغّلات DRI البرمجية.
  find extract -name 50_mesa.json -exec cp '{}' "$WK_HOME/sys/egl_vendor/" ';'
  find extract -name '*_dri.so' -exec cp '{}' "$SYS_LIB/dri/" ';'
  # أسماء مفتاحية يجب أن تنحل بالاسم القصير (وصلة SONAME موجودة وهدفها حاضر).
  for l in libgtk-4.so.1 libgraphene-1.0.so.0 libGLESv2.so.2 libEGL.so.1 \
           libgstcodecparsers-1.0.so.0; do
    [ -e "$SYS_LIB/$l" ] || die "المكتبة $l لا تنحل داخل sys/lib بعد النسخ"
  done
  [ -e "$WK_HOME/sys/egl_vendor/50_mesa.json" ] || die "50_mesa.json مفقود"
  ls "$SYS_LIB"/dri/*_dri.so >/dev/null 2>&1 || die "لا مشغّلات DRI في sys/lib/dri"
  echo "WebKit المقيد اكتمل: $(ls "$SYS_LIB" | wc -l) مدخلًا في sys/lib"
  cd "$REPO_ROOT"
fi

# ──────────────────────────────────────────────────────────────────────────
# 4) npm ci في المواضع الثلاثة — بطابع (stamp) داخل node_modules يخطئ
#    ما طابق قفل الحزمة، فالإعادة الثانية ثوانٍ
# ──────────────────────────────────────────────────────────────────────────
NODE_V="$(node --version)"
npm_ci_if_needed() {
  local dir="$1" stamp lock_hash
  dir="$REPO_ROOT/$dir"
  stamp="$dir/node_modules/.micro-sandbox-setup"
  lock_hash="$(sha256sum "$dir/package-lock.json" | awk '{print $1}')"
  if [ -f "$stamp" ] && [ -d "$dir/node_modules" ] \
     && [ "$(cat "$stamp")" = "$lock_hash $NODE_V" ]; then
    echo "node_modules جاهز في ${dir#"$REPO_ROOT"/} — تخطٍ"
    return 0
  fi
  log "npm ci في ${dir#"$REPO_ROOT"/}"
  (cd "$dir" && npm ci --no-audit --no-fund) \
    || die "npm ci فشل في ${dir#"$REPO_ROOT"/} (سجل npm؟)"
  printf '%s %s\n' "$lock_hash" "$NODE_V" > "$stamp"
}
npm_ci_if_needed "."
npm_ci_if_needed "ds"
npm_ci_if_needed "ds/sim"

# ──────────────────────────────────────────────────────────────────────────
# 5) فحص الدخان — المحركان عبر browser_session من common.py، وسطر واحد
# ──────────────────────────────────────────────────────────────────────────
log "فحص الدخان: فتح المحركين عبر browser_session"
cd "$REPO_ROOT"
uv run python - <<'PY'
import subprocess
import sys
from pathlib import Path

repo = Path.cwd()
sys.path.insert(0, str(repo / "tools" / "ds-gates"))
from common import browser_session  # noqa: E402

node = subprocess.run(["node", "--version"], capture_output=True, text=True).stdout.strip()
versions = {}
try:
    for engine in ("chromium", "webkit"):
        with browser_session(engine) as session:
            page = session.page(viewport={"width": 360, "height": 780})
            page.goto("about:blank")
            versions[engine] = session._browser.version
            page.close()
except Exception as exc:
    print(f"SETUP FAILED: {engine}: {type(exc).__name__}: {exc}")
    sys.exit(1)
print(f"SETUP OK: chromium {versions['chromium']} webkit {versions['webkit']} node {node}")
PY
