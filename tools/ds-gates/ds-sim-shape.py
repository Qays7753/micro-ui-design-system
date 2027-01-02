#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""ds-sim-shape — لا شكل جديد في المحاكي ولا في المعرض (ONE-COPY، القاعدة 1).

«كل شكل مكانه المكتبة ds/src وحدها». هذه البوابة تسجّل كل شكل مرسوم في
ds/sim/src وds/lab/src في قائمة (sim-shape-baseline.txt) وترفض أي زيادة عليها:

  CSS   كل إعلان لخاصية شكل (اللون والخلفية والحدود والخط والحشوة والعرض
        والارتفاع والحركة والانتقال والشفافية والظل والفلتر) وكل خاصية
        مخصصة (--*)، وكل قاعدة منتقيها فيه صنف مكتبة (.mds-)، وكل @theme و@apply
  TS    كل نمط مضمّن بخاصية من هذه القائمة: كائن style= ، والكائن المحفوظ في
        ثابت ويُستعمل في style= ، وstyle.setProperty وstyle.cssText وstyle.x =
  TSX   كل عنصر <svg> و<path> و<circle> و<rect> و<line> و<polyline> و<polygon>
  TSX   كل صنف Tailwind في className (ومنه القيم المعقوفة مثل w-[120px]).
        الأصناف التي تبدأ بـmds- أو sim- أو kit- أو lab- أو ds- أو r6- أو
        first- أو ask- ليست Tailwind.

القائمة: سطر لكل عنصر، مفروزة: «file | at-rule | selector or element | property | value».
العنصر نفسه مرتين في ملف واحد يأخذ #2 ثم #3. لا أرقام أسطر فيها.
القيمة الفارغة تُكتب (empty) كي لا ينتهي السطر بمسافة.
- عنصر ليس في القائمة → FAIL، ولو لم يتغيّر المجموع. القيمة المتغيّرة عنصر جديد.
- ملف جديد فيه عنصر → FAIL. عنصر اختفى → FAIL حتى يُشغَّل --prune.
- --prune يحذف فقط أسطر عناصرها لم تعد موجودة. لا خيار يضيف.
- --init يكتب القائمة مرة واحدة، ويرفض إن كانت موجودة أو كانت في commit
  الأساس (merge-base مع origin/main).
- --trusted <مجلد>: تُقرأ منه القائمة وقائمة الاستثناء (في CI تُؤخذ من
  merge-base مع origin/main لا من الـcommit). قائمة الـcommit يجب أن تكون جزءاً
  منها، وقائمة استثنائه لا تزيد عليها.

الاستعمال:
  python tools/ds-gates/ds-sim-shape.py              # الفحص
  python tools/ds-gates/ds-sim-shape.py --init       # أول قائمة، مرة واحدة
  python tools/ds-gates/ds-sim-shape.py --prune      # حذف ما اختفى فقط
  python tools/ds-gates/ds-sim-shape.py --prove      # الشواهد: 8 سيئة تُرفض وسليمة تنجح
  python tools/ds-gates/ds-sim-shape.py --target <مجلد> [--trusted <مجلد>]
