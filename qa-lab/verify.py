"""Run the local HTTP/SQLite QA checks or inspect a Postman run's database."""
import argparse
from contextlib import closing
import http.client
import json
from pathlib import Path
import sqlite3
import tempfile
from threading import Thread
import unittest

from server import make_server

QUERY = Path(__file__).with_name("assertions.sql").read_text(encoding="utf-8")


def read_checks(database, inquiry_id):
    with closing(sqlite3.connect(Path(database).resolve().as_uri() + "?mode=ro", uri=True)) as db:
        return db.execute(QUERY, {"id": inquiry_id}).fetchone()


class InquiryQA(unittest.TestCase):
    def setUp(self):
        self.scratch = tempfile.TemporaryDirectory()
        self.addCleanup(self.scratch.cleanup)
        self.db = Path(self.scratch.name) / "fixture.sqlite3"
        self.server = make_server(self.db, 0)
        self.addCleanup(self.server.server_close)
        worker = Thread(target=self.server.serve_forever, daemon=True)
        worker.start()
        self.addCleanup(worker.join, 3)
        self.addCleanup(self.server.shutdown)

    def post(self, payload, *, raw=False, content_type="application/json", path="/inquiries"):
        with closing(http.client.HTTPConnection("127.0.0.1", self.server.server_port, timeout=3)) as client:
            client.request("POST", path, payload if raw else json.dumps(payload), {"Content-Type": content_type})
            response = client.getresponse()
            self.assertEqual(response.getheader("Content-Type"), "application/json")
            return response.status, json.loads(response.read())

    def assert_empty_database(self):
        with closing(sqlite3.connect(self.db)) as db:
            self.assertEqual(db.execute("SELECT COUNT(*) FROM inquiries").fetchone()[0], 0)

    def test_create_then_replay_then_conflict_keeps_one_original_row(self):
        fixture = {"id": "qa-1", "topic": "Synthetic website inquiry"}
        self.assertEqual(self.post(fixture), (201, {"id": "qa-1", "result": "created"}))
        self.assertEqual(self.post(fixture), (200, {"id": "qa-1", "result": "replayed"}))
        self.assertEqual(self.post({**fixture, "topic": "Changed"}), (409, {"error": "id_conflict"}))
        self.assertEqual(read_checks(self.db, "qa-1"), (1, 1, 0))

    def test_missing_required_field_creates_no_row(self):
        self.assertEqual(self.post({"id": "qa-1-invalid"}), (422, {"error": "invalid_inquiry"}))
        self.assert_empty_database()

    def test_wrong_field_type_creates_no_row(self):
        self.assertEqual(self.post({"id": 21, "topic": "Test"}), (422, {"error": "invalid_inquiry"}))
        self.assert_empty_database()

    def test_malformed_json_creates_no_row(self):
        self.assertEqual(self.post("{", raw=True), (400, {"error": "invalid_body"}))
        self.assert_empty_database()

    def test_wrong_media_type_creates_no_row(self):
        self.assertEqual(self.post({}, content_type="text/plain"), (415, {"error": "expected_json"}))
        self.assert_empty_database()

    def test_wrong_path_creates_no_row(self):
        self.assertEqual(self.post({}, path="/missing"), (404, {"error": "not_found"}))
        self.assert_empty_database()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--postman-db", help="Check a database left by a completed Postman run")
    parser.add_argument("--id", default="qa-postman", help="Valid inquiry fixture ID")
    args, unittest_args = parser.parse_known_args()
    if args.postman_db:
        if unittest_args:
            parser.error(f"unrecognized arguments: {unittest_args}")
        actual = read_checks(args.postman_db, args.id)
        print(f"row count, unchanged topic count, invalid row count: {actual}")
        if actual != (1, 1, 0):
            raise SystemExit("SQL assertions failed; expected (1, 1, 0)")
        print("SQL assertions passed")
    else:
        unittest.main(argv=["verify.py", *unittest_args])
