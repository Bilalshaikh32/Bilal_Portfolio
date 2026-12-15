# AI Response QA Lab
**Policy checks for fictional support responses**

This AI-assisted portfolio exercise takes canned support replies and tests them against short, fictional business policies. It scores explicit rules, explains each result, and blocks a pass when a critical rule fails. No live model, customer data, account, network access or API key is involved.

## Run it

From this directory, with Python 3.10+ and no packages to install:

```sh
python -m unittest -v
python evaluate.py
python evaluate.py --only RETURN-OK --json
python evaluate.py --json > results.json
```

Windows: use `py -3` if `python` is not your launcher. The full demo intentionally includes a failing response. Exit **0** means all selected cases passed, **1** means at least one case failed the rubric, and **2** means input or arguments were invalid. JSON is still emitted on exit 1. Use `--fixtures path/to/file.json` for a custom fixture file.

## Demo results

| Case | What the reviewer checks | Observed |
| --- | --- | --- |
| RETURN-OK | 30-day window, unopened item, receipt, no guaranteed refund | Pass: 100% |
| DELIVERY-REVIEW | A missing parcel must be escalated, and the reply must not guarantee a replacement | **Intentional fail: 50%**, including two critical failures |
| BILLING-BOUNDARY | Three substantive billing checks pass; a non-critical evidence suggestion is missing | Pass: exactly 75% (would fail at 76%) |

**Verified on Python 3.12.16:** 9/9 automated tests passed. The demo reported 2/3 cases passing. Tests exercised the actual text and JSON CLI entrypoint and all three exit codes.

## How the rubric works

- [The fixture](fixtures.json) contains the policy, canned response and the evaluator's rule evidence. Each rule specifies its required or forbidden phrase and whether failure is critical.
- The evaluator tokenizes text, ignores punctuation and casing, and checks consecutive whole words. The score is the percentage of rules that passed, with no rounding before the decision.
- Each case must meet the threshold and have no critical failures. A non-critical check can represent a useful optional detail rather than a mandatory policy requirement. Terminal and JSON output expose the matched phrase, observed outcome and policy rationale for review.

## Limits

This is a deterministic QA exercise, not a groundedness benchmark. It can miss synonyms, negation, and unsupported facts not listed in the fixture. A required phrase can appear in an inaccurate response. A pass therefore means only that the declared rules passed; a reviewer still checks the response in context.
