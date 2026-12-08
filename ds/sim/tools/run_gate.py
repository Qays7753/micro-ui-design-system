#!/usr/bin/env python3
"""run_gate.py — يشغّل بوابة من بوابات الفحص على خادم dist مضمّن (كي
تنجو الجلسة من إعادة تدوير الساندبوكس بين الأوامر).
Usage: uv run python ds/sim/tools/run_gate.py <tool> <engine> [args...]
مثال: uv run python ds/sim/tools/run_gate.py touch_audit chromium --only owner
"""
import os
import runpy
import sys

TOOLS = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, TOOLS)
import sim_server  # noqa: E402

DIST = os.path.join(os.path.dirname(TOOLS), "dist")
tool = sys.argv[1]
engine = sys.argv[2]
if engine == "webkit":
    # مسار التراجع الموثق في tools/README.md — الأدوات تقرأه بنفسها،
    # لكن تفعيله هنا أيضًا يضمن الإطلاق قبل أي فحص للمكيفات.
    from touch_audit import apply_webkit_env
    apply_webkit_env()
os.environ.setdefault("PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS", "1")
sim_server.serve(DIST, 5077)
sys.argv = [tool] + sys.argv[2:]
runpy.run_path(os.path.join(TOOLS, f"{tool}.py"), run_name="__main__")
