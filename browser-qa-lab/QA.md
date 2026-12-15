# Relay Inbox QA report

## Verified result

The full Playwright workflow passed on December 15, 2026 in local Chromium 143.0.7499.0 at 1440×900 and 390×844. `node --check app.js` also passed. The runner monitored uncaught browser errors and attempted outbound requests: neither occurred. The two widths were desktop-browser viewports, not physical-device tests.

## A real issue found while building

**Observed:** On the first run the test could search invoices, then timed out looking for the exact label “Status.” The label wrapped the entire select and its option text. This was found during implementation, not seeded for the exercise.  
**Reproduce on the original markup:** Wrap the select and its options in the same label, then run the browser test. The exact Status label lookup fails before the dropdown can be operated.  
**Change:** Gave Status and Priority explicit HTML labels linked to their controls by ID. On the corrected markup the exact lookups and both complete browser workflows passed. This verifies programmatic label lookup in this browser; no screen-reader test was run.

## Regression matrix

| Scenario | Steps and expected outcome | Desktop | Mobile width |
| --- | --- | --- | --- |
| Initial inbox | Open the page. Four tickets, three open, and no horizontal overflow. | Pass | Pass |
| Combined filters | Search `  INVOICE  ` (two results); choose Open and Urgent (only RL-104). | Pass | Pass |
| Keyboard details | Focus RL-104, press Enter, verify Close has initial focus. Tab to Mark resolved; Escape restores focus to the ticket. | Pass | Pass |
| Error and retry | With filters set, simulate error. Error announcement appears and Retry has focus. Press Enter; filters and matching ticket return. | Pass | Pass |
| Resolve and recover | Resolve RL-104. Active filters yield no matches, focus returns to Search, resolved total rises to two. Reset restores every ticket. | Pass | Pass |
| Reopen and reload | Reopen the same ticket; focus returns to its row. Reload restores the starting fixture. | Pass | Pass |

## Commands and boundaries

```sh
node --check app.js
LAB_CHROMIUM_PATH=/tmp/chromium python tests/regression.py
```

The path above was the executable in the verification environment; standard setup is in [README.md](README.md). The browser test starts a temporary server, rejects outbound requests, and closes both viewports. Firefox, Safari, physical touch devices, screen readers, production load and complete accessibility conformance were not tested. No real ticket system is represented. AI assisted with the implementation and test creation.