"""
import argparse
import bisect
import json
import os
import re
import subprocess
import sys
import time
from collections import Counter
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1] if HERE.name == "ds-gates" else Path.cwd()
BASELINE_NAME = "sim-shape-baseline.txt"
EXEMPT_NAME = "sim-shape-exempt.txt"
SCRIPT_NAME = "ds-sim-shape.py"
BASELINE_PATH = "tools/ds-gates/" + BASELINE_NAME
EXEMPT_PATH = "tools/ds-gates/" + EXEMPT_NAME
SCOPE = ("ds/sim/src", "ds/lab/src")
# أدوات المحاكي نفسها (P38): مستثناة بالاسم تماماً (sim-shape-exempt.txt).
DEFAULT_EXEMPT = (
    "ds/sim/src/shell/SimPanel.tsx",
    "ds/sim/src/shell/SimBar.tsx",
    "ds/sim/src/shell/TasksSheet.tsx",
    "ds/sim/src/shell/WhatsNewSheet.tsx",
    "ds/sim/src/shell/RoleScreen.tsx",
    "ds/sim/src/shell/VersionBadge.tsx",
    "ds/sim/src/screens/start/StartShow.tsx",
    "ds/sim/src/screens/start/StartShow.css",
    "ds/sim/src/motion/lab/MotionLab.tsx",
    "ds/sim/src/tasks/tasks.ts",
)

# --------------------------------------------------------------------------
# ما يُسجَّل
# --------------------------------------------------------------------------
PROP_EXACT = frozenset("""color fill stroke box-shadow text-shadow filter backdrop-filter
opacity line-height letter-spacing width height inline-size block-size min-width max-width
min-height max-height min-inline-size max-inline-size min-block-size max-block-size""".split())
PROP_PREFIX = ("background", "border", "outline", "font", "text-decoration", "padding",
               "animation", "transition")


def is_listed(prop):
    """خاصية شكل من القائمة، أو خاصية مخصصة --*."""
    prop = prop.strip().lower()
    if not prop:
        return False
    if prop.startswith("--"):
        return True
    return prop in PROP_EXACT or any(prop.startswith(p) for p in PROP_PREFIX)


def camel_to_kebab(name):
    """backgroundColor → background-color، وWebkitX → -webkit-x."""
    out = []
    for i, ch in enumerate(name):
        if ch.isupper():
            prev_lower = i > 0 and (name[i - 1].islower() or name[i - 1].isdigit())
            next_lower = i + 1 < len(name) and name[i + 1].islower()
            if i == 0 or prev_lower or next_lower:
                out.append("-")
            out.append(ch.lower())
        else:
            out.append(ch)
    return "".join(out)


SVG_TAGS = frozenset(("svg", "path", "circle", "rect", "line", "polyline", "polygon"))
NOT_TAILWIND = ("mds-", "sim-", "kit-", "lab-", "ds-", "r6-", "first-", "ask-")
TW_EXACT = frozenset("""block inline-block inline inline-flex flex inline-flex grid inline-grid table
inline-table table-caption table-cell table-column table-column-group table-footer-group
table-header-group table-row table-row-group flow-root contents list-item hidden
static fixed absolute relative sticky
underline overline line-through no-underline uppercase lowercase capitalize normal-case
truncate text-ellipsis text-clip italic not-italic
isolate isolation-auto invisible visible collapse sr-only not-sr-only container
filter blur brightness contrast drop-shadow grayscale invert saturate sepia
transform transition shadow border rounded ring outline resize
antialiased subpixel-antialiased grow shrink""".split())
TW_ROOTS = frozenset("""inset inset-x inset-y top right bottom left start end z
flex grid gap gap-x gap-y space-x space-y justify items content self place order col row
float clear w h size min-w min-h max-w max-h basis aspect
p px py pt pr pb pl ps pe m mx my mt mr mb ml ms me
text font leading tracking whitespace break indent decoration line-clamp hyphens wrap
bg border rounded ring shadow outline divide opacity mix-blend
blur brightness contrast drop-shadow grayscale hue-rotate invert saturate sepia backdrop
transition duration ease delay animate scale rotate translate skew transform origin
perspective perspective-origin cursor select appearance caret accent pointer-events
align vertical-align list overflow overscroll object touch will-change field-sizing
mask prose scheme color-scheme text-shadow inset-shadow inset-ring
from via to through stroke fill columns""".split())
TW_VARIANT = re.compile(r"^!?([a-z0-9][a-z0-9-]*|\[[^\]\[]*\])(-[a-z0-9-]+|-\[[^\]\[]*\])*$")


def is_tailwind(tok):
    """صنف Tailwind؟ ما يبدأ ببادئة المشروع ليس Tailwind."""
    if not tok or tok.startswith(NOT_TAILWIND):
        return False
    if re.search(r"[$`(){}\"';,<>=&|]", tok):
        return False
    core = tok[1:] if tok.startswith("!") else tok[:-1] if tok.endswith("!") else tok
    if not core:
        return False
    # التقسيم على «:» خارج المعقوفات: hover: ، md: ، supports-[display:grid]:
    parts, buf, depth = [], [], 0
    for ch in core:
        if ch == "[":
            depth += 1
        elif ch == "]":
            depth -= 1
        if ch == ":" and depth == 0:
            parts.append("".join(buf))
            buf = []
        else:
            buf.append(ch)
    parts.append("".join(buf))
    if any(not TW_VARIANT.match(v) for v in parts[:-1]):
        return False
    core = parts[-1]
    if core.startswith("[") and core.endswith("]"):
        return True
    if core in TW_EXACT:
        return True
    return "-" in core and not core.endswith("-") and core.split("-", 1)[0] in TW_ROOTS


# --------------------------------------------------------------------------
# قارئ CSS: كتلة داخل كتلة، والسلاسل والأقواس تُقفز
# --------------------------------------------------------------------------
def strip_css_comments(text):
    out, i, n = [], 0, len(text)
    while i < n:
        j = text.find("/*", i)
        if j < 0:
            out.append(text[i:])
            break
        out.append(text[i:j])
        k = text.find("*/", j + 2)
        k = n if k < 0 else k + 2
        out.append(" " + "\n" * text.count("\n", j, k))
        i = k
    return "".join(out)


def skip_css_string(text, i):
    """text[i] هو «"» أو «'»: يرجع الفهرس بعد نهاية السلسلة."""
    q = text[i]
    i += 1
    n = len(text)
    while i < n:
        c = text[i]
        if c == "\\":
            i += 2
            continue
        if c == q or (q != '"' and c == "\n"):    # سلسلة غير مغلقة تنتهي بالسطر
            return i + 1
        i += 1
    return i


def ws(s):
    return re.sub(r"\s+", " ", s).strip()


def css_entries(text):
    """[(line, at, selector, property, value)] لكل ما يُسجَّل في ملف CSS."""
    code = strip_css_comments(text)
    out = []
    stack = []            # ('at', prelude) أو ('rule', selector)
    i, n, line = 0, len(code), 1

    def context():
        ats = [p for kind, p in stack if kind == "at"]
        rules = [p for kind, p in stack if kind == "rule"]
        return " / ".join(ats), (rules[-1] if rules else "")

    def statement(chunk, chunk_line):
        s = ws(chunk)
        if not s:
            return
        if s.startswith("@"):
            if s.startswith("@apply"):
                at, sel = context()
                out.append((chunk_line, at, sel, "@apply", ws(s[6:]) or "@apply"))
            return
        if ":" not in s:
            return
        name, value = s.split(":", 1)
        if is_listed(name):
            at, sel = context()
            out.append((chunk_line, at, sel, ws(name).lower(), ws(value)))

    while i < n:
        if code[i] == "\n":
            line += 1
            i += 1
            continue
        if code[i] in "\"'":
            i = skip_css_string(code, i)
            continue
        j, depth, chunk_line = i, 0, line
        while j < n:
            ch = code[j]
            if ch in "\"'":
                j = skip_css_string(code, j)
                continue
            if ch == "(":
                depth += 1
            elif ch == ")":
                depth -= 1
            elif depth <= 0 and ch in ";{}":
                break
            j += 1
        chunk = code[i:j]
        line += code.count("\n", i, j)
        if j >= n:
            statement(chunk, chunk_line)
            break
        if code[j] == ";":
            statement(chunk, chunk_line)
        elif code[j] == "{":
            prelude = ws(chunk)
            if prelude.startswith("@"):
                stack.append(("at", prelude))
                if prelude.split() and prelude.split()[0] == "@theme":
                    out.append((chunk_line, " / ".join(p for k, p in stack), "", "@theme", "@theme"))
            else:
                stack.append(("rule", prelude))
                if ".mds-" in prelude:
                    out.append((chunk_line, " / ".join(p for k, p in stack if k == "at"), prelude, "@rule", prelude))
        else:
            statement(chunk, chunk_line)
            if stack:
                stack.pop()
        i = j + 1
    return out


