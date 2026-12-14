#!/usr/bin/env python3
"""Driver: serve ds/sim/dist on :5077 in-process, then run touch_audit.

The sandbox recycles processes between commands, so the HTTP server must
live inside the same process as the audit (same trick as ds/sim's own
gate walkers). Writes a JSON audit next to the log.
"""
import os
import sys

SIM = "/home/z/my-project/micro-ui-design-system/ds/sim"
sys.path.insert(0, os.path.join(SIM, "tools"))

import sim_server

srv = sim_server.serve(os.path.join(SIM, "dist"), 5077)
print("serving", sim_server.SIM_URL, flush=True)

sys.argv = ["touch_audit.py"] + sys.argv[1:]
import touch_audit
try:
    touch_audit.main()
finally:
    srv.shutdown()
