"""Score canned support responses using deterministic phrase checks."""

import argparse
import json
from pathlib import Path
import re
import sys


def tokens(value):
    return re.findall(r"\w+", value.casefold())


def contains(text, phrase):
    haystack, needle = tokens(text), tokens(phrase)
    return any(haystack[i:i + len(needle)] == needle for i in range(len(haystack) - len(needle) + 1))


def require(condition, message):
    if not condition:
        raise ValueError(message)


def validate(data):
    require(isinstance(data, dict), "root must be an object")
    require(type(data.get("version")) is int and data["version"] == 1, "expected fixture version 1")
    threshold = data.get("threshold")
    require(type(threshold) is int and 1 <= threshold <= 100, "threshold must be an integer in 1..100")
    cases = data.get("cases")
    require(isinstance(cases, list) and cases, "cases must be a non-empty list")
    seen_ids = set()
    for index, case in enumerate(cases, 1):
        require(isinstance(case, dict), f"case {index} must be an object")
        for key in ("id", "scenario", "policy", "response"):
            require(isinstance(case.get(key), str) and case[key].strip(), f"case {index} needs a non-empty {key}")
        case_id = case["id"]
        require(case_id not in seen_ids, f"duplicate case ID: {case_id}")
        seen_ids.add(case_id)
        rules = case.get("rules")
        require(isinstance(rules, list) and rules, f"{case_id} needs at least one rule")
        seen_rules = set()
        for rule in rules:
            require(isinstance(rule, dict), f"{case_id}: rule must be an object")
            for key in ("id", "phrase", "evidence"):
                require(isinstance(rule.get(key), str) and rule[key].strip(), f"{case_id}: rule needs {key}")
            rule_id = rule["id"]
            require(bool(tokens(rule["phrase"])), f"{case_id}/{rule_id}: phrase must contain a word")
            require(rule.get("mode") in ("required", "forbidden"), f"{case_id}/{rule_id}: incorrect mode")
            require(type(rule.get("critical")) is bool, f"{case_id}/{rule_id}: critical must be a boolean")
            require(rule_id not in seen_rules, f"{case_id}: duplicate rule ID {rule_id}")
            seen_rules.add(rule_id)


def evaluate(data, selected=None):
    validate(data)
    threshold = data["threshold"]
    cases = []
    for case in data["cases"]:
        if selected and case["id"] != selected:
            continue
        evaluated = []
        for rule in case["rules"]:
            matched = contains(case["response"], rule["phrase"])
            passed = matched == (rule["mode"] == "required")
            evaluated.append({**rule, "matched": matched, "passed": passed})
        passed_rules = sum(rule["passed"] for rule in evaluated)
        critical_failures = [rule["id"] for rule in evaluated if rule["critical"] and not rule["passed"]]
        total_rules = len(evaluated)
        passed = passed_rules * 100 >= threshold * total_rules and not critical_failures
        cases.append({**case, "rules": evaluated, "passed_rules": passed_rules, "total_rules": total_rules,
                      "score": round(100 * passed_rules / total_rules, 2),
                      "critical_failures": critical_failures, "passed": passed})
    require(bool(cases), f"unknown case ID: {selected}")
    return {"threshold": threshold, "cases": cases, "passed_cases": sum(case["passed"] for case in cases),
            "total_cases": len(cases)}


def human(report):
    lines = [f"Target: {report['threshold']}% with no critical failures"]
    for case in report["cases"]:
        outcome = "PASS" if case["passed"] else "FAIL"
        lines += ["", f"{outcome} {case['id']} | {case['score']:g}% ({case['passed_rules']}/{case['total_rules']})",
                  f"  Scenario: {case['scenario']}", f"  Policy: {case['policy']}", f"  Response: {case['response']}"]
        for rule in case["rules"]:
            outcome = "pass" if rule["passed"] else "fail"
            critical = " [critical]" if rule["critical"] else ""
            observation = "found" if rule["matched"] else "not found"
            lines.append(f"  {outcome:4} {rule['id']}{critical}: {rule['mode']} phrase {rule['phrase']!r} {observation}.")
            lines.append(f"       Evidence: {rule['evidence']}")
    lines += ["", f"Summary: {report['passed_cases']}/{report['total_cases']} cases passed.",
              "Scope: canned fixtures and explicit phrase checks only; not semantic accuracy."]
    return "\n".join(lines)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--fixtures", type=Path, default=Path(__file__).with_name("fixtures.json"))
    parser.add_argument("--only", metavar="CASE_ID", help="evaluate just one case")
    parser.add_argument("--json", action="store_true", help="emit the case-level report as JSON")
    args = parser.parse_args()
    try:
        report = evaluate(json.loads(args.fixtures.read_text(encoding="utf-8")), args.only)
    except (OSError, ValueError) as error:
        print(f"Input error: {error}", file=sys.stderr)
        return 2
    print(json.dumps(report, indent=2, ensure_ascii=False) if args.json else human(report))
    return 0 if report["passed_cases"] == report["total_cases"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