# --------------------------------------------------------------------------
# قارئ TS/TSX: يعرف JSX فلا يخفي نصُّه ولا تعليقُه عنصراً
# --------------------------------------------------------------------------
REGEX_PRECEDERS = frozenset("(,=:[!&|?{};+-*/%<>^~")
REGEX_KEYWORDS = frozenset("return typeof instanceof in of new delete void await yield case do else throw".split())
NAME_RE = re.compile(r"[A-Za-z_$][\w$]*")
ATTR_RE = re.compile(r"[A-Za-z_$][\w$:.\-]*")
TYPE_RESERVED = frozenset("extends implements keyof infer is readonly in out".split())
KEYWORD_LITERALS = frozenset("undefined null true false as const satisfies React CSSProperties".split())
DECL_RE = re.compile(r"\b(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*(?::\s*([^=;]*?))??=\s*")


def line_index(src):
    starts = [0] + [m.end() for m in re.finditer("\n", src)]
    return starts


def line_of(starts, idx):
    return bisect.bisect_right(starts, idx)


def skip_js_string(src, i):
    """src[i] هو «'» أو «"» أو «`»: يرجع الفهرس بعد نهاية السلسلة (القالب مع ${} المتداخلة)."""
    q = src[i]
    i += 1
    n = len(src)
    while i < n:
        c = src[i]
        if c == "\\":
            i += 2
            continue
        if c == q:
            return i + 1
        if q == "`" and c == "$" and src.startswith("${", i):
            i = match_brace(src, i + 1)
            continue
        i += 1
    return i


def match_brace(src, i):
    """src[i] هو «{»: يرجع الفهرس بعد «}» المطابقة (السلاسل والتعليقات تُقفز)."""
    depth, n = 0, len(src)
    while i < n:
        c = src[i]
        if c == "/" and src.startswith("//", i):
            i = src.find("\n", i)
            i = n if i < 0 else i
            continue
        if c == "/" and src.startswith("/*", i):
            j = src.find("*/", i + 2)
            i = n if j < 0 else j + 2
            continue
        if c in "\"'`":
            i = skip_js_string(src, i)
            continue
        if c == "{":
            depth += 1
        elif c == "}":
            depth -= 1
            if depth == 0:
                return i + 1
        i += 1
    return n


def skip_regex(src, i):
    i += 1
    n, in_class = len(src), False
    while i < n:
        c = src[i]
        if c == "\\":
            i += 2
            continue
        if c == "\n":
            return i
        if c == "[":
            in_class = True
        elif c == "]":
            in_class = False
        elif c == "/" and not in_class:
            i += 1
            while i < n and src[i].isalpha():
                i += 1
            return i
        i += 1
    return i


def skip_ws_comments(src, j):
    """يقفز المسافات وتعليقات /* */ (تُكتب بين خصائص JSX)."""
    n = len(src)
    while j < n:
        if src[j].isspace():
            j += 1
        elif src.startswith("/*", j):
            k = src.find("*/", j + 2)
            j = n if k < 0 else k + 2
        else:
            break
    return j


def blank_comments(src, out, start, end):
    """يبيّض التعليقات في نطاق (السلاسل تبقى)."""
    j = start
    while j < end:
        c = src[j]
        if c in "\"'`":
            j = skip_js_string(src, j)
            continue
        if src.startswith("/*", j):
            k = src.find("*/", j + 2)
            k = end if k < 0 else k + 2
            for q in range(j, min(k, end)):
                if out[q] != "\n":
                    out[q] = " "
            j = k
            continue
        j += 1


def parse_tag(src, i):
    """src[i] هو «<»: يحلّل وسم JSX. يرجع dict أو None إن لم يكن وسماً."""
    n = len(src)
    j = i + 1
    closing = src.startswith("</", i)
    if closing:
        j += 1
    if j < n and src[j] == ">":
        return {"name": "", "start": i, "end": j + 1, "attrs": {}, "closing": closing, "self": True}
    m = NAME_RE.match(src, j)
    if not m:
        return None
    name = m.group(0)
    j = m.end()
    attrs = {}
    while j < n:
        j = skip_ws_comments(src, j)
        if j >= n:
            return None
        if src[j] == ">":
            return {"name": name, "start": i, "end": j + 1, "attrs": attrs, "closing": closing, "self": closing}
        if src.startswith("/>", j):
            return {"name": name, "start": i, "end": j + 2, "attrs": attrs, "closing": closing, "self": True}
        if src[j] == "{":
            j = match_brace(src, j)
            continue
        if closing:
            return None
        am = ATTR_RE.match(src, j)
        if not am:
            return None
        attr = am.group(0)
        if attr in TYPE_RESERVED:
            return None
        j = skip_ws_comments(src, am.end())
        if j < n and src[j] == "=":
            j = skip_ws_comments(src, j + 1)
            if j >= n:
                return None
            if src[j] in "\"'":
                end = skip_js_string(src, j)
                attrs[attr] = ("str", src[j + 1:end - 1], j, end)
                j = end
            elif src[j] == "{":
                end = match_brace(src, j)
                attrs[attr] = ("expr", None, j + 1, end - 1)
                j = end
            else:
                return None
        else:
            attrs[attr] = ("bool", "", j, j)
    return None


