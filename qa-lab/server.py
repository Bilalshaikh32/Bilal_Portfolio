"""Loopback-only inquiry API for QA practice. Not for production."""
import argparse
import json
from contextlib import closing
from http.server import BaseHTTPRequestHandler, HTTPServer
import sqlite3


def make_server(database, port=8765):
    with closing(sqlite3.connect(database)) as db, db:
        db.execute("CREATE TABLE IF NOT EXISTS inquiries (id TEXT PRIMARY KEY, topic TEXT NOT NULL)")

    class Handler(BaseHTTPRequestHandler):
        def respond(self, status, body):
            data = json.dumps(body).encode()
            self.send_response(status)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)

        def do_POST(self):
            if self.path != "/inquiries":
                return self.respond(404, {"error": "not_found"})
            if self.headers.get_content_type() != "application/json":
                return self.respond(415, {"error": "expected_json"})
            try:
                size = int(self.headers.get("Content-Length", "0"))
                if not 1 <= size <= 4096:
                    return self.respond(400, {"error": "invalid_body"})
                payload = json.loads(self.rfile.read(size))
            except (ValueError, UnicodeError):
                return self.respond(400, {"error": "invalid_body"})
            if (
                not isinstance(payload, dict)
                or set(payload) != {"id", "topic"}
                or any(not isinstance(v, str) or not 1 <= len(v.strip()) <= 80 for v in payload.values())
            ):
                return self.respond(422, {"error": "invalid_inquiry"})
            inquiry_id, topic = (payload[key].strip() for key in ("id", "topic"))
            with closing(sqlite3.connect(database)) as db, db:
                row = db.execute("SELECT topic FROM inquiries WHERE id = ?", (inquiry_id,)).fetchone()
                if row is None:
                    db.execute("INSERT INTO inquiries (id, topic) VALUES (?, ?)", (inquiry_id, topic))
                    status, body = 201, {"id": inquiry_id, "result": "created"}
                elif row[0] == topic:
                    status, body = 200, {"id": inquiry_id, "result": "replayed"}
                else:
                    status, body = 409, {"error": "id_conflict"}
            return self.respond(status, body)

    return HTTPServer(("127.0.0.1", port), Handler)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--db", default="qa-lab.sqlite3")
    parser.add_argument("--port", type=int, default=8765)
    args = parser.parse_args()
    with make_server(args.db, args.port) as server:
        print(f"QA lab listening on http://127.0.0.1:{server.server_port}", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
