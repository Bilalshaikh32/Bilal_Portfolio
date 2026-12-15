# Relay Inbox — Browser QA Lab

A local support-ticket inbox for practicing browser QA. Four fictional tickets let a reviewer test search and filters, keyboard navigation, status changes, empty results, and recovery from a simulated failure. No account, real ticket data, backend, analytics, or external service.

## Run the inbox

From this folder, run `python -m http.server 8000 --bind 127.0.0.1`, then open [http://127.0.0.1:8000](http://127.0.0.1:8000). Use an unused port if 8000 is taken. Changes are in memory and reset on reload. **Simulate load error** is a visible test control, not a real network outage.

## Run the browser regression

```sh
python -m pip install playwright==1.62.0
python -m playwright install chromium
python tests/regression.py
```

The test launches its own temporary loopback server. If using an existing compatible Chromium installation, set `LAB_CHROMIUM_PATH` to its executable. The app itself has no dependencies beyond a browser and static file server.

Read the [QA matrix and reproduction steps](QA.md) or inspect the [browser test](tests/regression.py). AI assisted with implementation and QA; results are from actual local runs, not claims of human manual testing or production validation.