def tokenize_js(src, is_tsx):
    """يرجع (النص والتعليقات بيضاء، الوسوم). الوسم: name وattrs وstart وend (نهاية وسم الفتح).

    تعبيرات الخصائص (caption={<span …>}) تُقرأ كأنها كود مستقل، فلا يفلت وسم داخلها."""
    n = len(src)
    out = list(src)
    tags = []

    def prev_significant(pos):
        k = pos - 1
        while k >= 0 and out[k].isspace():
            k -= 1
        return k

    def regex_allowed(pos):
        k = prev_significant(pos)
        if k < 0 or out[k] in REGEX_PRECEDERS:
            return True
        m = NAME_RE.search(src, max(0, k - 12), k + 1)
        return bool(m and m.group(0) in REGEX_KEYWORDS and m.end() == k + 1)

    def run(lo, hi, stack):
        """يمشي على [lo, hi) — stack: ('jsx', name) داخل أبناء وسم، أو ('brace',) داخل {…}."""
        i = lo
        while i < hi:
            c = src[i]
            in_jsx = bool(stack) and stack[-1][0] == "jsx"
            if in_jsx and c != "<" and c != "{":
                i += 1          # نص JSX: لا سلاسل ولا تعليقات فيه
                continue
            if c == "/" and src.startswith("//", i):
                j = src.find("\n", i)
                j = min(n if j < 0 else j, hi)
                out[i:j] = [" "] * (j - i)
                i = j
                continue
            if c == "/" and src.startswith("/*", i):
                j = src.find("*/", i + 2)
                j = min(n if j < 0 else j + 2, hi)
                for k in range(i, j):
                    if out[k] != "\n":
                        out[k] = " "
                i = j
                continue
            if c in "\"'`":
                i = skip_js_string(src, i)
                continue
            if c == "/":
                i = skip_regex(src, i) if regex_allowed(i) else i + 1
                continue
            if c == "{":
                stack.append(("brace",))
                i += 1
                continue
            if c == "}":
                if stack and stack[-1][0] == "brace":
                    stack.pop()
                i += 1
                continue
            if is_tsx and c == "<":
                k = prev_significant(i)
                candidate = k < 0 or out[k] in REGEX_PRECEDERS or out[k] in ">})"
                if not candidate and k >= 0 and (out[k].isalnum() or out[k] in "_$"):
                    m = NAME_RE.search(src, max(0, k - 12), k + 1)
                    candidate = bool(m and m.group(0) in REGEX_KEYWORDS and m.end() == k + 1)
                tag = parse_tag(src, i) if (candidate or in_jsx) else None
                if tag is None or tag["end"] > hi:
                    i += 1
                    continue
                # نوع لا وسم: <Foo> بلا خصائص يتبعه «(» أو «,» أو «;» أو «=>»
                if not tag["closing"] and not tag["attrs"] and not tag["self"]:
                    if re.match(r"\s*(\(|\)|,|;|=>|\?\.|\.|extends\b)", src[tag["end"]:]):
                        i = tag["end"]
                        continue
                tags.append(tag)
                blank_comments(src, out, tag["start"], tag["end"])
                i = tag["end"]
                if tag["closing"]:
                    for idx in range(len(stack) - 1, -1, -1):
                        if stack[idx][0] == "jsx":
                            del stack[idx:]
                            break
                elif not tag["self"]:
                    stack.append(("jsx", tag["name"]))
                for kind, _val, s, e in tag["attrs"].values():
                    if kind == "expr":
                        run(s, e, [])
                continue
            i += 1

    run(0, n, [])
    return "".join(out), tags


# --------------------------------------------------------------------------
# كائنات style
# --------------------------------------------------------------------------
def split_top(text, sep):
    """مواضع sep في العمق صفر (الأقواس والسلاسل تُقفز)."""
    positions, depth, i, n = [], 0, 0, len(text)
    while i < n:
        c = text[i]
        if c in "\"'`":
            i = skip_js_string(text, i)
            continue
        if c in "([{":
            depth += 1
        elif c in ")]}":
            depth -= 1
        elif depth == 0 and c == sep:
            positions.append(i)
        i += 1
    return positions


def object_literals(expr):
    """كائنات أعلى مستوى في تعبير (لا كائن داخل آخر)، ونص ما خارجها."""
    spans, i, n = [], 0, len(expr)
    while i < n:
        c = expr[i]
        if c in "\"'`":
            i = skip_js_string(expr, i)
            continue
        if c == "{":
            end = match_brace(expr, i)
            spans.append((i, end))
            i = end
            continue
        i += 1
    outside, last = [], 0
    for s, e in spans:
        outside.append(expr[last:s])
        last = e
    outside.append(expr[last:])
    return spans, " ".join(outside)


def parse_object(body):
    """خصائص أعلى مستوى لكائن (بلا { و}): [(key, value, بداية القطعة)]، وأسماء ما بعد ...spread."""
    props, spreads, i, n = [], [], 0, len(body)
    while i < n:
        while i < n and body[i] in ", \t\r\n":
            i += 1
        if i >= n:
            break
        j, depth = i, 0
        while j < n:
            c = body[j]
            if c in "\"'`":
                j = skip_js_string(body, j)
                continue
            if c in "([{":
                depth += 1
            elif c in ")]}":
                depth -= 1
            elif depth == 0 and c == ",":
                break
            j += 1
        s = ws(body[i:j])
        if s.startswith("..."):
            spreads.append(ws(s[3:]))
        elif ":" in s:
            key, value = s.split(":", 1)
            props.append((ws(key), ws(value), i))
        elif s and NAME_RE.fullmatch(s):
            props.append((s, s, i))          # خاصية مختصرة: {color}
        i = j + 1
    return props, spreads


