#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""a1-run-measure-on-dir.py — تشغيل بوابة ds-measure على ملف خارجي مع
بارامتر view=catalog (بوابة ‎--target الملفية لا تضيف البارامتر)."""
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, "/home/z/my-project/tools/ds-gates")
from common import LocalServer  # noqa: E402

page_dir = Path(sys.argv[1])
view = sys.argv[2] if len(sys.argv) > 2 else "catalog"
server = LocalServer(page_dir)
base = server.start()
url = f"{base}/page.html?view={view}&tools=1"
print("URL:", url, flush=True)
rc = subprocess.run(
    ["uv", "run", "python", "/home/z/my-project/tools/ds-gates/ds-measure.py", "--target", url],
    cwd="/home/z/my-project",
).returncode
server.stop()
raise SystemExit(rc)
