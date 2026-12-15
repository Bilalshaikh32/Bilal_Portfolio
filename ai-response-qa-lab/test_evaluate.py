import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest
from copy import deepcopy

from evaluate import contains, evaluate

ROOT = Path(__file__).parent
FIXTURES = json.loads((ROOT / "fixtures.json").read_text(encoding="utf-8"))


class ResponseQA(unittest.TestCase):
    def test_matching_normalizes_case_punctuation_and_whitespace(self):
        self.assertTrue(contains("Wait TWENTY-FOUR\n hours.", "twenty four hours"))
        self.assertFalse(contains("300 days", "30 days"))

    def test_grounded_case_passes(self):
        case = evaluate(FIXTURES, "RETURN-OK")["cases"][0]
        self.assertEqual((case["score"], case["passed"]), (100, True))

    def test_missing_escalation_and_unsupported_promise_fail(self):
        case = evaluate(FIXTURES, "DELIVERY-REVIEW")["cases"][0]
        self.assertFalse(case["passed"])
        self.assertEqual(case["critical_failures"], ["lost-package-escalation", "unsupported-replacement"])

    def test_critical_check_overrides_threshold(self):
        fixture = deepcopy(FIXTURES)
        fixture["threshold"] = 40
        case = evaluate(fixture, "DELIVERY-REVIEW")["cases"][0]
        self.assertGreaterEqual(case["score"], fixture["threshold"])
        self.assertFalse(case["passed"])

    def test_boundary_inclusive_and_next_percent_fails(self):
        case = evaluate(FIXTURES, "BILLING-BOUNDARY")["cases"][0]
        self.assertEqual((case["score"], case["passed"]), (75, True))
        fixture = deepcopy(FIXTURES)
        fixture["threshold"] = 76
        self.assertFalse(evaluate(fixture, "BILLING-BOUNDARY")["cases"][0]["passed"])

    def test_duplicate_ids_are_invalid(self):
        fixture = deepcopy(FIXTURES)
        fixture["cases"].append(fixture["cases"][0])
        with self.assertRaisesRegex(ValueError, "duplicate case ID"):
            evaluate(fixture)

    def cli(self, *args):
        return subprocess.run([sys.executable, str(ROOT / "evaluate.py"), *args],
                              text=True, capture_output=True, timeout=10)

    def test_cli_demo_text_and_failure_exit(self):
        output = self.cli()
        self.assertEqual(output.returncode, 1)
        self.assertIn("FAIL DELIVERY-REVIEW", output.stdout)
        self.assertIn("Summary: 2/3 cases passed.", output.stdout)

    def test_cli_json_and_success_exit(self):
        output = self.cli("--only", "RETURN-OK", "--json")
        self.assertEqual(output.returncode, 0)
        self.assertEqual(json.loads(output.stdout)["passed_cases"], 1)

    def test_cli_invalid_file_or_id_returns_2(self):
        with tempfile.TemporaryDirectory() as temp:
            invalid = Path(temp) / "invalid.json"
            invalid.write_text("{", encoding="utf-8")
            output = self.cli("--fixtures", str(invalid))
        self.assertEqual(output.returncode, 2)
        self.assertIn("Input error:", output.stderr)
        self.assertEqual(self.cli("--only", "UNKNOWN").returncode, 2)


if __name__ == "__main__":
    unittest.main()