def object_prop_span(masked, obj_start, obj_end, prop):
    """موضع كائن قيمة خاصية name داخل كائن (const styles = { header: {…} }})."""
    body = masked[obj_start + 1:obj_end - 1]
    props, _ = parse_object(body)
    for key, value, off in props:
        if key not in (prop, "'" + prop + "'", '"' + prop + '"'):
            continue
        piece = body[off:]
        colon = split_top(piece, ":")
        if not colon:
            return None
        rest = piece[colon[0] + 1:]
        lead = len(rest) - len(rest.lstrip())
        if rest.lstrip().startswith("{"):
            s = obj_start + 1 + off + colon[0] + 1 + lead
            return s, match_brace(masked, s)
    return None


def norm_key(key):
    """'background-color' أو backgroundColor أو '--x' → اسم CSS."""
    if len(key) >= 2 and key[0] == key[-1] and key[0] in "\"'":
        return key[1:-1]
    return camel_to_kebab(key)


def norm_value(value):
    """سلسلة وحيدة بلا علاماتها، وإلا النص كما هو بمسافات موحّدة."""
    if len(value) >= 2 and value[0] == value[-1] and value[0] in "\"'":
        return value[1:-1]
    if len(value) >= 2 and value[0] == value[-1] == "`" and "${" not in value:
        return value[1:-1]
    return value


def constant_inits(masked):
    """NAME → (بداية قيمة التعريف، نهايتها) لكل const/let/var في الملف."""
    inits = {}
    for m in DECL_RE.finditer(masked):
        name, start = m.group(1), m.end()
        if start >= len(masked) or masked[start] == "=":
            continue
        if masked[start] == "{":
            end = match_brace(masked, start)
        else:
            j, depth = start, 0
            limit = min(len(masked), start + 4000)
            while j < limit:
                c = masked[j]
                if c in "\"'`":
                    j = skip_js_string(masked, j)
                    continue
                if c in "([{":
                    depth += 1
                elif c in ")]}":
                    depth -= 1
                elif depth == 0 and (c == ";" or (c == "\n" and j > start)):
                    break
                j += 1
            end = j
        inits[name] = (start, end)
    return inits


def objects_in_span(masked, start, end):
    """كائنات أعلى مستوى داخل نطاق (قيمة تعريف فيها شرط: cond ? {…} : {…})."""
    return [(start + s, start + e) for s, e in object_literals(masked[start:end])[0]]


def wraps(expr, open_ch, close_ch):
    """هل يحيط زوج الأقواس بالتعبير كله؟"""
    if len(expr) < 2 or expr[0] != open_ch or expr[-1] != close_ch:
        return False
    depth, i, n = 0, 0, len(expr)
    while i < n:
        c = expr[i]
        if c in "\"'`":
            i = skip_js_string(expr, i)
            continue
        if c == open_ch:
            depth += 1
        elif c == close_ch:
            depth -= 1
            if depth == 0:
                return i == n - 1
        i += 1
    return False


def style_objects(expr_raw, off, masked, inits, seen=()):
    """كائنات النمط في تعبير style= : مواضع مطلقة [(بداية، نهاية)]، وما لم يُحل.

    off: موضع أول حرف من expr_raw داخل masked."""
    expr = expr_raw.strip()
    off += len(expr_raw) - len(expr)
    if not expr:
        return [], []
    if wraps(expr, "(", ")"):
        return style_objects(expr[1:-1], off + 1, masked, inits, seen)
    # شرط: a ? b : c — يُقسَّم عند «?» الأول في العمق صفر (لا «??» ولا «?.»)
    qs = [p for p in split_top(expr, "?") if not expr.startswith("?", p + 1) and (p == 0 or expr[p - 1] != "?")]
    if qs:
        q = qs[0]
        colons = split_top(expr[q + 1:], ":")
        if colons:
            c = q + 1 + colons[0]
            objs, unresolved = [], []
            for part, p_off in ((expr[q + 1:c], off + q + 1), (expr[c + 1:], off + c + 1)):
                o, u = style_objects(part, p_off, masked, inits, seen)
                objs += o
                unresolved += u
            return objs, unresolved
    if wraps(expr, "[", "]"):
        objs, unresolved, last = [], [], 1
        for p in split_top(expr, ",") + [len(expr) - 1]:
            o, u = style_objects(expr[last:p], off + last, masked, inits, seen)
            objs += o
            unresolved += u
            last = p + 1
        return objs, unresolved
    spans, outside = object_literals(expr)
    if spans:
        words = [w for w in NAME_RE.findall(outside) if w not in KEYWORD_LITERALS]
        return [(off + s, off + e) for s, e in spans], ([ws(expr)] if words else [])
    m = NAME_RE.fullmatch(expr)
    if m:
        if expr in inits and expr not in seen:
            return objects_in_span(masked, *inits[expr]), []
        return [], [] if expr in KEYWORD_LITERALS else [ws(expr)]
    m = re.fullmatch(r"([A-Za-z_$][\w$]*)\.([A-Za-z_$][\w$]*)", expr)
    if m and m.group(1) in inits and m.group(1) not in seen:
        s, e = inits[m.group(1)]
        for os_, oe in objects_in_span(masked, s, e):
            span = object_prop_span(masked, os_, oe, m.group(2))
            if span:
                return [span], []
    return [], [ws(expr)]


def string_literals(text):
    """كل سلسلة حرفية في تعبير (لأصناف className)."""
    out, i, n = [], 0, len(text)
    while i < n:
        c = text[i]
        if c in "\"'`":
            end = skip_js_string(text, i)
            out.append(text[i + 1:end - 1])
            i = end
            continue
        i += 1
    return out


def call_args(masked, paren):
    """وسائط استدعاء «(» عند paren: قائمة نصوص."""
    n, depth, i = len(masked), 0, paren
    while i < n:
        c = masked[i]
        if c in "\"'`":
            i = skip_js_string(masked, i)
            continue
        if c in "([{":
            depth += 1
        elif c in ")]}":
            depth -= 1
            if depth == 0:
                break
        i += 1
    inner = masked[paren + 1:i]
    out, last = [], 0
    for p in split_top(inner, ","):
        out.append(inner[last:p])
        last = p + 1
    out.append(inner[last:])
    return out


def scan_ts(text, rel, is_tsx, starts):
    """عناصر ملف TS/TSX: [(line, '', element, property, value)]."""
    masked, tags = tokenize_js(text, is_tsx)
    out = []
    inits = constant_inits(masked)

    def add_object(tag_name, s, e, ln):
        props, spreads = parse_object(masked[s + 1:e - 1])
        for key, value, _ in props:
            name = norm_key(key)
            if is_listed(name):
                out.append((ln, "", tag_name, name, norm_value(value)))
        for sp in spreads:
            if NAME_RE.fullmatch(sp) and sp in inits:
                for ss, se in objects_in_span(masked, *inits[sp]):
                    for key, value, _ in parse_object(masked[ss + 1:se - 1]):
                        name = norm_key(key)
                        if is_listed(name):
                            out.append((line_of(starts, ss), "", tag_name, name, norm_value(value)))

    if is_tsx:
        for tag in tags:
            if tag["name"] in SVG_TAGS and not tag["closing"]:
                out.append((line_of(starts, tag["start"]), "", tag["name"], "jsx", ws(masked[tag["start"]:tag["end"]])))
            style = tag["attrs"].get("style")
            if style and style[0] == "expr":
                objs, unresolved = style_objects(masked[style[2]:style[3]], style[2], masked, inits)
                for s, e in objs:
                    add_object(tag["name"], s, e, line_of(starts, s))
                for u in unresolved:
                    out.append((line_of(starts, style[2]), "", tag["name"], "style", u))
            cn = tag["attrs"].get("className")
            if cn:
                texts = [cn[1]] if cn[0] == "str" else string_literals(masked[cn[2]:cn[3]])
                for t in texts:
                    for tok in t.split():
                        if is_tailwind(tok):
                            out.append((line_of(starts, cn[2]), "", "className", "class", tok))
        # رسم SVG مركّب في سلسلة (صورة بديلة): «<rect …>» داخل نص لا وسم
        known = {t["start"] for t in tags}
        for m in re.finditer(r"<(svg|path|circle|rect|line|polyline|polygon)\b[^<>]*>", masked):
            if m.start() not in known:
                out.append((line_of(starts, m.start()), "", m.group(1), "string", ws(m.group(0))))
    else:
        # كائن مقيَّد بـCSSProperties: بعد as، أو في تعريف نوعه CSSProperties
        for m in re.finditer(r"\}\s*\)?\s*as\s+(?:React\.)?CSSProperties\b", masked):
            close, depth, k = m.start(), 0, m.start()
            while k >= 0:
                if masked[k] == "}":
                    depth += 1
                elif masked[k] == "{":
                    depth -= 1
                    if depth == 0:
                        break
                k -= 1
            if k >= 0:
                add_object("CSSProperties", k, close + 1, line_of(starts, k))
        for m in DECL_RE.finditer(masked):
            if m.group(2) and "CSSProperties" in m.group(2) and m.group(1) in inits:
                for s, e in objects_in_span(masked, *inits[m.group(1)]):
                    add_object("const " + m.group(1), s, e, line_of(starts, s))
    # style.setProperty(name, value)
    for m in re.finditer(r"\.setProperty\(", masked):
        args = call_args(masked, m.end() - 1)
        if len(args) >= 2:
            out.append((line_of(starts, m.start()), "", "style.setProperty", ws(args[0]), norm_value(ws(args[1]))))
    # style.x = value  و  style['--x'] = value
    for m in re.finditer(r"\b([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\s*(?:\.([A-Za-z_$][\w$]*)|\[\s*([\"'])([^\"']+)\3\s*\])\s*=(?!=)", masked):
        path, dot, key = m.group(1), m.group(2), m.group(4)
        if path.rsplit(".", 1)[-1].lower() != "style" and not (key and key.startswith("--")):
            continue
        name = norm_key(dot or key)
        if is_listed(name):
            rest = masked[m.end():]
            if rest[:1] == "{":
                v_text = rest[:match_brace(rest, 0)]
            else:
                j, depth = 0, 0      # القيمة حتى «;» في العمق صفر (قد تمتد أسطراً)
                while j < len(rest) and j < 500:
                    ch = rest[j]
                    if ch in "\"'`":
                        j = skip_js_string(rest, j)
                        continue
                    if ch in "([{":
                        depth += 1
                    elif ch in ")]}":
                        depth -= 1
                    elif depth == 0 and ch == ";":
                        break
                    j += 1
                v_text = rest[:j]
            out.append((line_of(starts, m.start()), "", "style.prop", name, norm_value(ws(v_text))))
    # style.cssText = "color: red; width: 1px"
    for m in re.finditer(r"\.cssText\s*=\s*", masked):
        j = m.end()
        if j < len(masked) and masked[j] in "\"'`":
            end = skip_js_string(masked, j)
            for decl in masked[j + 1:end - 1].split(";"):
                if ":" in decl:
                    name, value = decl.split(":", 1)
                    if is_listed(name):
                        out.append((line_of(starts, m.start()), "", "cssText", ws(name).lower(), ws(value)))
    out.sort(key=lambda e: e[0])      # بترتيب المصدر: ترقيم التكرار #2 #3 ثابت
    return out


# --------------------------------------------------------------------------
# المسح والقائمة
# --------------------------------------------------------------------------
def esc(field):
    return field.replace("\\", "\\\\").replace("|", "\\|")


def scan(target, exempt):
    """{ملف: [(line, at, selector/element, property, value)]} وعدد الملفات."""
    entries, files = {}, 0
    for scope in SCOPE:
        base = Path(target) / scope
        if not base.is_dir():
            continue
        for path in sorted(base.rglob("*")):
            if path.suffix not in (".css", ".ts", ".tsx") or path.name.endswith((".test.ts", ".test.tsx")):
                continue
            rel = path.relative_to(target).as_posix()
            if rel in exempt:
                continue
            files += 1
            text = path.read_text(encoding="utf-8")
            if path.suffix == ".css":
                items = css_entries(text)
            else:
                items = scan_ts(text, rel, path.suffix == ".tsx", line_index(text))
            if items:
                entries[rel] = items
    return entries, files


def entry_lines(entries):
    """{سطر القائمة: (ملف، سطر المصدر)} مع #2 و#3 للتكرار، مفروزة.

    القيمة الفارغة تُكتب (empty) كي لا ينتهي السطر بمسافة (git diff --check)."""
    lines, seen = {}, Counter()
    for rel in sorted(entries):
        for ln, at, sel, prop, value in entries[rel]:
            key = " | ".join(esc(f) for f in (rel, at, sel, prop, value or "(empty)"))
            seen[key] += 1
            text = key if seen[key] == 1 else f"{key} #{seen[key]}"
            lines[text] = (rel, ln)
    return lines


def read_lines(path):
    if not path.is_file():
        return None
    return [ln.rstrip("\n") for ln in path.read_text(encoding="utf-8").splitlines(keepends=True) if ln.strip()]


def load_exempt(path):
    lines = read_lines(path)
    if lines is None:
        return None
    return tuple(ws(ln.split("#", 1)[0]) for ln in lines if ws(ln.split("#", 1)[0]))


def base_commit(target):
    """merge-base مع origin/main (أو main) — أساس مقارنة الـcommit."""
    for ref in ("origin/main", "main"):
        r = subprocess.run(["git", "-C", str(target), "rev-parse", "--verify", "-q", ref], capture_output=True, text=True)
        if r.returncode != 0:
            continue
        r = subprocess.run(["git", "-C", str(target), "merge-base", "HEAD", ref], capture_output=True, text=True)
        if r.returncode == 0 and r.stdout.strip():
            return r.stdout.strip(), ref
    return None, None


def is_new_file(target, rel):
    """ملف جديد فعلًا في مستودع git: غير متتبَّع. مجلد بلا git (الشواهد): يقارن بقائمة القاعدة فقط."""
    if not (Path(target) / ".git").exists():
        return True
    r = subprocess.run(["git", "-C", str(target), "ls-files", "--error-unmatch", "--", rel],
                       capture_output=True, text=True)
    return r.returncode != 0


def git_has_file(target, commit, path):
    r = subprocess.run(["git", "-C", str(target), "cat-file", "-e", f"{commit}:{path}"], capture_output=True, text=True)
    return r.returncode == 0


def main():
    parser = argparse.ArgumentParser(description="ds-sim-shape gate: no new shape in ds/sim/src or ds/lab/src")
    parser.add_argument("--target", help="مجلد الشجرة المفحوصة (الافتراضي: جذر المستودع)")
    parser.add_argument("--trusted", help="مجلد فيه القائمة وقائمة الاستثناء الموثوقة (CI: من merge-base)")
    parser.add_argument("--fixtures", help="مجلد الشواهد لـ--prove")
    parser.add_argument("--init", action="store_true", help="اكتب أول قائمة (مرة واحدة)")
    parser.add_argument("--prune", action="store_true", help="احذف من القائمة ما لم يعد موجوداً فقط")
    parser.add_argument("--prove", action="store_true", help="الشواهد: 8 سيئة تُرفض وسليمة تنجح")
    args = parser.parse_args()
    if args.prove:
        return prove(args)

    t0 = time.time()
    target = Path(args.target).resolve() if args.target else ROOT
    trusted = Path(args.trusted).resolve() if args.trusted else None
    baseline_path = target / BASELINE_PATH
    # 1) مصدر الحقيقة: الموثوق (merge-base) أو ملفات الشجرة نفسها
    if trusted:
        base_lines = read_lines(trusted / BASELINE_NAME)
        exempt = load_exempt(trusted / EXEMPT_NAME)
        if base_lines is None or exempt is None:
            print(f"FAIL ds-sim-shape/trusted | {trusted} must hold {BASELINE_NAME} and {EXEMPT_NAME}")
            print("total: 0 ok, 1 failed")
            return 1
    else:
        exempt = load_exempt(target / EXEMPT_PATH)
        if exempt is None:
            print(f"FAIL ds-sim-shape/exempt | missing {EXEMPT_PATH} — the simulator tools are exempt by exact name there")
            print("total: 0 ok, 1 failed")
            return 1
        base_lines = read_lines(baseline_path)

    entries, files = scan(target, exempt)
    cur = entry_lines(entries)
    if args.init:
        return do_init(target, baseline_path, cur)
    if args.prune:
        return do_prune(baseline_path, base_lines, cur)
    if base_lines is None:
        print(f"FAIL ds-sim-shape/baseline | missing {BASELINE_PATH} — run --init once (it refuses when the base commit already has one)")
        print("total: 0 ok, 1 failed")
        return 1

    failures = []            # (kind, file, line, entry)
    if trusted:
        # قائمة الـcommit جزء من الموثوقة، واستثناؤه لا يزيد عليها
        commit_lines = set(read_lines(baseline_path) or ())
        commit_exempt = load_exempt(target / EXEMPT_PATH) or ()
        if not (target / BASELINE_PATH).is_file():
            failures.append(("baseline", BASELINE_PATH, 0, "the commit has no baseline of its own"))
        failures += [("baseline", BASELINE_PATH, 0, ln) for ln in sorted(commit_lines - set(base_lines))]
        failures += [("exempt", EXEMPT_PATH, 0, p) for p in sorted(set(commit_exempt) - set(exempt))]
        if len(commit_exempt) > len(exempt):
            failures.append(("exempt", EXEMPT_PATH, 0, f"exempt list longer than the merge-base one ({len(commit_exempt)} > {len(exempt)})"))
    base_set = set(base_lines)
    new = sorted(ln for ln in cur if ln not in base_set)
    gone = sorted(ln for ln in base_lines if ln not in cur)
    files_in_base = {cur_rel(ln) for ln in base_lines}
    candidates = sorted({cur[ln][0] for ln in new if cur[ln][0] not in files_in_base})
    for rel in [r for r in candidates if is_new_file(target, r)]:
        failures.append(("new-file", rel, 0, f"new file with {sum(1 for ln in new if cur[ln][0] == rel)} entries"))
    failures += [("new", cur[ln][0], cur[ln][1], ln) for ln in new]
    failures += [("gone", cur_rel(ln), 0, ln) for ln in gone]

    print(f"PASS ds-sim-shape/scan | {files} files scanned in {time.time() - t0:.1f}s, {len(exempt)} files exempt by name")
    totals(cur, base_lines)
    for kind, rel, ln, text in failures:
        where = f"{rel}:{ln}" if ln else rel
        print(f"FAIL ds-sim-shape/{kind} | {where} | {text}")
    print(f"total: {1 if not failures else 0} ok, {len(failures)} failed")
    return 1 if failures else 0


def cur_rel(line):
    """اسم الملف من سطر القائمة (قبل أول « | » غير المهرّب)."""
    return re.split(r"(?<!\\) \| ", line, 1)[0].replace("\\|", "|").replace("\\\\", "\\")


def totals(cur, base_lines):
    for scope in SCOPE:
        n = sum(1 for ln in cur if ln.startswith(scope + "/"))
        b = sum(1 for ln in base_lines if ln.startswith(scope + "/"))
        print(f"total {scope}: {n} entries (baseline {b})")


def do_init(target, baseline_path, cur):
    """أول قائمة، مرة واحدة: ترفض إن وُجدت هنا أو في commit الأساس."""
    if baseline_path.is_file():
        print(f"FAIL ds-sim-shape/init | {baseline_path} already exists — the baseline is made once; --prune only removes")
        print("total: 0 ok, 1 failed")
        return 1
    commit, ref = base_commit(target)
    if target == ROOT and commit is None:
        print("FAIL ds-sim-shape/init | cannot find the base commit (git merge-base HEAD origin/main) — refusing")
        print("total: 0 ok, 1 failed")
        return 1
    if commit and git_has_file(target, commit, BASELINE_PATH):
        print(f"FAIL ds-sim-shape/init | the base commit {commit[:10]} ({ref}) already has {BASELINE_PATH} — refusing")
        print("total: 0 ok, 1 failed")
        return 1
    baseline_path.parent.mkdir(parents=True, exist_ok=True)
    baseline_path.write_text("\n".join(sorted(cur)) + "\n", encoding="utf-8")
    print(f"PASS ds-sim-shape/init | wrote {len(cur)} lines to {baseline_path}")
    print("total: 1 ok, 0 failed")
    return 0


def do_prune(baseline_path, base_lines, cur):
    """يحذف فقط أسطر عناصرها لم تعد موجودة. لا يضيف شيئاً."""
    gone = [ln for ln in base_lines if ln not in cur]
    kept = [ln for ln in base_lines if ln in cur]
    if gone:
        baseline_path.write_text("\n".join(kept) + "\n", encoding="utf-8")
    print(f"PASS ds-sim-shape/prune | removed {len(gone)} lines whose entries no longer exist; {len(kept)} kept; nothing added"
          + (f" ({len([ln for ln in cur if ln not in set(base_lines)])} new entries still fail the check)" if any(ln not in set(base_lines) for ln in cur) else ""))
    print("total: 1 ok, 0 failed")
    return 0


def prove(args):
    base = Path(args.fixtures).resolve() if args.fixtures else HERE / "fixtures" / "ds-sim-shape"
    kinds = [("bad", 1), ("clean", 0)]
    exp_file = base / "expectations.json"
    if exp_file.is_file():
        for kind, expected in json.loads(exp_file.read_text(encoding="utf-8")).items():
            kinds.append((kind, int(expected)))
    checks = []
    for kind, expected in kinds:
        fixture = base / kind
        if not fixture.is_dir():
            checks.append((kind, False, f"fixture missing: {fixture}"))
            continue
        cmd = [sys.executable, str(Path(__file__).resolve()), "--target", str(fixture)]
        proc = subprocess.run(cmd, capture_output=True, text=True, timeout=300)
        ok = proc.returncode == expected
        out = (proc.stdout or "").strip().splitlines()
        first_fail = next((ln for ln in out if ln.startswith("FAIL ")), "")
        detail = f"{kind} -> exit {proc.returncode} (expected {expected})"
        if first_fail:
            detail += "; " + first_fail[:160]
        if proc.returncode not in (0, 1):
            detail += "; stderr: " + (proc.stderr or "").strip()[:200]
        ok = ok and (expected == 0 or bool(first_fail))
        checks.append((kind, ok, detail))
    n_fail = sum(1 for _, ok, _ in checks if not ok)
    for kind, ok, detail in checks:
        print(("PASS " if ok else "FAIL ") + f"ds-sim-shape/prove/{kind} | {detail}")
    print(f"total: {len(checks) - n_fail} ok, {n_fail} failed")
    print(("PROVEN" if not n_fail else "UNPROVEN") + " ds-sim-shape — 8 bad fixtures rejected, the clean one passes")
    return 1 if n_fail else 0


if __name__ == "__main__":
    raise SystemExit(main())
